
const music = document.getElementById("backgroundMusic");
const STORAGE_KEY = "basmati_music_time";

// Restore the saved music position
const savedTime = sessionStorage.getItem(STORAGE_KEY);

if (savedTime !== null) {
    music.currentTime = Number(savedTime);
}

// Save the current music position
music.addEventListener("timeupdate", () => {
    if (!music.paused) {
        sessionStorage.setItem(STORAGE_KEY, music.currentTime);
    }
});

// Save position before leaving the page
window.addEventListener("pagehide", () => {
    sessionStorage.setItem(STORAGE_KEY, music.currentTime);
});

// Try to start music automatically
async function startMusic() {
    try {
        await music.play();
    } catch (error) {
        console.log("Waiting for user interaction to start music.");
    }
}

startMusic();

// Start music after the first user interaction if autoplay is blocked
document.addEventListener("pointerdown", startMusic, { once: true });
document.addEventListener("keydown", startMusic, { once: true });
