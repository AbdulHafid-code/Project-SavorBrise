// carousel promo
document.addEventListener("DOMContentLoaded", function () {

    // Mengambil elemen gambar dan tombol navigasi
    const slides = document.querySelectorAll(".promoSlide");
    const prevBtn = document.querySelector(".promoPrev");
    const nextBtn = document.querySelector(".promoNext");

    // Menyimpan posisi gambar dan interval otomatis
    let currentIndex = 0;
    let autoSlide;

    // Mengatur posisi gambar berdasarkan indeks
    function goToSlide(index) {
        currentIndex = index;
        slides.forEach(slide => {
            slide.style.transform = `translateX(-${currentIndex * 100}%)`;
        });
    }

    // Berpindah ke gambar berikutnya
    function nextSlide() {
        currentIndex = (currentIndex + 1) % slides.length;
        goToSlide(currentIndex);
    }

    // Berpindah ke gambar sebelumnya
    function prevSlide() {
        currentIndex = (currentIndex - 1 + slides.length) % slides.length;
        goToSlide(currentIndex);
    }

    // Menjalankan perpindahan gambar otomatis setiap 3 detik
    function startAutoSlide() {
        autoSlide = setInterval(nextSlide, 3000);
    }

    // Mengatur ulang waktu perpindahan otomatis, jadi ketika next/pref btn di klik maka startAutoslide untuk detiknya akan dimulai lagi dari 1 detik
    function resetAutoSlide() {
        clearInterval(autoSlide);
        startAutoSlide();
    }

    // Event klik tombol berikutnya
    nextBtn.addEventListener("click", () => {
        nextSlide();
        resetAutoSlide();
    });

    // Event klik tombol sebelumnya
    prevBtn.addEventListener("click", () => {
        prevSlide();
        resetAutoSlide();
    });

    // Menampilkan gambar pertama dan menjalankan carousel otomatis
    goToSlide(0);
    startAutoSlide();

});