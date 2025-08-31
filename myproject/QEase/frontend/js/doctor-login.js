// Doctor login functionality
const doctorLoginForm = document.querySelector('.doctor-login-form');

if (doctorLoginForm) {
    doctorLoginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const doctorCode = document.getElementById('doctorCode').value.trim();
        const submitBtn = doctorLoginForm.querySelector('button[type="submit"]');
        
        submitBtn.textContent = 'Signing In...';
        submitBtn.disabled = true;
        
        // Simple doctor code validation
        if (doctorCode === '108') {
            // Store doctor login status
            localStorage.setItem('userType', 'doctor');
            localStorage.setItem('doctorLoggedIn', 'true');
            
            setTimeout(() => {
                alert('Login successful! Welcome Doctor.');
                window.location.href = 'doctor-dashboard.html';
            }, 1000);
        } else {
            setTimeout(() => {
                alert('Invalid doctor code. Please try again.');
                submitBtn.textContent = 'Sign In';
                submitBtn.disabled = false;
            }, 1000);
        }
    });
}
