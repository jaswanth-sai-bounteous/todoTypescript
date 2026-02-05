interface Task {
    no: number;
    title: string;
    deadline: string;
    progress: "todo" | "inprogress" | "done";
    createdAt: string;
}

let todo: Task[] = [];

const addBtn = document.getElementById("addBtn") as HTMLButtonElement;
const modal = document.getElementById("modal") as HTMLDivElement;
const closeBtn = document.querySelector(".close") as HTMLSpanElement;
const form = document.getElementById("taskForm") as HTMLFormElement;

const editModal = document.getElementById("editModal") as HTMLDivElement;
const closeEdit = document.querySelector(".close-edit") as HTMLSpanElement;
const editForm = document.getElementById("editForm") as HTMLFormElement;
const deleteBtn = document.getElementById("deleteTask") as HTMLButtonElement;

let currentEditIndex: number | null = null;


addBtn.onclick = () => modal.style.display = "block";
closeBtn.onclick = () => modal.style.display = "none";
closeEdit.onclick = () => editModal.style.display = "none";


function saveTodo(): void {
    localStorage.setItem("todoList", JSON.stringify(todo));
}


function loadTodo(): void {
    const saved = localStorage.getItem("todoList");
    if (saved) {
        todo = JSON.parse(saved) as Task[];
    }
}


function renderTodo(): void {
    const todoContainer = document.querySelector(".todo") as HTMLDivElement;
    const inProgressContainer = document.querySelector(".inprogress") as HTMLDivElement;
    const doneContainer = document.querySelector(".done") as HTMLDivElement;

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
            } else if (percentLeft <= 0) {
                color = "maroon";
            }
        }

        const itemBtn = `<button style="background-color:${color}" onclick="editTask(${index})">${t.title}</button>`;

        if (t.progress === "todo") {
            todoContainer.innerHTML += `<div class="item">${itemBtn}</div>`;
        } else if (t.progress === "inprogress") {
            inProgressContainer.innerHTML += `<div class="item">${itemBtn}</div>`;
        } else if (t.progress === "done") {
            doneContainer.innerHTML += `<div class="item">${itemBtn}</div>`;
        }
    });
}


form.addEventListener("submit", function(e: Event){
    e.preventDefault();

    const titleInput = document.getElementById("task") as HTMLInputElement;
    const statusInput = document.getElementById("status") as HTMLSelectElement;
    const deadlineInputElem = document.getElementById("deadline") as HTMLInputElement;

    const title = titleInput.value;
    const progress = statusInput.value as "todo" | "inprogress" | "done";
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


(window as any).editTask = function(index: number) {
    currentEditIndex = index;
    const task = todo[index];

    const editTitleInput = document.getElementById("editTask") as HTMLInputElement;
    const editStatusInput = document.getElementById("editStatus") as HTMLSelectElement;
    const editDeadlineInput = document.getElementById("editDeadline") as HTMLInputElement;

    editTitleInput.value = task.title;
    editStatusInput.value = task.progress;
    editDeadlineInput.value = task.deadline;

    editModal.style.display = "block";
}

editForm.addEventListener("submit", function(e: Event){
    e.preventDefault();
    if (currentEditIndex === null) return;

    const task = todo[currentEditIndex];

    const editTitleInput = document.getElementById("editTask") as HTMLInputElement;
    const editStatusInput = document.getElementById("editStatus") as HTMLSelectElement;
    const editDeadlineInput = document.getElementById("editDeadline") as HTMLInputElement;

    task.title = editTitleInput.value;
    task.progress = editStatusInput.value as "todo" | "inprogress" | "done";
    task.deadline = editDeadlineInput.value;

    saveTodo();
    renderTodo();
    editModal.style.display = "none";
});


deleteBtn.onclick = function() {
    if (currentEditIndex === null) return;

    todo.splice(currentEditIndex, 1);
    saveTodo();
    renderTodo();
    editModal.style.display = "none";
}


loadTodo();
renderTodo();


setInterval(renderTodo, 60000);
