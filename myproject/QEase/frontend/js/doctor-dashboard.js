// Doctor dashboard functionality
document.addEventListener('DOMContentLoaded', function() {
    // Check if doctor is logged in
    const userType = localStorage.getItem('userType');
    if (userType !== 'doctor') {
        alert('Please login as doctor first');
        window.location.href = 'doctor-login.html';
        return;
    }

    // Logout functionality
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            localStorage.removeItem('userType');
            localStorage.removeItem('doctorLoggedIn');
            alert('Logged out successfully');
            window.location.href = 'welcome.html';
        });
    }

    // Next patient button
    const nextPatientBtn = document.getElementById('nextPatientBtn');
    if (nextPatientBtn) {
        nextPatientBtn.addEventListener('click', () => {
            nextPatientBtn.textContent = 'Processing...';
            nextPatientBtn.disabled = true;
            
            // Simulate next patient processing
            setTimeout(() => {
                alert('Next patient called successfully');
                nextPatientBtn.textContent = 'Next Patient';
                nextPatientBtn.disabled = false;
                loadQueueData(); // Refresh queue
            }, 1000);
        });
    }

    // Refresh queue button
    const refreshQueueBtn = document.getElementById('refreshQueueBtn');
    if (refreshQueueBtn) {
        refreshQueueBtn.addEventListener('click', () => {
            refreshQueueBtn.textContent = 'Refreshing...';
            refreshQueueBtn.disabled = true;
            
            loadQueueData();
            
            setTimeout(() => {
                refreshQueueBtn.textContent = 'Refresh Queue';
                refreshQueueBtn.disabled = false;
            }, 1000);
        });
    }

    // Load initial queue data
    loadQueueData();
});

// Load queue data (simulated for now)
function loadQueueData() {
    // Simulated queue data
    const queueData = [
        { token: 1, patientName: 'John Doe', status: 'serving' },
        { token: 2, patientName: 'Jane Smith', status: 'waiting' },
        { token: 3, patientName: 'Mike Johnson', status: 'waiting' }
    ];

    const queueBody = document.getElementById('queueBody');
    const currentToken = document.getElementById('currentToken');
    const currentPatient = document.getElementById('currentPatient');
    const waitingCount = document.getElementById('waitingCount');

    // Clear existing content
    queueBody.innerHTML = '';

    // Find currently serving patient
    const servingPatient = queueData.find(patient => patient.status === 'serving');
    
    if (servingPatient) {
        currentToken.textContent = servingPatient.token;
        currentPatient.textContent = servingPatient.patientName;
    } else {
        currentToken.textContent = '--';
        currentPatient.textContent = '--';
    }

    // Count waiting patients
    const waitingPatients = queueData.filter(patient => patient.status === 'waiting');
    waitingCount.textContent = waitingPatients.length;

    // Populate queue table
    if (queueData.length === 0) {
        queueBody.innerHTML = '<div class="no-patients">No patients in queue</div>';
    } else {
        queueData.forEach(patient => {
            const row = document.createElement('div');
            row.className = 'table-row';
            row.innerHTML = `
                <span class="token-cell">${patient.token}</span>
                <span class="patient-cell">${patient.patientName}</span>
                <span class="status-cell ${patient.status}">${patient.status}</span>
                <span class="action-cell">
                    ${patient.status === 'waiting' ? 
                        '<button class="btn btn-small">Call</button>' : 
                        '<button class="btn btn-small btn-complete">Complete</button>'
                    }
                </span>
            `;
            queueBody.appendChild(row);
        });
    }
}

// Auto-refresh queue every 30 seconds
setInterval(() => {
    loadQueueData();
}, 30000);
