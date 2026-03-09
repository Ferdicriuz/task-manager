const express = require("express");
const router = express.Router();
const { readData, writeData } = require("../utils/fileHandler");

const usersFile = "./data/users.json";

router.post("/signup", (req, res) => {
  const { username, password } = req.body;

  const users = readData(usersFile);

  const exists = users.find((u) => u.username === username);

  if (exists) return res.status(400).json({ message: "User exists" });

  users.push({ id: Date.now(), username, password });

  writeData(usersFile, users);

  res.json({ message: "Signup successful" });
});

router.post("/login", (req, res) => {
  const { username, password } = req.body;

  const users = readData(usersFile);

  const user = users.find(
    (u) => u.username === username && u.password === password
  );

  if (!user) return res.status(400).json({ message: "Invalid credentials" });

  req.session.user = user;

  res.json({ message: "Login successful" });
});

router.post("/logout", (req, res) => {
  req.session.destroy();
  res.json({ message: "Logged out" });
});

module.exports = router;