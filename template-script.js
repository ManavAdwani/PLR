// Modern Minimalist JS for PLR Bay Template

// Mobile Menu Toggle
document.addEventListener('DOMContentLoaded', () => {
    const mobileMenuToggle = document.querySelector('.pnp-menu-toggle');
    const navMenu = document.querySelector('.nav-menu');

    console.log('Mobile Menu Debug:', { mobileMenuToggle, navMenu, toggleClass: mobileMenuToggle?.className, navClass: navMenu?.className });

    if (!mobileMenuToggle || !navMenu) return;

    // Function to handle menu positioning and prevent GHL clipping on mobile
    const navContainer = document.querySelector('.nav-container');
    const navActions = document.querySelector('.nav-actions');

    const handleMenuPosition = () => {
        const toggle = document.querySelector('.pnp-menu-toggle');

        if (window.innerWidth <= 768) {
            // On mobile: Move menu to body and actions into menu
            if (navMenu.parentElement !== document.body) {
                document.body.appendChild(navMenu);
            }
            if (navActions && navActions.parentElement !== navMenu) {
                navMenu.appendChild(navActions);
            }
        } else {
            // On desktop: Restore layout
            // 1. Restore navActions to navContainer (before toggle)
            if (navActions && navActions.parentElement !== navContainer) {
                if (toggle && navContainer.contains(toggle)) {
                    navContainer.insertBefore(navActions, toggle);
                } else {
                    navContainer.appendChild(navActions);
                }
            }
            // 2. Restore navMenu to navContainer (before navActions)
            if (navMenu.parentElement !== navContainer) {
                if (navActions && navContainer.contains(navActions)) {
                    navContainer.insertBefore(navMenu, navActions);
                } else {
                    if (toggle && navContainer.contains(toggle)) {
                        navContainer.insertBefore(navMenu, toggle);
                    } else {
                        navContainer.appendChild(navMenu);
                    }
                }
            }
        }
    };

    // Initial check and resize listener
    handleMenuPosition();
    window.addEventListener('resize', handleMenuPosition);

    mobileMenuToggle.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();

        navMenu.classList.toggle('active');
        mobileMenuToggle.classList.toggle('active');

        document.body.style.overflow =
            navMenu.classList.contains('active') ? 'hidden' : '';
    });
    // Smooth Scroll for Navigation Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                // Close mobile menu if open
                if (navMenu && navMenu.classList.contains('active')) {
                    navMenu.classList.remove('active');
                    if (mobileMenuToggle) mobileMenuToggle.classList.remove('active');
                }
            }
        });
    });
});

// Header Scroll Effect
let lastScroll = 0;
const header = document.querySelector('.header');

window.addEventListener('scroll', () => {
    // Disable header scroll effect on mobile to prevent z-index/transform trapping issues
    if (window.innerWidth <= 768) {
        header.style.transform = ''; // Clear inline style if present
        return;
    }

    const currentScroll = window.pageYOffset;

    if (currentScroll <= 0) {
        header.style.transform = 'translateY(0)';
        return;
    }

    if (currentScroll > lastScroll && currentScroll > 100) {
        // Scrolling down
        header.style.transform = 'translateY(-100%)';
    } else {
        // Scrolling up
        header.style.transform = 'translateY(0)';
    }

    lastScroll = currentScroll;
});

// Animate elements on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all cards and sections
document.querySelectorAll('.feature-card, .pricing-card, .stat-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Button Click Handlers (placeholder - connect to your backend)
document.querySelectorAll('.btn-primary, .btn-secondary, .btn-cta, .btn-pricing, .btn-pricing-featured, .btn-login').forEach(button => {
    button.addEventListener('click', (e) => {
        // Ripple effect
        const ripple = document.createElement('span');
        const rect = button.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;

        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple');

        button.appendChild(ripple);

        setTimeout(() => ripple.remove(), 600);

        // Your action here (e.g., redirect, open modal, etc.)
        console.log('Button clicked:', button.textContent);
    });
});

// Add ripple effect styles
// Styles moved to template-styles.css

// Counter Animation for Stats
const animateCounter = (element, target, duration = 2000) => {
    let current = 0;
    const increment = target / (duration / 16);
    const suffix = element.textContent.replace(/[0-9]/g, '');

    const updateCounter = () => {
        current += increment;
        if (current < target) {
            element.textContent = Math.floor(current) + suffix;
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target + suffix;
        }
    };

    updateCounter();
};

// Observe stats and animate when visible
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
            entry.target.classList.add('animated');
            const number = entry.target.querySelector('.stat-number');
            const text = number.textContent;
            const value = parseInt(text.replace(/[^0-9]/g, ''));
            if (!isNaN(value)) {
                number.textContent = '0' + text.replace(/[0-9]/g, '');
                animateCounter(number, value);
            }
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.stat-card').forEach(card => {
    statsObserver.observe(card);
});

console.log('PLR Bay Template Loaded Successfully!');

// FAQ accordion behavior
document.addEventListener('DOMContentLoaded', () => {
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const btn = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');

        // Ensure answers are collapsed by default
        if (answer) {
            answer.style.maxHeight = '0px';
            answer.style.overflow = 'hidden';
            answer.style.transition = 'max-height 0.32s ease, padding 0.32s ease';
            // collapse padding to avoid visible space
            answer.style.paddingTop = '0px';
            answer.style.paddingBottom = '0px';
        }

        btn.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            // close other items
            document.querySelectorAll('.faq-item.active').forEach(i => {
                if (i === item) return;
                i.classList.remove('active');
                const a = i.querySelector('.faq-answer');
                if (a) {
                    a.style.maxHeight = '0px';
                    a.style.paddingTop = '0px';
                    a.style.paddingBottom = '0px';
                }
            });

            if (!isActive) {
                item.classList.add('active');
                // expand
                if (answer) {
                    // set padding then maxHeight to enable transition
                    answer.style.paddingTop = '12px';
                    answer.style.paddingBottom = '20px';
                    // use scrollHeight for smooth expansion
                    answer.style.maxHeight = answer.scrollHeight + 40 + 'px';
                }
            } else {
                // collapse
                item.classList.remove('active');
                if (answer) {
                    answer.style.maxHeight = '0px';
                    answer.style.paddingTop = '0px';
                    answer.style.paddingBottom = '0px';
                }
            }
        });
    });

    // Dynamic Copyright Year
    const yearSpan = document.getElementById('current-year');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }
});
