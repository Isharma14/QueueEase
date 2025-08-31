// Mobile Navigation Toggle for Index Page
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
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
        item.classList.add('active');
    } else {
        item.classList.remove('active');
    }
});

// Handle register/login buttons in hero section
const registerBtn = document.querySelector('.hero-actions .btn-primary');
const loginBtn = document.querySelector('.hero-actions .btn-outline');

if (registerBtn) {
    registerBtn.addEventListener('click', () => {
        registerBtn.textContent = 'Loading...';
        registerBtn.disabled = true;
        
        setTimeout(() => {
            window.location.href = 'register.html';
        }, 500);
    });
}

if (loginBtn) {
    loginBtn.addEventListener('click', () => {
        loginBtn.textContent = 'Loading...';
        loginBtn.disabled = true;
        
        setTimeout(() => {
            window.location.href = 'login.html';
        }, 500);
    });
}

// Handle navigation register/login buttons
const navRegisterBtn = document.querySelector('.nav-actions .btn-primary');
const navLoginBtn = document.querySelector('.nav-actions .btn-outline');

if (navRegisterBtn) {
    navRegisterBtn.addEventListener('click', () => {
        navRegisterBtn.textContent = 'Loading...';
        navRegisterBtn.disabled = true;
        
        setTimeout(() => {
            window.location.href = 'register.html';
        }, 500);
    });
}

if (navLoginBtn) {
    navLoginBtn.addEventListener('click', () => {
        navLoginBtn.textContent = 'Loading...';
        navLoginBtn.disabled = true;
        
        setTimeout(() => {
            window.location.href = 'login.html';
        }, 500);
    });
}

// Simple animation for hero section
const heroContent = document.querySelector('.hero-content');
if (heroContent) {
    heroContent.style.opacity = '0';
    heroContent.style.transform = 'translateY(20px)';
    heroContent.style.transition = 'opacity 1s ease, transform 1s ease';
    
    setTimeout(() => {
        heroContent.style.opacity = '1';
        heroContent.style.transform = 'translateY(0)';
    }, 100);
}
