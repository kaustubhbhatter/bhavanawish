
const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");

function moveNoButton() {
  const rect = noBtn.getBoundingClientRect();

  const padding = 20;
  const maxX = window.innerWidth - rect.width - padding;
  const maxY = window.innerHeight - rect.height - padding;

  // Move a short distance in a random direction
  const bounceDistance = 100;

  let x = rect.left + (Math.random() - 0.5) * bounceDistance * 2;
  let y = rect.top + (Math.random() - 0.5) * bounceDistance * 2;

  x = Math.max(padding, Math.min(x, maxX));
  y = Math.max(padding, Math.min(y, maxY));

  noBtn.style.position = "fixed";
  noBtn.style.left = `${x}px`;
  noBtn.style.top = `${y}px`;
  noBtn.style.zIndex = "1000";
}

noBtn.addEventListener("mouseenter", moveNoButton);

noBtn.addEventListener("touchstart", (event) => {
  event.preventDefault();
  moveNoButton();
});

yesBtn.addEventListener("click", () => {
  alert("Yayyyyy! 🥳❤️ The birthday surprises are waiting!");
});
