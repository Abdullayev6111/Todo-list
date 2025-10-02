let todos = [];
let updateId = null;
const input = document.getElementById("input");
const addBtn = document.getElementById("btn-add");
const todoList = document.getElementById("todo-list");
const form = document.getElementById("form");

addBtn.addEventListener("click", addTodo);
input.addEventListener("submit", (e) => {
    if (e.key === "Enter") addTodo();
});

form.addEventListener("submit", (e) => {
    e.preventDefault();
});

window.addEventListener("DOMContentLoaded", () => {
    renderTodos();
});

function addTodo() {
    const todoText = input.value;

    if (todoText.trim() === "") {
        alert("Hech narsa kiritilmagan");
        return;
    }
    if (updateId) {
        update(updateId, todoText);
    } else {
        todos.push({
            id: Date.now(),
            text: todoText,
            isComplited: false,
        });
    }
    input.value = "";
    renderTodos();
}

function toggleTodo(id) {
    todos = todos.map((todo) =>
        todo.id === id
            ? {
                  ...todo,
                  isComplited: !todo.isComplited,
              }
            : todo
    );
    renderTodos();
}

function deleteTodo(id) {
    todos = todos.filter((todo) => todo.id !== id);
    renderTodos();
}

function editTodo(id) {
    updateId = id;
    addBtn.innerHTML = "Changed";
    input.value = todos.find((todo) => todo.id === id).text;
}

function update(id, newText) {
    todos = todos.map((todo) =>
        todo.id === id
            ? {
                  ...todo,
                  text: newText,
              }
            : todo
    );
    addBtn.innerHTML = "Add";
    updateId = null;
}

function renderTodos() {
    if (todos.length === 0) {
        todoList.innerHTML = "Hech qanday ma'lumot yo'q!";
        return;
    }
    todoList.innerHTML = todos
        .map(
            (todo) =>
                `<div class="todo-item ${todo.isComplited ? "completed" : ""}">
        <div class="todo-checkbox ${
            todo.isComplited ? "checked" : ""
        }" onclick="toggleTodo(${todo.id})"></div>
        <div class="todo-text ${todo.isComplited ? "completed" : ""}">${
                    todo.text
                }</div>
            <div class="todo-acions">
            <button class="action-btn edit-btn" onclick="editTodo(${
                todo.id
            })">Edit</button>
            <button class="action-btn delete-btn" onclick="deleteTodo(${
                todo.id
            })">Delete</button>
            </div>
            </div>`
        )
        .join("");
}
