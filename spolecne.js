const menuTlacitko = document.querySelector("#menu-tlacitko")
const menuPolozky = document.querySelector("#menu-polozky")
const menuTlacitkoIkonka = document.querySelector("#menu-tlacitko-ikonka")

menuTlacitko.addEventListener("click", () => {
  menuPolozky.classList.toggle("show");
  menuTlacitkoIkonka.classList.toggle("fa-bars");
  menuTlacitkoIkonka.classList.toggle("fa-xmark");
});