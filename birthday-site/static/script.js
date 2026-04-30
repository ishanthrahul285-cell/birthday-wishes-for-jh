let count = 30;

const startScreen = document.getElementById("startScreen");
const container = document.querySelector(".container");

const countdown = document.getElementById("countdown");
const mainText = document.getElementById("mainText");
const subText = document.getElementById("subText");
const cake = document.getElementById("cake");

const leftVideo = document.getElementById("leftVideo");
const rightVideo = document.getElementById("rightVideo");

const music = document.getElementById("music");

// Start
startScreen.addEventListener("click", () => {
    startScreen.style.display = "none";
    container.style.display = "block";

    music.play().catch(() => {});
    startCountdown();
});

// Countdown
function startCountdown() {
    let interval = setInterval(() => {
        count--;
        countdown.innerText = count;

        if (count <= 0) {
            clearInterval(interval);

            countdown.style.display = "none";

            mainText.style.opacity = 1;
            subText.style.opacity = 1;

            cake.style.opacity = 1;
            cake.style.transform = "scale(1)";

            leftVideo.style.opacity = 1;
            rightVideo.style.opacity = 1;

            leftVideo.play();
            rightVideo.play();

            startPetals();
            startSlideshow();
        }
    }, 1000);
}

// 🌸 Petals
function startPetals() {
    setInterval(() => {
        let p = document.createElement("div");
        p.className = "petal";
        p.style.left = Math.random() * window.innerWidth + "px";
        p.style.animationDuration = (3 + Math.random() * 5) + "s";

        document.body.appendChild(p);
        setTimeout(() => p.remove(), 8000);
    }, 200);
}

// 📸 FIXED SLIDESHOW
function startSlideshow() {
    let slides = document.querySelectorAll(".slideshow img");
    let i = 0;

    document.querySelector(".slideshow").style.display = "block";

    // show first
    slides[i].style.opacity = 1;
    slides[i].style.transform = "scale(1)";

    setInterval(() => {

        slides[i].style.opacity = 0;
        slides[i].style.transform = "scale(0.9)";

        i = (i + 1) % slides.length;

        slides[i].style.opacity = 1;
        slides[i].style.transform = "scale(1)";

    }, 2500);
}