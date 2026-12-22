
/* =====================================
   ELEMENT REFERENCES
===================================== */

const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");

const buttonArea = document.querySelector(".button-area");

const screens = [
  document.getElementById("screen-welcome"),
  document.getElementById("screen-memories"),
  document.getElementById("screen-love"),
  document.getElementById("screen-letter"),
  document.getElementById("screen-final")
];

const progressFill = document.getElementById("progressFill");
const pageCounter = document.getElementById("pageCounter");
const confettiLayer = document.getElementById("confettiLayer");

let currentScreen = 0;


/* =====================================
   PAGE NAVIGATION
===================================== */

const pageNames = [
  "A little beginning",
  "Our memories",
  "Things I adore",
  "A letter for you",
  "Your birthday wish"
];

function showScreen(index) {

  if (index < 0 || index >= screens.length) return;

  currentScreen = index;

  screens.forEach((screen, i) => {

    screen.classList.toggle("active", i === index);

    screen.setAttribute(
      "aria-hidden",
      i === index ? "false" : "true"
    );
  });

  // Update page counter
  pageCounter.textContent = pageNames[index];

  // Update progress bar
  const progress = (index / (screens.length - 1)) * 100;

  progressFill.style.width = `${progress}%`;

  // Bring the new page into view
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

  // Celebrate when the final page appears
  if (index === 4) {
    launchConfetti();
  }
}


/* =====================================
   YES BUTTON
===================================== */

yesBtn.addEventListener("click", () => {
  showScreen(1);
});


/* =====================================
   NO BUTTON - RUN AWAY
===================================== */

function moveNoButton(event) {

  if (!buttonArea || !noBtn) return;

  const areaRect = buttonArea.getBoundingClientRect();
  const btnRect = noBtn.getBoundingClientRect();

  const padding = 6;

  const maxX = Math.max(
    padding,
    areaRect.width - btnRect.width - padding
  );

  const maxY = Math.max(
    padding,
    areaRect.height - btnRect.height - padding
  );

  // Determine the current button position
  const currentX = noBtn.style.position === "absolute"
    ? parseFloat(noBtn.style.left)
    : btnRect.left - areaRect.left;

  const currentY = noBtn.style.position === "absolute"
    ? parseFloat(noBtn.style.top)
    : btnRect.top - areaRect.top;

  const pointerX = event.clientX - areaRect.left;
  const pointerY = event.clientY - areaRect.top;

  const yesRect = yesBtn.getBoundingClientRect();

  const yesLeft = yesRect.left - areaRect.left;
  const yesRight = yesRect.right - areaRect.left;
  const yesTop = yesRect.top - areaRect.top;
  const yesBottom = yesRect.bottom - areaRect.top;

  const candidates = [];

  // Find positions far away from the cursor
  for (let i = 0; i < 60; i++) {

    const x = padding + Math.random() * (maxX - padding);
    const y = padding + Math.random() * (maxY - padding);

    const movement = Math.hypot(
      x - currentX,
      y - currentY
    );

    const distanceFromCursor = Math.hypot(
      x + btnRect.width / 2 - pointerX,
      y + btnRect.height / 2 - pointerY
    );

    // Avoid overlapping the YES button
    const overlapsYes =
      x < yesRight + 8 &&
      x + btnRect.width > yesLeft - 8 &&
      y < yesBottom + 8 &&
      y + btnRect.height > yesTop - 8;

    if (
      movement > 65 &&
      distanceFromCursor > 100 &&
      !overlapsYes
    ) {

      candidates.push({
        x,
        y,
        score: distanceFromCursor + movement * 0.4
      });
    }
  }

  // Choose one of the best escape positions
  candidates.sort((a, b) => b.score - a.score);

  let target;

  if (candidates.length > 0) {

    const choices = candidates.slice(
      0,
      Math.min(8, candidates.length)
    );

    target = choices[
      Math.floor(Math.random() * choices.length)
    ];

  } else {

    // Fallback: choose the farthest available position
    target = {
      x: Math.min(maxX, Math.max(padding, currentX > maxX / 2 ? padding : maxX)),
      y: Math.min(maxY, Math.max(padding, maxY / 2))
    };
  }

  // Position ONLY within the button area
  noBtn.style.position = "absolute";
  noBtn.style.left = `${target.x}px`;
  noBtn.style.top = `${target.y}px`;
  noBtn.style.margin = "0";
  noBtn.style.zIndex = "5";
}

