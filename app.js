const menuBtn = document.getElementById("menuBtn");
const navLinks = document.querySelector(".nav-links");


// ================= MOBILE MENU =================

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("show");

    if (navLinks.classList.contains("show")) {
        menuBtn.textContent = "✕";
    } else {
        menuBtn.textContent = "☰";
    }
});


// Menu link bosilganda yopiladi

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("show");

        menuBtn.textContent = "☰";

    });

});


// ================= ACTIVE NAV =================

const sections = document.querySelectorAll("section");
const links = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {
            current = section.getAttribute("id");
        }

    });

    links.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }

    });

});


// ================= FORM =================

const contactLinks = document.querySelectorAll(".contact-links a");

contactLinks.forEach(link => {

    link.addEventListener("click", () => {

        console.log("Contact link clicked");

    });

});
