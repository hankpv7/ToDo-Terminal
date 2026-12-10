
// Getting HTML elements
let addBtn = document.querySelector(".add-btn");
let taskList = document.querySelector("#task-list");


// Creating an array
let todos = [];


// Getting saved tasks from localStorage
let savedTasks = localStorage.getItem("todos");

if (savedTasks != null) {
    todos = JSON.parse(savedTasks);
}


// Function to save tasks
function saveTasks() {

    localStorage.setItem("todos", JSON.stringify(todos));

}


// Function to display tasks
function displayTasks() {

    taskList.innerHTML = "";

    for (let i = 0; i < todos.length; i++) {

        let task = document.createElement("div");
        task.className = "task";

        let checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = todos[i].completed;

        let name = document.createElement("span");
        name.innerText = todos[i].name;

        let status = document.createElement("span");

        let editBtn = document.createElement("button");
        editBtn.innerText = "EDIT";
        editBtn.className = "edit-btn";

        let deleteBtn = document.createElement("button");
        deleteBtn.innerText = "X";
        deleteBtn.className = "delete-btn";


        // Checking task status
        if (todos[i].completed == true) {

            name.className = "completed";
            status.innerText = "[ DONE ]";
            status.className = "done";

        }
        else {

            status.innerText = "[ PENDING ]";
            status.className = "pending";

        }


        // Checkbox functionality
        checkbox.addEventListener("change", function() {

            todos[i].completed = checkbox.checked;

            saveTasks();
            displayTasks();

        });


        // Edit functionality
        editBtn.addEventListener("click", function() {

            let newName = prompt("Edit your task:", todos[i].name);

            if (newName != null && newName.trim() != "") {

                todos[i].name = newName.trim();

                saveTasks();
                displayTasks();

            }

        });


        // Delete functionality
        deleteBtn.addEventListener("click", function() {

            todos.splice(i, 1);

            saveTasks();
            displayTasks();

        });


        // Adding elements to task
        task.appendChild(checkbox);
        task.appendChild(name);
        task.appendChild(status);
        task.appendChild(editBtn);
        task.appendChild(deleteBtn);

        taskList.appendChild(task);

    }

}


// Add new task
addBtn.addEventListener("click", function() {

    let taskName = prompt("Enter your task:");

    if (taskName != null && taskName.trim() != "") {

        let newTask = {
            name: taskName.trim(),
            completed: false
        };

        todos.push(newTask);

        saveTasks();
        displayTasks();

    }

});


// Display saved tasks when page loads
displayTasks();