/* ============================================================
   THENMANAM RESTAURANT — INTERACTIVE JAVASCRIPT
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

    // === DOM REFERENCES ===
    const navbar = document.getElementById('navbar');
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');
    const themeToggle = document.getElementById('themeToggle');
    const menuGrid = document.getElementById('menuGrid');
    const carouselTrack = document.getElementById('carouselTrack');
    const carouselPrev = document.getElementById('carouselPrev');
    const carouselNext = document.getElementById('carouselNext');
    const carouselDots = document.getElementById('carouselDots');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxClose = document.getElementById('lightboxClose');
    const lightboxPrev = document.getElementById('lightboxPrev');
    const lightboxNext = document.getElementById('lightboxNext');

    // ==========================================================
    // 1. STICKY NAVBAR
    // ==========================================================
    let lastScroll = 0;
    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;
        if (scrollY > 80) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        lastScroll = scrollY;
    });

    // ==========================================================
    // 2. MOBILE HAMBURGER MENU
    // ==========================================================
    let overlay = document.createElement('div');
    overlay.className = 'nav-overlay';
    document.body.appendChild(overlay);

    function toggleMenu() {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('open');
        overlay.classList.toggle('active');
        document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
    }

    hamburger.addEventListener('click', toggleMenu);
    overlay.addEventListener('click', toggleMenu);

    navLinks.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            if (navLinks.classList.contains('open')) {
                toggleMenu();
            }
        });
    });

    // ==========================================================
    // 3. ACTIVE NAV LINK ON SCROLL
    // ==========================================================
    const sections = document.querySelectorAll('section[id]');
    const navLinkEls = document.querySelectorAll('.nav-link');

    function highlightNav() {
        const scrollPos = window.scrollY + 100;
        sections.forEach(section => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            const id = section.getAttribute('id');
            if (scrollPos >= top && scrollPos < top + height) {
                navLinkEls.forEach(l => l.classList.remove('active'));
                const active = document.querySelector(`.nav-link[href="#${id}"]`);
                if (active) active.classList.add('active');
            }
        });
    }
    window.addEventListener('scroll', highlightNav);

    // ==========================================================
    // 4. DARK / LIGHT MODE TOGGLE
    // ==========================================================
    const savedTheme = localStorage.getItem('thenmanam-theme');
    if (savedTheme) {
        document.documentElement.setAttribute('data-theme', savedTheme);
    }

    themeToggle.addEventListener('click', () => {
        const current = document.documentElement.getAttribute('data-theme');
        const next = current === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', next);
        localStorage.setItem('thenmanam-theme', next);
    });

    // ==========================================================
    // 5. SCROLL-TRIGGERED REVEAL ANIMATIONS
    // ==========================================================
    const revealElements = document.querySelectorAll('.reveal');

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // ==========================================================
    // 6. PARALLAX HERO BACKGROUND
    // ==========================================================
    const heroBg = document.querySelector('.hero-bg img');
    if (heroBg) {
        window.addEventListener('scroll', () => {
            const scrolled = window.scrollY;
            if (scrolled < window.innerHeight) {
                heroBg.style.transform = `scale(1.05) translateY(${scrolled * 0.3}px)`;
            }
        });
    }

    // ==========================================================
    // 7. MENU FILTER TABS
    // ==========================================================
    const filterBtns = document.querySelectorAll('.menu-filters .filter-btn');
    const menuCards = document.querySelectorAll('.menu-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const filter = btn.dataset.filter;

            // Update active button
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            // Filter cards
            menuCards.forEach(card => {
                const category = card.dataset.category;
                if (filter === 'all' || category === filter) {
                    card.classList.remove('hidden');
                    card.style.animation = 'fadeUp 0.5s ease forwards';
                } else {
                    card.classList.add('hidden');
                }
            });
        });
    });

    // ==========================================================
    // 8. REVIEWS CAROUSEL
    // ==========================================================
    const reviewCards = carouselTrack ? carouselTrack.querySelectorAll('.review-card') : [];
    let currentSlide = 0;
    const totalSlides = reviewCards.length;

    // Create dots
    if (carouselDots && totalSlides > 0) {
        for (let i = 0; i < totalSlides; i++) {
            const dot = document.createElement('button');
            dot.className = `carousel-dot${i === 0 ? ' active' : ''}`;
            dot.setAttribute('aria-label', `Go to review ${i + 1}`);
            dot.addEventListener('click', () => goToSlide(i));
            carouselDots.appendChild(dot);
        }
    }

    function goToSlide(index) {
        currentSlide = index;
        if (carouselTrack) {
            carouselTrack.style.transform = `translateX(-${currentSlide * 100}%)`;
        }
        // Update dots
        const dots = carouselDots ? carouselDots.querySelectorAll('.carousel-dot') : [];
        dots.forEach((d, i) => d.classList.toggle('active', i === currentSlide));
    }

    if (carouselPrev) {
        carouselPrev.addEventListener('click', () => {
            goToSlide(currentSlide === 0 ? totalSlides - 1 : currentSlide - 1);
        });
    }

    if (carouselNext) {
        carouselNext.addEventListener('click', () => {
            goToSlide(currentSlide === totalSlides - 1 ? 0 : currentSlide + 1);
        });
    }

    // Auto-play carousel
    let autoPlay = setInterval(() => {
        if (totalSlides > 0) {
            goToSlide(currentSlide === totalSlides - 1 ? 0 : currentSlide + 1);
        }
    }, 5000);

    // Pause on hover
    const carouselEl = document.getElementById('reviewsCarousel');
    if (carouselEl) {
        carouselEl.addEventListener('mouseenter', () => clearInterval(autoPlay));
        carouselEl.addEventListener('mouseleave', () => {
            autoPlay = setInterval(() => {
                goToSlide(currentSlide === totalSlides - 1 ? 0 : currentSlide + 1);
            }, 5000);
        });
    }

    // ==========================================================
    // 9. POPULAR TIMES BAR CHART
    // ==========================================================
    const timesData = {
        mon: [10, 15, 30, 55, 70, 85, 95, 75, 60, 40, 25, 15],
        tue: [12, 18, 35, 50, 65, 80, 90, 70, 55, 35, 20, 10],
        wed: [15, 20, 38, 58, 72, 88, 92, 78, 62, 42, 28, 18],
        thu: [10, 16, 32, 52, 68, 82, 88, 72, 58, 38, 22, 12],
        fri: [18, 25, 42, 62, 78, 92, 98, 85, 70, 50, 35, 22],
        sat: [20, 30, 48, 68, 85, 95, 100, 90, 78, 58, 40, 28],
        sun: [22, 28, 45, 65, 82, 92, 98, 88, 75, 55, 38, 25]
    };

    const timeLabels = ['11a', '12p', '1p', '2p', '3p', '4p', '5p', '6p', '7p', '8p', '9p', '10p'];
    const timesChart = document.getElementById('timesChart');
    const dayBtns = document.querySelectorAll('.day-btn');

    function renderChart(day) {
        if (!timesChart) return;
        const data = timesData[day];
        timesChart.innerHTML = '';

        data.forEach((val, i) => {
            const bar = document.createElement('div');
            bar.className = 'time-bar';
            bar.style.height = `${val}%`;

            // Color intensity based on busyness
            if (val > 80) {
                bar.style.background = 'var(--clr-primary)';
            } else if (val > 50) {
                bar.style.background = 'var(--clr-secondary)';
            } else {
                bar.style.background = 'var(--clr-border)';
            }

            // Current hour highlight
            const now = new Date();
            const currentHour = now.getHours();
            if (currentHour === i + 11) {
                bar.classList.add('current');
            }

            // Label
            const label = document.createElement('span');
            label.className = 'time-label';
            label.textContent = timeLabels[i];
            bar.appendChild(label);

            // Tooltip
            const tooltip = document.createElement('span');
            tooltip.className = 'time-tooltip';
            tooltip.textContent = val > 80 ? 'Very Busy' : val > 50 ? 'Busy' : 'Not Busy';
            bar.appendChild(tooltip);

            timesChart.appendChild(bar);
        });
    }

    // Set initial day from current day
    const days = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
    const today = days[new Date().getDay()];
    dayBtns.forEach(btn => {
        btn.classList.toggle('active', btn.dataset.day === today);
        btn.addEventListener('click', () => {
            dayBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderChart(btn.dataset.day);
        });
    });
    renderChart(today);

    // ==========================================================
    // 10. GALLERY LIGHTBOX
    // ==========================================================
    const galleryItems = document.querySelectorAll('.gallery-item');
    const galleryImages = [];
    let currentGalleryIndex = 0;

    galleryItems.forEach((item) => {
        const img = item.querySelector('img');
        if (img) {
            galleryImages.push(img.src);
            item.addEventListener('click', () => {
                currentGalleryIndex = parseInt(item.dataset.index);
                openLightbox(galleryImages[currentGalleryIndex]);
            });
        }
    });

    function openLightbox(src) {
        if (lightboxImg) lightboxImg.src = src;
        if (lightbox) lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
        if (lightbox) lightbox.classList.remove('active');
        document.body.style.overflow = '';
    }

    if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
    if (lightbox) lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) closeLightbox();
    });

    if (lightboxPrev) {
        lightboxPrev.addEventListener('click', (e) => {
            e.stopPropagation();
            currentGalleryIndex = currentGalleryIndex === 0 ? galleryImages.length - 1 : currentGalleryIndex - 1;
            if (lightboxImg) lightboxImg.src = galleryImages[currentGalleryIndex];
        });
    }

    if (lightboxNext) {
        lightboxNext.addEventListener('click', (e) => {
            e.stopPropagation();
            currentGalleryIndex = currentGalleryIndex === galleryImages.length - 1 ? 0 : currentGalleryIndex + 1;
            if (lightboxImg) lightboxImg.src = galleryImages[currentGalleryIndex];
        });
    }

    // Keyboard navigation for lightbox
    document.addEventListener('keydown', (e) => {
        if (!lightbox || !lightbox.classList.contains('active')) return;
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft' && lightboxPrev) lightboxPrev.click();
        if (e.key === 'ArrowRight' && lightboxNext) lightboxNext.click();
    });

    // ==========================================================
    // 11. GALLERY FILTER
    // ==========================================================
    const galleryFilterBtns = document.querySelectorAll('[data-gallery-filter]');
    galleryFilterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const filter = btn.dataset.galleryFilter;
            galleryFilterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            galleryItems.forEach(item => {
                const cat = item.dataset.galleryCat;
                if (filter === 'all' || cat === filter) {
                    item.classList.remove('hidden');
                } else {
                    item.classList.add('hidden');
                }
            });
        });
    });

    // ==========================================================
    // 12. SMOOTH SCROLL FOR ANCHOR LINKS
    // ==========================================================
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', (e) => {
            const target = document.querySelector(link.getAttribute('href'));
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // ==========================================================
    // 13. COUNTER ANIMATION (for rating bars)
    // ==========================================================
    const ratingBars = document.querySelectorAll('.rating-bar-fill');
    const ratingObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const bar = entry.target;
                const width = bar.style.width;
                bar.style.width = '0%';
                setTimeout(() => {
                    bar.style.width = width;
                }, 100);
                ratingObserver.unobserve(bar);
            }
        });
    }, { threshold: 0.5 });

    ratingBars.forEach(bar => ratingObserver.observe(bar));

});
