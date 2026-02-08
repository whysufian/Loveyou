const sections = document.querySelectorAll(".section");
let current = 0;

function nextSection() {
  sections[current].classList.remove("active");
  current++;
  if (current < sections.length) {
    sections[current].classList.add("active");
  }
}

function acceptProposal() {
  const message = document.getElementById("final-message");
  message.classList.add("show");
}

/* Floating roses generation */
const container = document.querySelector(".floating-roses");

for (let i = 0; i < 14; i++) {
  const rose = document.createElement("div");
  rose.classList.add("floating-rose");
  rose.textContent = "🌹";

  rose.style.left = Math.random() * 100 + "vw";
  rose.style.fontSize = 1 + Math.random() * 1.5 + "rem";
  rose.style.animationDuration = 10 + Math.random() * 12 + "s";
  rose.style.animationDelay = Math.random() * 5 + "s";

  container.appendChild(rose);
}
