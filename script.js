console.log("JS script is running!");
const taskform=document.getElementById("task-form");
const tasklist=document.getElementById("task-list");
const totalSpan=document.getElementById("total");
const completedSpan=document.getElementById("completed");
let tasks= JSON.parse(localStorage.getItem("tasks")) || [];
function saveTasks(){
    localStorage.setItem("tasks", JSON.stringify(tasks));
}
function renderTasks(){
    tasklist.innerHTML="";
    let completedCount = 0;
    for(let i=0;i<tasks.length;i++){
        const li=document.createElement("li");
        const span=document.createElement("span");
        const deleteBtn=document.createElement("button");
        const doneBtn=document.createElement("button");
        const btnBox=document.createElement("div");
        span.textContent=tasks[i].text;
        if(tasks[i].done){
            span.classList.add("done");
            completedCount+=1;
        }    
            doneBtn.addEventListener("click", function(){
                tasks[i].done=!tasks[i].done;
                renderTasks();
            });
            deleteBtn.addEventListener("click", function(){
                tasks = tasks.filter((_, index) => index !== i);
                renderTasks();
            });
        doneBtn.textContent="Done";
        deleteBtn.textContent="Delete";
        doneBtn.classList.add("done-btn");
        deleteBtn.classList.add("delete-btn");
        btnBox.classList.add("btn-box");
        btnBox.appendChild(doneBtn);
        btnBox.appendChild(deleteBtn);
        li.appendChild(span);
        li.appendChild(btnBox);
        tasklist.appendChild(li);
    }
    totalSpan.textContent = tasks.length;
    completedSpan.textContent = completedCount;
    saveTasks();
}
taskform.addEventListener("submit", function(event){
    event.preventDefault();
    const taskInput=document.getElementById("task-input");
    const taskText=taskInput.value.trim();
    if(taskText){
        tasks.push({ text: taskText, done: false });
        renderTasks();
        taskInput.value="";
    }
    else{
        alert("Please enter a task.");
    }
});

renderTasks();

