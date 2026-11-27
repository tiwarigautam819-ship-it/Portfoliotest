// MOBILE MENU

const menu = document.getElementById("menu");
const nav = document.getElementById("nav");

if (menu && nav) {

    menu.addEventListener("click", () => {

        nav.classList.toggle("active");

        menu.textContent =
            nav.classList.contains("active") ? "✕" : "☰";

    });

    document.querySelectorAll("#nav a").forEach(link => {

        link.addEventListener("click", () => {

            nav.classList.remove("active");
            menu.textContent = "☰";

        });

    });

}


// TYPING ANIMATION

const words = [
    "Web Developer",
    "Singer",
    "Writer",
    "Content Creator",
    "Video Editor"
];

let word = 0;
let letter = 0;
let deleting = false;

function typingEffect() {

    const element = document.getElementById("typing");

    if (!element) return;

    const current = words[word];

    element.textContent = current.substring(0, letter);

    if (!deleting) {

        letter++;

        if (letter > current.length) {

            deleting = true;
            setTimeout(typingEffect, 1200);
            return;

        }

    } else {

        letter--;

        if (letter < 0) {

            letter = 0;
            deleting = false;
            word = (word + 1) % words.length;

        }

    }

    setTimeout(typingEffect, deleting ? 60 : 110);

}


// Start Typing

typingEffect();


// CONTACT FORM - WHATSAPP

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const message = document.getElementById("message").value.trim();

        if (!message) {
            alert("Please write a message!");
            return;
        }

        const phone = "918955932061";

        const url =
            "https://wa.me/" + phone +
            "?text=" + encodeURIComponent(message);

        window.location.href = url;

    });

}