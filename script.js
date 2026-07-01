/* ==========================================
   HOPEBRIDGE FOUNDATION
   script.js
========================================== */

// ===========================
// AOS Initialization
// ===========================
AOS.init({
    duration: 1000,
    once: true
});

// ===========================
// Scroll To Top Button
// ===========================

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

// ===========================
// Navbar Background Effect
// ===========================

const navbar = document.querySelector(".custom-navbar");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        navbar.style.background = "rgba(15,23,42,.95)";
        navbar.style.boxShadow = "0 8px 20px rgba(0,0,0,.2)";

    } else {

        navbar.style.background = "rgba(15,23,42,.85)";
        navbar.style.boxShadow = "none";

    }

});

// ===========================
// Counter Animation
// ===========================

const counters = document.querySelectorAll(".counter");

const animateCounter = (counter) => {

    const target = Number(counter.innerText);

    let count = 0;

    const increment = target / 120;

    const update = () => {

        count += increment;

        if (count < target) {

            counter.innerText = Math.floor(count);

            requestAnimationFrame(update);

        } else {

            counter.innerText = target.toLocaleString() + "+";

        }

    };

    update();

};

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            animateCounter(entry.target);

            observer.unobserve(entry.target);

        }

    });

}, {

    threshold: 0.5

});

counters.forEach(counter => {

    observer.observe(counter);

});

// ===========================
// Smooth Navigation
// ===========================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function(e) {

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {

            e.preventDefault();

            target.scrollIntoView({

                behavior: "smooth"

            });

        }

    });

});

// ===========================
// Gallery Hover Effect
// ===========================

const galleryImages = document.querySelectorAll(".gallery-img");

galleryImages.forEach(image => {

    image.addEventListener("mouseenter", () => {

        image.style.transform = "scale(1.05)";

    });

    image.addEventListener("mouseleave", () => {

        image.style.transform = "scale(1)";

    });

});

// ===========================
// Button Ripple Effect
// ===========================

document.querySelectorAll(".btn").forEach(button => {

    button.addEventListener("mouseenter", () => {

        button.style.transition = ".3s";

    });

});