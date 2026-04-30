let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let darkMode = localStorage.getItem("darkMode") === "true";

// Apply saved theme
if (darkMode) document.body.classList.add("dark");

// Elements
const taskInput = document.getElementById("taskInput");
const dueDate = document.getElementById("dueDate");
const taskList = document.getElementById("taskList");
const search = document.getElementById("search");
const totalEl = document.getElementById("total");
const completedEl = document.getElementById("completed");

// Add task
document.getElementById("addBtn").onclick = () => {
  const text = taskInput.value.trim();
  if (!text) return;

  tasks.push({
    text,
    dueDate: dueDate.value,
    completed: false
  });

  taskInput.value = "";
  dueDate.value = "";

  saveAndRender();
};

// Toggle complete
function toggleComplete(index) {
  tasks[index].completed = !tasks[index].completed;
  saveAndRender();
}

// Delete task
function deleteTask(index) {
  tasks.splice(index, 1);
  saveAndRender();
}

// Render tasks
function renderTasks() {
  taskList.innerHTML = "";
  let completedCount = 0;

  const filtered = tasks.filter(t =>
    t.text.toLowerCase().includes(search.value.toLowerCase())
  );

  filtered.forEach((task, index) => {
    const li = document.createElement("li");

    const taskInfo = document.createElement("div");
    taskInfo.className = "task-info";
    taskInfo.innerHTML = `
      ${task.text}
      <small>${task.dueDate || ""}</small>
    `;

    taskInfo.onclick = () => toggleComplete(index);

    if (task.completed) {
      li.classList.add("completed");
      completedCount++;
    }

    const delBtn = document.createElement("button");
    delBtn.textContent = "X";
    delBtn.className = "delete";
    delBtn.onclick = () => deleteTask(index);

    li.appendChild(taskInfo);
    li.appendChild(delBtn);
    taskList.appendChild(li);
  });

  totalEl.innerText = `Total: ${tasks.length}`;
  completedEl.innerText = `Completed: ${completedCount}`;
}

// Save + render
function saveAndRender() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
  renderTasks();
}

// Search live
search.onkeyup = renderTasks;

// Theme toggle
document.getElementById("themeBtn").onclick = () => {
  document.body.classList.toggle("dark");
  darkMode = !darkMode;
  localStorage.setItem("darkMode", darkMode);
};

// Initial render
renderTasks();