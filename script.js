/* =========================================================
   GLOBAL SCRIPT – resume-advanced/js/script.js
   Clean | Professional | College Assignment Friendly
   ========================================================= */

// -----------------------
// Dark / Light Mode Toggle
// -----------------------
const themeToggle = document.getElementById("themeToggle");

if (themeToggle) {
    themeToggle.addEventListener("click", () => {
        document.body.classList.toggle("dark-mode");

        // Save preference
        const isDark = document.body.classList.contains("dark-mode");
        localStorage.setItem("theme", isDark ? "dark" : "light");

        showToast(isDark ? "Dark mode enabled" : "Light mode enabled");
    });

    // Load saved theme
    if (localStorage.getItem("theme") === "dark") {
        document.body.classList.add("dark-mode");
    }
}

// -----------------------
// Smooth Scroll for Navbar
// -----------------------
document.querySelectorAll("a[href^='#']").forEach(link => {
    link.addEventListener("click", (e) => {
        e.preventDefault();
        document.querySelector(link.getAttribute("href")).scrollIntoView({
            behavior: "smooth"
        });
    });
});

// -----------------------
// Highlight Active Section
// -----------------------
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {
    let current = "";

    sections.forEach(section => {
        const top = window.scrollY;
        const offset = section.offsetTop - 100;
        const height = section.offsetHeight;

        if (top >= offset && top < offset + height) {
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href") === `#${current}`) {
            link.classList.add("active");
        }
    });
});

// -----------------------
// Toast Notification System
// -----------------------
function showToast(message) {
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.innerText = message;

    document.body.appendChild(toast);

    setTimeout(() => {
        toast.classList.add("show");
    }, 100);

    setTimeout(() => {
        toast.classList.remove("show");
        setTimeout(() => toast.remove(), 300);
    }, 2500);
}

// -----------------------
// Biodata Form Validation
// -----------------------
const biodataForm = document.getElementById("biodataForm");

if (biodataForm) {
    biodataForm.addEventListener("submit", (e) => {
        e.preventDefault();

        const name = document.getElementById("name").value.trim();
        const dob = document.getElementById("dob").value.trim();
        const email = document.getElementById("email").value.trim();
        const phone = document.getElementById("phone").value.trim();

        if (name === "" || dob === "" || email === "" || phone === "") {
            showToast("Please fill all required fields!");
            return;
        }

        // Save to local storage
        saveBiodata();

        showToast("Biodata saved successfully!");
        biodataForm.reset();
    });
}

// -----------------------
// Save Biodata to localStorage
// -----------------------
function saveBiodata() {
    const data = {
        name: document.getElementById("name").value,
        dob: document.getElementById("dob").value,
        email: document.getElementById("email").value,
        phone: document.getElementById("phone").value,
        address: document.getElementById("address").value,
        gender: document.getElementById("gender").value,
        skills: document.getElementById("skills").value,
        hobbies: document.getElementById("hobbies").value
    };

    localStorage.setItem("biodata", JSON.stringify(data));
}

// -----------------------
// Load Biodata Automatically
// -----------------------
function loadBiodata() {
    const saved = localStorage.getItem("biodata");
    if (!saved) return;

    const data = JSON.parse(saved);

    Object.keys(data).forEach(key => {
        if (document.getElementById(key)) {
            document.getElementById(key).value = data[key];
        }
    });
}

if (biodataForm) loadBiodata();

// -----------------------
// Resume Download Button
// -----------------------
const downloadBtn = document.getElementById("downloadResume");

if (downloadBtn) {
    downloadBtn.addEventListener("click", () => {
        window.print(); // College-friendly PDF generator
        showToast("Your resume is downloading…");
    });
}

// -----------------------
// Simple Scroll Fade Animation
// -----------------------
const observers = document.querySelectorAll(".fade-in");

const fadeObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
        }
    });
});





observers.forEach(el => fadeObserver.observe(el));

window.onload = function () {

    const data = JSON.parse(localStorage.getItem("biodataInfo"));

    if (!data) {
        document.getElementById("resumeOutput").innerHTML =
            "<h2>No biodata found. Please fill biodata first.</h2>";
        return;
    }

    document.getElementById("resumeOutput").innerHTML = `
        <h1>${data.fullName}</h1>
        <p><strong>Father's Name:</strong> ${data.fatherName}</p>
        <p><strong>Date of Birth:</strong> ${data.dob}</p>
        <p><strong>Gender:</strong> ${data.gender}</p>
        <p><strong>Nationality:</strong> ${data.nationality}</p>
        <p><strong>Languages Known:</strong> ${data.languages}</p>
        <h2>Address</h2>
        <p>${data.address}</p>
    `;
};
