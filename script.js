gsap.registerPlugin(ScrollTrigger);

// 1. Анимация появления страницы (Убираем черную шторку)
window.addEventListener('load', () => {
    gsap.to('.page-transition', {
        yPercent: -100, // Шторка уезжает вверх
        duration: 1.2,
        ease: "power4.inOut"
    });
});

// 2. Бесшовный переход по ссылкам (Задвигаем шторку перед сменой URL)
const transitionLinks = document.querySelectorAll('.transition-link');
transitionLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault(); // Останавливаем стандартный переход
        const targetUrl = link.href;

        gsap.to('.page-transition', {
            yPercent: 0, // Шторка падает вниз
            duration: 0.8,
            ease: "power4.inOut",
            onComplete: () => {
                window.location.href = targetUrl; // Переходим на новую страницу
            }
        });
    });
});

// 3. Кастомный курсор и магнитные кнопки
const cursor = document.querySelector('.custom-cursor');
const magneticElements = document.querySelectorAll('.magnetic-btn, .nav-links a');

document.addEventListener('mousemove', (e) => {
    gsap.to(cursor, { x: e.clientX, y: e.clientY, duration: 0.1, ease: "none" });
});

magneticElements.forEach(el => {
    el.addEventListener('mouseenter', () => {
        cursor.style.width = '60px';
        cursor.style.height = '60px';
        cursor.style.backgroundColor = 'transparent';
        cursor.style.border = '1px solid var(--gold)';
    });
    el.addEventListener('mouseleave', () => {
        cursor.style.width = '15px';
        cursor.style.height = '15px';
        cursor.style.backgroundColor = 'var(--gold)';
        cursor.style.border = 'none';
        gsap.to(el, { x: 0, y: 0, duration: 0.5, ease: "elastic.out(1, 0.3)" }); // Возврат магнита
    });
    
    // Эффект притягивания к курсору
    el.addEventListener('mousemove', (e) => {
        const rect = el.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        gsap.to(el, { x: x * 0.3, y: y * 0.3, duration: 0.3, ease: "power2.out" });
    });
});

// 4. Анимации главной страницы (если элементы существуют)
if (document.querySelector('.hero-title')) {
    gsap.from('.hero-title', { y: 100, opacity: 0, duration: 1.5, delay: 0.5, ease: "power4.out" });
    gsap.from('.hero-subtitle', { y: 20, opacity: 0, duration: 1, delay: 1, ease: "power3.out" });
    
    // Параллакс фона
    gsap.to('.hero-bg', {
        yPercent: 20,
        ease: "none",
        scrollTrigger: { trigger: '.hero-section', start: 'top top', end: 'bottom top', scrub: true }
    });

    // Появление лора
    gsap.from('.lore-text', {
        y: 100, opacity: 0, duration: 1.2,
        scrollTrigger: { trigger: '.lore-section', start: 'top 60%' }
    });
    gsap.from('.lore-image-wrapper', {
        x: -50, opacity: 0, duration: 1.2,
        scrollTrigger: { trigger: '.lore-section', start: 'top 60%' }
    });
}

// 5. Горизонтальный скролл (для combat.html)
const horizontalSection = document.querySelector('.horizontal-section');
const horizontalContainer = document.querySelector('.horizontal-container');

if (horizontalSection && horizontalContainer) {
    let cards = gsap.utils.toArray('.combat-card');

    let scrollTween = gsap.to(cards, {
        xPercent: -100 * (cards.length - 1),
        ease: "none",
        scrollTrigger: {
            trigger: '.horizontal-section',
            pin: true,
            scrub: 1,
            end: () => "+=" + horizontalContainer.offsetWidth
        }
    });

    // Анимация текста внутри карточек при горизонтальной прокрутке
    cards.forEach(card => {
        gsap.from(card.querySelector('.combat-content'), {
            y: 50, opacity: 0, duration: 1,
            scrollTrigger: {
                trigger: card,
                containerAnimation: scrollTween,
                start: "left center",
                toggleActions: "play none none reverse"
            }
        });
    });
}