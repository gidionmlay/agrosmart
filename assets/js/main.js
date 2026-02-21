document.addEventListener('DOMContentLoaded', () => {

    // Header Scroll Effect
    const header = document.getElementById('main-header');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Mobile Menu Toggle
    const mobileToggle = document.querySelector('.mobile-toggle');
    const navLinks = document.querySelector('.nav-links');
    const headerActions = document.querySelector('.header-actions');

    if (mobileToggle) {
        mobileToggle.addEventListener('click', () => {
            navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';

            // Simple toggle for mobile (could be improved with classes)
            if (navLinks.style.display === 'flex') {
                navLinks.style.flexDirection = 'column';
                navLinks.style.position = 'absolute';
                navLinks.style.top = '80px';
                navLinks.style.left = '0';
                navLinks.style.width = '100%';
                navLinks.style.background = '#0B0F0D'; // $bg-color
                navLinks.style.padding = '20px';
                navLinks.style.borderBottom = '1px solid rgba(255,255,255,0.1)';
            } else {
                navLinks.removeAttribute('style');
            }
        });
    }

    // Hero Fade-in Animation
    const heroContent = document.querySelector('.hero-content');
    const heroVisuals = document.querySelector('.hero-visuals');

    if (heroContent) {
        heroContent.style.opacity = '0';
        heroContent.style.transform = 'translateY(20px)';
        heroContent.style.transition = 'opacity 0.8s ease, transform 0.8s ease';

        setTimeout(() => {
            heroContent.style.opacity = '1';
            heroContent.style.transform = 'translateY(0)';
        }, 100);
    }

    if (heroVisuals) {
        heroVisuals.style.opacity = '0';
        heroVisuals.style.transition = 'opacity 1s ease 0.3s';

        setTimeout(() => {
            heroVisuals.style.opacity = '1';
        }, 100);
    }
    // Feature Cards Staggered Animation
    const featureCards = document.querySelectorAll('.feature-item');

    if (featureCards.length > 0) {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const cardObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    // Stagger delay based on index (100ms per card)
                    setTimeout(() => {
                        entry.target.classList.add('visible');
                    }, index * 100);

                    // Stop observing once animated
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        featureCards.forEach(card => {
            cardObserver.observe(card);
        });
    }
    // Metric Count-up Animation
    const statsNumbers = document.querySelectorAll('.impact-section .number');

    if (statsNumbers.length > 0) {
        const statsObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const target = parseInt(entry.target.getAttribute('data-target'));
                    const suffix = entry.target.getAttribute('data-suffix') || '';
                    let count = 0;
                    const duration = 2000; // 2 seconds
                    const increment = target / (duration / 16); // 60fps

                    const updateCount = () => {
                        count += increment;
                        if (count < target) {
                            entry.target.innerText = Math.ceil(count) + suffix;
                            requestAnimationFrame(updateCount);
                        } else {
                            entry.target.innerText = target + suffix;
                        }
                    };

                    setTimeout(updateCount, 200);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        statsNumbers.forEach(n => statsObserver.observe(n));
    }

    // Who It's For - Cinematic Slider (Refined)
    const initWhoForSlider = () => {
        const slides = document.querySelectorAll('.who-for-section .slide');
        const dots = document.querySelectorAll('.who-for-section .dot');
        const progressFill = document.querySelector('.who-for-section .progress-fill');
        let currentSlide = 0;
        const totalSlides = slides.length;
        const intervalTime = 7000; // 7 seconds

        if (totalSlides === 0) return;

        // Move progress bar to match the active slide
        const updateProgress = (index) => {
            if (!progressFill) return;
            const offset = (index / totalSlides) * 100;
            progressFill.style.transform = `translateY(${offset * totalSlides}%)`;
        };

        const goToSlide = (index) => {
            slides[currentSlide].classList.remove('active');
            dots[currentSlide].classList.remove('active');
            currentSlide = index;
            slides[currentSlide].classList.add('active');
            dots[currentSlide].classList.add('active');
            updateProgress(currentSlide);
        };

        const nextSlide = () => goToSlide((currentSlide + 1) % totalSlides);

        // Auto-advance
        let slideInterval = setInterval(nextSlide, intervalTime);

        // Click on dots to jump to slide
        dots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                clearInterval(slideInterval);
                goToSlide(index);
                slideInterval = setInterval(nextSlide, intervalTime);
            });
        });

        // Initialise progress position
        updateProgress(0);
    };

    initWhoForSlider();
});
