document.documentElement.classList.add("js");
const toggle = document.querySelector(".nav-toggle");
const menu = document.querySelector("#nav-menu");
function closeMenu() {
  menu.classList.remove("is-open");
  toggle.setAttribute("aria-expanded", "false");
}
toggle.addEventListener("click", () => {
  const open = menu.classList.toggle("is-open");
  toggle.setAttribute("aria-expanded", String(open));
});
menu.addEventListener("click", event => {
  if (event.target.closest("a")) closeMenu();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && menu.classList.contains("is-open")) {
    closeMenu();
    toggle.focus();
  }
});
window.matchMedia("(min-width: 851px)").addEventListener("change", closeMenu);
document.querySelector("[data-year]").textContent = String(new Date().getFullYear());
