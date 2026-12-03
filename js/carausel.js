// carousel promo
document.addEventListener("DOMContentLoaded", function () {

    const slides = document.querySelectorAll(".promoSlide");
    const prevBtn = document.querySelector(".promoPrev");
    const nextBtn = document.querySelector(".promoNext");

    if (!slides.length || !prevBtn || !nextBtn) return;

    let currentIndex = 0;
    let autoSlide;

    function goToSlide(index) {

        currentIndex = index;

        slides.forEach(slide => {
            slide.style.transform = `translateX(-${currentIndex * 100}%)`;
        });

    }

    function nextSlide() {
        currentIndex = (currentIndex + 1) % slides.length;
        goToSlide(currentIndex);
    }

    function prevSlide() {
        currentIndex = (currentIndex - 1 + slides.length) % slides.length;
        goToSlide(currentIndex);
    }

    function startAutoSlide() {
        autoSlide = setInterval(nextSlide, 3000);
    }

    function resetAutoSlide() {
        clearInterval(autoSlide);
        startAutoSlide();
    }

    nextBtn.addEventListener("click", () => {
        nextSlide();
        resetAutoSlide();
    });

    prevBtn.addEventListener("click", () => {
        prevSlide();
        resetAutoSlide();
    });

    goToSlide(0);
    startAutoSlide();

});