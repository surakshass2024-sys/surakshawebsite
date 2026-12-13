/* =====================================================
   SURAKSHA SECURITY SERVICES
   Main JavaScript File - main.js
   ===================================================== */

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    
    // ==================== GLOBAL VARIABLES ====================
    const header = document.getElementById('header');
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    const backToTopBtn = document.getElementById('backToTop');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // ==================== MOBILE NAVIGATION ====================
    /**
     * Toggle mobile navigation menu
     * Adds/removes 'active' class to hamburger and nav menu
     */
    function toggleMobileMenu() {
        if (hamburger && navMenu) {
            hamburger.addEventListener('click', function() {
                hamburger.classList.toggle('active');
                navMenu.classList.toggle('active');
                // Prevent body scroll when menu is open
                document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
            });
            
            // Close menu when clicking on a nav link
            navLinks.forEach(link => {
                link.addEventListener('click', function() {
                    hamburger.classList.remove('active');
                    navMenu.classList.remove('active');
                    document.body.style.overflow = '';
                });
            });
            
            // Close menu when clicking outside
            document.addEventListener('click', function(e) {
                if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
                    hamburger.classList.remove('active');
                    navMenu.classList.remove('active');
                    document.body.style.overflow = '';
                }
            });
        }
    }
    
    // ==================== STICKY HEADER ====================
    /**
     * Add 'scrolled' class to header when page is scrolled
     * Changes header appearance on scroll
     */
    function handleStickyHeader() {
        if (header) {
            window.addEventListener('scroll', function() {
                if (window.scrollY > 100) {
                    header.classList.add('scrolled');
                } else {
                    header.classList.remove('scrolled');
                }
            });
        }
    }
    
    // ==================== BACK TO TOP BUTTON ====================
    /**
     * Show/hide back to top button based on scroll position
     * Smooth scroll to top when clicked
     */
    function handleBackToTop() {
        if (backToTopBtn) {
            // Show/hide button on scroll
            window.addEventListener('scroll', function() {
                if (window.scrollY > 500) {
                    backToTopBtn.classList.add('visible');
                } else {
                    backToTopBtn.classList.remove('visible');
                }
            });
            
            // Scroll to top on click
            backToTopBtn.addEventListener('click', function() {
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
            });
        }
    }
    
    // ==================== SMOOTH SCROLLING ====================
    /**
     * Enable smooth scrolling for all anchor links
     * Handles both same-page and cross-page links
     */
    function enableSmoothScroll() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                const href = this.getAttribute('href');
                
                // Skip if it's just "#" or empty
                if (href === '#' || href === '') return;
                
                const target = document.querySelector(href);
                
                if (target) {
                    e.preventDefault();
                    
                    // Calculate offset for sticky header
                    const headerHeight = header ? header.offsetHeight : 0;
                    const targetPosition = target.getBoundingClientRect().top + window.scrollY - headerHeight - 20;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }
    
    // ==================== ACTIVE NAVIGATION LINK ====================
    /**
     * Highlight current page in navigation
     * Based on current URL
     */
    function setActiveNavLink() {
        const currentPage = window.location.pathname.split('/').pop() || 'index.html';
        
        navLinks.forEach(link => {
            const linkPage = link.getAttribute('href');
            if (linkPage === currentPage) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });
    }
    
    // ==================== TESTIMONIAL SLIDER ====================
    /**
     * Initialize and control testimonial slider
     * Supports auto-play, navigation buttons, and dots
     */
    function initTestimonialSlider() {
        const slider = document.getElementById('testimonialSlider');
        if (!slider) return;
        
        const track = slider.querySelector('.testimonial-track');
        const cards = slider.querySelectorAll('.testimonial-card');
        const prevBtn = document.getElementById('prevBtn');
        const nextBtn = document.getElementById('nextBtn');
        const dotsContainer = document.getElementById('sliderDots');
        
        if (!track || cards.length === 0) return;
        
        let currentIndex = 0;
        let slidesPerView = getSlidesPerView();
        let totalSlides = Math.ceil(cards.length / slidesPerView);
        let autoPlayInterval;
        
        // Determine slides per view based on screen width
        function getSlidesPerView() {
            if (window.innerWidth < 768) return 1;
            if (window.innerWidth < 992) return 2;
            return 3;
        }
        
        // Create dots for navigation
        function createDots() {
            if (!dotsContainer) return;
            
            dotsContainer.innerHTML = '';
            for (let i = 0; i < totalSlides; i++) {
                const dot = document.createElement('span');
                dot.classList.add('dot');
                if (i === 0) dot.classList.add('active');
                dot.addEventListener('click', () => goToSlide(i));
                dotsContainer.appendChild(dot);
            }
        }
        
        // Update dots active state
        function updateDots() {
            if (!dotsContainer) return;
            
            const dots = dotsContainer.querySelectorAll('.dot');
            dots.forEach((dot, index) => {
                dot.classList.toggle('active', index === currentIndex);
            });
        }
        
        // Go to specific slide
        function goToSlide(index) {
            currentIndex = index;
            
            // Handle boundaries
            if (currentIndex < 0) currentIndex = totalSlides - 1;
            if (currentIndex >= totalSlides) currentIndex = 0;
            
            // Calculate translation
            const cardWidth = cards[0].offsetWidth + 20; // Include gap
            const translateX = -(currentIndex * cardWidth * slidesPerView);
            
            track.style.transform = `translateX(${translateX}px)`;
            updateDots();
        }
        
        // Next slide
        function nextSlide() {
            goToSlide(currentIndex + 1);
        }
        
        // Previous slide
        function prevSlide() {
            goToSlide(currentIndex - 1);
        }
        
        // Start auto-play
        function startAutoPlay() {
            autoPlayInterval = setInterval(nextSlide, 5000);
        }
        
        // Stop auto-play
        function stopAutoPlay() {
            clearInterval(autoPlayInterval);
        }
        
        // Event listeners
        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                prevSlide();
                stopAutoPlay();
                startAutoPlay();
            });
        }
        
        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                nextSlide();
                stopAutoPlay();
                startAutoPlay();
            });
        }
        
        // Pause on hover
        slider.addEventListener('mouseenter', stopAutoPlay);
        slider.addEventListener('mouseleave', startAutoPlay);
        
        // Handle resize
        window.addEventListener('resize', function() {
            const newSlidesPerView = getSlidesPerView();
            if (newSlidesPerView !== slidesPerView) {
                slidesPerView = newSlidesPerView;
                totalSlides = Math.ceil(cards.length / slidesPerView);
                currentIndex = 0;
                createDots();
                goToSlide(0);
            }
        });
        
        // Touch/Swipe support for mobile
        let touchStartX = 0;
        let touchEndX = 0;
        
        track.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
            stopAutoPlay();
        }, { passive: true });
        
        track.addEventListener('touchend', (e) => {
            touchEndX = e.changedTouches[0].screenX;
            handleSwipe();
            startAutoPlay();
        }, { passive: true });
        
        function handleSwipe() {
            const swipeThreshold = 50;
            const diff = touchStartX - touchEndX;
            
            if (diff > swipeThreshold) {
                nextSlide();
            } else if (diff < -swipeThreshold) {
                prevSlide();
            }
        }
        
        // Initialize
        createDots();
        startAutoPlay();
    }
    
    // ==================== COUNTER ANIMATION ====================
    /**
     * Animate counting numbers in statistics section
     * Triggered when element comes into view
     */
    function initCounterAnimation() {
        const counters = document.querySelectorAll('.stat-number[data-count]');
        
        if (counters.length === 0) return;
        
        const animateCounter = (counter) => {
            const target = parseInt(counter.getAttribute('data-count'));
            const duration = 2000; // 2 seconds
            const step = target / (duration / 16); // 60fps
            let current = 0;
            
            const updateCounter = () => {
                current += step;
                if (current < target) {
                    counter.textContent = Math.floor(current);
                    requestAnimationFrame(updateCounter);
                } else {
                    counter.textContent = target;
                }
            };
            
            updateCounter();
        };
        
        // Use Intersection Observer to trigger animation when visible
        const observerOptions = {
            threshold: 0.5,
            rootMargin: '0px'
        };
        
        const counterObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateCounter(entry.target);
                    counterObserver.unobserve(entry.target);
                }
            });
        }, observerOptions);
        
        counters.forEach(counter => {
            counterObserver.observe(counter);
        });
    }
    
    // ==================== SCROLL ANIMATIONS ====================
    /**
     * Add animation classes to elements when they come into view
     * Uses Intersection Observer for performance
     */
    function initScrollAnimations() {
        const animatedElements = document.querySelectorAll('.service-card, .badge-item, .why-item, .mv-card, .cctv-card, .benefit-item, .value-item');
        
        if (animatedElements.length === 0) return;
        
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        const animationObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    // Add staggered delay based on index
                    setTimeout(() => {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                    }, index * 100);
                    
                    animationObserver.unobserve(entry.target);
                }
            });
        }, observerOptions);
        
        animatedElements.forEach(element => {
            element.style.opacity = '0';
            element.style.transform = 'translateY(30px)';
            element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            animationObserver.observe(element);
        });
    }
    
    // ==================== HERO PARTICLES EFFECT ====================
    /**
     * Create floating particle effect in hero section
     * Adds visual interest to the background
     */
    function initHeroParticles() {
        const particlesContainer = document.getElementById('particles');
        
        if (!particlesContainer) return;
        
        const particleCount = 50;
        
        for (let i = 0; i < particleCount; i++) {
            createParticle(particlesContainer);
        }
        
        function createParticle(container) {
            const particle = document.createElement('div');
            
            // Random properties
            const size = Math.random() * 4 + 2;
            const posX = Math.random() * 100;
            const posY = Math.random() * 100;
            const duration = Math.random() * 20 + 10;
            const delay = Math.random() * 10;
            const opacity = Math.random() * 0.5 + 0.1;
            
            // Apply styles
            particle.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                background: rgba(255, 193, 7, ${opacity});
                border-radius: 50%;
                left: ${posX}%;
                top: ${posY}%;
                animation: float ${duration}s ease-in-out ${delay}s infinite;
                pointer-events: none;
            `;
            
            container.appendChild(particle);
        }
        
        // Add floating animation keyframes dynamically
        if (!document.getElementById('particle-animation')) {
            const style = document.createElement('style');
            style.id = 'particle-animation';
            style.textContent = `
                @keyframes float {
                    0%, 100% {
                        transform: translate(0, 0) rotate(0deg);
                        opacity: 0;
                    }
                    10% {
                        opacity: 1;
                    }
                    90% {
                        opacity: 1;
                    }
                    50% {
                        transform: translate(${Math.random() * 100 - 50}px, ${Math.random() * 100 - 50}px) rotate(180deg);
                    }
                }
            `;
            document.head.appendChild(style);
        }
    }
    
    // ==================== FORM VALIDATION ====================
    /**
     * Validate contact form before submission
     * Provides user-friendly error messages
     */
    function initFormValidation() {
        const contactForm = document.getElementById('contactForm');
        
        if (!contactForm) return;
        
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form fields
            const name = document.getElementById('name');
            const phone = document.getElementById('phone');
            const email = document.getElementById('email');
            const message = document.getElementById('message');
            
            // Reset previous errors
            clearErrors();
            
            let isValid = true;
            
            // Validate name
            if (!name.value.trim()) {
                showError(name, 'Please enter your name');
                isValid = false;
            } else if (name.value.trim().length < 2) {
                showError(name, 'Name must be at least 2 characters');
                isValid = false;
            }
            
            // Validate phone
            if (!phone.value.trim()) {
                showError(phone, 'Please enter your phone number');
                isValid = false;
            } else if (!isValidPhone(phone.value)) {
                showError(phone, 'Please enter a valid 10-digit phone number');
                isValid = false;
            }
            
            // Validate email (optional but if provided, must be valid)
            if (email.value.trim() && !isValidEmail(email.value)) {
                showError(email, 'Please enter a valid email address');
                isValid = false;
            }
            
            // Validate message
            if (!message.value.trim()) {
                showError(message, 'Please enter your message');
                isValid = false;
            } else if (message.value.trim().length < 10) {
                showError(message, 'Message must be at least 10 characters');
                isValid = false;
            }
            
            // If valid, send inquiry directly to WhatsApp
            if (isValid) {
                const submitBtn = contactForm.querySelector('.btn-submit');
                const originalText = submitBtn.innerHTML;
                submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Opening WhatsApp...';
                submitBtn.disabled = true;

                const serviceField = document.getElementById('service');
                const selectedService = serviceField && serviceField.value
                    ? serviceField.options[serviceField.selectedIndex].text
                    : 'Not specified';

                const whatsappNumber = '918899254163';
                const whatsappText =
                    `Hello Suraksha Security Services!%0A%0A` +
                    `*New Website Inquiry*%0A` +
                    `*Name:* ${encodeURIComponent(name.value.trim())}%0A` +
                    `*Phone:* ${encodeURIComponent(phone.value.trim())}%0A` +
                    `*Email:* ${encodeURIComponent(email.value.trim() || 'Not provided')}%0A` +
                    `*Service:* ${encodeURIComponent(selectedService)}%0A` +
                    `*Message:* ${encodeURIComponent(message.value.trim())}`;

                const whatsappURL = `https://wa.me/${whatsappNumber}?text=${whatsappText}`;
                window.open(whatsappURL, '_blank');

                setTimeout(() => {
                    contactForm.reset();
                    showSuccessMessage();
                    submitBtn.innerHTML = originalText;
                    submitBtn.disabled = false;
                }, 500);
            }
        });
        
        // Helper function: Validate email format
        function isValidEmail(email) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            return emailRegex.test(email);
        }
        
        // Helper function: Validate phone format (Indian)
        function isValidPhone(phone) {
            const phoneRegex = /^[6-9]\d{9}$/;
            const cleanPhone = phone.replace(/[\s\-\(\)]/g, '');
            return phoneRegex.test(cleanPhone);
        }
        
        // Helper function: Show error message
        function showError(field, message) {
            field.classList.add('error');
            field.style.borderColor = '#dc3545';
            
            const errorDiv = document.createElement('div');
            errorDiv.className = 'error-message';
            errorDiv.style.cssText = 'color: #dc3545; font-size: 0.875rem; margin-top: 0.25rem;';
            errorDiv.textContent = message;
            
            field.parentNode.appendChild(errorDiv);
        }
        
        // Helper function: Clear all errors
        function clearErrors() {
            const errorMessages = document.querySelectorAll('.error-message');
            errorMessages.forEach(msg => msg.remove());
            
            const errorFields = document.querySelectorAll('.error');
            errorFields.forEach(field => {
                field.classList.remove('error');
                field.style.borderColor = '';
            });
        }
        
        // Helper function: Show success message
        function showSuccessMessage() {
            // Create success modal
            const modal = document.createElement('div');
            modal.className = 'success-modal';
            modal.style.cssText = `
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0, 0, 0, 0.8);
                display: flex;
                align-items: center;
                justify-content: center;
                z-index: 9999;
                animation: fadeIn 0.3s ease;
            `;
            
            modal.innerHTML = `
                <div style="
                    background: white;
                    padding: 3rem;
                    border-radius: 12px;
                    text-align: center;
                    max-width: 400px;
                    margin: 1rem;
                    animation: slideUp 0.3s ease;
                ">
                    <div style="
                        width: 80px;
                        height: 80px;
                        background: linear-gradient(135deg, #28a745 0%, #20c997 100%);
                        border-radius: 50%;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        margin: 0 auto 1.5rem;
                    ">
                        <i class="fas fa-check" style="font-size: 2rem; color: white;"></i>
                    </div>
                    <h3 style="color: #2c3e50; margin-bottom: 1rem; font-size: 1.5rem;">Thank You!</h3>
                    <p style="color: #6c757d; margin-bottom: 1.5rem; line-height: 1.6;">
                        Your message has been received. We will contact you shortly.
                    </p>
                    <button onclick="this.closest('.success-modal').remove()" style="
                        background: linear-gradient(135deg, #ffc107 0%, #ff9800 100%);
                        color: #0a1628;
                        border: none;
                        padding: 0.75rem 2rem;
                        border-radius: 8px;
                        font-weight: 600;
                        cursor: pointer;
                        font-size: 1rem;
                    ">
                        OK
                    </button>
                </div>
            `;
            
            // Add animation styles
            const style = document.createElement('style');
            style.textContent = `
                @keyframes fadeIn {
                    from { opacity: 0; }
                    to { opacity: 1; }
                }
                @keyframes slideUp {
                    from { opacity: 0; transform: translateY(30px); }
                    to { opacity: 1; transform: translateY(0); }
                }
            `;
            document.head.appendChild(style);
            
            document.body.appendChild(modal);
            
            // Close on backdrop click
            modal.addEventListener('click', function(e) {
                if (e.target === modal) {
                    modal.remove();
                }
            });
            
            // Auto close after 5 seconds
            setTimeout(() => {
                if (modal.parentNode) {
                    modal.remove();
                }
            }, 5000);
        }
        
        // Real-time validation on input
        const formFields = contactForm.querySelectorAll('.form-control');
        formFields.forEach(field => {
            field.addEventListener('input', function() {
                this.classList.remove('error');
                this.style.borderColor = '';
                const errorMsg = this.parentNode.querySelector('.error-message');
                if (errorMsg) errorMsg.remove();
            });
        });
    }
    
    // ==================== PRELOADER ====================
    /**
     * Hide preloader after page is fully loaded
     * Shows smooth transition effect
     */
    function hidePreloader() {
        const preloader = document.getElementById('preloader');
        
        if (preloader) {
            window.addEventListener('load', function() {
                setTimeout(() => {
                    preloader.style.opacity = '0';
                    preloader.style.visibility = 'hidden';
                    
                    setTimeout(() => {
                        preloader.remove();
                    }, 500);
                }, 500);
            });
        }
    }
    
    // ==================== LAZY LOADING IMAGES ====================
    /**
     * Lazy load images for better performance
     * Uses Intersection Observer
     */
    function initLazyLoading() {
        const lazyImages = document.querySelectorAll('img[data-src]');
        
        if (lazyImages.length === 0) return;
        
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.add('loaded');
                    imageObserver.unobserve(img);
                }
            });
        }, {
            rootMargin: '50px 0px'
        });
        
        lazyImages.forEach(img => {
            imageObserver.observe(img);
        });
    }
    
    // ==================== TYPING EFFECT ====================
    /**
     * Create typing effect for hero text
     * Cycles through multiple phrases
     */
    function initTypingEffect() {
        const typingElement = document.getElementById('typingText');
        
        if (!typingElement) return;
        
        const phrases = [
            'Security Guards',
            'CCTV Installation',
            'Event Security',
            'Corporate Protection',
            '24/7 Surveillance'
        ];
        
        let phraseIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        let typingSpeed = 100;
        
        function type() {
            const currentPhrase = phrases[phraseIndex];
            
            if (isDeleting) {
                typingElement.textContent = currentPhrase.substring(0, charIndex - 1);
                charIndex--;
                typingSpeed = 50;
            } else {
                typingElement.textContent = currentPhrase.substring(0, charIndex + 1);
                charIndex++;
                typingSpeed = 100;
            }
            
            if (!isDeleting && charIndex === currentPhrase.length) {
                isDeleting = true;
                typingSpeed = 2000; // Pause at end
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                phraseIndex = (phraseIndex + 1) % phrases.length;
                typingSpeed = 500; // Pause before next phrase
            }
            
            setTimeout(type, typingSpeed);
        }
        
        type();
    }
    
    // ==================== SCROLL PROGRESS BAR ====================
    /**
     * Show reading progress bar at top of page
     */
    function initScrollProgress() {
        // Create progress bar element
        const progressBar = document.createElement('div');
        progressBar.id = 'scrollProgress';
        progressBar.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            height: 3px;
            background: linear-gradient(135deg, #ffc107 0%, #ff9800 100%);
            z-index: 9999;
            transition: width 0.1s ease;
            width: 0%;
        `;
        document.body.appendChild(progressBar);
        
        window.addEventListener('scroll', function() {
            const windowHeight = document.documentElement.scrollHeight - window.innerHeight;
            const scrolled = (window.scrollY / windowHeight) * 100;
            progressBar.style.width = scrolled + '%';
        });
    }
    
    // ==================== SERVICE CARD TILT EFFECT ====================
    /**
     * Add subtle tilt effect on service cards hover
     * Creates 3D depth effect
     */
    function initCardTiltEffect() {
        const cards = document.querySelectorAll('.service-card, .cctv-card');
        
        cards.forEach(card => {
            card.addEventListener('mousemove', function(e) {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                
                const rotateX = (y - centerY) / 20;
                const rotateY = (centerX - x) / 20;
                
                card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
            });
            
            card.addEventListener('mouseleave', function() {
                card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
            });
        });
    }
    
    // ==================== PHONE NUMBER FORMATTING ====================
    /**
     * Format phone number input as user types
     */
    function initPhoneFormatting() {
        const phoneInput = document.getElementById('phone');
        
        if (!phoneInput) return;
        
        phoneInput.addEventListener('input', function(e) {
            // Remove non-numeric characters
            let value = e.target.value.replace(/\D/g, '');
            
            // Limit to 10 digits
            if (value.length > 10) {
                value = value.substring(0, 10);
            }
            
            e.target.value = value;
        });
    }
    
    // ==================== GALLERY LIGHTBOX ====================
    /**
     * Simple lightbox for CCTV gallery images
     */
    function initGalleryLightbox() {
        const galleryItems = document.querySelectorAll('.gallery-item');
        
        if (galleryItems.length === 0) return;
        
        galleryItems.forEach(item => {
            item.addEventListener('click', function() {
                const img = this.querySelector('img');
                if (!img) return;
                
                // Create lightbox
                const lightbox = document.createElement('div');
                lightbox.className = 'lightbox';
                lightbox.style.cssText = `
                    position: fixed;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    background: rgba(0, 0, 0, 0.95);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    z-index: 9999;
                    cursor: pointer;
                    animation: fadeIn 0.3s ease;
                `;
                
                lightbox.innerHTML = `
                    <img src="${img.src}" alt="${img.alt}" style="
                        max-width: 90%;
                        max-height: 90%;
                        object-fit: contain;
                        border-radius: 8px;
                        box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
                    ">
                    <button style="
                        position: absolute;
                        top: 20px;
                        right: 20px;
                        background: rgba(255, 255, 255, 0.1);
                        border: none;
                        color: white;
                        font-size: 2rem;
                        width: 50px;
                        height: 50px;
                        border-radius: 50%;
                        cursor: pointer;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                    ">
                        <i class="fas fa-times"></i>
                    </button>
                `;
                
                document.body.appendChild(lightbox);
                document.body.style.overflow = 'hidden';
                
                // Close on click
                lightbox.addEventListener('click', function() {
                    lightbox.remove();
                    document.body.style.overflow = '';
                });
            });
        });
    }
    
    // ==================== CURRENT YEAR IN FOOTER ====================
    /**
     * Automatically update copyright year
     */
    function updateCopyrightYear() {
        const yearElements = document.querySelectorAll('.current-year');
        const currentYear = new Date().getFullYear();
        
        yearElements.forEach(el => {
            el.textContent = currentYear;
        });
    }
    
    // ==================== INITIALIZE ALL FUNCTIONS ====================
    function init() {
        toggleMobileMenu();
        handleStickyHeader();
        handleBackToTop();
        enableSmoothScroll();
        setActiveNavLink();
        initTestimonialSlider();
        initCounterAnimation();
        initScrollAnimations();
        initHeroParticles();
        initFormValidation();
        hidePreloader();
        initLazyLoading();
        initTypingEffect();
        initScrollProgress();
        initCardTiltEffect();
        initPhoneFormatting();
        initGalleryLightbox();
        updateCopyrightYear();
        
        console.log('Suraksha Security Services - Website Initialized');
    }
    
    // Run initialization
    init();
    
});

// ==================== UTILITY FUNCTIONS ====================

/**
 * Debounce function for performance optimization
 * Limits how often a function can fire
 */
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

/**
 * Throttle function for scroll events
 * Ensures function fires at a steady rate
 */
function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

/**
 * Check if element is in viewport
 */
function isInViewport(element) {
    const rect = element.getBoundingClientRect();
    return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
}

/**
 * Format number with commas
 */
function formatNumber(num) {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

/**
 * Get URL parameters
 */
function getUrlParams() {
    const params = {};
    const searchParams = new URLSearchParams(window.location.search);
    for (const [key, value] of searchParams) {
        params[key] = value;
    }
    return params;
}

// ==================== SERVICE WORKER REGISTRATION ====================
/**
 * Register service worker for offline functionality (optional)
 * Uncomment if you want PWA features
 */
/*
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('ServiceWorker registered:', registration);
            })
            .catch(error => {
                console.log('ServiceWorker registration failed:', error);
            });
    });
}
*/