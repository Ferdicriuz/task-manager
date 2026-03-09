const API = "http://localhost:5000";

async function signup() {
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;

  await fetch(`${API}/auth/signup`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password })
  });

  alert("Signup successful");
}

async function login() {
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;

  const res = await fetch(`${API}/auth/login`, {
    method: "POST",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password })
  });

  if (res.ok) {
    window.location = "dashboard.html";
  } else {
    alert("Login failed");
  }
}

async function loadTasks() {
  const res = await fetch(`${API}/tasks`, {
    credentials: "include"
  });

  const tasks = await res.json();
  
  console.log("Tasks:", tasks);

  if (!Array.isArray(tasks)) {
    console.log("Not logged in or invalid response");
    return;
  }

  const list = document.getElementById("taskList");
  list.innerHTML = "";

  tasks.forEach((task) => {
    const li = document.createElement("li");

    li.textContent = `${task.title} (${task.priority})`;

    if (task.priority === "Low") li.style.color = "green";
    if (task.priority === "Medium") li.style.color = "orange";
    if (task.priority === "High") li.style.color = "red";

    const btn = document.createElement("button");
    btn.textContent = "Delete";
    btn.onclick = () => deleteTask(task.id);

    li.appendChild(btn);
    list.appendChild(li);
  });
}

async function addTask() {
  const title = document.getElementById("taskTitle").value;
  const priority = document.getElementById("priority").value;

  await fetch(`${API}/tasks`, {
    method: "POST",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, priority })
  });

  loadTasks();
}

async function deleteTask(id) {
  await fetch(`${API}/tasks/${id}`, {
    method: "DELETE",
    credentials: "include"
  });

  loadTasks();
}

async function logout() {
  await fetch(`${API}/auth/logout`, {
    method: "POST",
    credentials: "include"
  });

  window.location = "index.html";
}

if (window.location.pathname.includes("dashboard")) {
  loadTasks();
}