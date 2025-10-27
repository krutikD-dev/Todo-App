
console.log("Connected..");

const modalOverlay = document.getElementById("modalOverlay");
const inputTask = document.getElementById("inputTask");
const taskList = document.getElementById("task-list");
const saveBtn = document.getElementById("save-btn");
const completedTask = document.getElementById("completed-tasks");
const percentage = document.getElementById('percentage')
const progressBar = document.getElementById('progress-bar')


const taskArray = [];
const completedArray = [];
let result=0

document.getElementById("add-btn").addEventListener("click", openModal);
document.getElementById("close-icon").addEventListener("click", closeModal);
document.getElementById("cancel-btn").addEventListener("click", closeModal);


document.addEventListener('DOMContentLoaded', ()=>{
  renderCompletedTasks()
  renderTasks()
})

modalOverlay.addEventListener("click", clickOutSide);

function clickOutSide(event){
  if (event.target.id === "modalOverlay") closeModal();
}

function openModal() {
  modalOverlay.style.display = "flex";
  inputTask.focus();
}

function closeModal() {
  modalOverlay.style.display = "";
  inputTask.value = "";
}


saveBtn.addEventListener("click", addTask);
inputTask.addEventListener("keydown", handleKeyDown);

function handleKeyDown(event){
  if (event.key === "Enter") addTask();
}

function addTask() {
  const text = inputTask.value.trim();
  if (text === "") return;
  taskArray.push(text);
  renderTasks();
  closeModal();
}

function calculatePercentage(){
  if(completedArray.length===0){
    result = 0
  }else{
    result = Math.floor((completedArray.length/(completedArray.length+taskArray.length))*100)
  }
  percentage.textContent= `${result} %`
  progressBar.style.width=`${result}%`
}

function renderTasks() {
  if(taskArray.length===0){
    taskList.style.display='flex'
    taskList.style.justifyContent='center'
    taskList.style.alignItems='center'
    taskList.innerHTML = '<p>No tasks Are Pending!!</p>'
    return
    
  }
  taskList.innerHTML = "";
  taskList.style.display='block'

  for (let i = 0; i < taskArray.length; i++) {
    const taskText = taskArray[i];
    const div = document.createElement("div");
    div.className = "task-item";
    div.setAttribute("draggable", "true");
    div.id = "task-" + i;

    div.innerHTML = `
      <div class="task-group">
        <span class="vertical-grip"><i class="fa-solid fa-grip-vertical"></i></span>
        <input type="checkbox" id="check-${i}">
        <span class="task-text">${taskText}</span>
      </div>
      <span class="me-2 delete-task" id="delete-${i}">
        <i class="fa-solid fa-trash"></i>
      </span>
    `;

    taskList.appendChild(div);
    calculatePercentage()

    const check = document.getElementById("check-" + i);
    check.addEventListener("change", function () {
      moveToCompleted(i);
    });

    const delBtn = document.getElementById("delete-" + i);
    delBtn.addEventListener("click", function () {
      deleteTask(i);
    });

    div.addEventListener("dragstart", dragStart);
  }
}

function renderCompletedTasks() {
  if(completedArray.length===0){
    completedTask.style.display='flex'
    completedTask.style.justifyContent='center'
    completedTask.style.alignItems='center'
    completedTask.innerHTML = '<p>Drag and drop completed tasks here</p>'
    return
    
  }
  completedTask.style.display='block'
  completedTask.innerHTML = "";
  for (let i = 0; i < completedArray.length; i++) {
    const taskText = completedArray[i];
    const div = document.createElement("div");
    div.className = "task-item";
    div.setAttribute("draggable", "true");
    div.id = "completed-" + i;

    div.innerHTML = `
      <div class="task-group">
        <span class="vertical-grip"><i class="fa-solid fa-grip-vertical"></i></span>
        <input type="checkbox" id="completedCheck-${i}" checked>
        <span class="task-text">${taskText}</span>
      </div>
      <span class="me-2 delete-task" id="deleteCompleted-${i}">
        <i class="fa-solid fa-trash"></i>
      </span>
    `;

    completedTask.appendChild(div);
    calculatePercentage()
    

    const check = document.getElementById("completedCheck-" + i);
    check.addEventListener("change", function () {
      moveBackToTasks(i);
    });

    const delBtn = document.getElementById("deleteCompleted-" + i);
    delBtn.addEventListener("click", function () {
      deleteCompletedTask(i); 
    });

    div.addEventListener("dragstart", dragStart);
  }
}


function moveToCompleted(index) {
  completedArray.push(taskArray[index]);
  taskArray.splice(index, 1);
  renderTasks();
  renderCompletedTasks();
}


function moveBackToTasks(index) {
  taskArray.push(completedArray[index]);
  completedArray.splice(index, 1);
  renderTasks();
  renderCompletedTasks();
}


function deleteTask(index) {
  taskArray.splice(index, 1);
  renderTasks();
  calculatePercentage()
}

function deleteCompletedTask(index) {
  completedArray.splice(index, 1);
  renderCompletedTasks();
  calculatePercentage()
}


let draggedItem = null;

function dragStart(e) {
  draggedItem = e.target;
}

taskList.addEventListener("dragover", function (e) {
  e.preventDefault();
});

completedTask.addEventListener("dragover", function (e) {
  e.preventDefault();
  completedTask.style.border='4px dashed #4285f4'
});

completedTask.addEventListener("dragleave", function (e) {
  e.preventDefault();
  completedTask.style.border='1px dashed #d3d3d3'
});

taskList.addEventListener("drop", function (e) {
  e.preventDefault();
  if (draggedItem && draggedItem.parentElement.id === "completed-tasks") {
    const id = draggedItem.id.split("-")[1];
    moveBackToTasks(Number(id));
  }
});

completedTask.addEventListener("drop", function (e) {
  e.preventDefault();
  completedTask.style.border='1px dashed #d3d3d3'
  if (draggedItem && draggedItem.parentElement.id === "task-list") {
    const id = draggedItem.id.split("-")[1];
    moveToCompleted(Number(id));
  }
});
