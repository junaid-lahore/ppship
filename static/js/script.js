// SkillStacker JavaScript - Interactive Functionality

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functionality
    initializeScrollAnimations();
    initializeFormValidation();
    initializeMobileMenu();
    initializeTestimonialCarousel();
    initializePasswordStrength();
    initializeSmoothScrolling();
    initializeStatisticsAnimation();

    // Add loading states to buttons
    initializeLoadingStates();
});

// Smooth Scrolling
function initializeSmoothScrolling() {
    // Smooth scroll for anchor links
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

// Scroll to section function (used in hero button)
function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
    }
}

// Scroll Animations
function initializeScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '50px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('slide-in-up');
                entry.target.style.opacity = '1';
            }
        });
    }, observerOptions);

    // Observe elements for animations
    document.querySelectorAll('.course-card, .feature-card, .contact-method-card').forEach(el => {
        el.style.opacity = '0';
        observer.observe(el);
    });
}

// Mobile Menu Toggle
function initializeMobileMenu() {
    const navbarToggler = document.querySelector('.navbar-toggler');
    const navbarCollapse = document.querySelector('.navbar-collapse');
    
    if (navbarToggler && navbarCollapse) {
        navbarToggler.addEventListener('click', function() {
            navbarCollapse.classList.toggle('show');
        });
        
        // Close mobile menu when clicking on a link
        document.querySelectorAll('.navbar-nav .nav-link').forEach(link => {
            link.addEventListener('click', () => {
                navbarCollapse.classList.remove('show');
            });
        });
    }
}

// Testimonial Carousel Auto-play
function initializeTestimonialCarousel() {
    const carousel = document.querySelector('#testimonialCarousel');
    if (carousel) {
        // Auto-advance every 5 seconds
        setInterval(() => {
            const nextButton = carousel.querySelector('.carousel-control-next');
            if (nextButton) {
                nextButton.click();
            }
        }, 5000);
    }
}

// Form Validation
function initializeFormValidation() {
    // Contact form validation
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactFormSubmit);
    }
    
    // Login form validation
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLoginSubmit);
    }
    
    // Signup form validation
    const signupForm = document.getElementById('signupForm');
    if (signupForm) {
        signupForm.addEventListener('submit', handleSignupSubmit);
    }
    
    // Real-time validation
    document.querySelectorAll('input[type="email"]').forEach(input => {
        input.addEventListener('blur', validateEmail);
        input.addEventListener('input', clearFieldError);
    });
    
    document.querySelectorAll('input[type="password"]').forEach(input => {
        input.addEventListener('input', clearFieldError);
    });
    
    document.querySelectorAll('input[type="text"], textarea').forEach(input => {
        input.addEventListener('input', clearFieldError);
    });
}

// Contact Form Submit Handler
function handleContactFormSubmit(e) {
    e.preventDefault();
    
    const form = e.target;
    const name = form.querySelector('#name')?.value.trim();
    const email = form.querySelector('#email')?.value.trim();
    const message = form.querySelector('#message')?.value.trim();
    
    // Clear previous errors
    clearFormErrors(form);
    
    let isValid = true;
    
    // Validate name
    if (!name) {
        showFieldError(form.querySelector('#name'), 'Name is required');
        isValid = false;
    } else if (name.length < 2) {
        showFieldError(form.querySelector('#name'), 'Name must be at least 2 characters');
        isValid = false;
    }
    
    // Validate email
    if (!email) {
        showFieldError(form.querySelector('#email'), 'Email is required');
        isValid = false;
    } else if (!isValidEmail(email)) {
        showFieldError(form.querySelector('#email'), 'Please enter a valid email address');
        isValid = false;
    }
    
    // Validate message
    if (!message) {
        showFieldError(form.querySelector('#message'), 'Message is required');
        isValid = false;
    } else if (message.length < 10) {
        showFieldError(form.querySelector('#message'), 'Message must be at least 10 characters');
        isValid = false;
    }
    
    if (isValid) {
        submitContactForm(form);
    }
}

// Login Form Submit Handler
function handleLoginSubmit(e) {
    e.preventDefault();
    
    const form = e.target;
    const email = form.querySelector('#email')?.value.trim();
    const password = form.querySelector('#password')?.value;
    
    clearFormErrors(form);
    
    let isValid = true;
    
    if (!email) {
        showFieldError(form.querySelector('#email'), 'Email is required');
        isValid = false;
    } else if (!isValidEmail(email)) {
        showFieldError(form.querySelector('#email'), 'Please enter a valid email address');
        isValid = false;
    }
    
    if (!password) {
        showFieldError(form.querySelector('#password'), 'Password is required');
        isValid = false;
    } else if (password.length < 6) {
        showFieldError(form.querySelector('#password'), 'Password must be at least 6 characters');
        isValid = false;
    }
    
    if (isValid) {
        submitLoginForm(form, email, password);
    }
}