// Desktop interaction
noBtn.addEventListener("pointerenter", (event) => {
  if (event.pointerType === "mouse") {
    moveNoButton(event);
  }
});

// Mobile interaction
noBtn.addEventListener("touchstart", (event) => {
  event.preventDefault();
  moveNoButton(event.touches[0]);
}, { passive: false });


/* =====================================
   MEMORY PHOTO FLIP CARDS
===================================== */

const memoryCards = document.querySelectorAll(".memory-card");

memoryCards.forEach(card => {

  card.addEventListener("click", () => {

    const flipped = card.classList.toggle("is-flipped");

    card.setAttribute(
      "aria-expanded",
      flipped ? "true" : "false"
    );
  });

});


/* =====================================
   APPRECIATION CARDS
===================================== */

const loveNotes = document.querySelectorAll(".love-note");

loveNotes.forEach(note => {

  note.addEventListener("click", () => {

    const revealed = note.classList.toggle("is-revealed");

    note.setAttribute(
      "aria-expanded",
      revealed ? "true" : "false"
    );
  });

});


/* =====================================
   NEXT / BACK BUTTONS
===================================== */

document.querySelectorAll("[data-next]").forEach(button => {

  button.addEventListener("click", () => {
    showScreen(currentScreen + 1);
  });

});

document.querySelectorAll("[data-prev]").forEach(button => {

  button.addEventListener("click", () => {
    showScreen(currentScreen - 1);
  });

});


/* =====================================
   FINAL CONFETTI CELEBRATION
===================================== */

function launchConfetti() {

  confettiLayer.innerHTML = "";

  const colors = [
    "#f3a0bc",
    "#d8a8e8",
    "#f7cead",
    "#e9b2c9",
    "#c8b2ed",
    "#ffe2a9"
  ];

  for (let i = 0; i < 65; i++) {

    const piece = document.createElement("span");

    piece.classList.add("confetti");

    if (Math.random() > 0.5) {
      piece.classList.add("circle");
    }

    piece.style.setProperty(
      "--x",
      `${Math.random() * 100}%`
    );

    piece.style.setProperty(
      "--size",
      `${5 + Math.random() * 8}px`
    );

    piece.style.setProperty(
      "--color",
      colors[Math.floor(Math.random() * colors.length)]
    );

    piece.style.setProperty(
      "--duration",
      `${3 + Math.random() * 3}s`
    );

    piece.style.setProperty(
      "--delay",
      `${Math.random() * 1.5}s`
    );

    piece.style.setProperty(
      "--rotation",
      `${Math.random() * 360}deg`
    );

    piece.style.setProperty(
      "--drift",
      `${(Math.random() - 0.5) * 250}px`
    );

    confettiLayer.appendChild(piece);
  }

  // Clean up after animation
  setTimeout(() => {
    confettiLayer.innerHTML = "";
  }, 7000);
}


/* =====================================
   REPLAY EXPERIENCE
===================================== */

document.getElementById("replayBtn").addEventListener("click", () => {

  // Reset the memory cards
  memoryCards.forEach(card => {
    card.classList.remove("is-flipped");
    card.setAttribute("aria-expanded", "false");
  });

  // Reset the appreciation cards
  loveNotes.forEach(note => {
    note.classList.remove("is-revealed");
    note.setAttribute("aria-expanded", "false");
  });

  // Reset NO button position
  noBtn.style.position = "";
  noBtn.style.left = "";
  noBtn.style.top = "";
  noBtn.style.margin = "";
  noBtn.style.zIndex = "";

  // Return to beginning
  showScreen(0);
});
