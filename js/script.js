// Handle login form submission
document.getElementById('loginForm')?.addEventListener('submit', function(e) {
    e.preventDefault();
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    
    // Simple validation
    if (username && password) {
        // In a real app, you would send this to your backend
        console.log('Login attempt with:', username, password);
        
        // Redirect to dashboard
        window.location.href = 'dashboard.html';
    } else {
        alert('Please enter both username and password');
    }
});

// Parking map functionality
document.addEventListener('DOMContentLoaded', function() {
    // Handle spot selection
    const spots = document.querySelectorAll('.spot');
    spots.forEach(spot => {
        spot.addEventListener('click', function() {
            // Remove previous selections
            spots.forEach(s => s.classList.remove('selected'));
            
            // Select this spot
            this.classList.add('selected');
            
            // Update reserve button
            const reserveBtn = document.getElementById('reserveBtn');
            if (reserveBtn) {
                if (this.classList.contains('available')) {
                    reserveBtn.textContent = `Reserve Spot ${this.dataset.spot}`;
                    reserveBtn.disabled = false;
                } else {
                    reserveBtn.textContent = 'Spot Not Available';
                    reserveBtn.disabled = true;
                }
            }
        });
    });
    
    // Handle reserve button
    const reserveBtn = document.getElementById('reserveBtn');
    if (reserveBtn) {
        reserveBtn.addEventListener('click', function() {
            const selectedSpot = document.querySelector('.spot.selected');
            if (selectedSpot) {
                alert(`Spot ${selectedSpot.dataset.spot} reserved successfully!`);
                // In a real app, you would send this to your backend
            } else {
                alert('Please select a spot first');
            }
        });
    }
    
    // Handle navigate button
    const navigateBtn = document.getElementById('navigateBtn');
    if (navigateBtn) {
        navigateBtn.addEventListener('click', function() {
            const selectedSpot = document.querySelector('.spot.selected');
            if (selectedSpot) {
                alert(`Navigating to spot ${selectedSpot.dataset.spot}`);
                // In a real app, this would open maps with coordinates
            } else {
                alert('Please select a spot first');
            }
        });
});
    }