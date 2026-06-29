/**
 * Custom Cursor Implementation
 * Creates interactive custom cursor effects
 */

export class CustomCursor {
    constructor() {
        this.cursor = document.querySelector('.cursor');
        this.cursorFollower = document.querySelector('.cursor-follower');
        this.mouseX = 0;
        this.mouseY = 0;
        this.followerX = 0;
        this.followerY = 0;
        this.isHovering = false;

        this.init();
    }

    init() {
        this.setupEventListeners();
        this.animate();
    }

    setupEventListeners() {
        document.addEventListener('mousemove', (e) => this.handleMouseMove(e));
        document.addEventListener('mouseenter', () => this.show());
        document.addEventListener('mouseleave', () => this.hide());

        // Interactive elements
        this.setupInteractiveElements();
    }

    setupInteractiveElements() {
        const interactiveElements = document.querySelectorAll(
            'a, button, .project-link, .cta-button, .social-link, .social-btn'
        );

        interactiveElements.forEach((element) => {
            element.addEventListener('mouseenter', () => this.expand());
            element.addEventListener('mouseleave', () => this.shrink());
        });
    }

    handleMouseMove(e) {
        this.mouseX = e.clientX;
        this.mouseY = e.clientY;

        // Move cursor immediately
        if (this.cursor) {
            this.cursor.style.left = this.mouseX + 'px';
            this.cursor.style.top = this.mouseY + 'px';
        }
    }

    animate() {
        // Smooth follower animation
        this.followerX += (this.mouseX - this.followerX) * 0.15;
        this.followerY += (this.mouseY - this.followerY) * 0.15;

        if (this.cursorFollower) {
            this.cursorFollower.style.left = this.followerX - 15 + 'px';
            this.cursorFollower.style.top = this.followerY - 15 + 'px';
        }

        requestAnimationFrame(() => this.animate());
    }

    show() {
        if (this.cursor) this.cursor.style.opacity = '1';
        if (this.cursorFollower) this.cursorFollower.style.opacity = '0.5';
    }

    hide() {
        if (this.cursor) this.cursor.style.opacity = '0';
        if (this.cursorFollower) this.cursorFollower.style.opacity = '0';
    }

    expand() {
        if (this.cursorFollower) {
            this.cursorFollower.style.width = '50px';
            this.cursorFollower.style.height = '50px';
            this.cursorFollower.style.opacity = '0.8';
            this.cursorFollower.style.backgroundColor = 'rgba(0, 212, 255, 0.2)';
        }
    }

    shrink() {
        if (this.cursorFollower) {
            this.cursorFollower.style.width = '30px';
            this.cursorFollower.style.height = '30px';
            this.cursorFollower.style.opacity = '0.5';
            this.cursorFollower.style.backgroundColor = 'transparent';
        }
    }
}

export default CustomCursor;