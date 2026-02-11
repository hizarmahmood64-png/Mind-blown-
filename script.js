
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const message = document.getElementById("message");
const popSound = document.getElementById("popSound");

let yesScale = 1;
let noClicks = 0;

const noMessages = [
  "are you sure?",
  "baby u sure",
  "babyyyyyy",
  "just say yes baby",
  "baby pleaseeee"
];

moveNoButton();

function moveNoButton() {
  const x = Math.random() * (window.innerWidth - 120);
  const y = Math.random() * (window.innerHeight - 60);
  noBtn.style.left = `${x}px`;
  noBtn.style.top = `${y}px`;
}

noBtn.addEventListener("click", () => {
  popSound.play();
  yesScale += 0.25;
  yesBtn.style.transform = `scale(${yesScale})`;
  message.textContent = noMessages[noClicks % noMessages.length];
  noClicks++;
  moveNoButton();
  spawnHeart();
});

yesBtn.addEventListener("click", () => {
  popSound.play();
  document.body.innerHTML = `
    <h1>💖 YES!!! 💖</h1>
    <p style="font-size: 1.8em; color: #d1005d; padding: 20px;">
      i love u so much wifey, I’ll love you forever no matter what
    </p>
  `;
  setInterval(spawnHeart, 300);
});

function spawnHeart() {
  const heart = document.createElement("div");
  heart.className = "heart";
  heart.textContent = "💖";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = 20 + Math.random() * 20 + "px";
  document.body.appendChild(heart);

  setTimeout(() => heart.remove(), 6000);
}
