
function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, function (character) {
        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        };

        return entities[character];
    });
}


function getPercentage(completed, total) {

    if (total === 0) {
        return 0;
    }

    return Math.round((completed / total) * 100);
}


function updateCircle(circleId, percentId, percentage) {

    const circle = document.getElementById(circleId);
    const percent = document.getElementById(percentId);

    circle.style.setProperty("--progress", percentage + "%");

    percent.textContent = percentage + "%";
}


function renderTaskList(tasks, state) {

    const taskList = document.getElementById("task-list");

    if (state === "loading") {
        taskList.innerHTML =
            '<p class="state-message">Loading tasks...</p>';
        return;
    }

    if (state === "error") {
        taskList.innerHTML =
            '<p class="state-message">Unable to load tasks. Please refresh the page.</p>';
        return;
    }

    if (tasks.length === 0) {
        taskList.innerHTML =
            '<p class="state-message">No tasks available. Add your first task!</p>';
        return;
    }

    const sortedTasks = [...tasks].sort(function (a, b) {
        return Number(a.completed) - Number(b.completed);
    });

    taskList.innerHTML = sortedTasks.map(function (task) {

        return `
            <div class="item-row ${task.completed ? "completed" : ""}">

                <div class="item-content">

                    <button
                        class="complete-button ${task.completed ? "done" : ""}"
                        data-action="toggle-task"
                        data-id="${task.id}"
                        aria-label="Toggle task completion"
                    >
                        ${task.completed ? "✓" : ""}
                    </button>

                    <span class="item-title">
                        ${escapeHTML(task.title)}
                    </span>

                </div>

                <div class="item-actions">

                    <button
                        class="delete-button"
                        data-action="delete-task"
                        data-id="${task.id}"
                    >
                        Delete
                    </button>

                </div>

            </div>
        `;

    }).join("");
}


function renderSkillList(skills) {

    const skillList = document.getElementById("skill-list");

    if (skills.length === 0) {
        skillList.innerHTML =
            '<p class="state-message">No skills added yet. Start learning!</p>';
        return;
    }

    const sortedSkills = [...skills].sort(function (a, b) {
        return Number(a.learned) - Number(b.learned);
    });

    skillList.innerHTML = sortedSkills.map(function (skill) {

        return `
            <div class="item-row ${skill.learned ? "completed" : ""}">

                <div class="item-content">

                    <button
                        class="complete-button ${skill.learned ? "done" : ""}"
                        data-action="toggle-skill"
                        data-id="${skill.id}"
                        aria-label="Toggle skill completion"
                    >
                        ${skill.learned ? "✓" : ""}
                    </button>

                    <span class="item-title">
                        ${escapeHTML(skill.name)}
                    </span>

                </div>

                <button
                    class="delete-button"
                    data-action="delete-skill"
                    data-id="${skill.id}"
                >
                    Delete
                </button>

            </div>
        `;

    }).join("");
}


function renderChallengeList(challenges) {

    const challengeList = document.getElementById("challenge-list");

    if (challenges.length === 0) {
        challengeList.innerHTML =
            '<p class="state-message">No challenges yet. Create your first challenge!</p>';
        return;
    }

    const sortedChallenges = [...challenges].sort(function (a, b) {
        return Number(a.completed) - Number(b.completed);
    });

    challengeList.innerHTML = sortedChallenges.map(function (challenge) {

        return `
            <div class="item-row ${challenge.completed ? "completed" : ""}">

                <div class="item-content">

                    <button
                        class="complete-button ${challenge.completed ? "done" : ""}"
                        data-action="toggle-challenge"
                        data-id="${challenge.id}"
                        aria-label="Toggle challenge completion"
                    >
                        ${challenge.completed ? "✓" : ""}
                    </button>

                    <span class="item-title">
                        ${escapeHTML(challenge.name)}
                    </span>

                </div>

                <button
                    class="delete-button"
                    data-action="delete-challenge"
                    data-id="${challenge.id}"
                >
                    Delete
                </button>

            </div>
        `;

    }).join("");
}


function updateNavigation(taskPercent, skillPercent, challengePercent) {

    document.getElementById("task-nav-percent").textContent =
        taskPercent + "%";

    document.getElementById("skill-nav-percent").textContent =
        skillPercent + "%";

    document.getElementById("challenge-nav-percent").textContent =
        challengePercent + "%";
}


function renderApp({ tasks, skills, challenges, taskState }) {

    // DAILY TASKS

    const completedTasks = tasks.filter(function (task) {
        return task.completed;
    }).length;

    const pendingTasks = tasks.length - completedTasks;

    const taskPercent = getPercentage(completedTasks, tasks.length);

    document.getElementById("total-tasks").textContent = tasks.length;

    document.getElementById("completed-tasks").textContent =
        completedTasks;

    document.getElementById("pending-tasks").textContent =
        pendingTasks;

    document.getElementById("daily-progress-count").textContent =
        `${completedTasks} of ${tasks.length} completed`;

    document.getElementById("task-list-count").textContent =
        `${tasks.length} tasks`;

    updateCircle(
        "task-progress-circle",
        "task-progress-percent",
        taskPercent
    );

    renderTaskList(tasks, taskState);


    // SKILL LEARNING

    const learnedSkills = skills.filter(function (skill) {
        return skill.learned;
    }).length;

    const skillPercent = getPercentage(learnedSkills, skills.length);

    document.getElementById("skill-progress-count").textContent =
        `${learnedSkills} of ${skills.length} skills learned`;

    document.getElementById("skill-list-count").textContent =
        `${skills.length} skills`;

    updateCircle(
        "skill-progress-circle",
        "skill-progress-percent",
        skillPercent
    );

    renderSkillList(skills);


    // 30-DAY CHALLENGES

    const completedChallenges = challenges.filter(function (challenge) {
        return challenge.completed;
    }).length;

    const challengePercent = getPercentage(
        completedChallenges,
        challenges.length
    );

    document.getElementById("challenge-progress-count").textContent =
        `${completedChallenges} of ${challenges.length} completed`;

    document.getElementById("challenge-list-count").textContent =
        `${challenges.length} challenges`;

    updateCircle(
        "challenge-progress-circle",
        "challenge-progress-percent",
        challengePercent
    );

    renderChallengeList(challenges);


    // NAVIGATION PERCENTAGES

    updateNavigation(
        taskPercent,
        skillPercent,
        challengePercent
    );
}


export function showMessage(elementId, message, type) {

    const element = document.getElementById(elementId);

    element.textContent = message;

    element.className = "message " + type;
}


export function updateTimerDisplay(seconds) {

    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;

    const formattedTime =
        String(minutes).padStart(2, "0") +
        ":" +
        String(remainingSeconds).padStart(2, "0");

    document.getElementById("timer-display").textContent =
        formattedTime;
}


export { renderApp };
