const homePage = document.querySelector(".home-page");
const logInPageBtn = document.querySelectorAll(".log-in-page-btn");
const getStartedPageBtn = document.querySelectorAll(".get-started-page-btn");
const getStartedPage = document.getElementById("get-started-page");
const logInPage = document.getElementById("log-in-page");
const homePageBtn = document.querySelectorAll(".logo");
const password = document.querySelectorAll(".password");
const logInBtn = document.getElementById("log-in-details");
const fullname = document.querySelectorAll(".full-name");
const email = document.querySelectorAll(".email");
const dashboardBody = document.getElementById("main-dashboard-body");
const logInDashboard = document.querySelector(".log-in-toggle");
const addNewTaskBtn = document.querySelector(".add-new-task-button");
const rootStyles = getComputedStyle(document.documentElement);

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

let taskMax = 100;
let taskMin = 0;
let taskCountMin = 0;
let selectedPriority = "";
let taskTitle = "";
let priorityText = "";

const taskStorage = [];

function validateGetStarted () {
    const name = fullname[0].value.trim();
    const emailAddress = email[0].value.trim();
    const passwd = password[0].value.trim();
    if (name === "") {
        alert("Enter your full name");
        return;
    }

    if (passwd.length < 12) {
        alert("Password must not be less than 12 characters");
        return;
    }

    if (!emailRegex.test(emailAddress)) {
        alert("invalid email address");
        return;
    }

    // logInDashboard.classList.remove("hidden");
    
}

function validateLogIn (event) {
    event.preventDefault();
    const emailAddress = email[1].value.trim();
    const passwd = password[1].value.trim();

    if (passwd.length < 12) {
        alert("Password must not be less than 12 characters");
        return;
    }

    if (!emailRegex.test(emailAddress)) {
        alert("invalid email address");
        return;
    }

    logInPage.classList.add("hidden");
    logInDashboard.classList.remove("hidden");

    
}


function updateProgress() {
    let progress = dashboardBody.querySelector(".progress");

    if (!progress) {
        progress = document.createElement("div");
        progress.classList.add("progress");

        const taskProgress = document.createElement("div");
        taskProgress.classList.add("task-progress");

        const taskRemaining = document.createElement("div");
        taskRemaining.classList.add("task-remaining");

        const progressPercentage = document.createElement("progress");
        progressPercentage.max = 100;

        const undoneTaskCount = document.createElement("progress");

        const taskProgressText = document.createElement("p");
        const taskRemainingText = document.createElement("p");

        taskProgress.append(taskProgressText, progressPercentage);
        taskRemaining.append(taskRemainingText, undoneTaskCount);

        progress.append(taskRemaining, taskProgress);
        dashboardBody.append(progress);
    }

    const pendingTasks = taskStorage.filter(
        task => task.remarks === "pending"
    );

    const completedTasks = taskStorage.filter(
        task => task.remarks === "completed"
    );

    const percentage = taskStorage.length === 0
        ? 0
        : (completedTasks.length / taskStorage.length) * 100;

    const progressBar = progress.querySelector(".task-progress progress");
    const progressText = progress.querySelector(".task-progress p");

    const remainingBar = progress.querySelector(".task-remaining progress");
    const remainingText = progress.querySelector(".task-remaining p");

    progressBar.value = percentage;
    progressText.textContent = `${Math.round(percentage)}% completed`;

    remainingBar.max = Math.max(taskStorage.length, 1);
    remainingBar.value = pendingTasks.length;

    remainingText.textContent =
        `${pendingTasks.length} ${pendingTasks.length === 1 ? "task" : "tasks"} remaining`;
}

function createTaskCard(task) {
    const newTaskContainer = document.createElement("div");
    newTaskContainer.id = "new-task-card"
    const newTask = document.createElement("div");
    newTask.id = "new-task";
    const newTaskText = document.createElement("div");
    const check = document.createElement("input");
    check.type = "checkbox";
    check.id = "checkbox-" + task.id;
    check.addEventListener("change", () => {
        task.remarks = check.checked ? "completed" : "pending";

        localStorage.setItem("tasks", JSON.stringify(taskStorage));

        updateProgress();
    });
    const taskNewTitle = document.createElement("p");
    taskNewTitle.textContent = task.title;
    const taskCompletionDate = document.createElement("p");
    taskCompletionDate.textContent = task.date;
    const priorityNewText = document.createElement("div");
    priorityNewText.textContent = task.priority.toUpperCase().trim();
    if (priorityNewText.textContent === "HIGH" ) {
        Object.assign(priorityNewText.style, {
            backgroundColor: "darkblue",
            padding: "4px",
            textAlign: "center",
            color: "white",
            borderRadius: "4px"
        })
    }
    else if (priorityNewText.textContent === "MEDIUM") {
        Object.assign(priorityNewText.style, {
            backgroundColor: "blue",
            padding: "4px",
            textAlign: "center",
            borderRadius: "4px",
            color: "white"
        })
    }
    else {
        Object.assign(priorityNewText.style, {
            backgroundColor: "lightblue",
            padding: "4px",
            textAlign: "center",
            borderRadius: "4px",
            color: "white"
        })
    }
    const more = document.createElement("div");
    const moreIcon = document.createElement("img");
    moreIcon.src = "./icon.svg";
    Object.assign(moreIcon.style, {
        width: "30px",
        height: "30px",
        cursor: "pointer"
    })
    const textAndMore = document.createElement("div");
    textAndMore.id = "text-and-more";
    more.append(moreIcon);
    newTaskText.append(priorityNewText, taskCompletionDate);
    textAndMore.append(newTaskText, more)
    newTask.append(check,taskNewTitle);
    newTaskContainer.append(newTask, textAndMore);
    dashboardBody.append(newTaskContainer);
}

