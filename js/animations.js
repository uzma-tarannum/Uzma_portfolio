/**
 * Animation Controller
 * Manages all animations and scroll effects
 */

export class AnimationController {
    constructor() {
        this.scrollElements = document.querySelectorAll('[data-aos]');
        this.init();
    }

    init() {
        this.initAOS();
        this.setupScrollTriggers();
        this.setupCounterAnimations();
    }

    initAOS() {
        if (window.AOS) {
            AOS.init({
                duration: 1000,
                once: true,
                offset: 100,
                easing: 'ease-in-out',
            });
        }
    }

    setupScrollTriggers() {
        const triggerElements = document.querySelectorAll('.project-card, .skill-category, .cert-card');

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('aos-animate');
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.1 }
        );

        triggerElements.forEach((element) => observer.observe(element));
    }

    setupCounterAnimations() {
        const counters = document.querySelectorAll('.stat-number');

        const observerOptions = {
            threshold: 0.5,
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
                    this.animateCounter(entry.target);
                    entry.target.classList.add('counted');
                }
            });
        }, observerOptions);

        counters.forEach((counter) => observer.observe(counter));
    }

    animateCounter(element) {
        const target = parseFloat(element.getAttribute('data-target'));
        const duration = 2000;
        const increment = target / (duration / 16);
        let current = 0;

        const updateCounter = () => {
            current += increment;
            if (current < target) {
                element.textContent = current.toFixed(1);
                requestAnimationFrame(updateCounter);
            } else {
                element.textContent = target;
            }
        };

        updateCounter();
    }

    // Add particle effect
    createParticles() {
        const container = document.getElementById('particleContainer');
        if (!container) return;

        const particleCount = 50;

        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            particle.style.left = Math.random() * 100 + '%';
            particle.style.top = Math.random() * 100 + '%';
            particle.style.width = Math.random() * 4 + 1 + 'px';
            particle.style.height = particle.style.width;
            particle.style.backgroundColor = `hsla(${Math.random() * 360}, 100%, 50%, ${Math.random() * 0.5})`;
            particle.style.borderRadius = '50%';
            particle.style.animation = `float ${Math.random() * 20 + 10}s linear infinite`;

            container.appendChild(particle);
        }
    }

    // Parallax effect
    setupParallax() {
        const parallaxElements = document.querySelectorAll('[data-parallax]');

        window.addEventListener('scroll', () => {
            const scrollY = window.pageYOffset;

            parallaxElements.forEach((element) => {
                const speed = element.getAttribute('data-parallax') || 0.5;
                element.style.transform = `translateY(${scrollY * speed}px)`;
            });
        });
    }
}

export default AnimationController;