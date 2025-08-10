// BambooHR Website Clone - JavaScript functionality
// Simulating React-like multi-page navigation with vanilla JavaScript
class BambooHRApp {
    constructor() {
        this.currentPage = 'home';
        this.pages = ['home', 'solutions', 'pricing', 'about', 'login', 'signup'];
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.setupNavigation();
        this.setupFAQ();
        this.setupAnimations();
        this.setupFormValidation();
        this.setupMobileMenu();
        
        // Show home page by default
        this.showPage('home');
    }

    setupEventListeners() {
        // Navigation links
        document.addEventListener('click', (e) => {
            const target = e.target;
            
            // Handle navigation
            if (target.hasAttribute('data-page')) {
                e.preventDefault();
                const page = target.getAttribute('data-page');
                this.navigateToPage(page);
            }
            
            // Handle FAQ items
            if (target.closest('.faq-question')) {
                this.toggleFAQ(target.closest('.faq-item'));
            }
            
            // Handle mobile menu toggle
            if (target.closest('#mobile-toggle')) {
                this.toggleMobileMenu();
            }
        });

        // Form submissions
        document.addEventListener('submit', (e) => {
            if (e.target.classList.contains('login-form')) {
                e.preventDefault();
                this.handleLogin(e.target);
            }
            
            if (e.target.classList.contains('signup-form')) {
                e.preventDefault();
                this.handleSignup(e.target);
            }
        });

        // Scroll event for navbar
        let lastScrollY = window.scrollY;
        window.addEventListener('scroll', () => {
            const navbar = document.getElementById('navbar');
            const currentScrollY = window.scrollY;
            
            if (currentScrollY > 100) {
                navbar.style.background = 'rgba(255, 255, 255, 0.95)';
                navbar.style.backdropFilter = 'blur(10px)';
            } else {
                navbar.style.background = 'var(--surface-0)';
                navbar.style.backdropFilter = 'none';
            }
            
            lastScrollY = currentScrollY;
        });

        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.closeMobileMenu();
            }
        });
    }

    setupNavigation() {
        // Update active nav link
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                navLinks.forEach(nl => nl.classList.remove('active'));
                if (link.hasAttribute('data-page')) {
                    link.classList.add('active');
                }
            });
        });
    }

    navigateToPage(pageName) {
        if (!this.pages.includes(pageName)) {
            console.error(`Page "${pageName}" not found`);
            return;
        }

        // Hide current page
        const currentPageElement = document.getElementById(`${this.currentPage}-page`);
        if (currentPageElement) {
            currentPageElement.classList.remove('active');
        }

        // Show new page
        this.showPage(pageName);
        this.currentPage = pageName;

        // Update navigation state
        this.updateNavigationState(pageName);

        // Scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });

        // Close mobile menu if open
        this.closeMobileMenu();

        // Add page transition animation
        this.animatePageTransition(pageName);
    }

    showPage(pageName) {
        const pageElement = document.getElementById(`${pageName}-page`);
        if (pageElement) {
            pageElement.classList.add('active');
            pageElement.classList.add('animate-fadeInUp');
            
            // Remove animation class after animation completes
            setTimeout(() => {
                pageElement.classList.remove('animate-fadeInUp');
            }, 600);
        }
    }

    updateNavigationState(pageName) {
        // Update active nav link
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('data-page') === pageName) {
                link.classList.add('active');
            }
        });

        // Update page title
        const titles = {
            home: 'BambooHR - The Complete HR Software for People, Payroll & Benefits',
            solutions: 'HR Solutions - BambooHR',
            pricing: 'Pricing Plans - BambooHR',
            about: 'About Us - BambooHR',
            login: 'Login - BambooHR',
            signup: 'Sign Up - BambooHR'
        };
        document.title = titles[pageName] || titles.home;
    }

    animatePageTransition(pageName) {
        // Add subtle transition effects for different page types
        const pageElement = document.getElementById(`${pageName}-page`);
        if (pageElement) {
            pageElement.style.opacity = '0';
            pageElement.style.transform = 'translateY(20px)';
            
            setTimeout(() => {
                pageElement.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
                pageElement.style.opacity = '1';
                pageElement.style.transform = 'translateY(0)';
            }, 50);
        }
    }

    setupFAQ() {
        // FAQ accordion functionality
        const faqItems = document.querySelectorAll('.faq-item');
        faqItems.forEach(item => {
            const question = item.querySelector('.faq-question');
            const answer = item.querySelector('.faq-answer');
            
            if (question && answer) {
                // Set initial state
                answer.style.maxHeight = '0';
                answer.style.overflow = 'hidden';
                answer.style.transition = 'max-height 0.3s ease';
            }
        });
    }

    toggleFAQ(faqItem) {
        const answer = faqItem.querySelector('.faq-answer');
        const icon = faqItem.querySelector('.material-icons');
        
        if (!answer) return;
        
        const isActive = faqItem.classList.contains('active');
        
        // Close all other FAQ items
        document.querySelectorAll('.faq-item.active').forEach(item => {
            if (item !== faqItem) {
                item.classList.remove('active');
                const otherAnswer = item.querySelector('.faq-answer');
                if (otherAnswer) {
                    otherAnswer.style.maxHeight = '0';
                }
            }
        });
        
        if (isActive) {
            // Close this item
            faqItem.classList.remove('active');
            answer.style.maxHeight = '0';
        } else {
            // Open this item
            faqItem.classList.add('active');
            answer.style.maxHeight = answer.scrollHeight + 'px';
        }
    }

    setupAnimations() {
        // Intersection Observer for scroll animations
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                    entry.target.classList.add('animate-fadeInUp');
                }
            });
        }, observerOptions);

        // Observe all cards and sections
        const animatedElements = document.querySelectorAll(
            '.card, .review-card, .announcement-card, .feature-card, .saving-card, .solution-card, .plan-card, .team-member'
        );
        
        animatedElements.forEach(element => {
            element.style.opacity = '0';
            element.style.transform = 'translateY(30px)';
            element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            observer.observe(element);
        });

        // Add hover animations
        this.setupHoverAnimations();
    }

    setupHoverAnimations() {
        // Card hover effects
        const cards = document.querySelectorAll('.card, .review-card, .announcement-card, .feature-card, .saving-card');
        
        cards.forEach(card => {
            card.addEventListener('mouseenter', () => {
                card.style.transform = 'translateY(-8px) scale(1.02)';
                card.style.transition = 'transform 0.3s ease';
            });
            
            card.addEventListener('mouseleave', () => {
                card.style.transform = 'translateY(0) scale(1)';
            });
        });

        // Button hover effects
        const buttons = document.querySelectorAll('.cta-button, .nav-btn, .auth-button, .plan-button');
        
        buttons.forEach(button => {
            button.addEventListener('mouseenter', () => {
                button.style.transform = 'translateY(-2px)';
                button.style.transition = 'all 0.2s ease';
            });
            
            button.addEventListener('mouseleave', () => {
                button.style.transform = 'translateY(0)';
            });
        });
    }

    setupFormValidation() {
        // Real-time form validation
        const forms = document.querySelectorAll('form');
        
        forms.forEach(form => {
            const inputs = form.querySelectorAll('input, select');
            
            inputs.forEach(input => {
                input.addEventListener('blur', () => {
                    this.validateField(input);
                });
                
                input.addEventListener('input', () => {
                    this.clearFieldError(input);
                });
            });
        });
    }

    validateField(field) {
        const value = field.value.trim();
        let isValid = true;
        let errorMessage = '';

        // Remove existing error
        this.clearFieldError(field);

        // Required field validation
        if (field.hasAttribute('required') && !value) {
            isValid = false;
            errorMessage = 'This field is required';
        }

        // Email validation
        if (field.type === 'email' && value) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
                isValid = false;
                errorMessage = 'Please enter a valid email address';
            }
        }

        // Password validation
        if (field.type === 'password' && value) {
            if (value.length < 8) {
                isValid = false;
                errorMessage = 'Password must be at least 8 characters long';
            }
        }

        if (!isValid) {
            this.showFieldError(field, errorMessage);
        }

        return isValid;
    }

    showFieldError(field, message) {
        field.style.borderColor = 'var(--error-color)';
        
        // Create error message element
        let errorElement = field.parentNode.querySelector('.error-message');
        if (!errorElement) {
            errorElement = document.createElement('div');
            errorElement.className = 'error-message';
            errorElement.style.color = 'var(--error-color)';
            errorElement.style.fontSize = 'var(--font-size-sm)';
            errorElement.style.marginTop = 'var(--spacing-1)';
            field.parentNode.appendChild(errorElement);
        }
        errorElement.textContent = message;
    }

    clearFieldError(field) {
        field.style.borderColor = 'var(--surface-3)';
        const errorElement = field.parentNode.querySelector('.error-message');
        if (errorElement) {
            errorElement.remove();
        }
    }

    handleLogin(form) {
        const formData = new FormData(form);
        const email = form.querySelector('input[type="email"]').value;
        const password = form.querySelector('input[type="password"]').value;

        // Validate form
        let isValid = true;
        const fields = form.querySelectorAll('input[required]');
        fields.forEach(field => {
            if (!this.validateField(field)) {
                isValid = false;
            }
        });

        if (!isValid) return;

        // Show loading state
        const submitButton = form.querySelector('button[type="submit"]');
        const originalText = submitButton.textContent;
        submitButton.textContent = 'Signing In...';
        submitButton.disabled = true;

        // Simulate API call
        setTimeout(() => {
            // Reset button
            submitButton.textContent = originalText;
            submitButton.disabled = false;

            // Show success message
            this.showNotification('Login successful! Welcome back to BambooHR.', 'success');
            
            // For demo purposes, redirect to home
            setTimeout(() => {
                this.navigateToPage('home');
            }, 1500);
        }, 2000);
    }

    handleSignup(form) {
        const formData = new FormData(form);
        
        // Validate form
        let isValid = true;
        const fields = form.querySelectorAll('input[required], select[required]');
        fields.forEach(field => {
            if (!this.validateField(field)) {
                isValid = false;
            }
        });

        // Check terms acceptance
        const termsCheckbox = form.querySelector('input[type="checkbox"]');
        if (!termsCheckbox.checked) {
            this.showFieldError(termsCheckbox, 'You must agree to the terms and conditions');
            isValid = false;
        }

        if (!isValid) return;

        // Show loading state
        const submitButton = form.querySelector('button[type="submit"]');
        const originalText = submitButton.textContent;
        submitButton.textContent = 'Creating Account...';
        submitButton.disabled = true;

        // Simulate API call
        setTimeout(() => {
            // Reset button
            submitButton.textContent = originalText;
            submitButton.disabled = false;

            // Show success message
            this.showNotification('Account created successfully! Welcome to BambooHR.', 'success');
            
            // For demo purposes, redirect to home
            setTimeout(() => {
                this.navigateToPage('home');
            }, 1500);
        }, 2000);
    }

    showNotification(message, type = 'info') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            padding: var(--spacing-4) var(--spacing-6);
            border-radius: var(--radius-md);
            box-shadow: var(--shadow-2);
            z-index: 1001;
            max-width: 400px;
            font-weight: 500;
            transition: all 0.3s ease;
            transform: translateX(100%);
        `;

        // Set colors based on type
        if (type === 'success') {
            notification.style.backgroundColor = 'var(--success-color)';
            notification.style.color = 'white';
        } else if (type === 'error') {
            notification.style.backgroundColor = 'var(--error-color)';
            notification.style.color = 'white';
        } else {
            notification.style.backgroundColor = 'var(--info-color)';
            notification.style.color = 'white';
        }

        notification.textContent = message;
        document.body.appendChild(notification);

        // Animate in
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);

        // Auto remove after 5 seconds
        setTimeout(() => {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }, 5000);
    }

    setupMobileMenu() {
        const mobileToggle = document.getElementById('mobile-toggle');
        const navMenu = document.getElementById('nav-menu');

        if (!mobileToggle) {
            console.error('Mobile toggle button not found');
            return;
        }
        if (!navMenu) {
            console.error('Navigation menu not found');
            return;
        }

        console.log('Mobile toggle and nav menu found');

        // Initialize aria-expanded attribute
        mobileToggle.setAttribute('aria-expanded', 'false');
        mobileToggle.setAttribute('aria-controls', 'nav-menu');
        mobileToggle.setAttribute('aria-label', 'Toggle navigation menu');

        mobileToggle.addEventListener('click', () => {
            console.log('Mobile menu toggle clicked');
            const expanded = mobileToggle.getAttribute('aria-expanded') === 'true' || false;
            mobileToggle.setAttribute('aria-expanded', !expanded);
            navMenu.classList.toggle('active');
            if (navMenu.classList.contains('active')) {
                mobileToggle.querySelector('.material-icons').textContent = 'close';
            } else {
                mobileToggle.querySelector('.material-icons').textContent = 'menu';
            }
        });

        // Close menu on navigation link click (mobile)
        const navLinks = navMenu.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                mobileToggle.setAttribute('aria-expanded', 'false');
                mobileToggle.querySelector('.material-icons').textContent = 'menu';
            });
        });
    }

    toggleMobileMenu() {
        // Deprecated: handled in setupMobileMenu
    }

    closeMobileMenu() {
        const navMenu = document.getElementById('nav-menu');
        const mobileToggle = document.getElementById('mobile-toggle');

        navMenu.classList.remove('active');
        mobileToggle.setAttribute('aria-expanded', false);
        mobileToggle.querySelector('.material-icons').textContent = 'menu';
    }

    // Utility methods
    throttle(func, limit) {
        let inThrottle;
        return function() {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    }

    debounce(func, delay) {
        let timeoutId;
        return function() {
            const context = this;
            const args = arguments;
            clearTimeout(timeoutId);
            timeoutId = setTimeout(() => func.apply(context, args), delay);
        };
    }
}

// Initialize the application when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    const app = new BambooHRApp();
    
    // Attach mobile menu toggle event listener directly
    const mobileToggle = document.getElementById('mobile-toggle');
    const navMenu = document.getElementById('nav-menu');
    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', () => {
            console.log('Mobile menu toggle clicked');
            const expanded = mobileToggle.getAttribute('aria-expanded') === 'true' || false;
            mobileToggle.setAttribute('aria-expanded', !expanded);
            navMenu.classList.toggle('active');
            if (navMenu.classList.contains('active')) {
                mobileToggle.querySelector('.material-icons').textContent = 'close';
            } else {
                mobileToggle.querySelector('.material-icons').textContent = 'menu';
            }
        });
    }
    
    // Make app globally available for debugging
    window.BambooHRApp = app;
    
    console.log('BambooHR Clone initialized successfully!');
});

// Progressive Web App features
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // Service worker would be registered here in a real app
        console.log('PWA features available');
    });
}

// Handle browser back/forward buttons
window.addEventListener('popstate', (event) => {
    if (event.state && event.state.page) {
        window.BambooHRApp.navigateToPage(event.state.page);
    }
});

// Add smooth scrolling for anchor links
document.addEventListener('click', (e) => {
    if (e.target.tagName === 'A' && e.target.getAttribute('href').startsWith('#')) {
        e.preventDefault();
        const targetId = e.target.getAttribute('href').substring(1);
        const targetElement = document.getElementById(targetId);
        
        if (targetElement) {
            targetElement.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    }
});

// Add keyboard accessibility
document.addEventListener('keydown', (e) => {
    // Handle Enter key on clickable elements
    if (e.key === 'Enter' && e.target.hasAttribute('data-page')) {
        e.target.click();
    }
    
    // Handle Space key on buttons
    if (e.key === ' ' && e.target.tagName === 'BUTTON') {
        e.preventDefault();
        e.target.click();
    }
});

// Performance monitoring
const performanceObserver = new PerformanceObserver((list) => {
    for (const entry of list.getEntries()) {
        if (entry.entryType === 'navigation') {
            console.log(`Page load time: ${entry.loadEventEnd - entry.loadEventStart}ms`);
        }
    }
});

if (typeof PerformanceObserver !== 'undefined') {
    performanceObserver.observe({ entryTypes: ['navigation'] });
}