const addButton = document.getElementById("add-task");
const cancelButton = document.getElementById("cancel-task");
const taskCard = document.getElementById("task-card");

const taskForm = document.getElementById("task-form");
const titleInput = document.getElementById("task-title");
const priorityInput = document.getElementById("task-priority");
const taskList = document.getElementById("tasks");

const exampleTask = taskList.querySelector(".task");
const taskTemplate = exampleTask.cloneNode(true);

addButton.addEventListener("click", function () {
  taskCard.hidden = false;
});

cancelButton.addEventListener("click", function () {
  taskCard.hidden = true;
});

taskForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const title = titleInput.value.trim();
  if (title === "") {
    return;
  }

  const newTask = taskTemplate.cloneNode(true);
  newTask.querySelector(".task__text").textContent = title;

  const priorityMark = newTask.querySelector(".task__priority");
  priorityMark.dataset.priority = priorityInput.value;
  priorityMark.title = "Приоритет: " + priorityInput.selectedOptions[0].textContent;
  priorityMark.setAttribute("aria-label", priorityMark.title);
  taskList.append(newTask);
  taskForm.reset();
  taskCard.hidden = true;
});

let editingTask = null;

function closeTaskForm() {
  taskForm.reset();
  taskCard.hidden = true;
  editingTask = null;
}

addButton.addEventListener("click", function () {
  closeTaskForm();
  taskCard.hidden = false;
});

cancelButton.addEventListener("click", closeTaskForm);

taskList.addEventListener("click", function (event) {
  const button = event.target;
  const task = button.closest(".task");

  if (task === null) {
    return;
  }

  if (button.classList.contains("task__delete")) {
    if (editingTask === task) {
      closeTaskForm();
    }

    task.remove();
  }

  if (button.classList.contains("task__edit")) {
    editingTask = task;
    titleInput.value = task.querySelector(".task__text").textContent;
    priorityInput.value = task.querySelector(".task__priority").dataset.priority;
    taskCard.hidden = false;
  }
});