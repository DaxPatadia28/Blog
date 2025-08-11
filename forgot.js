document.getElementById('forgotForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const email = document.getElementById('email').value.trim();
    const messageDiv = document.getElementById('forgotMessage');
    messageDiv.textContent = '';

    let users = localStorage.getItem('users');
    users = users ? JSON.parse(users) : [];
    const user = users.find(u => u.email === email);
    if (user) {
        messageDiv.style.color = '#388e3c';
        messageDiv.textContent = 'If this email is registered, a reset link would be sent.';
    } else {
        messageDiv.style.color = '#d32f2f';
        messageDiv.textContent = 'No account found with this email.';
    }
}); 