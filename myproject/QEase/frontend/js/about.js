// Mobile Navigation Toggle for About Page
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
}

// Close mobile menu when clicking on a link
const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Add active class to current page in navigation
const currentPage = window.location.pathname.split('/').pop();
const navItems = document.querySelectorAll('.nav-link');

navItems.forEach(item => {
    const href = item.getAttribute('href');
    if (href === currentPage) {
        item.classList.add('active');
    } else {
        item.classList.remove('active');
    }
});

// Handle navigation register/login buttons
const navRegisterBtn = document.querySelector('.nav-actions .btn-primary');
const navLoginBtn = document.querySelector('.nav-actions .btn-outline');

if (navRegisterBtn) {
    navRegisterBtn.addEventListener('click', () => {
        navRegisterBtn.textContent = 'Loading...';
        navRegisterBtn.disabled = true;
        
        setTimeout(() => {
            alert('Registration feature coming soon!');
            navRegisterBtn.textContent = 'Register';
            navRegisterBtn.disabled = false;
        }, 1000);
    });
}

if (navLoginBtn) {
    navLoginBtn.addEventListener('click', () => {
        navLoginBtn.textContent = 'Loading...';
        navLoginBtn.disabled = true;
        
        setTimeout(() => {
            alert('Login feature coming soon!');
            navLoginBtn.textContent = 'Login';
            navLoginBtn.disabled = false;
        }, 1000);
    });
}

// Animation for process cards
const processCards = document.querySelectorAll('.process-card');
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

// Initialize card animations
processCards.forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
});

// Handle learn more button
const learnMoreBtn = document.querySelector('.cta-buttons .btn-outline');
if (learnMoreBtn) {
    learnMoreBtn.addEventListener('click', () => {
        learnMoreBtn.textContent = 'Loading...';
        learnMoreBtn.disabled = true;
        
        setTimeout(() => {
            alert('More information about QueueEase coming soon!');
            learnMoreBtn.textContent = 'Learn More';
            learnMoreBtn.disabled = false;
        }, 1000);
    });
}
