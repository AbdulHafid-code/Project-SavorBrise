
const navbar = document.querySelector(".navbarSection");
const hamburger = document.querySelector("#hamburger");
const closeMenu = document.querySelector("#closeMenu");
const menu = document.querySelector("#menu");

// ============================ efek scroll =================================== 
window.addEventListener("scroll", function () {

    if (window.scrollY > 50) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }

});

// ================================ buka sidebar =============================
hamburger.addEventListener("click", function () {
    menu.classList.add("active");
    navbar.classList.add("menu-open");
    hamburger.setAttribute("aria-expanded", "true");
});

// tutup sidebar
closeMenu.addEventListener("click", function () {
    menu.classList.remove("active");
    navbar.classList.remove("menu-open");
    hamburger.setAttribute("aria-expanded", "false");
});
