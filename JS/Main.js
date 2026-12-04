
import { getInitialTasks } from "./api.js";

import {
    renderApp,
    showMessage,
    updateTimerDisplay
} from "./ui.js";


// ==============================
// 1. APPLICATION DATA
// ==============================

let tasks = [];

let skills = [
    { id: 101, name: "HTML & CSS", learned: true },
    { id: 102, name: "JavaScript", learned: false },
    { id: 103, name: "Data Structures", learned: false },
    { id: 104, name: "Problem Solving", learned: false }
];

let challenges = [
    { id: 201, name: "30 Days of Coding", completed: false },
    { id: 202, name: "30 Days of Reading", completed: false },
    { id: 203, name: "30 Days of Drawing", completed: false }
];

let taskState = "loading";


// ==============================
// 2. DATE
// ==============================

const dateElement = document.getElementById("current-date");

const today = new Date();

dateElement.textContent = today.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric"
});


// ==============================
// 3. RENDER APPLICATION
// ==============================

function updateApp() {

    renderApp({
        tasks: tasks,
        skills: skills,
        challenges: challenges,
        taskState: taskState
    });

}


// ==============================
// 4. LOAD API TASKS
// ==============================

async function loadTasks() {

    taskState = "loading";

    updateApp();

    try {

        tasks = await getInitialTasks();

        taskState = "loaded";

    } catch (error) {

        console.error(error);

        taskState = "error";

    }

    updateApp();

}

loadTasks();


// ==============================
// 5. ADD NEW TASK
// ==============================

const taskForm = document.getElementById("task-form");

taskForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const taskInput = document.getElementById("task-input");

    const title = taskInput.value.trim();

    if (title === "") {

        showMessage(
            "task-message",
            "Please enter a task name.",
            "error"
        );

        return;
    }

    const newTask = {
        id: Date.now(),
        title: title,
        completed: false
    };

    tasks.push(newTask);

    taskState = "loaded";

    taskForm.reset();

    showMessage(
        "task-message",
        "Task added successfully!",
        "success"
    );

    updateApp();

});


// ==============================
// 6. TASK COMPLETE / DELETE
// ==============================

const taskList = document.getElementById("task-list");

taskList.addEventListener("click", function (event) {

    const button = event.target.closest("button[data-action]");

    if (!button) {
        return;
    }

    const id = button.dataset.id;

    const action = button.dataset.action;

    if (action === "toggle-task") {

        tasks = tasks.map(function (task) {

            if (String(task.id) === id) {

                return {
                    ...task,
                    completed: !task.completed
                };

            }

            return task;

        });

    }


    if (action === "delete-task") {

        tasks = tasks.filter(function (task) {

            return String(task.id) !== id;

        });

    }

    taskState = "loaded";

    updateApp();

});


// ==============================
// 7. ADD NEW SKILL
// ==============================

const skillForm = document.getElementById("skill-form");

skillForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const skillInput = document.getElementById("skill-input");

    const name = skillInput.value.trim();

    if (name === "") {

        showMessage(
            "skill-message",
            "Please enter a skill name.",
            "error"
        );

        return;
    }

    const newSkill = {
        id: Date.now(),
        name: name,
        learned: false
    };

    skills.push(newSkill);

    skillForm.reset();

    showMessage(
        "skill-message",
        "New skill added successfully!",
        "success"
    );

    updateApp();

});


// ==============================
// 8. SKILL COMPLETE / DELETE
// ==============================

const skillList = document.getElementById("skill-list");

skillList.addEventListener("click", function (event) {

    const button = event.target.closest("button[data-action]");

    if (!button) {
        return;
    }

    const id = button.dataset.id;

    const action = button.dataset.action;

    if (action === "toggle-skill") {

        skills = skills.map(function (skill) {

            if (String(skill.id) === id) {

                return {
                    ...skill,
                    learned: !skill.learned
                };

            }

            return skill;

        });

    }


    if (action === "delete-skill") {

        skills = skills.filter(function (skill) {

            return String(skill.id) !== id;

        });

    }

    updateApp();

});


// ==============================
// 9. ADD NEW CHALLENGE
// ==============================

const challengeForm = document.getElementById("challenge-form");

challengeForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const challengeInput =
        document.getElementById("challenge-input");

    const name = challengeInput.value.trim();

    if (name === "") {

        showMessage(
            "challenge-message",
            "Please enter a challenge name.",
            "error"
        );

        return;
    }

    const newChallenge = {
        id: Date.now(),
        name: name,
        completed: false
    };

    challenges.push(newChallenge);

    challengeForm.reset();

    showMessage(
        "challenge-message",
        "New challenge added successfully!",
        "success"
    );

    updateApp();

});


// ==============================
// 10. CHALLENGE COMPLETE / DELETE
// ==============================

const challengeList = document.getElementById("challenge-list");

challengeList.addEventListener("click", function (event) {

    const button = event.target.closest("button[data-action]");

    if (!button) {
        return;
    }

    const id = button.dataset.id;

    const action = button.dataset.action;

    if (action === "toggle-challenge") {

        challenges = challenges.map(function (challenge) {

            if (String(challenge.id) === id) {

                return {
                    ...challenge,
                    completed: !challenge.completed
                };

            }

            return challenge;

        });

    }


    if (action === "delete-challenge") {

        challenges = challenges.filter(function (challenge) {

            return String(challenge.id) !== id;

        });

    }

    updateApp();

});


// ==============================
// 11. FOCUS TIMER
// ==============================

let timerSeconds = 25 * 60;

let timerInterval = null;

const startTimer = document.getElementById("start-timer");

const pauseTimer = document.getElementById("pause-timer");

const resetTimer = document.getElementById("reset-timer");


// Start Timer

startTimer.addEventListener("click", function () {

    if (timerInterval !== null || timerSeconds === 0) {
        return;
    }

    timerInterval = setInterval(function () {

        timerSeconds--;

        updateTimerDisplay(timerSeconds);

        if (timerSeconds <= 0) {

            clearInterval(timerInterval);

            timerInterval = null;

        }

    }, 1000);

});


// Pause Timer

pauseTimer.addEventListener("click", function () {

    clearInterval(timerInterval);

    timerInterval = null;

});


// Reset Timer

resetTimer.addEventListener("click", function () {

    clearInterval(timerInterval);

    timerInterval = null;

    timerSeconds = 25 * 60;

    updateTimerDisplay(timerSeconds);

});


// Initial Timer Display

updateTimerDisplay(timerSeconds);


// ==============================
// 12. NAVIGATION ACTIVE STATE
// ==============================

const navLinks = document.querySelectorAll(".nav-link");

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.forEach(function (item) {

            item.classList.remove("active");

        });

        link.classList.add("active");

    });

});
