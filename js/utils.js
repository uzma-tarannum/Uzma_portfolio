/**
 * Utility Functions
 * Common helper functions used throughout the application
 */

// ============================================
// DOM UTILITIES
// ============================================

/**
 * Query selector with error handling
 */
export const querySelector = (selector) => {
    const element = document.querySelector(selector);
    if (!element) {
        console.warn(`Element with selector "${selector}" not found`);
    }
    return element;
};

/**
 * Query all elements
 */
export const querySelectorAll = (selector) => {
    return document.querySelectorAll(selector);
};

/**
 * Add class to element
 */
export const addClass = (element, className) => {
    if (element) {
        element.classList.add(className);
    }
};

/**
 * Remove class from element
 */
export const removeClass = (element, className) => {
    if (element) {
        element.classList.remove(className);
    }
};

/**
 * Toggle class on element
 */
export const toggleClass = (element, className) => {
    if (element) {
        element.classList.toggle(className);
    }
};

/**
 * Check if element has class
 */
export const hasClass = (element, className) => {
    return element && element.classList.contains(className);
};

/**
 * Set multiple attributes on element
 */
export const setAttributes = (element, attributes) => {
    if (element) {
        Object.keys(attributes).forEach((key) => {
            element.setAttribute(key, attributes[key]);
        });
    }
};

/**
 * Create element with attributes and content
 */
export const createElement = (tag, attributes = {}, content = '') => {
    const element = document.createElement(tag);
    setAttributes(element, attributes);
    if (content) {
        element.innerHTML = content;
    }
    return element;
};

// ============================================
// ANIMATION UTILITIES
// ============================================

/**
 * Debounce function
 */
export const debounce = (func, delay) => {
    let timeoutId;
    return function (...args) {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => func.apply(this, args), delay);
    };
};

/**
 * Throttle function
 */
export const throttle = (func, limit) => {
    let inThrottle;
    return function (...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => (inThrottle = false), limit);
        }
    };
};

/**
 * Request animation frame wrapper
 */
export const requestAnimFrame = (callback) => {
    return window.requestAnimationFrame(callback);
};

/**
 * Cancel animation frame
 */
export const cancelAnimFrame = (id) => {
    window.cancelAnimationFrame(id);
};

// ============================================
// SCROLL UTILITIES
// ============================================

/**
 * Smooth scroll to element
 */
export const smoothScrollTo = (element, offset = 0, duration = 1000) => {
    if (!element) return;

    const targetPosition = element.getBoundingClientRect().top + window.pageYOffset - offset;
    const startPosition = window.pageYOffset;
    const distance = targetPosition - startPosition;
    let start = null;

    const animation = (currentTime) => {
        if (start === null) start = currentTime;
        const timeElapsed = currentTime - start;
        const run = ease(timeElapsed, startPosition, distance, duration);
        window.scrollTo(0, run);
        if (timeElapsed < duration) requestAnimationFrame(animation);
    };

    const ease = (t, b, c, d) => {
        t /= d / 2;
        if (t < 1) return (c / 2) * t * t + b;
        t--;
        return (-c / 2) * (t * (t - 2) - 1) + b;
    };

    requestAnimationFrame(animation);
};

/**
 * Get scroll position
 */
export const getScrollPosition = () => {
    return {
        x: window.pageXOffset || document.documentElement.scrollLeft,
        y: window.pageYOffset || document.documentElement.scrollTop,
    };
};

/**
 * Check if element is in viewport
 */
export const isInViewport = (element) => {
    const rect = element.getBoundingClientRect();
    return (
        rect.top <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.bottom >= 0 &&
        rect.left <= (window.innerWidth || document.documentElement.clientWidth) &&
        rect.right >= 0
    );
};

/**
 * Check if element is in viewport with offset
 */
export const isInViewportWithOffset = (element, offset = 0) => {
    const rect = element.getBoundingClientRect();
    return (
        rect.top <= (window.innerHeight || document.documentElement.clientHeight) - offset &&
        rect.bottom >= offset
    );
};

// ============================================
// EVENT UTILITIES
// ============================================

/**
 * Add event listener with options
 */
export const addEventListener = (element, event, handler, options = {}) => {
    if (element) {
        element.addEventListener(event, handler, options);
    }
};

/**
 * Remove event listener
 */
export const removeEventListener = (element, event, handler, options = {}) => {
    if (element) {
        element.removeEventListener(event, handler, options);
    }
};

/**
 * Trigger custom event
 */
export const triggerEvent = (element, eventName, detail = {}) => {
    if (element) {
        const event = new CustomEvent(eventName, { detail });
        element.dispatchEvent(event);
    }
};

/**
 * Delegate event handler
 */
export const delegateEvent = (parent, eventName, selector, handler) => {
    parent.addEventListener(eventName, (event) => {
        if (event.target.matches(selector)) {
            handler.call(event.target, event);
        }
    });
};

// ============================================
// STRING UTILITIES
// ============================================

/**
 * Capitalize first letter
 */
export const capitalize = (str) => {
    return str.charAt(0).toUpperCase() + str.slice(1);
};

/**
 * Convert to kebab-case
 */
export const toKebabCase = (str) => {
    return str.replace(/([a-z0-9]|(?=[A-Z]))([A-Z])/g, '$1-$2').toLowerCase();
};

/**
 * Convert to camelCase
 */
export const toCamelCase = (str) => {
    return str.replace(/-([a-z])/g, (match, letter) => letter.toUpperCase());
};

/**
 * Truncate string
 */
