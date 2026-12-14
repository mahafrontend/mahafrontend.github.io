// ===== Mobile menu =====
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");

menuBtn.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", open);
});

// Close the menu after choosing a link
nav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", false);
  });
});

// ===== Show sections when they scroll into view =====
const sections = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  sections.forEach(s => observer.observe(s));
} else {
  sections.forEach(s => s.classList.add("show"));
}

// ===== Current year in the footer =====
document.getElementById("year").textContent = new Date().getFullYear();

// ===== Hero: split the name into letters that rise one by one =====
let delay = 0.35;
document.querySelectorAll(".name .line").forEach(line => {
  const word = line.textContent;
  line.textContent = "";
  for (const letter of word) {
    const span = document.createElement("span");
    span.className = "ch";
    span.textContent = letter;
    span.style.animationDelay = delay + "s";
    delay += 0.06;
    line.appendChild(span);
  }
});

// ===== Hero: gentle parallax when the mouse moves or the page scrolls =====
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const ghost = document.querySelector(".ghost");
const hero = document.querySelector(".hero");

if (!reduceMotion && window.innerWidth > 680) {
  hero.addEventListener("mousemove", e => {
    const x = (e.clientX / window.innerWidth - 0.5) * 2;   // -1 → 1
    const y = (e.clientY / window.innerHeight - 0.5) * 2;
    ghost.style.translate = `${x * -25}px ${y * -12}px`;
  });
}

if (!reduceMotion) {
  window.addEventListener("scroll", () => {
    const s = window.scrollY;
    if (s < window.innerHeight) ghost.style.opacity = 1 - s / window.innerHeight;
  }, { passive: true });
}

// ===== About: draw the light beam from the "o" down to the spotlight =====
const look = document.querySelector(".look-stage");
const holeEl = document.querySelector(".o-hole");
const spotEl = document.querySelector(".spot-light");
const beamSvg = document.querySelector(".beam");
const beamShape = document.getElementById("beamShape");
const edgeLeft = document.querySelector(".edge-left");
const edgeRight = document.querySelector(".edge-right");

// Put a text label along the line from point a to point b
function placeOnLine(label, a, b, side) {
  const angle = Math.atan2(b.y - a.y, b.x - a.x) * 180 / Math.PI;
  const length = Math.hypot(b.x - a.x, b.y - a.y);
  const start = 0.18 * length;                      // start a little below the "o"
  const x = a.x + (b.x - a.x) * (start / length);
  const y = a.y + (b.y - a.y) * (start / length);
  const shift = -label.offsetHeight - 6; // left text inside the beam, right text outside it
  label.style.transform = `translate(${x}px, ${y}px) rotate(${angle}deg) translateY(${shift}px)`;
}

function drawBeam() {
  const box = look.getBoundingClientRect();
  const hole = holeEl.getBoundingClientRect();
  const spot = spotEl.getBoundingClientRect();

  // Top of the beam: the white hole of the "o"
  const top = { y: hole.top - box.top + hole.height * 0.5 };
  const topLeft = { x: hole.left - box.left + hole.width * 0.15, y: top.y };
  const topRight = { x: hole.right - box.left - hole.width * 0.15, y: top.y };

  // Bottom of the beam: the edges of the spotlight
  const midY = spot.top - box.top + spot.height / 2;
  const bottomLeft = { x: spot.left - box.left, y: midY };
  const bottomRight = { x: spot.right - box.left, y: midY };

  beamSvg.setAttribute("viewBox", `0 0 ${box.width} ${box.height}`);
  beamShape.setAttribute("points",
    [topLeft, topRight, bottomRight, bottomLeft].map(p => `${p.x},${p.y}`).join(" "));

    // The two edge texts are optional: skip them if they were removed from the HTML
  if (edgeLeft) placeOnLine(edgeLeft, topLeft, bottomLeft, "left");
  if (edgeRight) placeOnLine(edgeRight, topRight, bottomRight, "right");
}

if (look) {
  const beamObserver = new ResizeObserver(drawBeam);
  beamObserver.observe(look);
  window.addEventListener("load", drawBeam);
  document.fonts && document.fonts.ready.then(drawBeam);
}