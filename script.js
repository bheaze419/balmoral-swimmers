/* ========================================
   Hero Carousel
   ======================================== */

document.addEventListener('DOMContentLoaded', () => {
    initializeHeroCarousel();
});

/**
 * Initialize hero carousel with images from hero-photos directory
 * Uses manifest.txt if available, otherwise shows gradient background
 */
async function initializeHeroCarousel() {
    const carouselTrack = document.getElementById('carouselTrack');
    const indicators = document.querySelector('.carousel-indicators');
    const prevButton = document.getElementById('prevSlide');
    const nextButton = document.getElementById('nextSlide');
    const pauseButton = document.getElementById('pauseCarousel');
    const heroCarousel = document.querySelector('.hero-carousel');
    
    if (!carouselTrack) return;
    
    let loadedImages = [];
    
    // Try to load from manifest.txt
    try {
        const response = await fetch('hero-photos/manifest.txt');
        if (response.ok) {
            const text = await response.text();
            // Filter out empty lines and comments
            const filenames = text
                .split('\n')
                .map(line => line.trim())
                .filter(line => line && !line.startsWith('#'));
            
            // Build image paths
            loadedImages = filenames.map(filename => `hero-photos/${filename}`);
            
            if (loadedImages.length > 0) {
                console.log(`✓ Found ${loadedImages.length} images in manifest.txt`);
            }
        }
    } catch (e) {
        console.log('No manifest.txt found - using gradient background');
    }
    
    // If no images found, keep gradient background and hide controls
    if (loadedImages.length === 0) {
        heroCarousel.classList.add('no-images');
        return;
    }
    
    // Build carousel slides
    carouselTrack.innerHTML = '';
    loadedImages.forEach((imagePath, index) => {
        const slide = createCarouselSlide(imagePath, index);
        carouselTrack.appendChild(slide);
    });
    
    // Build indicators
    indicators.innerHTML = '';
    loadedImages.forEach((_, index) => {
        const indicator = document.createElement('button');
        indicator.className = 'carousel-indicator';
        indicator.setAttribute('role', 'tab');
        indicator.setAttribute('aria-label', `Go to image ${index + 1}`);
        indicator.setAttribute('aria-controls', `slide-${index}`);
        indicator.dataset.index = index;
        indicators.appendChild(indicator);
    });
    
    // Initialize carousel state
    const carousel = {
        currentIndex: 0,
        slides: carouselTrack.querySelectorAll('.carousel-slide'),
        indicators: indicators.querySelectorAll('.carousel-indicator'),
        isPlaying: true,
        autoplayInterval: null,
        autoplayDelay: 5000
    };
    
    // Show first slide
    showSlide(carousel, 0);
    
    // Start autoplay
    startAutoplay(carousel);
    
    // Event listeners
    prevButton.addEventListener('click', () => {
        navigateCarousel(carousel, -1);
    });
    
    nextButton.addEventListener('click', () => {
        navigateCarousel(carousel, 1);
    });
    
    pauseButton.addEventListener('click', () => {
        toggleAutoplay(carousel, pauseButton);
    });
    
    // Indicator clicks
    carousel.indicators.forEach((indicator, index) => {
        indicator.addEventListener('click', () => {
            showSlide(carousel, index);
            resetAutoplay(carousel);
        });
    });
    
    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') {
            navigateCarousel(carousel, -1);
        } else if (e.key === 'ArrowRight') {
            navigateCarousel(carousel, 1);
        }
    });
    
    // Pause on hover/focus
    heroCarousel.addEventListener('mouseenter', () => {
        if (carousel.isPlaying) {
            stopAutoplay(carousel);
            carousel.wasPausedByHover = true;
        }
    });
    
    heroCarousel.addEventListener('mouseleave', () => {
        if (carousel.wasPausedByHover) {
            startAutoplay(carousel);
            carousel.wasPausedByHover = false;
        }
    });
    
    // Pause when page is not visible
    document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
            stopAutoplay(carousel);
        } else if (carousel.isPlaying) {
            startAutoplay(carousel);
        }
    });
}

/**
 * Create a carousel slide with image
 */
