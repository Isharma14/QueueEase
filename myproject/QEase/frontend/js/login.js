// Mobile Navigation Toggle for Login Page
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

// Form validation for login form
const loginForm = document.querySelector('.login-form');
if (loginForm) {
    loginForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        const mobileNumber = document.getElementById('mobileNumber').value.trim();
        const patientName = document.getElementById('patientName').value.trim();
        
        let isValid = true;
        
        // Validation
        if (mobileNumber === '' || !isValidMobile(mobileNumber)) {
            showError('mobileNumber', 'Please enter a valid 10-digit mobile number');
            isValid = false;
        }
        
        if (patientName === '') {
            showError('patientName', 'Please enter your full name');
            isValid = false;
        }
        
        if (isValid) {
            const submitBtn = loginForm.querySelector('button[type="submit"]');
            submitBtn.textContent = 'Logging in...';
            submitBtn.disabled = true;
            
            try {
                // Call backend API for patient login
                const response = await fetch('http://localhost:3001/api/patients/login', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        name: patientName,
                        mobile: mobileNumber
                    })
                });
                
                const data = await response.json();
                
                if (response.ok) {
                    // Store patient data and redirect to dashboard
                    localStorage.setItem('currentPatient', JSON.stringify(data.patient));
                    localStorage.setItem('userType', 'patient');
                    
                    alert(`Welcome back, ${data.patient.name}!`);
                    window.location.href = 'dashboard.html';
                } else {
                    showError('mobileNumber', data.error || 'Login failed');
                }
            } catch (error) {
                showError('mobileNumber', 'Network error. Please try again.');
                console.error('Login error:', error);
            } finally {
                submitBtn.textContent = 'Login';
                submitBtn.disabled = false;
            }
        }
    });
}

function isValidMobile(mobile) {
    const mobileRegex = /^[0-9]{10}$/;
    return mobileRegex.test(mobile);
}

function showError(fieldId, message) {
    const field = document.getElementById(fieldId);
    field.style.borderColor = '#e53e3e';
    
    // Remove existing error message if any
    const existingError = field.parentNode.querySelector('.error-message');
    if (existingError) {
        existingError.remove();
    }
    
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message';
    errorDiv.style.color = '#e53e3e';
    errorDiv.style.fontSize = '0.875rem';
    errorDiv.style.marginTop = '0.5rem';
    errorDiv.textContent = message;
    
    field.parentNode.appendChild(errorDiv);
}

// Remove error styling on input
const formInputs = document.querySelectorAll('input');
formInputs.forEach(input => {
    input.addEventListener('input', function() {
        this.style.borderColor = '#e2e8f0';
        const errorMessage = this.parentNode.querySelector('.error-message');
        if (errorMessage) {
            errorMessage.remove();
        }
    });
});

// Handle navigation register/login buttons
const navRegisterBtn = document.querySelector('.nav-actions .btn-primary');
const navLoginBtn = document.querySelector('.nav-actions .btn-outline');

if (navRegisterBtn) {
    navRegisterBtn.addEventListener('click', (e) => {
        e.preventDefault();
        navRegisterBtn.textContent = 'Loading...';
        navRegisterBtn.disabled = true;
        
        setTimeout(() => {
            window.location.href = 'register.html';
        }, 500);
    });
}

if (navLoginBtn) {
    navLoginBtn.addEventListener('click', (e) => {
        e.preventDefault();
        navLoginBtn.textContent = 'Loading...';
        navLoginBtn.disabled = true;
        
        setTimeout(() => {
            window.location.href = 'login.html';
        }, 500);
    });
}
