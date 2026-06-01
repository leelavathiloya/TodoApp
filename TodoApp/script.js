let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask() {
    const input = document.getElementById("taskInput");

    if(input.value.trim() === "") return;

    tasks.push({
        text: input.value,
        completed: false
    });

    input.value = "";

    saveTasks();
    displayTasks();
}

function deleteTask(index) {
    tasks.splice(index,1);

    saveTasks();
    displayTasks();
}

function toggleTask(index) {
    tasks[index].completed =
        !tasks[index].completed;

    saveTasks();
    displayTasks();
}

function editTask(index) {
    let newTask = prompt(
        "Edit Task",
        tasks[index].text
    );

    if(newTask){
        tasks[index].text = newTask;
        saveTasks();
        displayTasks();
    }
}

function filterTasks(type){
    currentFilter = type;
    displayTasks();
}

function displayTasks(){

    const list =
        document.getElementById("taskList");

    list.innerHTML = "";

    let filtered = tasks;

    if(currentFilter === "active"){
        filtered = tasks.filter(
            task => !task.completed
        );
    }

    if(currentFilter === "completed"){
        filtered = tasks.filter(
            task => task.completed
        );
    }

    filtered.forEach((task,index)=>{

        let li = document.createElement("li");

        li.innerHTML = `
        <span class="${
            task.completed ? "completed" : ""
        }">
            ${task.text}
        </span>

        <button onclick="toggleTask(${index})">
        Complete
        </button>

        <button onclick="editTask(${index})">
        Edit
        </button>

        <button onclick="deleteTask(${index})">
        Delete
        </button>
        `;

        list.appendChild(li);
    });
}

displayTasks();