function createCarouselSlide(imagePath, index) {
    const slide = document.createElement('div');
    slide.className = 'carousel-slide';
    slide.id = `slide-${index}`;
    slide.setAttribute('role', 'tabpanel');
    slide.setAttribute('aria-label', `Image ${index + 1}`);
    
    const container = document.createElement('div');
    container.className = 'carousel-image-container';
    
    const img = document.createElement('img');
    img.src = imagePath;
    img.alt = ''; // Decorative image
    img.loading = index === 0 ? 'eager' : 'lazy';
    
    // Determine if image is larger than container
    img.onload = function() {
        const heroHeight = document.querySelector('.hero').offsetHeight;
        const heroWidth = document.querySelector('.hero').offsetWidth;
        
        if (this.naturalWidth > heroWidth || this.naturalHeight > heroHeight) {
            this.classList.add('large-image');
        }
    };
    
    container.appendChild(img);
    slide.appendChild(container);
    
    return slide;
}

/**
 * Show specific slide
 */
function showSlide(carousel, index) {
    // Update current index
    carousel.currentIndex = index;
    
    // Update slides
    carousel.slides.forEach((slide, i) => {
        if (i === index) {
            slide.classList.add('active');
            slide.setAttribute('aria-hidden', 'false');
        } else {
            slide.classList.remove('active');
            slide.setAttribute('aria-hidden', 'true');
        }
    });
    
    // Update indicators
    carousel.indicators.forEach((indicator, i) => {
        if (i === index) {
            indicator.classList.add('active');
            indicator.setAttribute('aria-selected', 'true');
        } else {
            indicator.classList.remove('active');
            indicator.setAttribute('aria-selected', 'false');
        }
    });
}

/**
 * Navigate carousel
 */
function navigateCarousel(carousel, direction) {
    let newIndex = carousel.currentIndex + direction;
    
    // Wrap around
    if (newIndex < 0) {
        newIndex = carousel.slides.length - 1;
    } else if (newIndex >= carousel.slides.length) {
        newIndex = 0;
    }
    
    showSlide(carousel, newIndex);
    resetAutoplay(carousel);
}

/**
 * Start autoplay
 */
function startAutoplay(carousel) {
    if (!carousel.isPlaying) return;
    
    stopAutoplay(carousel);
    carousel.autoplayInterval = setInterval(() => {
        navigateCarousel(carousel, 1);
    }, carousel.autoplayDelay);
}

/**
 * Stop autoplay
 */
function stopAutoplay(carousel) {
    if (carousel.autoplayInterval) {
        clearInterval(carousel.autoplayInterval);
        carousel.autoplayInterval = null;
    }
}

/**
 * Reset autoplay
 */
function resetAutoplay(carousel) {
    if (carousel.isPlaying) {
        startAutoplay(carousel);
    }
}

/**
 * Toggle autoplay
 */
function toggleAutoplay(carousel, button) {
    const pauseIcon = button.querySelector('.pause-icon');
    const playIcon = button.querySelector('.play-icon');
    
    carousel.isPlaying = !carousel.isPlaying;
    
    if (carousel.isPlaying) {
        startAutoplay(carousel);
        button.setAttribute('aria-label', 'Pause carousel');
        pauseIcon.style.display = 'block';
        playIcon.style.display = 'none';
    } else {
        stopAutoplay(carousel);
        button.setAttribute('aria-label', 'Play carousel');
        pauseIcon.style.display = 'none';
        playIcon.style.display = 'block';
    }
}

/* ========================================
   Form Validation & Accessibility
   ======================================== */

document.addEventListener('DOMContentLoaded', () => {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        initializeFormValidation(contactForm);
    }
});

/**
 * Initialize form validation with WCAG-compliant error handling
 */
