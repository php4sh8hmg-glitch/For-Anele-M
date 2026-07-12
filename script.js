/* ==========================================
   TO MY FOREVER ❤️
   script.js
========================================== */

// ===============================
// LOADER
// ===============================

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    setTimeout(() => {

        loader.style.opacity = "0";
        loader.style.visibility = "hidden";

    }, 2000);

});

// ===============================
// MUSIC PLAYER
// ===============================

const music = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");

let playing = false;

musicBtn.addEventListener("click", () => {

    if (!playing) {

        music.play();

        musicBtn.innerHTML =
            '<i class="fas fa-pause"></i>';

        playing = true;

    } else {

        music.pause();

        musicBtn.innerHTML =
            '<i class="fas fa-play"></i>';

        playing = false;

    }

});

// ===============================
// RELATIONSHIP TIMER
// ===============================

const startDate = new Date("March 25, 2021 00:00:00");

function updateTimer() {

    const now = new Date();

    let diff = now - startDate;

    const seconds = Math.floor(diff / 1000);

    const years = Math.floor(seconds / (365.25 * 24 * 60 * 60));

    const months = Math.floor(
        (seconds % (365.25 * 24 * 60 * 60)) /
        (30.44 * 24 * 60 * 60)
    );

    const days = Math.floor(
        (seconds % (30.44 * 24 * 60 * 60)) /
        (24 * 60 * 60)
    );

    const hours = Math.floor(
        (seconds % (24 * 60 * 60)) / 3600
    );

    const minutes = Math.floor(
        (seconds % 3600) / 60
    );

    const secs = Math.floor(
        seconds % 60
    );

    document.getElementById("years").textContent = years;
    document.getElementById("months").textContent = months;
    document.getElementById("days").textContent = days;
    document.getElementById("hours").textContent = hours;
    document.getElementById("minutes").textContent = minutes;
    document.getElementById("seconds").textContent = secs;

}

updateTimer();

setInterval(updateTimer, 1000);

// ===============================
// OPEN LETTER
// ===============================

const openLetter =
    document.getElementById("openLetter");

const letterSection =
    document.getElementById("letter-section");

openLetter.addEventListener("click", () => {

    letterSection.scrollIntoView({

        behavior: "smooth"

    });

});
// ===============================
// PHOTO GALLERY LIGHTBOX
// ===============================

const galleryImages = document.querySelectorAll(".gallery-item img");
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const closeLightbox = document.getElementById("closeLightbox");

galleryImages.forEach((image) => {

    image.addEventListener("click", () => {

        lightbox.style.display = "flex";
        lightboxImage.src = image.src;

    });

});

closeLightbox.addEventListener("click", () => {

    lightbox.style.display = "none";

});

lightbox.addEventListener("click", (e) => {

    if (e.target === lightbox) {

        lightbox.style.display = "none";

    }

});

// ===============================
// HIDDEN HEART MESSAGE
// ===============================

const heartButton = document.getElementById("heartButton");
const hiddenMessage = document.getElementById("hiddenMessage");

heartButton.addEventListener("click", () => {

    hiddenMessage.style.display = "block";

    hiddenMessage.scrollIntoView({

        behavior: "smooth"

    });

});

// ===============================
// SIMPLE FADE-IN ON SCROLL
// ===============================

const sections = document.querySelectorAll("section");

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0px)";

        }

    });

}, {

    threshold: 0.15

});

sections.forEach(section => {

    section.style.opacity = "0";
    section.style.transform = "translateY(50px)";
    section.style.transition = "all .8s ease";

    observer.observe(section);

});