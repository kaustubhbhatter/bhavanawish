
const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const card = document.querySelector(".birthday-card");

function moveNoButton() {
  const cardRect = card.getBoundingClientRect();
  const btnRect = noBtn.getBoundingClientRect();

  const padding = 15;

  const maxX = card.clientWidth - btnRect.width - padding;
  const maxY = card.clientHeight - btnRect.height - padding;

  // Current position relative to the card
  const currentX = btnRect.left - cardRect.left;
  const currentY = btnRect.top - cardRect.top;

  // Small random bounce
  const distance = 110;

  let x = currentX + (Math.random() - 0.5) * distance * 2;
  let y = currentY + (Math.random() - 0.5) * distance * 2;

  // Keep button inside the card
  x = Math.max(padding, Math.min(x, maxX));
  y = Math.max(padding, Math.min(y, maxY));

  noBtn.style.position = "absolute";
  noBtn.style.left = `${x}px`;
  noBtn.style.top = `${y}px`;
  noBtn.style.margin = "0";
  noBtn.style.zIndex = "10";
}

noBtn.addEventListener("mouseenter", moveNoButton);

noBtn.addEventListener("touchstart", (event) => {
  event.preventDefault();
  moveNoButton();
});

yesBtn.addEventListener("click", () => {
  alert("Yayyyyy! 🥳❤️ The birthday surprises are waiting!");
});