// Signup Form Submit Handler
function handleSignupSubmit(e) {
    e.preventDefault();
    
    const form = e.target;
    const name = form.querySelector('#name')?.value.trim();
    const email = form.querySelector('#email')?.value.trim();
    const password = form.querySelector('#password')?.value;
    const confirmPassword = form.querySelector('#confirmPassword')?.value;
    const terms = form.querySelector('#terms')?.checked;
    
    clearFormErrors(form);
    
    let isValid = true;
    
    // Validate name
    if (!name) {
        showFieldError(form.querySelector('#name'), 'Full name is required');
        isValid = false;
    } else if (name.length < 2) {
        showFieldError(form.querySelector('#name'), 'Name must be at least 2 characters');
        isValid = false;
    } else if (!/^[a-zA-Z\s]+$/.test(name)) {
        showFieldError(form.querySelector('#name'), 'Name can only contain letters and spaces');
        isValid = false;
    }
    
    // Validate email
    if (!email) {
        showFieldError(form.querySelector('#email'), 'Email is required');
        isValid = false;
    } else if (!isValidEmail(email)) {
        showFieldError(form.querySelector('#email'), 'Please enter a valid email address');
        isValid = false;
    }
    
    // Validate password
    if (!password) {
        showFieldError(form.querySelector('#password'), 'Password is required');
        isValid = false;
    } else if (password.length < 8) {
        showFieldError(form.querySelector('#password'), 'Password must be at least 8 characters');
        isValid = false;
    } else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(password)) {
        showFieldError(form.querySelector('#password'), 'Password must contain uppercase, lowercase, and a number');
        isValid = false;
    }
    
    // Validate confirm password
    if (!confirmPassword) {
        showFieldError(form.querySelector('#confirmPassword'), 'Please confirm your password');
        isValid = false;
    } else if (password !== confirmPassword) {
        showFieldError(form.querySelector('#confirmPassword'), 'Passwords do not match');
        isValid = false;
    }
    
    // Validate terms
    if (!terms) {
        showGeneralError(form, 'You must agree to the Terms of Service and Privacy Policy');
        isValid = false;
    }
    
    if (isValid) {
        submitSignupForm(form);
    }
}

// Password Strength Indicator
function initializePasswordStrength() {
    const passwordInputs = document.querySelectorAll('input[type="password"][id="password"]');
    
    passwordInputs.forEach(input => {
        const strengthContainer = input.parentNode.querySelector('.password-strength') || 
                                 createPasswordStrengthIndicator(input);
        
        input.addEventListener('input', function() {
            updatePasswordStrength(this.value, strengthContainer);
        });
    });
}

function createPasswordStrengthIndicator(passwordInput) {
    const container = document.createElement('div');
    container.className = 'password-strength mt-2';
    
    const bar = document.createElement('div');
    bar.className = 'password-strength-bar';
    container.appendChild(bar);
    
    const text = document.createElement('div');
    text.className = 'd-flex justify-content-between mt-1';
    text.innerHTML = '<small class="text-muted">Password Strength:</small><small class="strength-text text-muted"></small>';
    container.appendChild(text);
    
    passwordInput.parentNode.appendChild(container);
    return container;
}

function updatePasswordStrength(password, container) {
    const bar = container.querySelector('.password-strength-bar');
    const text = container.querySelector('.strength-text');
    
    let strength = 0;
    if (password.length >= 8) strength++;
    if (/(?=.*[a-z])/.test(password)) strength++;
    if (/(?=.*[A-Z])/.test(password)) strength++;
    if (/(?=.*\d)/.test(password)) strength++;
    if (/(?=.*[@$!%*?&])/.test(password)) strength++;
    
    // Reset classes
    bar.className = 'password-strength-bar';
    
    if (password.length === 0) {
        bar.style.width = '0%';
        text.textContent = '';
        return;
    }
    
    switch (strength) {
        case 0:
        case 1:
            bar.classList.add('strength-weak');
            text.textContent = 'Weak';
            text.className = 'strength-text text-danger';
            break;
        case 2:
            bar.classList.add('strength-fair');
            text.textContent = 'Fair';
            text.className = 'strength-text text-warning';
            break;
        case 3:
            bar.classList.add('strength-good');
            text.textContent = 'Good';
            text.className = 'strength-text text-info';
            break;
        case 4:
        case 5:
            bar.classList.add('strength-strong');
            text.textContent = 'Strong';
            text.className = 'strength-text text-success';
            break;
    }
}

