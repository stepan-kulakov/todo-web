"use strict";

const STORAGE_KEY = "todo-web-tasks";
const MAX_LENGTH = 100;

const form = document.getElementById("task-form");
const input = document.getElementById("task-input");
const errorMessage = document.getElementById("error");
const filters = document.getElementById("filters");
const list = document.getElementById("task-list");
const emptyMessage = document.getElementById("empty");
const counter = document.getElementById("counter");
const clearDoneButton = document.getElementById("clear-done");
const markAllButton = document.getElementById("mark-all");

let tasks = loadTasks();
let currentFilter = "all";

function isValidTask(task) {
  return (
    task !== null &&
    typeof task === "object" &&
    typeof task.id === "number" &&
    typeof task.text === "string" &&
    typeof task.done === "boolean"
  );
}

function loadTasks() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    return Array.isArray(saved) ? saved.filter(isValidTask) : [];
  } catch (error) {
    return [];
  }
}

function saveTasks() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch (error) {
    // Storage can be unavailable (private mode); the app still works until reload.
  }
}

function nextId() {
  return tasks.reduce((highest, task) => Math.max(highest, task.id), 0) + 1;
}

function addTask(text) {
  const cleanText = text.trim();
  if (cleanText === "") {
    return "Please type a task.";
  }
  if (cleanText.length > MAX_LENGTH) {
    return "The task is too long (max " + MAX_LENGTH + " characters).";
  }
  tasks.push({ id: nextId(), text: cleanText, done: false });
  return "";
}

function toggleTask(id) {
  const task = tasks.find((item) => item.id === id);
  if (task) {
    task.done = !task.done;
  }
}

function deleteTask(id) {
  tasks = tasks.filter((item) => item.id !== id);
}

function clearCompleted() {
  tasks = tasks.filter((item) => !item.done);
}

function markAllDone() {
  for (const task of tasks) {
    task.done = true;
  }
}

function visibleTasks() {
  if (currentFilter === "active") {
    return tasks.filter((task) => !task.done);
  }
  if (currentFilter === "done") {
    return tasks.filter((task) => task.done);
  }
  return tasks;
}

function createTaskItem(task) {
  const item = document.createElement("li");
  item.className = task.done ? "done" : "";

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = task.done;
  checkbox.dataset.id = String(task.id);
  checkbox.setAttribute("aria-label", "Mark as done: " + task.text);

  const text = document.createElement("span");
  text.className = "text";
  text.textContent = task.text;

  const deleteButton = document.createElement("button");
  deleteButton.type = "button";
  deleteButton.className = "delete";
  deleteButton.dataset.id = String(task.id);
  deleteButton.textContent = "Delete";

  item.append(checkbox, text, deleteButton);
  return item;
}

function render() {
  const shown = visibleTasks();
  list.replaceChildren(...shown.map(createTaskItem));
  emptyMessage.hidden = shown.length > 0;

  const remaining = tasks.filter((task) => !task.done).length;
  counter.textContent = remaining + (remaining === 1 ? " task left" : " tasks left");
  clearDoneButton.hidden = !tasks.some((task) => task.done);

  for (const button of filters.querySelectorAll("button")) {
    button.classList.toggle("active", button.dataset.filter === currentFilter);
  }
}

function update() {
  saveTasks();
  render();
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const message = addTask(input.value);
  errorMessage.textContent = message;
  if (message === "") {
    input.value = "";
    update();
  }
  input.focus();
});

list.addEventListener("change", (event) => {
  const target = event.target;
  if (target instanceof HTMLInputElement && target.type === "checkbox") {
    toggleTask(Number(target.dataset.id));
    update();
  }
});

list.addEventListener("click", (event) => {
  const target = event.target;
  if (target instanceof HTMLButtonElement && target.classList.contains("delete")) {
    deleteTask(Number(target.dataset.id));
    update();
  }
});

filters.addEventListener("click", (event) => {
  const target = event.target;
  if (target instanceof HTMLButtonElement && target.dataset.filter) {
    currentFilter = target.dataset.filter;
    render();
  }
});

clearDoneButton.addEventListener("click", () => {
  clearCompleted();
  update();
});

markAllButton.addEventListener("click", () => {
  markAllDone();
  update();
});

render();
