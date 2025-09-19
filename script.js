const taskInput = document.getElementById("taskInput");
const dateInput = document.getElementById("dateInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const deleteAllBtn = document.getElementById("deleteAllBtn");

let tasks = [];

// Render tasks
function renderTasks() {
  taskList.innerHTML = "";
  if (tasks.length === 0) {
    taskList.innerHTML = `<tr><td colspan="4">No task found</td></tr>`;
    return;
  }

  tasks.forEach((task, index) => {
    let row = `
      <tr>
        <td>${task.name}</td>
        <td>${task.date}</td>
        <td>${task.done ? "✅ Done" : "⏳ Pending"}</td>
        <td>
          <button onclick="toggleStatus(${index})">Toggle</button>
          <button onclick="deleteTask(${index})">Delete</button>
        </td>
      </tr>
    `;
    taskList.innerHTML += row;
  });
}

// Add task
addBtn.addEventListener("click", () => {
  const taskName = taskInput.value.trim();
  const dueDate = dateInput.value;

  if (taskName === "" || dueDate === "") {
    alert("Please fill out both fields!");
    return;
  }

  tasks.push({ name: taskName, date: dueDate, done: false });
  taskInput.value = "";
  dateInput.value = "";
  renderTasks();
});

// Toggle status
function toggleStatus(index) {
  tasks[index].done = !tasks[index].done;
  renderTasks();
}

// Delete task
function deleteTask(index) {
  tasks.splice(index, 1);
  renderTasks();
}

// Delete all
deleteAllBtn.addEventListener("click", () => {
  if (confirm("Are you sure you want to delete all tasks?")) {
    tasks = [];
    renderTasks();
  }
});

// Initial render
renderTasks();
