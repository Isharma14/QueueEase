 // Mobile Navigation Toggle for Registration Page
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

// Form validation for registration form
const registrationForm = document.querySelector('.registration-form');
if (registrationForm) {
    registrationForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        const patientName = document.getElementById('patientName').value.trim();
        const age = document.getElementById('age').value.trim();
        const mobileNumber = document.getElementById('mobileNumber').value.trim();
        const gender = document.getElementById('gender').value;
        
        let isValid = true;
        
        // Validation
        if (patientName === '') {
            showError('patientName', 'Please enter your full name');
            isValid = false;
        }
        
        if (age === '' || age < 1 || age > 120) {
            showError('age', 'Please enter a valid age (1-120)');
            isValid = false;
        }
        
        if (mobileNumber === '' || !isValidMobile(mobileNumber)) {
            showError('mobileNumber', 'Please enter a valid 10-digit mobile number');
            isValid = false;
        }
        
        if (gender === '') {
            showError('gender', 'Please select your gender');
            isValid = false;
        }
        
        if (isValid) {
            // Simulate registration process
            const submitBtn = registrationForm.querySelector('button[type="submit"]');
            submitBtn.textContent = 'Creating Account...';
            submitBtn.disabled = true;
            
            // Call backend API to register patient
            try {
                const response = await fetch('http://localhost:3001/api/patients/register', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        name: patientName,
                        age: parseInt(age),
                        mobile: mobileNumber,
                        gender
                    })
                });
                
                const data = await response.json();
                
                if (response.ok) {
                    // Store patient data in localStorage
                    localStorage.setItem('currentPatient', JSON.stringify(data.patient));
                    localStorage.setItem('userType', 'patient');
                    
                    alert('Registration successful! You can now generate a token from the dashboard.');
                    window.location.href = 'dashboard.html';
                } else {
                    showError('mobileNumber', data.error || 'Registration failed');
                    submitBtn.textContent = 'Create Account';
                    submitBtn.disabled = false;
                }
            } catch (error) {
                console.error('Registration error:', error);
                showError('mobileNumber', 'Network error. Please try again.');
                submitBtn.textContent = 'Create Account';
                submitBtn.disabled = false;
            }
        }
    });
}

function isValidMobile(mobile) {
    const mobileRegex = /^[0-9]{10}$/;
    return mobileRegex.test(mobile);
}

function generateTokenNumber() {
    // Generate a random 4-digit token number
    return Math.floor(1000 + Math.random() * 9000);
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
const formInputs = document.querySelectorAll('input, select');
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
