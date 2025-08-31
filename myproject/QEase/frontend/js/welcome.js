// Welcome page functionality
const startBtn = document.getElementById('startBtn');

if (startBtn) {
    startBtn.addEventListener('click', () => {
        startBtn.textContent = 'Loading...';
        startBtn.disabled = true;
        
        setTimeout(() => {
            window.location.href = 'role-select.html';
        }, 500);
    });
}
