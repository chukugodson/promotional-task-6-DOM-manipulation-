// DOM Elements
const taskInput = document.getElementById("task-input");
const addBtn = document.getElementById("add-btn");
const taskList = document.getElementById("task-list");
const emptyState = document.getElementById("empty-state");
const totalTaskElement = document.getElementById("total-tasks");
const completedTask = document.getElementById("completed-tasks");
const pendingTask = document.getElementById("pending-tasks");
const filterButtons = document.querySelectorAll(".filter-btn");

// DATA STORAGE
let tasks = [];
let taskIdCounter = 1;
let currentFilter = "all";

// Input Validation
taskInput.addEventListener("input", function () {
  addBtn.disabled = this.value.trim() === "";
});

// Add Task on Enter
taskInput.addEventListener("keypress", function (e) {
  if (e.key === "Enter") addTask();
});

// Add Task on Button Click
addBtn.addEventListener("click", addTask);

// Filter Buttons
filterButtons.forEach((btn) => {
  btn.addEventListener("click", function () {
    filterButtons.forEach((b) => b.classList.remove("active"));
    this.classList.add("active");
    currentFilter = this.dataset.filter;
    renderTask();
  });
});

// Add Task Function
function addTask() {
  const taskText = taskInput.value.trim();
  if (taskText === "") {
    alert("Please enter a task");
    return;
  }

  const task = {
    id: taskIdCounter++,
    text: taskText,
    completed: false,
    createdAt: new Date(),
  };

  tasks.push(task);
  taskInput.value = "";
  addBtn.disabled = true;

  renderTask();
}

// Toggle Task Complete Function
function toggleTask(taskId) {
  const task = tasks.find((task) => task.id === taskId);
  if (task) {
    task.completed = !task.completed;
    renderTask();
  }
}

// Delete Task Function
function deleteTask(taskId) {
  if (confirm("Are you sure you want to delete this task?")) {
    tasks = tasks.filter((task) => task.id !== taskId);
    renderTask();
  }
}

// Render Tasks Function
function renderTask() {
  taskList.innerHTML = "";

  let filteredTask = tasks;

  if (currentFilter === "completed") {
    filteredTask = tasks.filter((task) => task.completed);
  } else if (currentFilter === "pending") {
    filteredTask = tasks.filter((task) => !task.completed);
  }

  if (filteredTask.length === 0) {
    emptyState.style.display = "block";
    updateTaskStats();
    return;
  } else {
    emptyState.style.display = "none";
  }

  filteredTask.forEach((task) => {
    const li = createTask(task);
    taskList.appendChild(li);
  });

  updateTaskStats();
}

// Create Task Element Function
function createTask(task) {
  const li = document.createElement("li");
  li.className = `task-item ${task.completed ? "completed" : ""}`;
  li.setAttribute("data-id", task.id);

  li.innerHTML = `
    <div class="task-content">
      <input type="checkbox" class="task-checkbox" ${
        task.completed ? "checked" : ""
      } onchange="toggleTask(${task.id})">
      
      <span class="task-text ${task.completed ? "completed" : ""}">
        ${task.text}
      </span>
       <input type="text" class="edit-input" style="display:none" value="${
         task.text
       }">

      <button class="btn edit-btn" onclick="editTask(${
        task.id
      }, this)">Edit</button>
      <button class="btn delete-btn" onclick="deleteTask(${task.id})">
        Delete
      </button>
    </div>
  `;

  return li;
}

// Edit Task Function
function editTask(taskId, btn) {
  const li = btn.closest(".task-item");
  const textSpan = li.querySelector(".task-text");
  const input = li.querySelector(".edit-input");

  if (btn.textContent === "Edit") {
    textSpan.style.display = "none";
    input.style.display = "inline-block";
    input.focus();
    btn.textContent = "Save";
  } else {
    // Save Mode
    const newText = input.value.trim();
    if (newText === "") {
      alert("Task cannot be empty!");
      return;
    }

    // Update the array
    const task = tasks.find((t) => t.id === taskId);
    if (task) task.text = newText;

    // Switch back to normal mode
    textSpan.textContent = newText;
    textSpan.style.display = "inline";
    input.style.display = "none";
    btn.textContent = "Edit";

    renderTask();
  }
}

// Update Stats Function
function updateTaskStats() {
  const total = tasks.length;
  const completedCount = tasks.filter((t) => t.completed).length;
  const pendingCount = total - completedCount;

  totalTaskElement.textContent = total;
  completedTask.textContent = completedCount;
  pendingTask.textContent = pendingCount;
}

// Initialize App Function
function init() {
  addBtn.disabled = true;
  renderTask();
}

init();
