let taskInput = document.getElementById("inputTask");
let myList =document.getElementById("list-holder")

let addTaskBtn = document.getElementById("addTask")
addTaskBtn.addEventListener(`click`, () => {
  let task = taskInput.value;

  if(!taskInput.value){
    alert("Please type a task!");
  }

  // create a new li element
  const li = document.createElement(`li`);

  // adding text to it
  li.textContent = task;

  // appending child
  myList.appendChild(li);

  // clear input
  document.getElementById("inputTask").value = "";
})