/* ========================================
   Slider — Specialists Section
   ======================================== */

(function () {
    'use strict';

    var slides = document.querySelectorAll('.specialists__slide');
    var prevBtn = document.querySelector('.specialists__arrow--prev');
    var nextBtn = document.querySelector('.specialists__arrow--next');

    if (!slides.length) return;

    var currentIndex = 0;
    var isAnimating = false;

    function showSlide(index, direction) {
        if (isAnimating) return;
        isAnimating = true;

        var current = slides[currentIndex];
        var next = slides[index];

        current.classList.remove('active', 'slide-in-left', 'slide-in-right');
        current.style.display = 'none';

        next.style.display = 'grid';
        next.classList.add('active');
        next.classList.add(direction === 'next' ? 'slide-in-right' : 'slide-in-left');

        currentIndex = index;

        setTimeout(function () {
            isAnimating = false;
        }, 500);
    }

    nextBtn.addEventListener('click', function () {
        var nextIndex = (currentIndex + 1) % slides.length;
        showSlide(nextIndex, 'next');
    });

    prevBtn.addEventListener('click', function () {
        var prevIndex = (currentIndex - 1 + slides.length) % slides.length;
        showSlide(prevIndex, 'prev');
    });

    // Touch swipe support
    var track = document.querySelector('.specialists__track');
    var touchStartX = 0;
    var touchEndX = 0;

    track.addEventListener('touchstart', function (e) {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    track.addEventListener('touchend', function (e) {
        touchEndX = e.changedTouches[0].screenX;
        var diff = touchStartX - touchEndX;
        if (Math.abs(diff) > 50) {
            if (diff > 0) {
                nextBtn.click();
            } else {
                prevBtn.click();
            }
        }
    }, { passive: true });

})();
