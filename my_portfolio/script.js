
// Mobile Navigation Menu

const menu = document.getElementById("menu");
const navLinks = document.getElementById("navLinks");

menu.addEventListener("click", function () {
    navLinks.classList.toggle("active");
});

// Close menu after clicking a navigation link

const links = document.querySelectorAll(".nav-links a");

links.forEach(function (link) {
    link.addEventListener("click", function () {
        navLinks.classList.remove("active");
    });
});

// Typing Animation

const roles = [
    "Full Stack Developer",
    "Web Developer",
    "Software Developer"
];

let roleIndex = 0;
let charIndex = 0;
let deleting = false;

function typingEffect() {
    const typing = document.getElementById("typing");

    const currentRole = roles[roleIndex];

    if (!deleting) {
        typing.textContent =
            currentRole.substring(0, charIndex + 1);

        charIndex++;

        if (charIndex === currentRole.length) {
            deleting = true;
            setTimeout(typingEffect, 1200);
            return;
        }

    } else {
        typing.textContent =
            currentRole.substring(0, charIndex - 1);

        charIndex--;

        if (charIndex === 0) {
            deleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
        }
    }

    setTimeout(typingEffect, deleting ? 60 : 100);
}

typingEffect();

// Dynamic Copyright Year

document.getElementById("year").textContent =
    new Date().getFullYear();
