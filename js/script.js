// Construction Website JavaScript
class ConstructionWebsite {
    constructor() {
        this.init();
    }

    init() {
        this.setupMobileMenu();
        this.setupSmoothScroll();
        this.setupChatbot();
        this.setupIntersectionObserver();
        this.setupContactForm();
        this.setupCarousel();
        this.setupLazyLoading();
    }

    // ==================== Mobile Menu ====================
    setupMobileMenu() {
        const hamburger = document.querySelector('.hamburger');
        const navMenu = document.querySelector('.nav-menu');
        const navLinks = document.querySelectorAll('.nav-link');

        if (hamburger && navMenu) {
            hamburger.addEventListener('click', () => {
                hamburger.classList.toggle('active');
                navMenu.classList.toggle('active');
            });

            navLinks.forEach(link => {
                link.addEventListener('click', () => {
                    hamburger.classList.remove('active');
                    navMenu.classList.remove('active');
                });
            });
        }
    }

    // ==================== Smooth Scroll ====================
    setupSmoothScroll() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
    }

    // ==================== Chatbot ====================
    setupChatbot() {
        const chatbotToggle = document.querySelector('.chatbot-toggle');
        const chatbotModal = document.querySelector('.chatbot-modal');
        const chatbotClose = document.querySelector('.chatbot-close');

        if (chatbotToggle && chatbotModal) {
            chatbotToggle.addEventListener('click', () => {
                chatbotModal.classList.toggle('active');
            });

            chatbotClose.addEventListener('click', () => {
                chatbotModal.classList.remove('active');
            });

            // Close when clicking outside
            document.addEventListener('click', (e) => {
                if (!e.target.closest('.chatbot') && chatbotModal.classList.contains('active')) {
                    chatbotModal.classList.remove('active');
                }
            });
        }
    }

    // ==================== Intersection Observer (Fade In) ====================
    setupIntersectionObserver() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('fade-in-up');
                }
            });
        }, observerOptions);

        // Observe all sections
        const sections = document.querySelectorAll('section');
        sections.forEach(section => {
            observer.observe(section);
        });

        // Observe cards
        const cards = document.querySelectorAll('.project-card, .service-card, .team-card, .financing-card');
        cards.forEach(card => {
            observer.observe(card);
        });
    }

    // ==================== Contact Form ====================
    setupContactForm() {
        const contactForm = document.getElementById('contactForm');
        
        if (contactForm) {
            contactForm.addEventListener('submit', (e) => {
                e.preventDefault();
                
                // Get form data
                const formData = new FormData(contactForm);
                const data = Object.fromEntries(formData);
                
                // Validate form
                if (this.validateContactForm(data)) {
                    // Simulate form submission
                    this.submitForm(data);
                }
            });
        }
    }

    validateContactForm(data) {
        const { name, email, message } = data;
        
        if (!name || name.trim().length < 2) {
            alert('Please enter a valid name (at least 2 characters).');
            return false;
        }
        
        if (!email || !this.isValidEmail(email)) {
            alert('Please enter a valid email address.');
            return false;
        }
        
        if (!message || message.trim().length < 10) {
            alert('Please enter a message (at least 10 characters).');
            return false;
        }
        
        return true;
    }

    isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    submitForm(data) {
        // Show loading state
        const submitBtn = document.querySelector('#contactForm button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Sending...';
        submitBtn.disabled = true;

        // Simulate API call
        setTimeout(() => {
            alert('Thank you! Your message has been sent successfully. We will get back to you soon.');
            
            // Reset form
            document.getElementById('contactForm').reset();
            
            // Reset button
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        }, 2000);
    }

    // ==================== Simple Carousel ====================
    setupCarousel() {
        // Simple auto-scroll for client logos
        const clientsCarousel = document.querySelector('.clients-carousel');
        if (clientsCarousel) {
            // Add hover effect to client logos
            const clientLogos = document.querySelectorAll('.client-logo');
            clientLogos.forEach(logo => {
                logo.addEventListener('click', function() {
                    // Simple click animation
                    this.style.transform = 'scale(0.95)';
                    setTimeout(() => {
                        this.style.transform = 'scale(1)';
                    }, 150);
                });
            });
        }
    }

    // ==================== Lazy Loading ====================
    setupLazyLoading() {
        const images = document.querySelectorAll('img[loading="lazy"]');
        
        if ('IntersectionObserver' in window) {
            const imageObserver = new IntersectionObserver((entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        img.classList.add('loaded');
                        observer.unobserve(img);
                    }
                });
            });

            images.forEach(img => imageObserver.observe(img));
        }
    }

    // ==================== Button Interactions ====================
    setupButtonInteractions() {
        // Smooth button interactions
        const buttons = document.querySelectorAll('.btn');
        buttons.forEach(button => {
            button.addEventListener('click', function(e) {
                // Create ripple effect
                this.style.transform = 'scale(0.95)';
                setTimeout(() => {
                    this.style.transform = 'scale(1)';
                }, 150);

                // Track button clicks for analytics
                console.log('Button clicked:', this.textContent);
            });
        });

        // Project details button
        const viewDetailsBtns = document.querySelectorAll('.btn-link');
        viewDetailsBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                alert('Project details coming soon! Contact us for more information.');
            });
        });

        // Get Quote button
        const getQuoteBtns = document.querySelectorAll('.btn');
        getQuoteBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const btnText = e.target.textContent.trim();
                if (btnText.includes('Get Quote') || btnText.includes('View Projects')) {
                    e.preventDefault();
                    document.getElementById('contact')?.scrollIntoView({
                        behavior: 'smooth'
                    });
                }
            });
        });
    }

    // ==================== Form Enhancements ====================
    setupFormEnhancements() {
        // Add focus effects to form fields
        const formInputs = document.querySelectorAll('.form-input, .form-textarea');
        formInputs.forEach(input => {
            input.addEventListener('focus', function() {
                this.parentElement.style.transform = 'scale(1.02)';
            });
            
            input.addEventListener('blur', function() {
                this.parentElement.style.transform = 'scale(1)';
            });
        });

        // Add input validation feedback
        const emailInput = document.querySelector('input[type="email"]');
        if (emailInput) {
            emailInput.addEventListener('blur', function() {
                if (!this.value) return;
                
                const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.value);
                if (!isValid) {
                    this.style.borderColor = '#ef4444';
                    this.style.boxShadow = '0 0 0 2px rgba(239, 68, 68, 0.1)';
                } else {
                    this.style.borderColor = '#10b981';
                    this.style.boxShadow = '0 0 0 2px rgba(16, 185, 129, 0.1)';
                }
                
                setTimeout(() => {
                    this.style.borderColor = '#D9D9D9';
                    this.style.boxShadow = 'none';
                }, 3000);
            });
        }
    }

    // ==================== Mobile-Specific Touch Interactions ====================
    setupMobileTouch() {
        // Add touch feedback for mobile
        const touchElements = document.querySelectorAll('.btn, .nav-link, .project-card, .service-link');
        
        touchElements.forEach(element => {
            element.addEventListener('touchstart', function() {
                this.style.transform = 'scale(0.98)';
            });
            
            element.addEventListener('touchend', function() {
                setTimeout(() => {
                    this.style.transform = 'scale(1)';
                }, 150);
            });
        });
    }

    // ==================== Performance Optimization ====================
    setupPerformance() {
        // Debounce scroll events
        let scrollTimer;
        window.addEventListener('scroll', () => {
            clearTimeout(scrollTimer);
            scrollTimer = setTimeout(() => {
                // Scroll ended
                this.handleScrollEnd();
            }, 150);
        });

        // Preload critical images
        this.preloadCriticalImages();
    }

    handleScrollEnd() {
        // Save scroll position for session
        sessionStorage.setItem('scrollPosition', window.pageYOffset);
    }

    preloadCriticalImages() {
        const criticalImages = [
            'images/premium-certified-quality-stamp_78370-1800.avif',
            'images/Mission-PNG-Clipart-Background.png'
        ];
        
        criticalImages.forEach(src => {
            const img = new Image();
            img.src = src;
        });
    }

    // ==================== Accessibility ====================
    setupAccessibility() {
        // Add keyboard navigation
        document.addEventListener('keydown', (e) => {
            // Close chat with Escape
            if (e.key === 'Escape') {
                const chatbotModal = document.querySelector('.chatbot-modal');
                if (chatbotModal && chatbotModal.classList.contains('active')) {
                    chatbotModal.classList.remove('active');
                }
            }
        });
    }
}

// ==================== Initialize ====================
document.addEventListener('DOMContentLoaded', () => {
    new ConstructionWebsite();
    
    // Restore scroll position if available
    const savedScroll = sessionStorage.getItem('scrollPosition');
    if (savedScroll) {
        window.scrollTo(0, parseInt(savedScroll));
    }
});

// ==================== Utility Functions ====================
const Utils = {
    debounce: function(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    },

    throttle: function(func, limit) {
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
};

// Export for potential external use
window.ConstructionWebsite = ConstructionWebsite;
window.Utils = Utils;