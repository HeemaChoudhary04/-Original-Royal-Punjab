document.getElementById('loginForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    const messageEl = document.getElementById('loginMessage');

    try {
        const response = await fetch('/api/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, password })
        });

        const result = await response.json();

        if (response.ok) {
            // Save token to localStorage
            localStorage.setItem('adminToken', result.token);
            messageEl.innerText = 'Login successful! Redirecting...';
            messageEl.className = 'login-message success';
            
            setTimeout(() => {
                window.location.href = 'admin.html';
            }, 1000);
        } else {
            messageEl.innerText = result.error || 'Invalid credentials';
            messageEl.className = 'login-message error';
        }
    } catch (error) {
        messageEl.innerText = 'Server error. Try again later.';
        messageEl.className = 'login-message error';
    }
});
