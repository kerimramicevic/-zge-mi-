// telefonda menü düğmesine basınca menüyü aç/kapat
var menuBtn = document.getElementById("menu-btn");
var navbar = document.getElementById("navbar");

menuBtn.addEventListener("click", function () {
  navbar.classList.toggle("acik");
});
