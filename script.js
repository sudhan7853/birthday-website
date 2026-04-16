// Images for slideshow
let images = [
    "images/photo1.jpg",
    "images/photo2.jpg",
    "images/photo3.jpg"
];

let index = 0;

// Fixed name
const name = "Dhanuseri";

/* Start the surprise */
function startSurprise() {
    switchScreen(2);
    startSlideshow();

    // Play music
    const music = document.getElementById("bgMusic");
    if (music) {
        music.play();
    }
}

/* Switch screens */
function switchScreen(num) {
    document.querySelectorAll(".screen").forEach(screen => {
        screen.classList.remove("active");
    });

    document.getElementById("screen" + num).classList.add("active");
}

/* Auto slideshow */
function startSlideshow() {
    let photo = document.getElementById("photo");

    let interval = setInterval(() => {
        index++;

        if (index >= images.length) {
            clearInterval(interval);
            showFinalScreen();
            return;
        }

        photo.style.opacity = 0;

        setTimeout(() => {
            photo.src = images[index];
            photo.style.opacity = 1;
        }, 300);

    }, 2000);
}

/* Final screen */
function showFinalScreen() {
    switchScreen(3);

    // Set name dynamically (optional use)
    let title = document.querySelector("#screen3 h2");
    if (title) {
        title.innerText = "🎉 Happy Birthday " + name + " 🎉";
    }

    startConfetti();
}

/* Confetti animation */
function startConfetti() {
    const canvas = document.getElementById("confetti");
    const ctx = canvas.getContext("2d");

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    let pieces = [];

    for (let i = 0; i < 120; i++) {
        pieces.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            size: Math.random() * 6 + 2,
            speed: Math.random() * 3 + 2
        });
    }

    function draw() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        pieces.forEach(p => {
            ctx.fillRect(p.x, p.y, p.size, p.size);
            p.y += p.speed;

            if (p.y > canvas.height) {
                p.y = 0;
                p.x = Math.random() * canvas.width;
            }
        });

        requestAnimationFrame(draw);
    }

    draw();
}