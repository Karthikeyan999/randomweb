const STORAGE_KEY = "taskflow.tasks";

const form = document.querySelector("#task-form");
const list = document.querySelector("#task-list");
const template = document.querySelector("#task-template");
const emptyState = document.querySelector("#empty-state");
const filters = document.querySelectorAll(".filter");
const counts = {
  total: document.querySelector("#total-count"),
  open: document.querySelector("#open-count"),
  done: document.querySelector("#done-count"),
};

let activeFilter = "all";
let tasks = loadTasks();

function loadTasks() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) {
    return [
      { id: crypto.randomUUID(), title: "Plan the week", due: "", priority: "Medium", done: false },
      { id: crypto.randomUUID(), title: "Review project notes", due: "", priority: "High", done: false },
    ];
  }

  return JSON.parse(saved);
}

function saveTasks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function visibleTasks() {
  if (activeFilter === "open") return tasks.filter((task) => !task.done);
  if (activeFilter === "done") return tasks.filter((task) => task.done);
  return tasks;
}

function render() {
  list.replaceChildren();

  visibleTasks().forEach((task) => {
    const node = template.content.firstElementChild.cloneNode(true);
    node.classList.toggle("done", task.done);
    node.querySelector("input").checked = task.done;
    node.querySelector("input").addEventListener("change", () => toggleTask(task.id));
    node.querySelector(".task-title").textContent = task.title;
    node.querySelector(".task-meta").textContent = task.due ? `Due ${formatDate(task.due)}` : "No due date";
    const priority = node.querySelector(".priority");
    priority.textContent = task.priority;
    priority.classList.add(task.priority.toLowerCase());
    node.querySelector(".delete").addEventListener("click", () => deleteTask(task.id));
    list.append(node);
  });

  emptyState.hidden = visibleTasks().length > 0;
  counts.total.textContent = tasks.length;
  counts.open.textContent = tasks.filter((task) => !task.done).length;
  counts.done.textContent = tasks.filter((task) => task.done).length;
}

function formatDate(dateValue) {
  return new Intl.DateTimeFormat(undefined, { month: "short", day: "numeric", year: "numeric" }).format(new Date(`${dateValue}T00:00:00`));
}

function addTask(formData) {
  tasks = [
    {
      id: crypto.randomUUID(),
      title: formData.get("title").trim(),
      due: formData.get("due"),
      priority: formData.get("priority"),
      done: false,
    },
    ...tasks,
  ];
  saveTasks();
  render();
}

function toggleTask(id) {
  tasks = tasks.map((task) => task.id === id ? { ...task, done: !task.done } : task);
  saveTasks();
  render();
}

function deleteTask(id) {
  tasks = tasks.filter((task) => task.id !== id);
  saveTasks();
  render();
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  addTask(new FormData(form));
  form.reset();
  document.querySelector("#task-title").focus();
});

filters.forEach((button) => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    filters.forEach((filter) => filter.classList.toggle("active", filter === button));
    render();
  });
});

render();
