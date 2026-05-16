/* ========================================
   Main JavaScript — Header, Scroll, Animations
   ======================================== */

(function () {
    'use strict';

    // Header scroll effect
    const header = document.getElementById('header');
    const burger = document.getElementById('burger');
    const mobileMenu = document.getElementById('mobile-menu');
    const navLinks = document.querySelectorAll('.header__link');
    const mobileLinks = document.querySelectorAll('.mobile-menu__link');
    const sections = document.querySelectorAll('section[id]');

    let lastScroll = 0;

    function onScroll() {
        const scrollY = window.scrollY;

        if (scrollY > 50) {
            header.classList.add('header--scrolled');
        } else {
            header.classList.remove('header--scrolled');
        }

        lastScroll = scrollY;
    }

    window.addEventListener('scroll', onScroll, { passive: true });

    // Burger menu
    burger.addEventListener('click', function () {
        const isOpen = burger.classList.toggle('open');
        mobileMenu.classList.toggle('open');
        burger.setAttribute('aria-expanded', isOpen);
        mobileMenu.setAttribute('aria-hidden', !isOpen);
        document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    function closeMobileMenu() {
        burger.classList.remove('open');
        mobileMenu.classList.remove('open');
        burger.setAttribute('aria-expanded', 'false');
        mobileMenu.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    }

    mobileLinks.forEach(function (link) {
        link.addEventListener('click', closeMobileMenu);
    });

    // Active nav link on scroll (Intersection Observer)
    const navObserverOptions = {
        root: null,
        rootMargin: '-30% 0px -70% 0px',
        threshold: 0
    };

    const navObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                const id = entry.target.id;
                navLinks.forEach(function (link) {
                    link.classList.toggle('active', link.getAttribute('data-section') === id);
                });
            }
        });
    }, navObserverOptions);

    sections.forEach(function (section) {
        navObserver.observe(section);
    });

    // Scroll animations (Intersection Observer)
    const animElements = document.querySelectorAll(
        '.anim-fade-up, .anim-fade-right, .anim-fade-left, .anim-reveal-right, .anim-reveal-left'
    );

    const animObserverOptions = {
        root: null,
        rootMargin: '0px 0px -80px 0px',
        threshold: 0.1
    };

    const animObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                animObserver.unobserve(entry.target);
            }
        });
    }, animObserverOptions);

    animElements.forEach(function (el) {
        animObserver.observe(el);
    });

    // Why-us cards: SVG circle stroke animation + visible class for reviews
    const whyUsCards = document.querySelectorAll('.why-us__card');
    const reviewCards = document.querySelectorAll('.reviews__card');

    const cardObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
                entry.target.classList.add('visible');
                cardObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.2 });

    whyUsCards.forEach(function (card) { cardObserver.observe(card); });
    reviewCards.forEach(function (card) { cardObserver.observe(card); });

    // Footer fade-in
    const footerCols = document.querySelectorAll('.footer__col');
    const footerObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                footerObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.2 });

    footerCols.forEach(function (col) {
        col.style.opacity = '0';
        col.style.transform = 'translateY(20px)';
        col.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        footerObserver.observe(col);
    });

})();