export const truncateString = (str, length, ending = '...') => {
    if (str.length > length) {
        return str.substring(0, length - ending.length) + ending;
    }
    return str;
};

// ============================================
// NUMBER UTILITIES
// ============================================

/**
 * Format number with commas
 */
export const formatNumber = (num) => {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
};

/**
 * Round to decimals
 */
export const roundTo = (num, decimals = 2) => {
    return Math.round(num * Math.pow(10, decimals)) / Math.pow(10, decimals);
};

/**
 * Generate random number
 */
export const randomNumber = (min, max) => {
    return Math.floor(Math.random() * (max - min + 1)) + min;
};

/**
 * Clamp number between min and max
 */
export const clamp = (num, min, max) => {
    return Math.max(min, Math.min(max, num));
};

// ============================================
// COLOR UTILITIES
// ============================================

/**
 * Convert hex to RGB
 */
export const hexToRgb = (hex) => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result
        ? {
              r: parseInt(result[1], 16),
              g: parseInt(result[2], 16),
              b: parseInt(result[3], 16),
          }
        : null;
};

/**
 * Convert RGB to hex
 */
export const rgbToHex = (r, g, b) => {
    return '#' + [r, g, b].map((x) => {
        const hex = x.toString(16);
        return hex.length === 1 ? '0' + hex : hex;
    }).join('');
};

/**
 * Get random color
 */
export const getRandomColor = () => {
    return '#' + Math.floor(Math.random() * 16777215).toString(16);
};

// ============================================
// LOCAL STORAGE UTILITIES
// ============================================

/**
 * Set item in local storage
 */
export const setLocalStorage = (key, value) => {
    try {
        localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
        console.error('Error setting localStorage:', error);
    }
};

/**
 * Get item from local storage
 */
export const getLocalStorage = (key, defaultValue = null) => {
    try {
        const item = localStorage.getItem(key);
        return item ? JSON.parse(item) : defaultValue;
    } catch (error) {
        console.error('Error getting localStorage:', error);
        return defaultValue;
    }
};

/**
 * Remove item from local storage
 */
export const removeLocalStorage = (key) => {
    try {
        localStorage.removeItem(key);
    } catch (error) {
        console.error('Error removing localStorage:', error);
    }
};

/**
 * Clear local storage
 */
export const clearLocalStorage = () => {
    try {
        localStorage.clear();
    } catch (error) {
        console.error('Error clearing localStorage:', error);
    }
};

// ============================================
// VALIDATION UTILITIES
// ============================================

/**
 * Validate email
 */
export const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
};

/**
 * Validate phone
 */
export const validatePhone = (phone) => {
    const re = /^[\d\s\-\+$$]+$/;
    return re.length >= 10 && re.test(phone);
};

/**
 * Validate URL
 */
export const validateURL = (url) => {
    try {
        new URL(url);
        return true;
    } catch (error) {
        return false;
    }
};

/**
 * Validate required field
 */
export const validateRequired = (value) => {
    return value && value.trim().length > 0;
};

/**
 * Validate min length
 */
export const validateMinLength = (value, min) => {
    return value && value.length >= min;
};

/**
 * Validate max length
 */
export const validateMaxLength = (value, max) => {
    return value && value.length <= max;
};

// ============================================
// ASYNC UTILITIES
// ============================================

/**
 * Delay execution
 */
export const delay = (ms) => {
    return new Promise((resolve) => setTimeout(resolve, ms));
};

/**
 * Fetch with timeout
 */
export const fetchWithTimeout = (url, options = {}, timeout = 5000) => {
    return Promise.race([
        fetch(url, options),
        new Promise((_, reject) =>
            setTimeout(() => reject(new Error('Fetch timeout')), timeout)
        ),
    ]);
};

// ============================================
// DEVICE UTILITIES
// ============================================

/**
 * Check if mobile device
 */
export const isMobileDevice = () => {
    return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
};

/**
 * Check if touch device
 */
export const isTouchDevice = () => {
    return (
        ('ontouchstart' in window) ||
        (navigator.maxTouchPoints > 0) ||
        (navigator.msMaxTouchPoints > 0)
    );
};

/**
 * Get viewport dimensions
 */
export const getViewportDimensions = () => {
    return {
        width: Math.max(document.documentElement.clientWidth || 0, window.innerWidth || 0),
        height: Math.max(document.documentElement.clientHeight || 0, window.innerHeight || 0),
    };
};

/**
 * Check if landscape orientation
 */
export const isLandscape = () => {
    return window.innerWidth > window.innerHeight;
};

// ============================================
// EXPORT UTILITIES
// ============================================

export default {
    querySelector,
    querySelectorAll,
    addClass,
    removeClass,
    toggleClass,
    hasClass,
    setAttributes,
    createElement,
    debounce,
    throttle,
    requestAnimFrame,
    cancelAnimFrame,
    smoothScrollTo,
    getScrollPosition,
    isInViewport,
    isInViewportWithOffset,
    addEventListener,
    removeEventListener,
    triggerEvent,
    delegateEvent,
    capitalize,
    toKebabCase,
    toCamelCase,
    truncateString,
    formatNumber,
    roundTo,
    randomNumber,
    clamp,
    hexToRgb,
    rgbToHex,
    getRandomColor,
    setLocalStorage,
    getLocalStorage,
    removeLocalStorage,
    clearLocalStorage,
    validateEmail,
    validatePhone,
    validateURL,
    validateRequired,
    validateMinLength,
    validateMaxLength,
    delay,
    fetchWithTimeout,
    isMobileDevice,
    isTouchDevice,
    getViewportDimensions,
    isLandscape,
};