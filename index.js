"use strict";
let todo = [];
const addBtn = document.getElementById("addBtn");
const modal = document.getElementById("modal");
const closeBtn = document.querySelector(".close");
const form = document.getElementById("taskForm");
const editModal = document.getElementById("editModal");
const closeEdit = document.querySelector(".close-edit");
const editForm = document.getElementById("editForm");
const deleteBtn = document.getElementById("deleteTask");
let currentEditIndex = null;
// Show/hide modals
addBtn.onclick = () => modal.style.display = "block";
closeBtn.onclick = () => modal.style.display = "none";
closeEdit.onclick = () => editModal.style.display = "none";
// Save todo array to localStorage
function saveTodo() {
    localStorage.setItem("todoList", JSON.stringify(todo));
}
// Load todo array from localStorage
function loadTodo() {
    const saved = localStorage.getItem("todoList");
    if (saved) {
        todo = JSON.parse(saved);
    }
}
// Render tasks with color-coded deadlines
function renderTodo() {
    const todoContainer = document.querySelector(".todo");
    const inProgressContainer = document.querySelector(".inprogress");
    const doneContainer = document.querySelector(".done");
    todoContainer.innerHTML = "<h2>To Do</h2>";
    inProgressContainer.innerHTML = "<h2>In Progress</h2>";
    doneContainer.innerHTML = "<h2>Done</h2>";
    const now = new Date();
    todo.forEach((t, index) => {
        let color = "green";
        if (t.deadline && t.createdAt) {
            const deadlineDate = new Date(t.deadline);
            const startDate = new Date(t.createdAt);
            const totalTime = deadlineDate.getTime() - startDate.getTime();
            const timeLeft = deadlineDate.getTime() - now.getTime();
            const percentLeft = Math.max(0, (timeLeft / totalTime) * 100);
            if (percentLeft < 50 && percentLeft > 0) {
                color = "yellow";
            }
            else if (percentLeft <= 0) {
                color = "maroon";
            }
        }
        const itemBtn = `<button style="background-color:${color}" onclick="editTask(${index})">${t.title}</button>`;
        if (t.progress === "todo") {
            todoContainer.innerHTML += `<div class="item">${itemBtn}</div>`;
        }
        else if (t.progress === "inprogress") {
            inProgressContainer.innerHTML += `<div class="item">${itemBtn}</div>`;
        }
        else if (t.progress === "done") {
            doneContainer.innerHTML += `<div class="item">${itemBtn}</div>`;
        }
    });
}
// Add new task
form.addEventListener("submit", function (e) {
    e.preventDefault();
    const titleInput = document.getElementById("task");
    const statusInput = document.getElementById("status");
    const deadlineInputElem = document.getElementById("deadline");
    const title = titleInput.value;
    const progress = statusInput.value;
    const deadline = deadlineInputElem.value;
    todo.push({
        no: todo.length + 1,
        title,
        deadline,
        progress,
        createdAt: new Date().toISOString()
    });
    saveTodo();
    renderTodo();
    form.reset();
    modal.style.display = "none";
});
// Edit task
window.editTask = function (index) {
    currentEditIndex = index;
    const task = todo[index];
    const editTitleInput = document.getElementById("editTask");
    const editStatusInput = document.getElementById("editStatus");
    const editDeadlineInput = document.getElementById("editDeadline");
    editTitleInput.value = task.title;
    editStatusInput.value = task.progress;
    editDeadlineInput.value = task.deadline;
    editModal.style.display = "block";
};
editForm.addEventListener("submit", function (e) {
    e.preventDefault();
    if (currentEditIndex === null)
        return;
    const task = todo[currentEditIndex];
    const editTitleInput = document.getElementById("editTask");
    const editStatusInput = document.getElementById("editStatus");
    const editDeadlineInput = document.getElementById("editDeadline");
    task.title = editTitleInput.value;
    task.progress = editStatusInput.value;
    task.deadline = editDeadlineInput.value;
    saveTodo();
    renderTodo();
    editModal.style.display = "none";
});
// Delete task
deleteBtn.onclick = function () {
    if (currentEditIndex === null)
        return;
    todo.splice(currentEditIndex, 1);
    saveTodo();
    renderTodo();
    editModal.style.display = "none";
};
// Load tasks and render on page load
loadTodo();
renderTodo();
// Optional: auto-update colors every minute
setInterval(renderTodo, 60000);
