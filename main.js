const nav = document.querySelector(".nav");
const burger = document.querySelector(".burger");

burger.onclick = function () {
  nav.classList.toggle("nav_active");
  document.body.classList.toggle("scroll-reset");
};
