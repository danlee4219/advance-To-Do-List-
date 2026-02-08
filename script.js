let input = document.getElementById("taskInput");
let addBtn = document.getElementById("addBtn");
let list = document.getElementById("taskList");

let tasks = [];
let editIndex = null;

// load saved data
loadTasks();
displayTasks();

addBtn.onclick = function () {

  if (input.value.trim() === "") {
    alert("Enter your task");
    return;
  }

  if (editIndex === null) {
    // ADD MODE
    tasks.push(input.value);
  } else {
    // EDIT MODE
    tasks[editIndex] = input.value;
    editIndex = null;
    addBtn.innerText = "Add";
  }

  input.value = "";
  saveTasks();
  displayTasks();
};

function displayTasks() {
  list.innerHTML = "";

  tasks.forEach((task, index) => {

    let li = document.createElement("li");
    li.innerText = task;

    li.onclick = function () {
      li.classList.toggle("completed");
    };

    // EDIT
    let editBtn = document.createElement("button");
    editBtn.innerText = "Edit";
    editBtn.classList.add("editBtn");
    editBtn.onclick = function (e) {
      e.stopPropagation();
      input.value = task;
      editIndex = index;
      addBtn.innerText = "Update";
    };

    // DELETE
    let delBtn = document.createElement("button");
    delBtn.innerText = "Delete";
    delBtn.classList.add("delBtn");
    delBtn.onclick = function (e) {
      e.stopPropagation();
      tasks.splice(index, 1);
      saveTasks();
      displayTasks();
    };

    li.appendChild(editBtn);
    li.appendChild(delBtn);
    list.appendChild(li);
  });
}

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks() {
  let data = localStorage.getItem("tasks");
  if (data) {
    tasks = JSON.parse(data);
  }
}
