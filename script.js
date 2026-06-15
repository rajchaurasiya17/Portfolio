// ==============================
// Typing Animation
// ==============================

const texts = [
    "Web Developer",
    "Python Developer",
    "Full Stack Learner",
    "Problem Solver"
];

let index = 0;
let charIndex = 0;
let currentText = "";
let isDeleting = false;

function typeEffect() {

    const typingElement = document.getElementById("typing");

    if (!typingElement) return;


    if (!isDeleting) {
        currentText = texts[index].substring(0, charIndex + 1);
        charIndex++;

    } else {
        currentText = texts[index].substring(0, charIndex - 1);
        charIndex--;
    }


    typingElement.textContent = currentText;


    let speed = isDeleting ? 80 : 150;


    if (!isDeleting && charIndex === texts[index].length) {

        speed = 1500;
        isDeleting = true;

    } else if (isDeleting && charIndex === 0) {

        isDeleting = false;
        index = (index + 1) % texts.length;

    }


    setTimeout(typeEffect, speed);
}


// Start typing effect
typeEffect();




// ==============================
// Dark / Light Mode
// ==============================

const themeBtn = document.getElementById("theme-toggle");


themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("light-mode");


    const icon = themeBtn.querySelector("i");


    if (document.body.classList.contains("light-mode")) {

        icon.classList.remove("fa-moon");
        icon.classList.add("fa-sun");

    } 
    else {

        icon.classList.remove("fa-sun");
        icon.classList.add("fa-moon");

    }

});




// ==============================
// Navbar Active Link on Scroll
// ==============================

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-links a");


window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 200;

        if (scrollY >= sectionTop) {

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




// ==============================
// Scroll Reveal Animation
// ==============================


const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

        }

    });

}, {
    threshold: 0.2
});



const elements = document.querySelectorAll(
    ".about-card, .skill, .timeline-item, .project-card, .contact-card"
);


elements.forEach(element => {

    element.classList.add("hidden");

    observer.observe(element);

});




// ==============================
// Floating Effect for Profile Image
// ==============================


const image = document.querySelector(".image-circle");


let position = 0;


function floatImage() {


    position += 0.03;


    if (image) {

        image.style.transform =
            `translateY(${Math.sin(position) * 15}px)`;

    }


    requestAnimationFrame(floatImage);

}


floatImage();




// ==============================
// Save Theme Preference
// ==============================


const savedTheme = localStorage.getItem("theme");


if (savedTheme === "light") {

    document.body.classList.add("light-mode");

}


themeBtn.addEventListener("click", () => {

    if (document.body.classList.contains("light-mode")) {

        localStorage.setItem("theme", "light");

    }

    else {

        localStorage.setItem("theme", "dark");

    }

});




// ==============================
// Welcome Message
// ==============================


window.addEventListener("load", () => {

    console.log(
        "Welcome to Raj Chaurasiya's Portfolio 🚀"
    );

});
