onload = () => {
    document.body.classList.remove("container");
};

const wrapper = document.querySelector(".wrapper");
const openBtn = document.getElementById("openBtn");
const closeBtn = document.getElementById("closeBtn");
const letterDisplay = document.getElementById("letterDisplay");
const closeLetter = document.getElementById("closeLetter");

// ===== SPARKLES FUNCTION =====
function createSparkles() {
    const sparklesContainer = document.getElementById("sparklesContainer");
    const letterContent = document.querySelector(".letter-content");
    
    if (!letterContent) return;
    
    const rect = letterContent.getBoundingClientRect();
    
    for (let i = 0; i < 30; i++) {
        setTimeout(() => {
            const sparkle = document.createElement("div");
            sparkle.className = "sparkle";
            sparkle.style.left = rect.left + Math.random() * rect.width + "px";
            sparkle.style.top = rect.top + Math.random() * rect.height + "px";
            sparklesContainer.appendChild(sparkle);
            
            setTimeout(() => sparkle.remove(), 1000);
        }, i * 80);
    }
}

// ===== CONFETTI FUNCTION =====
function createConfetti() {
    const confettiContainer = document.getElementById("confettiContainer");
    const colors = ["#D43F5E", "#9b59b6", "#FFD700", "#FF69B4", "#FF1493"];
    
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement("div");
        confetti.className = "confetti";
        confetti.style.left = Math.random() * window.innerWidth + "px";
        confetti.style.top = "-10px";
        confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.animation = `confetti-fall ${2 + Math.random() * 1.5}s ease-in forwards`;
        confettiContainer.appendChild(confetti);
        
        setTimeout(() => confetti.remove(), 5000);
    }
}

// ===== CURSOR PARTICLES FUNCTION =====
function createCursorParticles(x, y) {
    const particlesContainer = document.getElementById("particlesContainer");
    const particle = document.createElement("div");
    particle.className = "particle";
    
    const angle = Math.random() * Math.PI * 2;
    const velocity = 50 + Math.random() * 100;
    const tx = Math.cos(angle) * velocity;
    const ty = Math.sin(angle) * velocity;
    
    particle.style.left = x + "px";
    particle.style.top = y + "px";
    particle.style.setProperty("--tx", tx + "px");
    particle.style.setProperty("--ty", ty + "px");
    
    // Random color (heart or petal)
    const colors = ["❤️", "💜"];
    particle.textContent = colors[Math.floor(Math.random() * colors.length)];
    particle.style.fontSize = "14px";
    
    particlesContainer.appendChild(particle);
    
    setTimeout(() => particle.remove(), 2000);
}

// ===== MOUSE TRACKING =====
document.addEventListener("mousemove", (e) => {
    if (letterDisplay.classList.contains("active") && Math.random() > 0.95) {
        createCursorParticles(e.clientX, e.clientY);
    }
});

function closeEnvelope() {
    wrapper.classList.remove("open");
    closeBtn.style.display = "none";
    openBtn.style.display = "inline-block";
    // hide/reset butterflies when envelope closes
    document.body.classList.remove('butterflies-open');
    // hide flowers
    document.body.classList.remove('flowers-open');
    // hide the letter
    letterDisplay.classList.remove('active');
}

openBtn.addEventListener("click", () => {
    wrapper.classList.add("open");
    openBtn.style.display = "none";
    closeBtn.style.display = "inline-block";
    // show butterflies when envelope opens
    document.body.classList.add('butterflies-open');
    // make flowers bloom
    document.body.classList.add('flowers-open');
    // show the letter (slower)
    setTimeout(() => {
        // create confetti together with the letter reveal
        createConfetti();
        letterDisplay.classList.add('active');
        createSparkles();
    }, 1000);
    // cats removed
});

closeBtn.addEventListener("click", closeEnvelope);
closeLetter.addEventListener("click", closeEnvelope);