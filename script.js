const DISCORD_INVITE = "https://discord.gg/W3mNpHhGv7";
const discordLink = document.getElementById("discord-link");
if (discordLink) discordLink.href = DISCORD_INVITE;

const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

const menu = document.querySelector(".menu");
const links = document.querySelector(".links");
if (menu && links) {
  menu.addEventListener("click", () => {
    const open = links.classList.toggle("open");
    menu.setAttribute("aria-expanded", String(open));
  });
  links.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    links.classList.remove("open");
    menu.setAttribute("aria-expanded", "false");
  }));
}

const themeToggle = document.querySelector(".theme-toggle");
const themeIcon = document.querySelector(".theme-icon");
const savedTheme = localStorage.getItem("ao-theme");
if (savedTheme === "light") document.body.classList.add("light-theme");
function updateThemeControl() {
  const light = document.body.classList.contains("light-theme");
  if (themeIcon) themeIcon.textContent = light ? "☾" : "☼";
  if (themeToggle) themeToggle.setAttribute("aria-label", light ? "Switch to dark theme" : "Switch to light theme");
}
updateThemeControl();
if (themeToggle) themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light-theme");
  localStorage.setItem("ao-theme", document.body.classList.contains("light-theme") ? "light" : "dark");
  updateThemeControl();
});

const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach(item => observer.observe(item));
} else {
  revealItems.forEach(item => item.classList.add("is-visible"));
}
