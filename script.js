
        // Menu mobile
        const mobileMenuBtn = document.getElementById('mobileMenuBtn');
        const mainNav = document.getElementById('mainNav');
        const authButtons = document.querySelector('.auth-buttons');
        
        mobileMenuBtn.addEventListener('click', () => {
            mainNav.classList.toggle('active');
            authButtons.classList.toggle('active');
            
            const icon = mobileMenuBtn.querySelector('i');
            if (icon.classList.contains('fa-bars')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
        
        // Fechar menu ao clicar em um link
        document.querySelectorAll('nav a').forEach(link => {
            link.addEventListener('click', () => {
                mainNav.classList.remove('active');
                authButtons.classList.remove('active');
                mobileMenuBtn.querySelector('i').classList.remove('fa-times');
                mobileMenuBtn.querySelector('i').classList.add('fa-bars');
            });
        });

        /* ===== SMOOTH SCROLL ÚNICO ===== */
function easeInOutCubic(t) {
    return t < 0.5
        ? 4 * t * t * t
        : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function smoothScrollTo(target, duration = 1400) {
    const header = document.querySelector('header');
    const headerHeight = header ? header.offsetHeight : 0;

    const startY = window.pageYOffset;
    const targetY =
        target.getBoundingClientRect().top +
        window.pageYOffset -
        headerHeight;

    const distance = targetY - startY;
    let startTime = null;

    function step(currentTime) {
        if (!startTime) startTime = currentTime;
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = easeInOutCubic(progress);

        window.scrollTo(0, startY + distance * eased);

        if (progress < 1) requestAnimationFrame(step);
    }

    requestAnimationFrame(step);
}

document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', function (e) {
        const target = document.querySelector(this.getAttribute('href'));
        if (!target) return;
        e.preventDefault();
        smoothScrollTo(target, 1500);
    });
});



document.addEventListener('DOMContentLoaded', () => {
    const products = [
        {
            title: 'Expresso curto',
            price: 'R$ 8,90',
            desc: 'Nosso clássico expresso, preparado com grãos selecionados da Colômbia e torra média para um sabor equilibrado.',
            img: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80'
        },
        {
            title: 'Expresso longo',
            price: 'R$ 12,90',
            desc: 'Uma combinação perfeita de expresso, leite vaporizado e uma generosa camada de espuma, finalizado com canela.',
            img: 'https://images.unsplash.com/photo-1561047029-3000c68339ca?ixlib=rb-4.0.3&auto=format&fit=crop&w=687&q=80'
        },
        {
            title: 'Capuccino Gelado',
            price: 'R$ 14,90',
            desc: 'Nosso expresso resfriado servido com gelo, leite e um toque de xarope de baunilha. Refrescante e encorpado.',
            img: 'https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?ixlib=rb-4.0.3&auto=format&fit=crop&w=687&q=80'
        }
    ];

    let current = 0;

    const imgEl = document.getElementById('pc-image');
    const titleEl = document.getElementById('pc-title');
    const priceEl = document.getElementById('pc-price');
    const descEl = document.getElementById('pc-desc');
    const nextBtn = document.getElementById('nextProduct');

    function showProduct(i) {
        const p = products[i];
        // animação simples de fade
        const parent = imgEl.closest('.product-carousel');
        parent.style.opacity = 0.3;
        setTimeout(() => {
            imgEl.src = p.img;
            imgEl.alt = p.title;
            titleEl.textContent = p.title;
            priceEl.textContent = p.price;
            descEl.textContent = p.desc;
            parent.style.opacity = 1;
        }, 160);
    }

    nextBtn.addEventListener('click', () => {
        current = (current + 1) % products.length;
        showProduct(current);
    });

    // inicializa
    showProduct(current);

    // ===== Header slider (autoplay + controles) =====
    const headerSlider = document.getElementById('headerSlider');
    if (headerSlider) {
        const slides = Array.from(headerSlider.querySelectorAll('.slide'));
        const prev = document.getElementById('headerPrev');
        const next = document.getElementById('headerNext');
        const indicatorsEl = document.getElementById('headerIndicators');
        let hIndex = 0;
        let hTimer = null;

        function createIndicators() {
            slides.forEach((_, i) => {
                const btn = document.createElement('button');
                if (i === 0) btn.classList.add('active');
                btn.addEventListener('click', () => { goToSlide(i); resetTimer(); });
                indicatorsEl.appendChild(btn);
            });
        }

        function updateSlides() {
            slides.forEach((s, i) => {
                s.classList.toggle('active', i === hIndex);
                s.setAttribute('aria-hidden', i === hIndex ? 'false' : 'true');
            });
            const inds = Array.from(indicatorsEl.children);
            inds.forEach((b, i) => b.classList.toggle('active', i === hIndex));
        }

        function goToSlide(i) {
            hIndex = (i + slides.length) % slides.length;
            updateSlides();
        }

        function nextSlide() { goToSlide(hIndex + 1); }
        function prevSlide() { goToSlide(hIndex - 1); }

        function startTimer() {
            hTimer = setInterval(nextSlide, 4000);
        }

        function resetTimer() {
            clearInterval(hTimer);
            startTimer();
        }

        createIndicators();
        updateSlides();
        startTimer();

        next.addEventListener('click', () => { nextSlide(); resetTimer(); });
        prev.addEventListener('click', () => { prevSlide(); resetTimer(); });

        headerSlider.addEventListener('mouseenter', () => clearInterval(hTimer));
        headerSlider.addEventListener('mouseleave', () => startTimer());
    }
});


        const slides = document.querySelectorAll('.hero-slide');
let currentSlide = 0;

setInterval(() => {
    slides[currentSlide].classList.remove('active');
    currentSlide = (currentSlide + 1) % slides.length;
    slides[currentSlide].classList.add('active');
}, 4000);
