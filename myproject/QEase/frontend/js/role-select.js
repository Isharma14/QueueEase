// Role selection functionality
const patientRole = document.getElementById('patientRole');
const doctorRole = document.getElementById('doctorRole');

if (patientRole) {
    patientRole.addEventListener('click', () => {
        window.location.href = 'login.html';
    });
}

if (doctorRole) {
    doctorRole.addEventListener('click', () => {
        window.location.href = 'doctor-login.html';
    });
}
