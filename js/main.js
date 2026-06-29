/**
 * Main Application File
 * Initializes and manages all components
 */

import CustomCursor from './cursor.js';
import AnimationController from './animations.js';
import * as Utils from './utils.js';

class Portfolio {
    constructor() {
        this.initComponents();
        this.setupNavigation();
        this.setupFormHandling();
        this.setupInteractions();
        this.setupScrollBehavior();
        this.hideLoadingScreen();
    }

    // ============================================
    // INITIALIZATION
    // ============================================

    initComponents() {
        // Initialize cursor
        new CustomCursor();

        // Initialize animations
        const animationController = new AnimationController();
        animationController.createParticles();
        animationController.setupParallax();
    }

    hideLoadingScreen() {
        const loadingScreen = document.getElementById('loadingScreen');
        if (loadingScreen) {
            setTimeout(() => {
                loadingScreen.style.animation = 'fadeOut 0.8s ease-out forwards';
            }, 2000);
        }
    }

    // ============================================
    // NAVIGATION
    // ============================================

    setupNavigation() {
        this.setupMobileMenu();
        this.setupNavHighlight();
        this.setupNavbarScroll();
    }

    setupMobileMenu() {
        const hamburger = document.getElementById('hamburger');
        const navMenu = document.getElementById('navMenu');

        if (hamburger) {
            hamburger.addEventListener('click', () => {
                Utils.toggleClass(hamburger, 'active');
                Utils.toggleClass(navMenu, 'active');
            });
        }

        // Close menu when link clicked
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach((link) => {
            link.addEventListener('click', () => {
                Utils.removeClass(hamburger, 'active');
                Utils.removeClass(navMenu, 'active');
            });
        });
    }

    setupNavHighlight() {
        const navLinks = document.querySelectorAll('.nav-link');
        const sections = document.querySelectorAll('section');

        window.addEventListener(
            'scroll',
            Utils.throttle(() => {
                let currentSection = '';

                sections.forEach((section) => {
                    const sectionTop = section.offsetTop;
                    if (scrollY >= sectionTop - 200) {
                        currentSection = section.getAttribute('id');
                    }
                });

                navLinks.forEach((link) => {
                    Utils.removeClass(link, 'active');
                    if (link.getAttribute('data-section') === currentSection) {
                        Utils.addClass(link, 'active');
                    }
                });
            }, 100)
        );
    }

    setupNavbarScroll() {
        const navbar = document.getElementById('navbar');

        window.addEventListener(
            'scroll',
            Utils.throttle(() => {
                if (window.scrollY > 50) {
                    Utils.addClass(navbar, 'scrolled');
                } else {
                    Utils.removeClass(navbar, 'scrolled');
                }
            }, 100)
        );
    }

    // ============================================
    // FORM HANDLING
    // ============================================

    setupFormHandling() {
        const contactForm = document.getElementById('contactForm');

        if (contactForm) {
            contactForm.addEventListener('submit', (e) => this.handleFormSubmit(e));
        }
    }

    handleFormSubmit(e) {
        e.preventDefault();

        const form = e.target;
        const formData = new FormData(form);

        // Validate form
        if (!this.validateForm(form)) {
            return;
        }

        // Simulate form submission
        const submitButton = form.querySelector('button[type="submit"]');
        const originalText = submitButton.innerHTML;

        Utils.addClass(submitButton, 'loading');
        submitButton.innerHTML = ' Sending...';

        // Simulate API call
        setTimeout(() => {
            this.showFormSuccess(form);
            Utils.removeClass(submitButton, 'loading');
            submitButton.innerHTML = originalText;
            form.reset();
        }, 2000);
    }

