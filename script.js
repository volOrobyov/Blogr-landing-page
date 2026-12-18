// Відкриваємо / закриваємо мобільне меню по кліку на гамбургер
const burger = document.getElementById("burger");
const menuBox = document.getElementById("menu-box");

burger.addEventListener("click", function () {
  menuBox.classList.toggle("open");
});
