// Registration functionality for blog app

document.getElementById('registerForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    const errorDiv = document.getElementById('registerError');
    errorDiv.textContent = '';

    // Validate inputs
    if (!name || !email || !password || !confirmPassword) {
        errorDiv.textContent = 'All fields are required.';
        return;
    }
    
    if (password !== confirmPassword) {
        errorDiv.textContent = 'Passwords do not match.';
        return;
    }
    
    if (password.length < 6) {
        errorDiv.textContent = 'Password must be at least 6 characters long.';
        return;
    }

    // Get existing users from localStorage
    let users = localStorage.getItem('users');
    users = users ? JSON.parse(users) : [];
    
    // Check if email already exists
    if (users.some(u => u.email === email)) {
        errorDiv.textContent = 'Email already registered.';
        return;
    }
    
    // Create new user object
    const newUser = {
        name: name,
        email: email,
        password: password,
        bio: 'Web developer and tech enthusiast who loves sharing knowledge through writing.',
        createdAt: new Date().toISOString()
    };
    
    // Add user to array and save to localStorage
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    
    // Show success message and redirect
    alert('Registration successful! Please login with your new account.');
    window.location.href = 'login.html';
}); 