function initializeFormValidation(form) {
    const errorSummary = document.getElementById('error-summary');
    const errorList = document.getElementById('error-list');
    
    // Validate on submit
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Clear previous errors
        clearErrors(form);
        
        // Collect all validation errors
        const errors = validateForm(form);
        
        if (errors.length > 0) {
            // Show error summary
            displayErrorSummary(errors, errorSummary, errorList);
            
            // Focus first error field
            const firstErrorField = document.getElementById(errors[0].fieldId);
            if (firstErrorField) {
                firstErrorField.focus();
            }
        } else {
            // Form is valid - submit via mailto
            handleFormSubmit(form);
        }
    });
    
    // Real-time validation on blur (only after initial submit attempt)
    const inputs = form.querySelectorAll('input[required], input[type="email"]');
    inputs.forEach(input => {
        input.addEventListener('blur', () => {
            // Only validate if form has been submitted before
            if (form.dataset.submitted === 'true') {
                validateField(input);
            }
        });
        
        // Clear error on input
        input.addEventListener('input', () => {
            clearFieldError(input);
        });
    });
}

/**
 * Validate entire form and return array of errors
 */
function validateForm(form) {
    const errors = [];
    
    // Name validation
    const nameField = form.querySelector('#name');
    if (!nameField.value.trim()) {
        errors.push({
            fieldId: 'name',
            message: 'Please enter your name'
        });
    }
    
    // Email validation
    const emailField = form.querySelector('#email');
    const emailValue = emailField.value.trim();
    if (!emailValue) {
        errors.push({
            fieldId: 'email',
            message: 'Please enter your email address'
        });
    } else if (!isValidEmail(emailValue)) {
        errors.push({
            fieldId: 'email',
            message: 'Please enter a valid email address (e.g., name@example.com)'
        });
    }
    
    // Mark form as submitted
    form.dataset.submitted = 'true';
    
    return errors;
}

/**
 * Validate individual field
 */
function validateField(field) {
    clearFieldError(field);
    
    const fieldId = field.id;
    let errorMessage = '';
    
    if (fieldId === 'name' && !field.value.trim()) {
        errorMessage = 'Please enter your name';
    } else if (fieldId === 'email') {
        const emailValue = field.value.trim();
        if (!emailValue) {
            errorMessage = 'Please enter your email address';
        } else if (!isValidEmail(emailValue)) {
            errorMessage = 'Please enter a valid email address (e.g., name@example.com)';
        }
    }
    
    if (errorMessage) {
        showFieldError(field, errorMessage);
    }
}

/**
 * Display error summary at top of form
 */
function displayErrorSummary(errors, summaryElement, listElement) {
    // Clear previous errors
    listElement.innerHTML = '';
    
    // Add each error to the list
    errors.forEach(error => {
        const li = document.createElement('li');
        const link = document.createElement('a');
        link.href = `#${error.fieldId}`;
        link.textContent = error.message;
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const field = document.getElementById(error.fieldId);
            if (field) {
                field.focus();
            }
        });
        li.appendChild(link);
        listElement.appendChild(li);
        
        // Also show inline error
        const field = document.getElementById(error.fieldId);
        if (field) {
            showFieldError(field, error.message);
        }
    });
    
    // Show summary
    summaryElement.hidden = false;
    summaryElement.focus();
}

/**
 * Show error message for a specific field
 */
function showFieldError(field, message) {
    const errorId = `${field.id}-error`;
    const errorElement = document.getElementById(errorId);
    
    if (errorElement) {
        errorElement.textContent = message;
        field.setAttribute('aria-invalid', 'true');
    }
}

/**
 * Clear error for a specific field
 */
function clearFieldError(field) {
    const errorId = `${field.id}-error`;
    const errorElement = document.getElementById(errorId);
    
    if (errorElement) {
        errorElement.textContent = '';
        field.removeAttribute('aria-invalid');
    }
}

/**
 * Clear all form errors
 */
function clearErrors(form) {
    const errorSummary = document.getElementById('error-summary');
    const errorList = document.getElementById('error-list');
    
    // Hide summary
    if (errorSummary) {
        errorSummary.hidden = true;
        errorList.innerHTML = '';
    }
    
    // Clear inline errors
    const errorMessages = form.querySelectorAll('.error-message');
    errorMessages.forEach(error => {
        error.textContent = '';
    });
    
    // Remove aria-invalid
    const invalidFields = form.querySelectorAll('[aria-invalid="true"]');
    invalidFields.forEach(field => {
        field.removeAttribute('aria-invalid');
    });
}

