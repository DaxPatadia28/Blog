// Login functionality for blog app

document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    const errorDiv = document.getElementById('loginError');
    errorDiv.textContent = '';

    // Validate inputs
    if (!email || !password) {
        errorDiv.textContent = 'Please enter both email and password.';
        return;
    }

    // Get users from localStorage
    let users = localStorage.getItem('users');
    users = users ? JSON.parse(users) : [];

    // Find user
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
        // Create authentication token (simple timestamp-based token)
        const token = 'token_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
        
        // Store authentication data in the format expected by dashboard
        localStorage.setItem('authToken', token);
        localStorage.setItem('userData', JSON.stringify({
            name: user.name || email.split('@')[0], // Use email prefix as name if no name provided
            email: user.email,
            bio: user.bio || 'Web developer and tech enthusiast who loves sharing knowledge through writing.'
        }));
        
        // Also keep the old format for backward compatibility
        localStorage.setItem('loggedinuser', JSON.stringify(user));
        
        // Redirect to dashboard
        window.location.href = 'dashboard.html';
    } else {
        errorDiv.textContent = 'Invalid email or password.';
    }
}); 