    validateForm(form) {
        const inputs = form.querySelectorAll('.form-input, .form-textarea');
        let isValid = true;

        inputs.forEach((input) => {
            const value = input.value.trim();
            const errorElement = document.getElementById(input.id + 'Error');

            // Clear previous error
            if (errorElement) {
                Utils.removeClass(errorElement, 'active');
            }

            if (!value) {
                isValid = false;
                if (errorElement) {
                    errorElement.textContent = 'This field is required';
                    Utils.addClass(errorElement, 'active');
                }
            } else if (input.id === 'email' && !Utils.validateEmail(value)) {
                isValid = false;
                if (errorElement) {
                    errorElement.textContent = 'Please enter a valid email';
                    Utils.addClass(errorElement, 'active');
                }
            } else if (input.id === 'name' && !Utils.validateMinLength(value, 2)) {
                isValid = false;
                if (errorElement) {
                    errorElement.textContent = 'Name must be at least 2 characters';
                    Utils.addClass(errorElement, 'active');
                }
            }
        });

        return isValid;
    }

    showFormSuccess(form) {
        const notice = document.getElementById('formNotice');

        if (notice) {
            Utils.addClass(notice, 'success');
            Utils.removeClass(notice, 'error');
            notice.textContent = '✓ Message sent successfully! I Will get back to you soon.';

            setTimeout(() => {
                Utils.removeClass(notice, 'success');
            }, 5000);
        }
    }

    // ============================================
    // INTERACTIONS
    // ============================================

    setupInteractions() {
        this.setupProjectFilters();
        this.setupProjectModals();
        this.setupBackToTop();
        this.setupSkillAnimations();
    }

    setupProjectFilters() {
        const filterButtons = document.querySelectorAll('.filter-btn');
        const projectCards = document.querySelectorAll('.project-card');

        filterButtons.forEach((button) => {
            button.addEventListener('click', () => {
                // Update active button
                filterButtons.forEach((btn) => Utils.removeClass(btn, 'active'));
                Utils.addClass(button, 'active');

                const filter = button.getAttribute('data-filter');

                // Filter projects
                projectCards.forEach((card) => {
                    const cardFilters = card.getAttribute('data-filter').split(',');

                    if (filter === 'all' || cardFilters.includes(filter)) {
                        card.style.display = 'block';
                        setTimeout(() => {
                            Utils.addClass(card, 'aos-animate');
                        }, 50);
                    } else {
                        card.style.display = 'none';
                        Utils.removeClass(card, 'aos-animate');
                    }
                });
            });
        });
    }

