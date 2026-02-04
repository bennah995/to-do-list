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

  // create a done button
  const doneBtn = document.createElement(`button`);
  doneBtn.textContent = "✅"

  let isDone = false;
  doneBtn.onclick = function(){
    if (!isDone){
      li.style.color = "green";
      li.style.textDecoration = "line-through";

      isDone = true;

    } else {
      li.style.color = "";
      li.style.textDecoration = "";

      isDone = false;

    }
    
  }

  // adding text to it
  li.textContent = task;

  // appending child
  li.appendChild(doneBtn);
  myList.appendChild(li);


  // clear input
  document.getElementById("inputTask").value = "";
})