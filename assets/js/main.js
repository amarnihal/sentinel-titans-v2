// Main JavaScript file for Sentinel Titans website
console.log('Sentinel Titans website loaded');

// Navigation scroll logic and mobile menu functionality
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM fully loaded');
    
    const navbar = document.getElementById('navbar');
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    let lastScrollTop = 0;
    let scrollTimeout;
    
    // Navbar scroll behavior
    window.addEventListener('scroll', function() {
        clearTimeout(scrollTimeout);
        
        scrollTimeout = setTimeout(function() {
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
            
            if (scrollTop > lastScrollTop && scrollTop > 100) {
                // Scrolling down - hide navbar
                navbar.style.transform = 'translateY(-100%)';
            } else {
                // Scrolling up - show navbar
                navbar.style.transform = 'translateY(0)';
            }
            
            lastScrollTop = scrollTop <= 0 ? 0 : scrollTop; // For Mobile or negative scrolling
        }, 10); // Small delay to prevent excessive calls
    });
    
    // Mobile menu toggle
    mobileMenuBtn.addEventListener('click', function() {
        mobileMenu.classList.toggle('hidden');
    });
    
    // Close mobile menu when clicking on links
    const mobileLinks = mobileMenu.querySelectorAll('a');
    mobileLinks.forEach(link => {
        link.addEventListener('click', function() {
            mobileMenu.classList.add('hidden');
        });
    });
    
    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('a[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                const offsetTop = targetElement.offsetTop - 80; // Account for fixed navbar height
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Simple Hero Slideshow (right-to-left, 2.5s per slide)
    const heroSlidesContainer = document.querySelector('.hero-slides');
    let heroSlides = [];
    let heroCurrentIndex = 0;
    let heroIntervalId = null;

    // Use all 10 images from assets/images/slideshow
    const heroImagePaths = [
        '/assets/images/slideshow/AdobeStock_107329075.jpeg',
        '/assets/images/slideshow/AdobeStock_432946205_Editorial_Use_Only.jpeg',
        '/assets/images/slideshow/AdobeStock_446956552_Editorial_Use_Only.jpeg',
        '/assets/images/slideshow/AdobeStock_457426544_Editorial_Use_Only.jpeg',
        '/assets/images/slideshow/AdobeStock_483040333.jpeg',
        '/assets/images/slideshow/AdobeStock_509644138_Editorial_Use_Only.jpeg',
        '/assets/images/slideshow/AdobeStock_606249740.jpeg',
        '/assets/images/slideshow/AdobeStock_606249794.jpeg',
        '/assets/images/slideshow/AdobeStock_625646679_Editorial_Use_Only.jpeg',
        '/assets/images/slideshow/AdobeStock_732506762.jpeg'
    ];

    // Clone the first slide at the end so motion always stays right-to-left
    const heroImagePathsLoop = [...heroImagePaths, heroImagePaths[0]];

    if (heroSlidesContainer && heroImagePathsLoop.length) {
        heroSlidesContainer.innerHTML = heroImagePathsLoop
            .map(src => `<div class="hero-slide" style="background-image: url('${src}');"></div>`)
            .join('');
        heroSlides = heroSlidesContainer.querySelectorAll('.hero-slide');
    }

    function heroGoToSlide(index) {
        if (!heroSlidesContainer || !heroSlides.length) return;
        heroCurrentIndex = index;
        const offsetPercent = -index * 100; // move strip left, new slide comes from right
        heroSlidesContainer.style.transform = `translateX(${offsetPercent}%)`;
    }

    const HERO_TRANSITION_MS = 800; // must match CSS transition on .hero-slides

    function heroNextSlide() {
        if (!heroSlides.length) return;
        const lastIndex = heroSlides.length - 1; // cloned first slide
        const nextIndex = heroCurrentIndex + 1;
        heroGoToSlide(nextIndex);

        // When reaching cloned slide, jump back to real slide 0 with no visible reverse animation
        if (nextIndex === lastIndex) {
            setTimeout(() => {
                // Temporarily disable transition to jump instantly
                heroSlidesContainer.style.transition = 'none';
                heroGoToSlide(0);

                // Force reflow so browser applies the "no transition" style
                void heroSlidesContainer.offsetWidth;

                // Restore transition for next moves
                heroSlidesContainer.style.transition = 'transform 0.8s ease-in-out';
            }, HERO_TRANSITION_MS);
        }
    }

    function heroPrevSlide() {
        if (!heroSlides.length) return;
        const prevIndex = (heroCurrentIndex - 1 + heroSlides.length) % heroSlides.length;
        heroGoToSlide(prevIndex);
    }

    function heroStartSlideshow() {
        if (!heroSlides.length) return;
        if (heroIntervalId) clearInterval(heroIntervalId);
        heroIntervalId = setInterval(heroNextSlide, 2500); // 2.5 seconds
    }

    function heroStopSlideshow() {
        if (heroIntervalId) {
            clearInterval(heroIntervalId);
            heroIntervalId = null;
        }
    }

    // Pause on hover and initialize
    const heroSlideshow = document.querySelector('.hero-slideshow');
    if (heroSlideshow && heroSlides.length > 0) {
        heroSlideshow.addEventListener('mouseenter', heroStopSlideshow);
        heroSlideshow.addEventListener('mouseleave', heroStartSlideshow);
        heroGoToSlide(0);
        heroStartSlideshow();
    }

    // --- Mega Menu Interactions ---
    // Simple, reliable approach: single container handles all hover logic
    (function setupMegaMenuInteractions() {
        const vehiclesGroup = document.getElementById('vehicles-nav-group');
        if (!vehiclesGroup) return;

        const megaMenu = vehiclesGroup.querySelector('.mega-menu');
        const triggerLink = vehiclesGroup.querySelector('.vehicles-trigger');
        const bridge = vehiclesGroup.querySelector('.menu-bridge');
        const navbar = document.getElementById('navbar');
        let closeTimer = null;

        // Calculate and set mega menu position below navbar
        function updateMegaMenuPosition() {
            if (!megaMenu || !navbar) return;
            const navbarRect = navbar.getBoundingClientRect();
            const navbarHeight = navbarRect.bottom;
            megaMenu.style.top = `${navbarHeight}px`;
            if (bridge) {
                bridge.style.top = `${navbarHeight - 16}px`; // 1rem gap
            }
        }

        // Update position on load and resize
        updateMegaMenuPosition();
        window.addEventListener('resize', updateMegaMenuPosition);

        function showMenu() {
            // Cancel any pending close
            if (closeTimer) {
                clearTimeout(closeTimer);
                closeTimer = null;
            }
            
            vehiclesGroup.classList.add('menu-open');
            if (megaMenu) {
                megaMenu.setAttribute('aria-hidden', 'false');
            }
            if (triggerLink) {
                triggerLink.setAttribute('aria-expanded', 'true');
            }
        }

        function hideMenu() {
            vehiclesGroup.classList.remove('menu-open');
            if (megaMenu) {
                megaMenu.setAttribute('aria-hidden', 'true');
            }
            if (triggerLink) {
                triggerLink.setAttribute('aria-expanded', 'false');
            }
        }

        // When mouse enters the entire container (trigger, bridge, or menu)
        vehiclesGroup.addEventListener('mouseenter', showMenu);

        // When mouse leaves the entire container
        vehiclesGroup.addEventListener('mouseleave', () => {
            closeTimer = setTimeout(() => {
                hideMenu();
                closeTimer = null;
            }, 150);
        });

        // Click on trigger to toggle (for accessibility and mobile)
        if (triggerLink) {
            triggerLink.setAttribute('aria-haspopup', 'true');
            triggerLink.setAttribute('aria-expanded', 'false');
            
            triggerLink.addEventListener('click', (e) => {
                e.preventDefault();
                if (vehiclesGroup.classList.contains('menu-open')) {
                    hideMenu();
                } else {
                    showMenu();
                }
            });
        }

        // Close when clicking outside
        document.addEventListener('click', (e) => {
            if (!vehiclesGroup.contains(e.target)) {
                hideMenu();
            }
        });

        // Close on Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && vehiclesGroup.classList.contains('menu-open')) {
                hideMenu();
            }
        });
    })();

    // --- Mega Menu: Tabbed Category Content ---
    (function setupMegaMenuTabs() {
        const menu = document.querySelector('.mega-menu');
        if (!menu) return;
        const tabs = menu.querySelectorAll('#mega-menu-tabs .vehicle-tab');
        const content = menu.querySelector('#mega-menu-content');
        if (!tabs.length || !content) return;

        // Map for safety with database keys
        const validCategories = new Set(['suv', 'sedan', 'truck', 'limousine', 'vip', 'cash-transit', 'special-purpose']);

        function generateCard(vehicle) {
            const img = vehicle.thumbnail || ((vehicle.images && vehicle.images.length) ? vehicle.images[0] : 'assets/images/featured-cars/suvs/mercedes/mercedes-g63.png');
            const href = `${vehicle.id}.html`;
            return `
                <div class="group flex flex-col items-center text-center">
                    <div class="mega-img-box">
                        <img src="${img}" alt="${vehicle.name}" class="block max-h-full w-auto">
                    </div>
                    <h4 class="font-playfair text-base text-white mt-2">${vehicle.name}</h4>
                    <a href="${href}" class="explore-btn inline-block font-playfair font-medium text-white border border-white px-4 py-2 hover:bg-white hover:text-primary-bg transition-all duration-300 mt-4 mx-auto">Explore</a>
                </div>
            `;
        }

        function emptyState(label) {
            return `
                <div class="col-span-full text-center py-8">
                    <h3 class="font-playfair text-xl text-white mb-2">${label}</h3>
                    <p class="font-inter text-body-text text-sm">No vehicles are available in this category yet.</p>
                </div>
            `;
        }

        function displayCategory(category) {
            try {
                if (!validCategories.has(category)) {
                    content.innerHTML = emptyState('Coming Soon');
                    return;
                }
                let vehicles = [];
                // Prefer helper if available, else read database directly
                if (typeof getVehiclesByCategory === 'function') {
                    vehicles = getVehiclesByCategory(category) || [];
                } else if (typeof vehiclesDatabase !== 'undefined') {
                    vehicles = vehiclesDatabase[category] || [];
                }
                if (!vehicles.length) {
                    content.innerHTML = emptyState('No Vehicles Found');
                    return;
                }
                // Show featured first if present
                const featured = vehicles.filter(v => v.featured);
                const others = vehicles.filter(v => !v.featured);
                const ordered = [...featured, ...others].slice(0, 6); // show up to 6
                content.innerHTML = ordered.map(generateCard).join('');

                // Images auto-fit inside fixed-height boxes; no extra JS needed
            } catch (e) {
                console.error('Mega menu populate error:', e);
                content.innerHTML = emptyState('Error loading vehicles');
            }
        }

        function setActiveTab(activeTab) {
            tabs.forEach(t => {
                t.classList.remove('active', 'text-[#B30000]', 'border-[#B30000]');
                t.classList.add('text-body-text', 'border-transparent');
            });
            activeTab.classList.add('active', 'text-[#B30000]', 'border-[#B30000]');
            activeTab.classList.remove('text-body-text', 'border-transparent');
        }

        tabs.forEach(tab => {
            tab.addEventListener('click', () => {
                const category = tab.getAttribute('data-category');
                setActiveTab(tab);
                displayCategory(category);
            });
            tab.addEventListener('mouseenter', () => {
                if (window.matchMedia('(hover: hover)').matches) {
                    const category = tab.getAttribute('data-category');
                    setActiveTab(tab);
                    displayCategory(category);
                }
            });
        });

        // Initialize default tab (SUVs)
        const defaultTab = menu.querySelector('#mega-menu-tabs .vehicle-tab[data-category="suv"]') || tabs[0];
        if (defaultTab) {
            setActiveTab(defaultTab);
            displayCategory(defaultTab.getAttribute('data-category'));
        }
    })();

    // Jeep Wrangler Slideshow Functionality
    const jeepSlides = document.querySelectorAll('.jeep-slide');
    const jeepIndicators = document.querySelectorAll('.jeep-indicator');
    const jeepPrevButton = document.querySelector('.jeep-prev-slide');
    const jeepNextButton = document.querySelector('.jeep-next-slide');
    let currentJeepSlide = 0;
    let jeepSlideInterval;

    function showJeepSlide(index) {
        // Remove all classes from slides
        jeepSlides.forEach(slide => {
            slide.classList.remove('active', 'prev');
        });
        jeepIndicators.forEach(indicator => indicator.classList.remove('active'));
        
        // Show current slide
        jeepSlides[index].classList.add('active');
        jeepIndicators[index].classList.add('active');
        
        currentJeepSlide = index;
    }

    function nextJeepSlide() {
        const nextIndex = (currentJeepSlide + 1) % jeepSlides.length;
        showJeepSlide(nextIndex);
    }

    function prevJeepSlide() {
        const prevIndex = (currentJeepSlide - 1 + jeepSlides.length) % jeepSlides.length;
        showJeepSlide(prevIndex);
    }

    function startJeepSlideshow() {
        jeepSlideInterval = setInterval(nextJeepSlide, 4000); // Change slide every 4 seconds
    }

    function stopJeepSlideshow() {
        clearInterval(jeepSlideInterval);
    }

    // Event listeners for Jeep slideshow
    if (jeepNextButton) {
        jeepNextButton.addEventListener('click', () => {
            nextJeepSlide();
            stopJeepSlideshow();
            startJeepSlideshow(); // Restart timer
        });
    }

    if (jeepPrevButton) {
        jeepPrevButton.addEventListener('click', () => {
            prevJeepSlide();
            stopJeepSlideshow();
            startJeepSlideshow(); // Restart timer
        });
    }

    // Jeep indicator click events
    jeepIndicators.forEach((indicator, index) => {
        indicator.addEventListener('click', () => {
            showJeepSlide(index);
            stopJeepSlideshow();
            startJeepSlideshow(); // Restart timer
        });
    });

    // Pause Jeep slideshow on hover
    const jeepSlideshowContainer = document.querySelector('.jeep-slideshow-container');
    if (jeepSlideshowContainer) {
        jeepSlideshowContainer.addEventListener('mouseenter', stopJeepSlideshow);
        jeepSlideshowContainer.addEventListener('mouseleave', startJeepSlideshow);
    }

    // Start the Jeep slideshow
    startJeepSlideshow();

    // Vehicle Gallery Thumbnails Logic
    const mainImage = document.getElementById('main-image');
    const thumbnails = document.querySelectorAll('#thumbnail-container .thumbnail');
    if (mainImage && thumbnails.length) {
        thumbnails.forEach(thumb => {
            thumb.addEventListener('click', () => {
                mainImage.src = thumb.src;
                thumbnails.forEach(t => {
                    t.classList.remove('border-white');
                    t.classList.add('border-transparent');
                });
                thumb.classList.remove('border-transparent');
                thumb.classList.add('border-white');
            });
        });
    }

    // Keyboard navigation for hero slideshow
    document.addEventListener('keydown', (e) => {
        if (!heroSlides.length) return;
        if (e.key === 'ArrowLeft') {
            heroPrevSlide();
            heroStopSlideshow();
            heroStartSlideshow();
        } else if (e.key === 'ArrowRight') {
            heroNextSlide();
            heroStopSlideshow();
            heroStartSlideshow();
        }
    });

    // --- Company Brochure Email Modal (Section 2) ---
    (function setupBrochureModal() {
        const triggerBtn = document.getElementById('company-brochure-btn-main');
        const modal = document.getElementById('brochure-modal');
        if (!triggerBtn || !modal) return;

        const closeBtn = document.getElementById('brochure-modal-close');
        const cancelBtn = document.getElementById('brochure-modal-cancel');
        const form = document.getElementById('brochure-modal-form');
        const emailInput = document.getElementById('brochure-email');
        const message = document.getElementById('brochure-modal-message');

        function openModal() {
            modal.classList.remove('hidden');
            document.body.style.overflow = 'hidden';
            if (message) {
                message.classList.add('hidden');
            }
            if (emailInput) {
                emailInput.focus();
            }
        }

        function closeModal() {
            modal.classList.add('hidden');
            document.body.style.overflow = '';
        }

        triggerBtn.addEventListener('click', (e) => {
            e.preventDefault();
            openModal();
        });

        if (closeBtn) {
            closeBtn.addEventListener('click', (e) => {
                e.preventDefault();
                closeModal();
            });
        }

        if (cancelBtn) {
            cancelBtn.addEventListener('click', (e) => {
                e.preventDefault();
                closeModal();
            });
        }

        // Close when clicking outside the dialog
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeModal();
            }
        });

        // Close on Escape key when modal is open
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
                closeModal();
            }
        });

        // Handle submit (show a short confirmation, then close)
        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                const value = emailInput ? emailInput.value.trim() : '';
                if (!value) {
                    if (emailInput) {
                        emailInput.focus();
                    }
                    return;
                }

                if (message) {
                    message.classList.remove('hidden');
                }

                setTimeout(() => {
                    closeModal();
                    if (form) {
                        form.reset();
                    }
                }, 1200);
            });
        }
    })();
}); 