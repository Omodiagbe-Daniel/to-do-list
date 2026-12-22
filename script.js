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
const logInDashboard = document.querySelector(".log-in-toggle");

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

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

function validateLogIn () {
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


