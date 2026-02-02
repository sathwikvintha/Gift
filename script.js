const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const message = document.getElementById("message");
const container = document.querySelector(".container");

const messages = [
  "Are you absolutely sure? 🥺",
  "Think about all the good times... 💭",
  "My heart is breaking... 💔",
  "Really? You're gonna do this? 😭",
  "This seems rigged... 😳",
  "Give me a chance! 🙏",
  "I promise I'll make you happy! 😊",
  "Okay now you're just being mean 😏",
];

const noMessages = [
  "No 💔",
  "Wait... 😳",
  "Hold on! 😰",
  "Nope 🙅",
  "Not happening ❌",
  "Maybe? 🤔",
  "Reconsider? 😢",
  "Please? 🥺",
];

let msgIndex = 0;
let noIndex = 0;
let yesSize = 20;
let moveCount = 0;

// Add sparkle effect to Yes button
function createSparkle() {
  const sparkle = document.createElement("div");
  sparkle.innerHTML = "✨";
  sparkle.style.position = "absolute";
  sparkle.style.left = Math.random() * 100 + "%";
  sparkle.style.top = Math.random() * 100 + "%";
  sparkle.style.fontSize = "20px";
  sparkle.style.animation = "sparkle 1s ease-out forwards";
  sparkle.style.pointerEvents = "none";

  container.appendChild(sparkle);
  setTimeout(() => sparkle.remove(), 1000);
}

// Add CSS for sparkle animation dynamically
const style = document.createElement("style");
style.textContent = `
  @keyframes sparkle {
    0% {
      opacity: 1;
      transform: scale(0) rotate(0deg);
    }
    100% {
      opacity: 0;
      transform: scale(1.5) rotate(180deg);
    }
  }
`;
document.head.appendChild(style);

// No button hover effect
noBtn.addEventListener("mouseover", () => {
  const buttonsDiv = document.querySelector(".buttons");
  const rect = buttonsDiv.getBoundingClientRect();

  // Calculate random position within bounds
  const maxX = rect.width - noBtn.offsetWidth;
  const maxY = rect.height - noBtn.offsetHeight;

  const x = Math.random() * maxX;
  const y = Math.random() * maxY;

  noBtn.style.left = `${x}px`;
  noBtn.style.top = `${y}px`;

  // Update message
  message.textContent = messages[msgIndex];
  message.style.color = "#ff4d6d";
  message.style.fontWeight = "600";
  msgIndex = (msgIndex + 1) % messages.length;

  // Update no button text
  noBtn.textContent = noMessages[noIndex];
  noIndex = (noIndex + 1) % noMessages.length;

  // Grow yes button
  moveCount++;
  if (moveCount % 2 === 0) {
    yesSize += 3;
    yesBtn.style.fontSize = `${yesSize}px`;
    yesBtn.style.padding = `${18 + moveCount}px ${40 + moveCount * 2}px`;

    // Add sparkles every few moves
    if (moveCount % 3 === 0) {
      createSparkle();
    }
  }
});

// No button click (mobile fallback)
noBtn.addEventListener("click", () => {
  // Shake animation
  container.style.animation = "shake 0.5s ease-in-out";
  setTimeout(() => {
    container.style.animation = "";
  }, 500);

  message.textContent =
    "Nice try! 😏 The 'No' button is out of service today 💔";
  message.style.color = "#ff4d6d";
  message.style.fontWeight = "600";
});

// Add shake animation
const shakeStyle = document.createElement("style");
shakeStyle.textContent = `
  @keyframes shake {
    0%, 100% { transform: translateX(0); }
    10%, 30%, 50%, 70%, 90% { transform: translateX(-10px); }
    20%, 40%, 60%, 80% { transform: translateX(10px); }
  }
`;
document.head.appendChild(shakeStyle);

// Yes button click
yesBtn.addEventListener("click", () => {
  // Haptic feedback for mobile
  if (navigator.vibrate) {
    navigator.vibrate([100, 50, 100, 50, 200]);
  }

  // Celebration effect
  for (let i = 0; i < 15; i++) {
    setTimeout(() => {
      createSparkle();
    }, i * 50);
  }

  // Smooth transition
  container.style.transform = "scale(1.1)";
  container.style.opacity = "0";

  setTimeout(() => {
    window.location.href = "yes.html";
  }, 400);
});
