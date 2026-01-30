// AUTH CHECK
if (location.pathname.includes("dashboard")) {
    if (!localStorage.getItem("loggedIn")) {
        window.location.href = "index.html";
    }
}

function login() {
    const user = document.getElementById("username").value;
    const pass = document.getElementById("password").value;
    const btn = document.getElementById("loginBtn");
    const error = document.getElementById("error");

    if (user === "" || pass === "") {
        error.innerText = "Please enter username & password";
        return;
    }

    btn.innerText = "Logging in...";
    btn.disabled = true;

    setTimeout(() => {
        localStorage.setItem("loggedIn", "true");
        window.location.href = "dashboard.html";
    }, 800);
}
function login() {
    const user = document.getElementById("username").value;
    const pass = document.getElementById("password").value;

    if (user && pass) {
        localStorage.setItem("loggedIn", "true");
        window.location.href = "dashboard.html";
    }
}
if (window.location.pathname.includes("dashboard.html")) {
    if (!localStorage.getItem("loggedIn")) {
        window.location.href = "login.html";
    }
}

// LOGOUT
function logout() {
    localStorage.removeItem("loggedIn");
    window.location.href = "index.html";
}

// BOOKING SYSTEM
let currentResource = "";
const timeSlots = ["9-10 AM", "10-11 AM", "11-12 PM", "2-3 PM", "3-4 PM"];

function openBooking(resource) {
    currentResource = resource;
    document.getElementById("resourceName").innerText = resource;
    document.getElementById("bookingModal").style.display = "block";
    document.getElementById("date").value = "";
    document.getElementById("slots").innerHTML = "";
}

function closeModal() {
    document.getElementById("bookingModal").style.display = "none";
}

document.getElementById("date")?.addEventListener("change", showSlots);

function showSlots() {
    const date = document.getElementById("date").value;
    const slotsDiv = document.getElementById("slots");
    slotsDiv.innerHTML = "";

    timeSlots.forEach(slot => {
        const key = `${currentResource}_${date}_${slot}`;
        const isBooked = localStorage.getItem(key);

        const div = document.createElement("div");
        div.innerText = slot;
        div.className = `slot ${isBooked ? "booked" : "available"}`;

        if (!isBooked) {
            div.onclick = () => bookSlot(key);
        }

        slotsDiv.appendChild(div);
    });
}

function bookSlot(key) {
    localStorage.setItem(key, "booked");
    alert("Booking Confirmed!");
    showSlots();
}