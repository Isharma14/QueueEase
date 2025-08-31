// Mobile Navigation Toggle for Doctor Page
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

// Handle book now button
const bookNowBtn = document.querySelector('.appointment-cta .btn-primary');
if (bookNowBtn) {
    bookNowBtn.addEventListener('click', () => {
        bookNowBtn.textContent = 'Loading...';
        bookNowBtn.disabled = true;
        
        setTimeout(() => {
            alert('Please register or login to book an appointment with Dr. Johnson');
            bookNowBtn.textContent = 'Book Now';
            bookNowBtn.disabled = false;
        }, 1000);
    });
}

// Animation for doctor details sections
const detailSections = document.querySelectorAll('.detail-section');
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

// Initialize section animations
detailSections.forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(20px)';
    section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(section);
});

// Smooth scrolling for page navigation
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
