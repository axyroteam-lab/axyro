// Основные данные сайта. Здесь позже можно заменить название, игроков и ссылку на форму.
const SITE_CONFIG = {
  teamName: "AXYRO",
  applicationFormUrl: "https://docs.google.com/forms/d/e/1FAIpQLScAr3U4SjlLw9qKSd6b6Xu-vriFJB-b_RHq1pMWZ8lm8mKa1w/viewform?usp=publish-editor",
  players: [
    { nick: "PLAYER 01", role: "IGL", bio: "Здесь будет краткое описание капитана и его игрового подхода." },
    { nick: "PLAYER 02", role: "ENTRY FRAGGER", bio: "Здесь будет краткое описание игрока и его роли в команде." },
    { nick: "PLAYER 03", role: "AWPer", bio: "Здесь будет краткое описание игрока и его роли в команде." },
    { nick: "PLAYER 04", role: "RIFLER", bio: "Здесь будет краткое описание игрока и его роли в команде." },
    { nick: "PLAYER 05", role: "LURKER", bio: "Здесь будет краткое описание игрока и его роли в команде." }
  ]
};

const pages = [...document.querySelectorAll(".page")];
const navLinks = [...document.querySelectorAll("[data-tab]")];
const navigation = document.getElementById("navigation");
const menuToggle = document.getElementById("menuToggle");
const dialog = document.getElementById("playerDialog");

document.querySelectorAll("[data-team-name]").forEach(el => el.textContent = SITE_CONFIG.teamName);
document.title = `${SITE_CONFIG.teamName} — Counter-Strike 2`;
document.getElementById("year").textContent = new Date().getFullYear();

const applyLink = document.getElementById("applyLink");
if (SITE_CONFIG.applicationFormUrl) {
  applyLink.href = SITE_CONFIG.applicationFormUrl;
} else {
  applyLink.addEventListener("click", event => {
    event.preventDefault();
    alert("Сначала добавь ссылку на Google Form в файле script.js.");
  });
}

function showPage(pageId) {
  pages.forEach(page => page.classList.toggle("active", page.id === pageId));
  navLinks.forEach(link => link.classList.toggle("active", link.dataset.tab === pageId));
  navigation.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

navLinks.forEach(link => link.addEventListener("click", () => showPage(link.dataset.tab)));
document.querySelectorAll("[data-go]").forEach(button => button.addEventListener("click", () => showPage(button.dataset.go)));

menuToggle.addEventListener("click", () => {
  const isOpen = navigation.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

const rosterGrid = document.getElementById("rosterGrid");
SITE_CONFIG.players.forEach((player, index) => {
  const card = document.createElement("button");
  card.className = "player-card";
  card.type = "button";
  card.innerHTML = `
    <span class="player-number">PLAYER / ${(index + 1).toString().padStart(2, "0")}</span>
    <span class="player-avatar">${String(index + 1).padStart(2, "0")}</span>
    <h3></h3>
    <span class="role-pill"></span>
    <span class="card-more" aria-hidden="true">↗</span>
  `;
  card.querySelector("h3").textContent = player.nick;
  card.querySelector(".role-pill").textContent = player.role;
  card.addEventListener("click", () => {
    document.getElementById("dialogNumber").textContent = (index + 1).toString().padStart(2, "0");
    document.getElementById("dialogNick").textContent = player.nick;
    document.getElementById("dialogRole").textContent = player.role;
    document.getElementById("dialogBio").textContent = player.bio;
    dialog.showModal();
  });
  rosterGrid.appendChild(card);
});

function closePlayerDialog() {
  if (!dialog.open || dialog.classList.contains("is-closing")) return;
  dialog.classList.add("is-closing");
  dialog.addEventListener("animationend", event => {
    if (event.target === dialog && event.animationName === "profile-exit") {
      dialog.classList.remove("is-closing");
      dialog.close();
    }
  }, { once: true });
}

document.getElementById("dialogClose").addEventListener("click", closePlayerDialog);
dialog.addEventListener("click", event => {
  if (event.target === dialog) closePlayerDialog();
});
dialog.addEventListener("cancel", event => {
  event.preventDefault();
  closePlayerDialog();
});