/**
 * Email validation
 */
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

/**
 * Handle successful form submission
 */
function handleFormSubmit(form) {
    const formData = {
        name: document.getElementById('name').value.trim(),
        email: document.getElementById('email').value.trim(),
        phone: document.getElementById('phone').value.trim(),
        experience: document.getElementById('experience').value,
        message: document.getElementById('message').value.trim()
    };
    
    // Create mailto link
    const subject = encodeURIComponent('Interest in Joining Balmoral Swimmers');
    const body = encodeURIComponent(
        `Name: ${formData.name}\n` +
        `Email: ${formData.email}\n` +
        `Phone: ${formData.phone || 'Not provided'}\n` +
        `Swimming Experience: ${formData.experience || 'Not specified'}\n\n` +
        `Message:\n${formData.message || 'No message provided'}`
    );
    
    // Open mailto
    window.location.href = `mailto:info@balmoralswimmers.org?subject=${subject}&body=${body}`;
    
    // Show success message
    const successMessage = document.getElementById('form-success');
    if (successMessage) {
        successMessage.hidden = false;
        successMessage.focus();
        
        // Reset form
        setTimeout(() => {
            form.reset();
            form.dataset.submitted = 'false';
            successMessage.hidden = true;
        }, 5000);
    }
}

/* ========================================
   Smooth Scroll for Skip Link
   ======================================== */

document.addEventListener('DOMContentLoaded', () => {
    const skipLink = document.querySelector('.skip-link');
    if (skipLink) {
        skipLink.addEventListener('click', (e) => {
            const target = document.querySelector(skipLink.getAttribute('href'));
            if (target) {
                e.preventDefault();
                target.focus();
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    }
});

/* ========================================
   Enhanced Keyboard Navigation
   ======================================== */

// Ensure all interactive elements are keyboard accessible
document.addEventListener('DOMContentLoaded', () => {
    // Add keyboard support for any custom interactive elements
    const interactiveElements = document.querySelectorAll('[role="button"]:not(button)');
    
    interactiveElements.forEach(element => {
        if (!element.hasAttribute('tabindex')) {
            element.setAttribute('tabindex', '0');
        }
        
        element.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                element.click();
            }
        });
    });
});

/* ========================================
   Announce Dynamic Content Changes
   ======================================== */

/**
 * Create live region for announcements
 */
function createLiveRegion() {
    if (!document.getElementById('aria-live-region')) {
        const liveRegion = document.createElement('div');
        liveRegion.id = 'aria-live-region';
        liveRegion.setAttribute('aria-live', 'polite');
        liveRegion.setAttribute('aria-atomic', 'true');
        liveRegion.style.position = 'absolute';
        liveRegion.style.left = '-10000px';
        liveRegion.style.width = '1px';
        liveRegion.style.height = '1px';
        liveRegion.style.overflow = 'hidden';
        document.body.appendChild(liveRegion);
    }
}

/**
 * Announce message to screen readers
 */
function announceToScreenReader(message) {
    createLiveRegion();
    const liveRegion = document.getElementById('aria-live-region');
    liveRegion.textContent = message;
    
    // Clear after announcement
    setTimeout(() => {
        liveRegion.textContent = '';
    }, 1000);
}

/* ========================================
   Focus Management
   ======================================== */

// Track focus for modal/overlay patterns if needed in future
let lastFocusedElement = null;

function saveFocus() {
    lastFocusedElement = document.activeElement;
}

function restoreFocus() {
    if (lastFocusedElement && lastFocusedElement.focus) {
        lastFocusedElement.focus();
        lastFocusedElement = null;
    }
}

/* ========================================
   Performance: Respect prefers-reduced-motion
   ======================================== */

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

function handleMotionPreference() {
    if (prefersReducedMotion.matches) {
        // User prefers reduced motion
        document.documentElement.style.scrollBehavior = 'auto';
    }
}

// Check on load
handleMotionPreference();

// Listen for changes
prefersReducedMotion.addEventListener('change', handleMotionPreference);
