// Mobile Navigation Toggle for Dashboard Page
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

// Check if user is logged in
const currentPatient = JSON.parse(localStorage.getItem('currentPatient') || 'null');
const userType = localStorage.getItem('userType');

if (!currentPatient && userType !== 'doctor') {
    alert('Please login first');
    window.location.href = 'login.html';
} else if (userType === 'patient') {
    // Display patient information
    document.getElementById('welcomeMessage').textContent = `Hello, ${currentPatient.name}!`;
    
    // Load patient's token status
    loadPatientTokenStatus();
} else if (userType === 'doctor') {
    // Redirect doctor to doctor dashboard
    window.location.href = 'doctor-dashboard.html';
}

// Logout functionality
const logoutBtn = document.getElementById('logoutBtn');
if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
        localStorage.removeItem('currentPatient');
        localStorage.removeItem('userType');
        alert('Logged out successfully');
        window.location.href = 'index.html';
    });
}

// Generate new token
const generateTokenBtn = document.getElementById('generateTokenBtn');
if (generateTokenBtn) {
    generateTokenBtn.addEventListener('click', async () => {
        generateTokenBtn.textContent = 'Generating...';
        generateTokenBtn.disabled = true;
        
        try {
            // Call backend API to generate token
            const response = await fetch('http://localhost:3001/api/tokens/generate', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    patientId: currentPatient.id,
                    clinicId: 1, // Default clinic ID
                    doctorId: null // Can be assigned later
                })
            });
            
            const data = await response.json();
            
            if (response.ok) {
                alert(`Token generated successfully! Your token number: ${data.tokenNumber}`);
                loadPatientTokenStatus(); // Refresh token status
                addActivity('Token generated', `Token #${data.tokenNumber} created`);
            } else {
                alert(data.error || 'Failed to generate token');
            }
        } catch (error) {
            console.error('Token generation error:', error);
            alert('Network error. Please try again.');
        } finally {
            generateTokenBtn.textContent = 'Generate New Token';
            generateTokenBtn.disabled = false;
        }
    });
}

// Refresh status
const refreshBtn = document.getElementById('refreshBtn');
if (refreshBtn) {
    refreshBtn.addEventListener('click', () => {
        refreshBtn.textContent = 'Refreshing...';
        refreshBtn.disabled = true;
        
        loadPatientTokenStatus();
        
        setTimeout(() => {
            refreshBtn.textContent = 'Refresh Status';
            refreshBtn.disabled = false;
            addActivity('Status refreshed', 'Queue status updated');
        }, 1000);
    });
}

// View history
const viewHistoryBtn = document.getElementById('viewHistoryBtn');
if (viewHistoryBtn) {
    viewHistoryBtn.addEventListener('click', () => {
        alert('History feature coming soon!');
        addActivity('Viewed history', 'Accessed token history');
    });
}

// Load patient's token status from backend
async function loadPatientTokenStatus() {
    try {
        const response = await fetch(`http://localhost:3001/api/queue/patient/${currentPatient.id}`);
        const data = await response.json();
        
        if (response.ok) {
            const token = data.token;
            document.getElementById('tokenNumber').textContent = token.token_number || '--';
            document.getElementById('queuePosition').textContent = token.position_in_queue || '--';
            
            if (token.estimated_wait_minutes) {
                document.getElementById('waitingTime').textContent = 
                    `${token.estimated_wait_minutes} minutes`;
            } else {
                document.getElementById('waitingTime').textContent = 'Not available';
            }
            
            // Update status display
            updateTokenStatusDisplay(token.status);
        } else {
            document.getElementById('tokenNumber').textContent = '--';
            document.getElementById('queuePosition').textContent = '--';
            document.getElementById('waitingTime').textContent = 'Not available';
        }
    } catch (error) {
        console.error('Error loading token status:', error);
        document.getElementById('tokenNumber').textContent = '--';
        document.getElementById('queuePosition').textContent = '--';
        document.getElementById('waitingTime').textContent = 'Error loading';
    }
}

function updateTokenStatusDisplay(status) {
    const tokenNumber = document.getElementById('tokenNumber');
    tokenNumber.className = 'token-number';
    
    switch(status) {
        case 'serving':
            tokenNumber.classList.add('serving');
            break;
        case 'waiting':
            tokenNumber.classList.add('waiting');
            break;
        case 'completed':
            tokenNumber.classList.add('completed');
            break;
        case 'cancelled':
            tokenNumber.classList.add('cancelled');
            break;
    }
}

function addActivity(title, description) {
    const activityList = document.getElementById('activityList');
    const activityItem = document.createElement('div');
    activityItem.className = 'activity-item';
    activityItem.innerHTML = `
        <span class="activity-icon">🎫</span>
        <div class="activity-content">
            <p>${title}</p>
            <small>${description} - ${new Date().toLocaleTimeString()}</small>
        </div>
    `;
    
    // Add to top of list
    activityList.insertBefore(activityItem, activityList.firstChild);
    
    // Limit to 5 activities
    if (activityList.children.length > 5) {
        activityList.removeChild(activityList.lastChild);
    }
}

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

// Auto-refresh every 30 seconds
setInterval(() => {
    if (userType === 'patient') {
        loadPatientTokenStatus();
        addActivity('Auto-refresh', 'Queue status automatically updated');
    }
}, 30000);

// Initial activities
addActivity('Dashboard accessed', 'Logged in successfully');
