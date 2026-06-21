// Typing effect for Introduction
const introText = "Hi, I'm Ashish Kumar | B.Tech CSE Student | Learning C++, DSA & Web Development";
let index = 0;

function typeEffect() {
    if (index < introText.length) {
        document.getElementById("typing").innerHTML += introText.charAt(index);
        index++;
        setTimeout(typeEffect, 80);
    }
}

typeEffect();


// Highlight active navigation link when clicked
const navLinks = document.querySelectorAll("nav a");

navLinks.forEach(link => {
    link.addEventListener("click", function () {
        navLinks.forEach(nav => nav.classList.remove("active"));
        this.classList.add("active");
    });
});


// Smooth alert for contact section
const contactSection = document.getElementById("Contacts");

contactSection.addEventListener("mouseenter", function () {
    console.log("You are viewing contact details!");
});


// Button click example (if you add a button later)
function showMessage() {
    alert("Thanks for visiting my portfolio!");
}