// Replace this with your permanent Discord server invite before publishing.
const DISCORD_INVITE = "https://discord.gg/W3mNpHhGv7";
const discordLink = document.getElementById("discord-link");
if (discordLink) discordLink.href = DISCORD_INVITE;
document.getElementById("year").textContent = new Date().getFullYear();
const menu = document.querySelector(".menu");
const links = document.querySelector(".links");
if (menu && links) menu.addEventListener("click", () => {
  const open = links.classList.toggle("open");
  menu.setAttribute("aria-expanded", String(open));
});
if (links && menu) links.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
  links.classList.remove("open"); menu.setAttribute("aria-expanded", "false");
}));