// Form Submission Functions
function submitContactForm(form) {
    const submitBtn = form.querySelector('button[type="submit"]');
    setLoadingState(submitBtn, true);
    
    // Simulate API call
    setTimeout(() => {
        setLoadingState(submitBtn, false);
        showSuccessMessage(form, 'Message sent successfully! We\'ll get back to you within 24 hours.');
        form.reset();
    }, 2000);
}

function submitLoginForm(form, email, password) {
    const submitBtn = form.querySelector('button[type="submit"]');
    setLoadingState(submitBtn, true);
    
    // Simulate API call with demo credentials
    setTimeout(() => {
        setLoadingState(submitBtn, false);
        
        if (email === 'demo@skillstacker.com' && password === 'password') {
            // Successful login
            window.location.href = 'dashboard.html';
        } else {
            showGeneralError(form, 'Invalid email or password. Try demo@skillstacker.com / password');
        }
    }, 1500);
}

function submitSignupForm(form) {
    const submitBtn = form.querySelector('button[type="submit"]');
    setLoadingState(submitBtn, true);
    
    // Simulate API call
    setTimeout(() => {
        setLoadingState(submitBtn, false);
        
        // Check for existing email (demo)
        const email = form.querySelector('#email').value;
        if (email === 'existing@example.com') {
            showGeneralError(form, 'An account with this email already exists');
        } else {
            // Successful signup
            window.location.href = 'dashboard.html';
        }
    }, 2000);
}

// Utility Functions
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function validateEmail(e) {
    const email = e.target.value.trim();
    if (email && !isValidEmail(email)) {
        showFieldError(e.target, 'Please enter a valid email address');
    }
}

function clearFieldError(e) {
    const field = e.target;
    const errorElement = field.parentNode.querySelector('.invalid-feedback');
    if (errorElement) {
        errorElement.remove();
    }
    field.classList.remove('is-invalid');
}

function clearFormErrors(form) {
    form.querySelectorAll('.invalid-feedback').forEach(el => el.remove());
    form.querySelectorAll('.is-invalid').forEach(el => el.classList.remove('is-invalid'));
    form.querySelectorAll('.alert').forEach(el => el.remove());
}

function showFieldError(field, message) {
    clearFieldError({ target: field });
    
    field.classList.add('is-invalid');
    
    const errorDiv = document.createElement('div');
    errorDiv.className = 'invalid-feedback d-flex align-items-center';
    errorDiv.innerHTML = `<i class="bi bi-exclamation-circle me-1"></i>${message}`;
    
    field.parentNode.appendChild(errorDiv);
}

function showGeneralError(form, message) {
    const existingAlert = form.querySelector('.alert-error');
    if (existingAlert) {
        existingAlert.remove();
    }
    
    const alertDiv = document.createElement('div');
    alertDiv.className = 'alert alert-error d-flex align-items-center mb-3';
    alertDiv.innerHTML = `
        <i class="bi bi-exclamation-triangle me-2"></i>
        ${message}
    `;
    
    form.insertBefore(alertDiv, form.firstChild);
}

function showSuccessMessage(form, message) {
    const alertDiv = document.createElement('div');
    alertDiv.className = 'alert alert-success d-flex align-items-center mb-3';
    alertDiv.innerHTML = `
        <i class="bi bi-check-circle me-2"></i>
        ${message}
    `;
    
    form.insertBefore(alertDiv, form.firstChild);
    
    // Auto-remove after 5 seconds
    setTimeout(() => {
        alertDiv.remove();
    }, 5000);
}

// Loading States
function initializeLoadingStates() {
    document.querySelectorAll('button[type="submit"]').forEach(btn => {
        const originalText = btn.innerHTML;
        btn.dataset.originalText = originalText;
    });
}

function setLoadingState(button, isLoading) {
    if (isLoading) {
        button.disabled = true;
        button.innerHTML = `
            <span class="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
            ${getLoadingText(button)}
        `;
    } else {
        button.disabled = false;
        button.innerHTML = button.dataset.originalText;
    }
}

function getLoadingText(button) {
    const form = button.closest('form');
    if (form?.id === 'contactForm') return 'Sending...';
    if (form?.id === 'loginForm') return 'Signing In...';
    if (form?.id === 'signupForm') return 'Creating Account...';
    return 'Loading...';
}

