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
