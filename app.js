// Import Storage Functions


import { getTasks, saveTasks } from "./storage.js";

// ================================
// Select HTML Elements
// ================================

const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const remainingCount = document.getElementById("remainingCount");

const allBtn = document.getElementById("allBtn");
const activeBtn = document.getElementById("activeBtn");
const completedBtn = document.getElementById("completedBtn");

// ================================
// Load Tasks
// ================================

let tasks = getTasks();

let filter = "all";

// ================================
// Render Tasks
// ================================

function renderTasks() {

    taskList.innerHTML = "";

    let filteredTasks = tasks;

    if (filter === "active") {

        filteredTasks = tasks.filter(task => !task.completed);

    }

    if (filter === "completed") {

        filteredTasks = tasks.filter(task => task.completed);

    }

    filteredTasks.forEach((task, index) => {

        const li = document.createElement("li");

        li.className = "task";

        if (task.completed) {

            li.classList.add("completed");

        }

        li.innerHTML = `

            <span>${task.text}</span>

            <div>

                <button class="completeBtn">✔</button>

                <button class="deleteBtn">🗑</button>

            </div>

        `;

        // Complete Task
        li.querySelector(".completeBtn").addEventListener("click", () => {

            task.completed = !task.completed;

            saveTasks(tasks);

            renderTasks();

        });

        // Delete Task
        li.querySelector(".deleteBtn").addEventListener("click", () => {

            tasks.splice(index, 1);

            saveTasks(tasks);

            renderTasks();

        });

        taskList.appendChild(li);

    });

    updateCounter();

}

// ================================
// Add Task
// ================================

addBtn.addEventListener("click", () => {

    const text = taskInput.value.trim();

    if (text === "") {

        alert("Please enter a task.");

        return;

    }

    tasks.push({

        text: text,

        completed: false

    });

    saveTasks(tasks);

    taskInput.value = "";

    renderTasks();

});

// ================================
// Remaining Counter
// ================================

function updateCounter() {

    const remaining = tasks.filter(task => !task.completed).length;

    remainingCount.textContent = remaining;

}

// ================================
// Filter Buttons
// ================================

allBtn.addEventListener("click", () => {

    filter = "all";

    renderTasks();

});

activeBtn.addEventListener("click", () => {

    filter = "active";

    renderTasks();

});

completedBtn.addEventListener("click", () => {

    filter = "completed";

    renderTasks();

});

// ================================
// Initial Load
// ================================

renderTasks();