// const toggleBtn = document.getElementById("menu-toggle");
// const navLinks = document.querySelector(".nav-links");
// const buttons = document.querySelector(".buttons");

// toggleBtn.addEventListener("click", () => {
//   navLinks.classList.toggle("show");
//   buttons.classList.toggle("show");
// });

const toggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");

toggle.addEventListener("click", () => {
  navMenu.classList.toggle("active");
});
