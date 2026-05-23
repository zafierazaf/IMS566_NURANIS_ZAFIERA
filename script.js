/* =========================
   LOGIN AUTHENTICATION
========================= */

const loginForm =
document.getElementById("loginForm");

if(loginForm){

    loginForm.addEventListener(
    "submit",

    function(e){

        e.preventDefault();

        const username =
        document
        .getElementById("username")
        .value
        .trim();

        const password =
        document
        .getElementById("password")
        .value
        .trim();

        const errorMsg =
        document.getElementById("errorMsg");

        const validUsername = "admin";
        const validPassword = "1234";

        if(
            username === validUsername &&
            password === validPassword
        ){

            alert("Login Successful!");
            window.location.href = "dashboard.html";

        } else {

            if(errorMsg){
                errorMsg.innerHTML =
                "Invalid username or password.";
            }

        }

    }

    );

}


/* =========================
   VANTA BACKGROUND
========================= */

if(document.getElementById("vanta-bg")){

    VANTA.NET({

        el: "#vanta-bg",

        mouseControls: true,
        touchControls: true,
        gyroControls: false,

        minHeight: 200.00,
        minWidth: 200.00,

        scale: 1.00,
        scaleMobile: 1.00,

        backgroundColor: 0xffeff5,
        color: 0xff4f9a,

        points: 10.00,
        maxDistance: 20.00,
        spacing: 18.00

    });

}


/* =========================
   DARK MODE
========================= */

const themeToggle =
document.getElementById("themeToggle");

/* LOAD SAVED THEME */

if(localStorage.getItem("theme") === "dark"){

    document.body.classList.add("dark-mode");

    if(themeToggle){
        themeToggle.innerHTML =
        '<i class="bi bi-sun-fill"></i>';
    }

}

if(themeToggle){

    themeToggle.addEventListener("click", function(){

        document.body.classList.toggle("dark-mode");

        if(document.body.classList.contains("dark-mode")){

            localStorage.setItem("theme", "dark");
            themeToggle.innerHTML =
            '<i class="bi bi-sun-fill"></i>';

        } else {

            localStorage.setItem("theme", "light");
            themeToggle.innerHTML =
            '<i class="bi bi-moon-fill"></i>';

        }

    });

}


/* =========================
   CHART 1
========================= */

const taskChart =
document.getElementById("taskChart");

if(taskChart){

    new Chart(taskChart, {

        type: "bar",

        data: {

            labels: ["Mon","Tue","Wed","Thu","Fri"],

            datasets: [{

                label: "Tasks Completed",

                data: [3,5,4,6,7],

                backgroundColor: [
                    "#ff6384",
                    "#36a2eb",
                    "#ffce56",
                    "#4bc0c0",
                    "#9966ff"
                ],

                borderRadius: 15

            }]

        },

        options: {

            responsive: true,

            plugins: {
                legend: { display: false }
            },

            scales: {
                y: { beginAtZero: true }
            }

        }

    });

}


/* =========================
   CHART 2
========================= */

const progressChart =
document.getElementById("progressChart");

if(progressChart){

    new Chart(progressChart, {

        type: "doughnut",

        data: {

            labels: ["Completed","Pending","Remaining"],

            datasets: [{

                data: [50,30,20],

                backgroundColor: [
                    "#ff6384",
                    "#36a2eb",
                    "#ffce56"
                ],

                hoverOffset: 15

            }]

        },

        options: {

            responsive: true,

            plugins: {
                legend: { position: "bottom" }
            }

        }

    });

}