    setupProjectModals() {
        const modal = document.getElementById('projectModal');
        const modalClose = document.getElementById('modalClose');
        const viewButtons = document.querySelectorAll('.project-view-btn');

        const projects = {
            1: {
                title: 'Semantic Search with Voice Integration',
                description: 'Advanced multimodal search engine combining FAISS-based semantic search, Whisper speech-to-text, and Gradio UI',
                image: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 300"%3E%3Cdefs%3E%3ClinearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%"%3E%3Cstop offset="0%" style="stop-color:%2300d4ff;stop-opacity:1" /%3E%3Cstop offset="100%" style="stop-color:%236a0dad;stop-opacity:1" /%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width="500" height="300" fill="url(%23grad1)"/%3E%3Ctext x="250" y="150" font-size="40" text-anchor="middle" fill="%23ffffff" font-weight="bold"%3EMultimodal Search%3C/text%3E%3C/svg%3E',
                tech: ['FAISS', 'Whisper', 'Gradio', 'Python', 'TTS', 'STT'],
                features: [
                    'Voice-enabled document search',
                    'FAISS-based semantic indexing',
                    'Real-time transcription with Whisper',
                    'Text-to-speech output',
                    'Gradio UI for easy interaction',
                ],
            },
            2: {
                title: 'Speech-to-Text RAG Tool',
                description: 'Intelligent document-based Q&A system leveraging RAG architecture',
                image: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 300"%3E%3Cdefs%3E%3ClinearGradient id="grad2" x1="0%" y1="0%" x2="100%" y2="100%"%3E%3Cstop offset="0%" style="stop-color:%2300ff88;stop-opacity:1" /%3E%3Cstop offset="100%" style="stop-color:%2300d4ff;stop-opacity:1" /%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width="500" height="300" fill="url(%23grad2)"/%3E%3Ctext x="250" y="150" font-size="40" text-anchor="middle" fill="%23ffffff" font-weight="bold"%3ERAG Q&A System%3C/text%3E%3C/svg%3E',
                tech: ['RAG', 'Python', 'Tkinter', 'NLP', 'LLM', 'Vector DB'],
                features: [
                    'Document ingestion pipeline',
                    'Vector embeddings generation',
                    'Semantic similarity matching',
                    'Multi-step RAG queries',
                    'Context-aware responses',
                ],
            },
            3: {
                title: 'Petzey 2.0 Web Application',
                description: 'Comprehensive pet care management application built with ASP.NET',
                image: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 300"%3E%3Cdefs%3E%3ClinearGradient id="grad3" x1="0%" y1="0%" x2="100%" y2="100%"%3E%3Cstop offset="0%" style="stop-color:%23ff006e;stop-opacity:1" /%3E%3Cstop offset="100%" style="stop-color:%238338ec;stop-opacity:1" /%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width="500" height="300" fill="url(%23grad3)"/%3E%3Ctext x="250" y="150" font-size="40" text-anchor="middle" fill="%23ffffff" font-weight="bold"%3EPetzey 2.0%3C/text%3E%3C/svg%3E',
                tech: ['ASP.NET', 'Angular', 'SQL Server', 'REST API', 'C#', 'TypeScript'],
                features: [
                    'Pet profile management',
                    'Appointment scheduling',
                    'Medical record tracking',
                    'Owner notifications',
                    'Responsive design',
                ],
            },
        };

        viewButtons.forEach((button) => {
            button.addEventListener('click', () => {
                const projectId = button.getAttribute('data-project');
                const project = projects[projectId];

                if (project) {
                    this.displayProjectModal(project);
                    Utils.addClass(modal, 'active');
                }
            });
        });

        if (modalClose) {
            modalClose.addEventListener('click', () => {
                Utils.removeClass(modal, 'active');
            });
        }

        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                Utils.removeClass(modal, 'active');
            }
        });
    }

    displayProjectModal(project) {
        const modalBody = document.getElementById('modalBody');

        const content = `
            
                
                ${project.title}
                ${project.description}
                
                Key Features
                
                    ${project.features.map((feature) => `${feature}`).join('')}
                
                
                Technologies Used
                
                    ${project.tech.map((tech) => `${tech}`).join('')}
                
            
        `;

        if (modalBody) {
            modalBody.innerHTML = content;
        }
    }

    setupBackToTop() {
        const backToTopBtn = document.getElementById('backToTop');

        if (backToTopBtn) {
            window.addEventListener(
                'scroll',
                Utils.throttle(() => {
                    if (window.scrollY > 300) {
                        Utils.addClass(backToTopBtn, 'visible');
                    } else {
                        Utils.removeClass(backToTopBtn, 'visible');
                    }
                }, 100)
            );

            backToTopBtn.addEventListener('click', () => {
                Utils.smoothScrollTo(document.documentElement, 0, 1000);
            });
        }
    }

    setupSkillAnimations() {
        const skillBars = document.querySelectorAll('.skill-progress');

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.style.animation = 'skillFill 1.5s ease-out forwards';
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.5 }
        );

        skillBars.forEach((bar) => observer.observe(bar));
    }

    // ============================================
    // SCROLL BEHAVIOR
    // ============================================

    setupScrollBehavior() {
        // Smooth navigation links
        document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
            anchor.addEventListener('click', (e) => {
                const href = anchor.getAttribute('href');
                if (href !== '#') {
                    e.preventDefault();
                    const target = document.querySelector(href);
                    if (target) {
                        Utils.smoothScrollTo(target, 100, 1000);
                    }
                }
            });
        });
    }
}

// Initialize Portfolio when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        new Portfolio();
    });
} else {
    new Portfolio();
}