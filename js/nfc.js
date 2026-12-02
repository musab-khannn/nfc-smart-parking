// NFC Simulation for demo purposes
document.addEventListener('DOMContentLoaded', function() {
    const simulateBtn = document.getElementById('simulateNfc');
    const progressBar = document.getElementById('progressBar');
    const scanStatus = document.getElementById('scanStatus');
    const tagInfo = document.getElementById('tagInfo');
    const tagId = document.getElementById('tagId');
    const parkingSpot = document.getElementById('parkingSpot');
    const confirmBtn = document.getElementById('confirmBtn');
    
    if (simulateBtn) {
        simulateBtn.addEventListener('click', function() {
            // Simulate scanning process
            scanStatus.textContent = 'Scanning...';
            progressBar.style.width = '0%';
            
            let progress = 0;
            const interval = setInterval(() => {
                progress += 5;
                progressBar.style.width = `${progress}%`;
                
                if (progress >= 100) {
                    clearInterval(interval);
                    scanStatus.textContent = 'Tag scanned successfully!';
                    
                    // Show tag info (simulated data)
                    const randomTagId = Math.floor(Math.random() * 1000000).toString(16);
                    const randomSpot = `A${Math.floor(Math.random() * 20) + 1}`;
                    
                    tagId.textContent = randomTagId;
                    parkingSpot.textContent = randomSpot;
                    
                    tagInfo.classList.remove('hidden');
                    confirmBtn.classList.remove('hidden');
                }
            }, 100);
        });
    }
    
    if (confirmBtn) {
        confirmBtn.addEventListener('click', function() {
            alert('Parking confirmed! Spot reserved for 2 hours.');
            // In a real app, you would send this to your backend
            window.location.href = 'dashboard.html';
        });
    }
});