// Password Toggle Functionality
function togglePassword(button) {
    const input = button.previousElementSibling;
    const icon = button.querySelector('i');
    
    if (input.type === 'password') {
        input.type = 'text';
        icon.className = 'bi bi-eye-slash';
    } else {
        input.type = 'password';
        icon.className = 'bi bi-eye';
    }
}

// Contact Method Click Handlers
function openWhatsApp() {
    window.open('https://wa.me/15551234567', '_blank');
}

function openEmail() {
    window.location.href = 'mailto:hello@skillstacker.com';
}

function callPhone() {
    window.location.href = 'tel:+15551234567';
}

// Course Search and Filter (for courses page)
function initializeCourseFilters() {
    const searchInput = document.getElementById('courseSearch');
    const categoryButtons = document.querySelectorAll('.category-filter');
    
    if (searchInput) {
        searchInput.addEventListener('input', filterCourses);
    }
    
    categoryButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            // Update active state
            categoryButtons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            filterCourses();
        });
    });
}

function filterCourses() {
    const searchTerm = document.getElementById('courseSearch')?.value.toLowerCase() || '';
    const activeCategory = document.querySelector('.category-filter.active')?.dataset.category || 'all';
    const courseCards = document.querySelectorAll('.course-card');
    
    courseCards.forEach(card => {
        const title = card.querySelector('.card-title')?.textContent.toLowerCase() || '';
        const description = card.querySelector('.card-text')?.textContent.toLowerCase() || '';
        const category = card.dataset.category || '';
        
        const matchesSearch = title.includes(searchTerm) || description.includes(searchTerm);
        const matchesCategory = activeCategory === 'all' || category === activeCategory;
        
        if (matchesSearch && matchesCategory) {
            card.parentElement.style.display = 'block';
            card.classList.add('fade-in');
        } else {
            card.parentElement.style.display = 'none';
        }
    });
}

// Dashboard Tab Functionality
function showDashboardTab(tabName) {
    // Hide all tab content
    document.querySelectorAll('.tab-content').forEach(content => {
        content.style.display = 'none';
    });
    
    // Remove active class from all nav links
    document.querySelectorAll('.dashboard-nav .nav-link').forEach(link => {
        link.classList.remove('active');
    });
    
    // Show selected tab content
    const selectedTab = document.getElementById(tabName + 'Tab');
    if (selectedTab) {
        selectedTab.style.display = 'block';
    }
    
    // Add active class to selected nav link
    const selectedNav = document.querySelector(`[onclick="showDashboardTab('${tabName}')"]`);
    if (selectedNav) {
        selectedNav.classList.add('active');
    }
}

// Professional Statistics Animation
function initializeStatisticsAnimation() {
    const statNumbers = document.querySelectorAll('.stat-number[data-target]');

    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px'
    };

    const statObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
                animateStatNumber(entry.target);
                entry.target.classList.add('animated');
            }
        });
    }, observerOptions);

    statNumbers.forEach(number => {
        statObserver.observe(number);
    });
}

function animateStatNumber(element) {
    const target = parseFloat(element.getAttribute('data-target'));
    const duration = 2000; // 2 seconds
    const startTime = performance.now();
    const startValue = 0;

    element.classList.add('counting');

    function updateNumber(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);

        // Easing function for smooth animation
        const easeOutQuart = 1 - Math.pow(1 - progress, 4);
        const currentValue = startValue + (target - startValue) * easeOutQuart;

        // Format the number based on the target
        if (target === 4.8) {
            element.textContent = currentValue.toFixed(1);
        } else if (target >= 1000) {
            element.textContent = Math.floor(currentValue).toLocaleString();
        } else {
            element.textContent = Math.floor(currentValue);
        }

        if (progress < 1) {
            requestAnimationFrame(updateNumber);
        } else {
            // Final value formatting
            if (target === 4.8) {
                element.textContent = '4.8';
            } else if (target >= 1000) {
                element.textContent = target.toLocaleString();
            } else {
                element.textContent = target;
            }
        }
    }

    requestAnimationFrame(updateNumber);
}

// Initialize course filters when on courses page
if (window.location.pathname.includes('courses.html')) {
    document.addEventListener('DOMContentLoaded', initializeCourseFilters);
}

// Global error handler
window.addEventListener('error', function(e) {
    console.error('JavaScript Error:', e.error);
});

// Smooth scroll polyfill for older browsers
if (!('scrollBehavior' in document.documentElement.style)) {
    // Add polyfill or fallback
    console.log('Smooth scroll not supported, consider adding a polyfill');
}
