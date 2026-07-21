// ================================
// PORTFOLIO SCRIPT.JS
// ================================

// -------------------------------
// Mobile Menu
// -------------------------------

const menuBtn = document.getElementById("menu-btn");
const navbar = document.getElementById("navbar");

menuBtn.addEventListener("click", () => {
    navbar.classList.toggle("active");

    if (navbar.classList.contains("active")) {
        menuBtn.innerHTML = '<i class="fa-solid fa-xmark"></i>';
    } else {
        menuBtn.innerHTML = '<i class="fa-solid fa-bars"></i>';
    }
});

document.querySelectorAll(".navbar a").forEach(link => {

    link.addEventListener("click", () => {

        navbar.classList.remove("active");
        menuBtn.innerHTML = '<i class="fa-solid fa-bars"></i>';

    });

});

// -------------------------------
// Sticky Header
// -------------------------------

const header = document.querySelector(".header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 80) {

        header.style.padding = "15px 10%";
        header.style.boxShadow = "0 5px 20px rgba(0,0,0,.35)";

    } else {

        header.style.padding = "20px 10%";
        header.style.boxShadow = "none";

    }

});

// -------------------------------
// Active Navigation
// -------------------------------

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".navbar a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;
        const sectionHeight = section.clientHeight;

        if (pageYOffset >= sectionTop) {

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});

// -------------------------------
// Typing Animation
// -------------------------------

const typingElement = document.getElementById("typing");

const words = [

    "Data Analyst",
    "Machine Learning Engineer",
    "Software Developer",
    "Python Developer",
    "SQL Enthusiast"

];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {

    const currentWord = words[wordIndex];

    if (!deleting) {

        typingElement.textContent =
            currentWord.substring(0, charIndex + 1);

        charIndex++;

        if (charIndex === currentWord.length) {

            deleting = true;

            setTimeout(typeEffect, 1800);

            return;

        }

    } else {

        typingElement.textContent =
            currentWord.substring(0, charIndex - 1);

        charIndex--;

        if (charIndex === 0) {

            deleting = false;

            wordIndex++;

            if (wordIndex === words.length) {

                wordIndex = 0;

            }

        }

    }

    setTimeout(typeEffect, deleting ? 70 : 120);

}

typeEffect();

// -------------------------------
// Reveal Animation
// -------------------------------

const revealElements = document.querySelectorAll(

    ".skill-card,.project-card,.timeline-item,.education-card,.certificate-card,.about-info div"

);

function reveal() {

    revealElements.forEach(item => {

        const top = item.getBoundingClientRect().top;

        const windowHeight = window.innerHeight;

        if (top < windowHeight - 100) {

            item.classList.add("active");

        }

    });

}

revealElements.forEach(item => {

    item.classList.add("reveal");

});

window.addEventListener("scroll", reveal);

reveal();

// -------------------------------
// Back To Top
// -------------------------------

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {

    if (window.scrollY > 400) {

        topBtn.style.display = "block";

    } else {

        topBtn.style.display = "none";

    }

});

topBtn.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});

// -------------------------------
// Contact Form
// -------------------------------

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function (e) {

    e.preventDefault();

    alert("Thank you! Your message has been received.");

    contactForm.reset();

});

// -------------------------------
// Smooth Fade In
// -------------------------------

window.addEventListener("load", () => {

    document.body.style.opacity = "1";

});

document.body.style.opacity = "0";
document.body.style.transition = "opacity .8s ease";

// -------------------------------
// Image Hover Effect
// -------------------------------

const projectImages = document.querySelectorAll(".project-card img");

projectImages.forEach(image => {

    image.addEventListener("mouseenter", () => {

        image.style.transform = "scale(1.08)";
        image.style.transition = ".5s";

    });

    image.addEventListener("mouseleave", () => {

        image.style.transform = "scale(1)";

    });

});

// -------------------------------
// Skill Card Hover Animation
// -------------------------------

const skills = document.querySelectorAll(".skill-card");

skills.forEach(skill => {

    skill.addEventListener("mouseenter", () => {

        skill.style.transform = "translateY(-12px)";

    });

    skill.addEventListener("mouseleave", () => {

        skill.style.transform = "translateY(0px)";

    });

});

// -------------------------------
// Footer Year
// -------------------------------

const copyright = document.querySelector(".copyright");

if (copyright) {

    copyright.innerHTML =
        `© ${new Date().getFullYear()} Bhumika Khatri. All Rights Reserved.`;

}

console.log("Portfolio Loaded Successfully 🚀");