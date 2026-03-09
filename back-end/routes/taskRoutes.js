const express = require("express");
const router = express.Router();
const { readData, writeData } = require("../utils/fileHandler");
const protect = require("../middleware/authMiddleware");

const tasksFile = "./data/tasks.json";

router.get("/", protect, (req, res) => {
  const tasks = readData(tasksFile);

  const userTasks = tasks.filter(
    (task) => task.userId === req.session.user.id
  );

  res.json(userTasks);
});

router.post("/", protect, (req, res) => {
  const { title, priority } = req.body;

  const tasks = readData(tasksFile);

  const newTask = {
    id: Date.now(),
    title,
    priority,
    userId: req.session.user.id,
  };

  tasks.push(newTask);

  writeData(tasksFile, tasks);

  res.json(newTask);
});

router.delete("/:id", protect, (req, res) => {
  let tasks = readData(tasksFile);

  tasks = tasks.filter((t) => t.id != req.params.id);

  writeData(tasksFile, tasks);

  res.json({ message: "Task deleted" });
});

module.exports = router;