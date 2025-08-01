const WindowProApp = (function() {
    function init() {
        MobileMenu.init();
        Animations.init();
        
        const page = document.body.getAttribute('data-page');
        switch(page) {
            case 'home':
                BenefitsSection.init();
                break;
            case 'shop':
                ProductFilter.init();
                Testimonials.init();
                break;
            case 'about':
                TeamSection.init();
                Timeline.init();
                break;
            case 'contact':
                ContactForm.init();
                break;
        }
    }

    return { init };
})();

const MobileMenu = (function() {
    const burgerBtn = document.querySelector('.burger-btn_q8');
    const navList = document.querySelector('.nav-list_j6');
    const navLinks = document.querySelectorAll('.nav-link_s9');

    function toggleMenu() {
        burgerBtn.classList.toggle('active_w2');
        navList.classList.toggle('active_w2');
        document.body.classList.toggle('no-scroll');
    }

    function closeMenuOnLinkClick() {
        burgerBtn.classList.remove('active_w2');
        navList.classList.remove('active_w2');
        document.body.classList.remove('no-scroll');
    }

    function init() {
        if (!burgerBtn) return;
        
        burgerBtn.addEventListener('click', toggleMenu);
        navLinks.forEach(link => {
            link.addEventListener('click', closeMenuOnLinkClick);
        });
    }

    return { init };
})();

const Animations = (function() {
    function animateOnScroll() {
        const elements = document.querySelectorAll('[data-animate]');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animated');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });

        elements.forEach(el => observer.observe(el));
    }

    function initCounter(element, target, duration = 2000) {
        const start = 0;
        const increment = target / (duration / 16);
        let current = start;
        const el = document.querySelector(element);
        
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                clearInterval(timer);
                current = target;
            }
            el.textContent = Math.floor(current);
        }, 16);
    }

    function initCounters() {
        const counters = document.querySelectorAll('.counter_x8');
        counters.forEach(counter => {
            const target = parseInt(counter.getAttribute('data-target'));
            initCounter(`.counter_x8[data-target="${target}"]`, target);
        });
    }

    function init() {
        animateOnScroll();
        initCounters();
    }

    return { init };
})();

document.addEventListener('DOMContentLoaded', () => {
    const path = window.location.pathname.split('/').pop().replace('.html', '');
    document.body.setAttribute('data-page', path || 'home');
    
    WindowProApp.init();
});

document.head.appendChild(style);