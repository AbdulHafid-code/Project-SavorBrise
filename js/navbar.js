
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


document.addEventListener("DOMContentLoaded", function () {

    const cards = document.querySelectorAll(".operasionalSection .card");

    // Mengambil hari saat ini
    const hariIni = new Date().getDay();

    // Urutan hari pada HTML (Senin - Minggu)
    const urutanHari = [1, 2, 3, 4, 5, 6, 0];

    cards.forEach((card, index) => {

        if (urutanHari[index] === hariIni) {
            card.classList.add("active");
        } else {
            card.classList.remove("active");
        }

    });

});


// ============================ Back To Top ============================

const backToTop = document.querySelector("#backToTop");

if (backToTop) {

    // Tampilkan tombol ketika scroll ke bawah
    window.addEventListener("scroll", function () {

        if (window.scrollY > 300) {
            backToTop.classList.add("show");
        } else {
            backToTop.classList.remove("show");
        }

    });

    // Kembali ke atas
    backToTop.addEventListener("click", function () {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}