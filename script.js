// Create a gentle stream of floating hearts and sparkles.
const particleLayer = document.getElementById("particles");

if (particleLayer) {
  const symbols = ["♡", "♥", "✧", "·"];
  function makeParticle() {
    const particle = document.createElement("span");
    particle.className = "particle";
    particle.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    particle.style.left = `${Math.random() * 100}%`;
    particle.style.fontSize = `${10 + Math.random() * 13}px`;
    particle.style.setProperty("--duration", `${8 + Math.random() * 8}s`);
    particleLayer.appendChild(particle);
    particle.addEventListener("animationend", () => particle.remove());
  }
  for (let i = 0; i < 13; i++) {
    setTimeout(makeParticle, i * 420);
  }
  setInterval(makeParticle, 850);
}

// Reveal the forgiveness question after the bouquet has bloomed.
const questionCard = document.getElementById("questionCard");
const introNote = document.getElementById("introNote");

if (questionCard) {
  window.setTimeout(() => {
    questionCard.classList.add("visible");
    questionCard.setAttribute("aria-hidden", "false");
    if (introNote) introNote.style.opacity = "0.45";
  }, 4200);
}

// The NO button playfully escapes the pointer or touch.
const noButton = document.getElementById("noButton");
const answerArea = document.getElementById("answerArea");
const whisper = document.getElementById("whisper");

if (noButton && answerArea) {
  const playfulMessages = [
    "Are you sure? 🥺",
    "Maybe give YES a chance? ♡",
    "Oops… too quick!",
    "My heart is still hoping…",
    "One little YES? 🌷"
  ];
  let messageIndex = 0;

  function moveNoButton() {
    const area = answerArea.getBoundingClientRect();
    const button = noButton.getBoundingClientRect();
    const maxX = Math.max(0, area.width - button.width);
    const maxY = 70;
    const x = Math.random() * maxX - maxX / 2;
    const y = (Math.random() - 0.5) * maxY;
    noButton.style.position = "absolute";
    noButton.style.left = `calc(50% + ${x}px)`;
    noButton.style.top = `calc(50% + ${y}px)`;
    noButton.style.transform = "translate(-50%, -50%)";
    if (whisper) {
      whisper.textContent = playfulMessages[messageIndex % playfulMessages.length];
      messageIndex++;
    }
  }

  noButton.addEventListener("pointerenter", moveNoButton);
  noButton.addEventListener("touchstart", (event) => {
    event.preventDefault();
    moveNoButton();
  }, { passive: false });
  noButton.addEventListener("click", (event) => {
    event.preventDefault();
    moveNoButton();
  });
}

const yesButton = document.getElementById("yesButton");
if (yesButton) {
  yesButton.addEventListener("click", () => {
    yesButton.disabled = true;
    yesButton.innerHTML = "WITH LOVE ♡";
    document.body.classList.add("page-leaving");
    window.setTimeout(() => {
      window.location.href = "love.html";
    }, 550);
  });
}


// Browsers may block autoplay. Try once on load, then start on the first interaction.
const backgroundMusic = document.getElementById("backgroundMusic");
if (backgroundMusic) {
  backgroundMusic.volume = 0.45;

  const startMusic = () => {
    backgroundMusic.play().then(() => {
      document.removeEventListener("pointerdown", startMusic);
      document.removeEventListener("keydown", startMusic);
      document.removeEventListener("touchstart", startMusic);
    }).catch(() => {
      // Keep waiting for a user interaction if autoplay is blocked.
    });
  };

  startMusic();
  document.addEventListener("pointerdown", startMusic);
  document.addEventListener("keydown", startMusic);
  document.addEventListener("touchstart", startMusic, { passive: true });
}
