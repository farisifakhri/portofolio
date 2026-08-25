/**
 * Muhammad Fakhri Alfarisi — Portfolio Interactivity
 * Handcrafted Vanilla JavaScript (Fast, Zero Dependencies)
 */

document.addEventListener('DOMContentLoaded', () => {
    // ===== 1. SCROLL PROGRESS BAR =====
    const progressBar = document.getElementById('scroll-progress');
    const updateScrollProgress = () => {
        if (!progressBar) return;
        const winScroll = document.documentElement.scrollTop || document.body.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        if (height > 0) {
            const scrolled = (winScroll / height) * 100;
            progressBar.style.width = `${scrolled}%`;
        }
    };
    window.addEventListener('scroll', updateScrollProgress, { passive: true });

    // ===== 2. MOBILE MENU DRAWER =====
    const menuToggle = document.getElementById('menu-toggle');
    const navMenu = document.getElementById('nav-menu');

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            const isOpen = navMenu.classList.toggle('mobile-open');
            menuToggle.classList.toggle('active', isOpen);
            menuToggle.setAttribute('aria-expanded', isOpen);
        });

        // Close on link click
        navMenu.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('mobile-open');
                menuToggle.classList.remove('active');
                menuToggle.setAttribute('aria-expanded', 'false');
            });
        });

        // Close on outside click
        document.addEventListener('click', (e) => {
            if (!navMenu.contains(e.target) && !menuToggle.contains(e.target) && navMenu.classList.contains('mobile-open')) {
                navMenu.classList.remove('mobile-open');
                menuToggle.classList.remove('active');
                menuToggle.setAttribute('aria-expanded', 'false');
            }
        });
    }

    // ===== 3. SCROLLSPY / ACTIVE NAV LINK =====
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-menu .nav-link');

    const updateActiveNav = () => {
        const scrollPosition = window.scrollY + 120;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.toggle('active', link.getAttribute('href') === `#${sectionId}`);
                });
            }
        });
    };

    window.addEventListener('scroll', updateActiveNav, { passive: true });
    updateActiveNav();

    // ===== 4. STAT NUMBER COUNTER ANIMATION =====
    const statElements = document.querySelectorAll('.stat-number[data-target]');
    let statsAnimated = false;

    const animateStats = () => {
        if (statsAnimated) return;
        statsAnimated = true;

        statElements.forEach(stat => {
            const target = parseFloat(stat.getAttribute('data-target'));
            const isDecimal = stat.getAttribute('data-decimal') === 'true';
            const suffix = stat.getAttribute('data-suffix') || '';
            const duration = 1400;
            const startTime = performance.now();

            const updateCounter = (currentTime) => {
                const elapsed = currentTime - startTime;
                const progress = Math.min(elapsed / duration, 1);
                
                // Ease-out cubic function
                const easeOut = 1 - Math.pow(1 - progress, 3);
                const currentVal = target * easeOut;

                if (isDecimal) {
                    stat.textContent = currentVal.toFixed(1) + suffix;
                } else {
                    stat.textContent = Math.floor(currentVal) + suffix;
                }

                if (progress < 1) {
                    requestAnimationFrame(updateCounter);
                } else {
                    stat.textContent = isDecimal ? target.toFixed(1) + suffix : target + suffix;
                }
            };

            requestAnimationFrame(updateCounter);
        });
    };

    const bentoSection = document.querySelector('.bento-section');
    if (bentoSection) {
        const bentoObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateStats();
                    bentoObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.2 });

        bentoObserver.observe(bentoSection);
    }

    // ===== 5. ONE-CLICK COPY EMAIL WITH TOAST =====
    const toast = document.getElementById('toast');
    let toastTimeout;

    const showToast = (message) => {
        if (!toast) return;
        toast.textContent = message;
        toast.classList.add('show');
        clearTimeout(toastTimeout);
        toastTimeout = setTimeout(() => {
            toast.classList.remove('show');
        }, 3000);
    };

    document.querySelectorAll('.copy-email-btn').forEach(button => {
        button.addEventListener('click', async () => {
            const email = button.getAttribute('data-email') || 'mu.fakhrialfarisi@gmail.com';
            try {
                if (navigator.clipboard && navigator.clipboard.writeText) {
                    await navigator.clipboard.writeText(email);
                } else {
                    // Fallback for older browsers
                    const textarea = document.createElement('textarea');
                    textarea.value = email;
                    textarea.style.position = 'fixed';
                    textarea.style.opacity = '0';
                    document.body.appendChild(textarea);
                    textarea.select();
                    document.execCommand('copy');
                    document.body.removeChild(textarea);
                }

                showToast('Email copied to clipboard!');
                
                // Visual feedback on button
                const label = button.querySelector('.copy-label');
                const icon = button.querySelector('i');
                if (label) label.textContent = 'Copied!';
                if (icon) icon.className = 'fas fa-check';

                setTimeout(() => {
                    if (label) label.textContent = 'Copy Email';
                    if (icon) icon.className = 'fas fa-copy';
                }, 2000);
            } catch (err) {
                showToast('Failed to copy email.');
            }
        });
    });

    // ===== 6. INTERSECTION OBSERVER FOR NATURAL CARD REVEALS =====
    const cardsToAnimate = document.querySelectorAll(
        '.bento-card, .timeline-card, .project-card, .leader-card, .matrix-card, .honor-card, .cert-item, .passion-card'
    );

    cardsToAnimate.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(16px)';
        card.style.transition = 'opacity 0.5s cubic-bezier(0.16, 1, 0.3, 1), transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)';
    });

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.05,
        rootMargin: '0px 0px -20px 0px'
    });

    cardsToAnimate.forEach(card => {
        revealObserver.observe(card);
    });
});