function addTask() {
    const modal = document.createElement("dialog");
    modal.setAttribute("id", "add-task");
    const form = document.createElement("form");
    const titleLabel = document.createElement("label");
    titleLabel.textContent = "Task Title";
    titleLabel.setAttribute("for", "task-title");
    const titleInput = document.createElement("input");
    titleInput.id = "task-title";
    titleInput.type = "text";
    titleInput.placeholder = "Enter task";
    titleInput.required = true;
    const descriptionlabel = document.createElement("label");
    descriptionlabel.for = "task-description";
    descriptionlabel.textContent = "Task Description/Notes"; 
    const textArea = document.createElement("textarea");
    Object.assign(textArea, {
        name: "task-description",
        placeholder: "Describe task...",
        id: "task-description",
        rows: 4,
        maxLength: 300,
        required: true
    });
    const priorityDateFlex = document.createElement("div");
    priorityDateFlex.id = "priority-flex";
    const priority = document.createElement("div");
    priority.id = "priority";
    const highPriority = document.createElement("div");
    highPriority.textContent = "High";
    const mediumPriority = document.createElement("div");
    mediumPriority.textContent = "Medium";
    const lowPriority = document.createElement("div");
    lowPriority.textContent = "Low"
    priority.append(highPriority, mediumPriority, lowPriority);
    
    const taskDate = document.createElement("input");
    Object.assign(taskDate, {
        type: "date",
        name: "task-date",
        id: "task-date",
        required: true
    });

    priorityDateFlex.append(priority, taskDate);
    const saveTaskBtn = document.createElement("button");
    Object.assign(saveTaskBtn, {
        type: "submit"
    });
    saveTaskBtn.textContent = "Save Task";
    form.append(titleLabel, titleInput, descriptionlabel, textArea, priorityDateFlex, saveTaskBtn);
    modal.append(form);
    dashboardBody.append(modal);
    modal.showModal();

    document.getElementById("priority").querySelectorAll("div").forEach(priority => {
        priority.addEventListener("click", (event) => {
            event.preventDefault();
            
            document.getElementById("priority").querySelectorAll("div").forEach(item => {
                item.style.backgroundColor = "";
                item.style.color = "";
            })

            Object.assign(priority.style, {
                backgroundColor: rootStyles.getPropertyValue("--primary").trim(),
                color: rootStyles.getPropertyValue("--bg-page").trim()
            })
            selectedPriority = priority.textContent;
        })
    })

    form.addEventListener("submit", (event) => {
        event.preventDefault();
        const taskObj = {
            id: crypto.randomUUID(),
            title: titleInput.value.trim(),
            remarks: "pending",
            description: textArea.value.trim(),
            date: taskDate.value, 
            priority: selectedPriority
        }
        taskStorage.push(taskObj);
        localStorage.setItem("tasks", JSON.stringify(taskStorage));
        modal.close();
        modal.remove();
        updateProgress();
        createTaskCard(taskObj);

    })
}
getStartedPageBtn.forEach(btn => {
    btn.addEventListener("click", () => {
        homePage.classList.add("hidden");
        getStartedPage.classList.remove("hidden");
        logInPage.classList.add("hidden");
    })
})

logInPageBtn.forEach(btn => {
    btn.addEventListener("click", () => {
        homePage.classList.add("hidden");
        logInPage.classList.remove("hidden");
        getStartedPage.classList.add("hidden");
    })
})

homePageBtn.forEach(btn => {
    btn.addEventListener("click", () => {
        homePage.classList.remove("hidden");
        logInPage.classList.add("hidden");
        getStartedPage.classList.add("hidden");
        logInDashboard.classList.add("hidden");
        
    })
})

logInBtn.addEventListener("submit", validateLogIn);

console.log("Add button:", addNewTaskBtn);
console.log("Dashboard:", dashboardBody);

addNewTaskBtn.addEventListener("click", () => {
    addTask();
});

// addNewTaskBtn.addEventListener("click", addTask);

