// Mensajes disponibles para las burbujas aleatorias
const messages = [
    "Vamos por unos tacos 😋🤤🌮",
    "Te quiero ♥️🫂💛",
    "Me haces sonreir incluso en los dias pesados 😁✨",
    "Chica de ojos Lindos 👁️😍",
    "Tu me haces sentir bien 🍀☺️",
    "Me gusta tu voz 🗣️🫦😍",
    "Seras mi mayor preocupacion 🤔",
    "Esa voz me intimida pero tambien me aloka 😵‍💫🫦",
    "Gracias por estar en mi vida 🙏♥️",
    "Siempre estaré aquí para ti 🕊️🫂",
    "My blood 🩸♥️",
    "Juntos por siempre 🤝🫂",
    "Tu sonrisa me ilumina 😊",
    "Miau miau miau (Me gustas) ♥️♥️♥️",
    "Mi deseo no es incomodarte y es lo ultimo que deseo🥺",
    "Si tu amor es real, entonces soy tuyo para siempre 💌"
];

// Elemento que contiene las burbujas flotantes
const bubblesContainer = document.getElementById("bubbles-text");
const experience = document.getElementById("experience");
const welcomeScreen = document.getElementById("welcome-screen");
const welcomeForm = document.getElementById("welcome-form");
const musica = document.getElementById("musica");
const musicNotice = document.getElementById("music-notice");
let noticeTimeout;

// Ubica una burbuja aleatoriamente dentro del espacio visible disponible
function positionBubble(bubble) {
    const maxLeft = Math.max(0, bubblesContainer.clientWidth - bubble.offsetWidth);
    const maxTop = Math.max(0, bubblesContainer.clientHeight - bubble.offsetHeight);

    bubble.style.left = `${Math.random() * maxLeft}px`;
    bubble.style.top = `${Math.random() * maxTop}px`;
}

// Crea una burbuja, conserva su animación y la elimina después de ocho segundos
function createTextBubble() {
    const bubble = document.createElement("div");
    bubble.className = "text-bubble";
    bubble.textContent = messages[Math.floor(Math.random() * messages.length)];
    bubblesContainer.appendChild(bubble);
    positionBubble(bubble);

    window.setTimeout(() => {
        bubble.remove();
    }, 8000);
}

// Reacomoda las burbujas que siguen visibles al cambiar el tamaño de pantalla
window.addEventListener("resize", () => {
    bubblesContainer.querySelectorAll(".text-bubble").forEach(positionBubble);
});

// Muestra un aviso temporal durante cinco segundos
function showMusicNotice(message) {
    musicNotice.textContent = message;
    musicNotice.classList.add("is-visible");
    musicNotice.setAttribute("aria-hidden", "false");

    window.clearTimeout(noticeTimeout);
    noticeTimeout = window.setTimeout(() => {
        musicNotice.classList.remove("is-visible");
        musicNotice.setAttribute("aria-hidden", "true");
        musicNotice.textContent = "";
    }, 5000);
}

// Abre la página y activa la aparición original de las burbujas
function acceptWelcome() {
    if (welcomeScreen.hidden) {
        return;
    }

    welcomeScreen.hidden = true;
    experience.hidden = false;
    experience.setAttribute("aria-hidden", "false");
    experience.querySelector(".message").focus();
    showMusicNotice("Haz doble click para escuchar el fondo");
    createTextBubble();
    window.setInterval(createTextBubble, 500);
}

welcomeForm.addEventListener("submit", (event) => {
    event.preventDefault();
    acceptWelcome();
});

// Pausa o continúa la canción según su estado actual
async function toggleMusic() {
    if (!musica.paused) {
        musica.pause();
        showMusicNotice("Música en pausa");
        return;
    }

    try {
        await musica.play();
        showMusicNotice("La música continúa");
    } catch (error) {
        showMusicNotice("No se pudo reproducir la canción. Comprueba el archivo Love Mochine.mp3.");
        console.error("No se pudo reproducir la canción:", error);
    }
}

// El doble clic en la experiencia activa pausa o continúa la música
experience.addEventListener("dblclick", (event) => {
    event.preventDefault();
    toggleMusic();
});

// Informa temporalmente si el archivo de audio no se puede cargar
musica.addEventListener("error", () => {
    showMusicNotice("No se pudo cargar Love Mochine.mp3.");
});
