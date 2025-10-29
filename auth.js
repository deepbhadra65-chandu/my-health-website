// Function to show login form
function showLogin() {
    document.getElementById('login-form').style.display = 'block';
    document.getElementById('register-form').style.display = 'none';
}

// Function to show register form
function showRegister() {
    document.getElementById('login-form').style.display = 'none';
    document.getElementById('register-form').style.display = 'block';
}

// Function to handle registration
function handleRegister() {
    // Get the values from input fields
    const username = document.getElementById('register-username').value;
    const password = document.getElementById('register-password').value;
    const confirm = document.getElementById('register-confirm').value;
    
    // Check if all fields are filled
    if (!username || !password || !confirm) {
        alert('Please fill all fields');
        return;
    }
    
    // Check if passwords match
    if (password !== confirm) {
        alert('Passwords do not match');
        return;
    }
    
    // Check password length
    if (password.length < 6) {
        alert('Password must be at least 6 characters');
        return;
    }
    
    // Check if username already exists
    const existingUser = localStorage.getItem('user_' + username);
    if (existingUser) {
        alert('Username already exists');
        return;
    }
    
    // Create user object
    const user = {
        username: username,
        password: password,
        registrationDate: new Date().toISOString(),
        profileComplete: false
    };
    
    // Save to localStorage (browser storage)
    localStorage.setItem('user_' + username, JSON.stringify(user));
    
    alert('Registration successful! Please login.');
    showLogin();
}

// Function to handle login
function handleLogin() {
    // Get input values
    const username = document.getElementById('login-username').value;
    const password = document.getElementById('login-password').value;
    
    // Check if fields are filled
    if (!username || !password) {
        alert('Please fill all fields');
        return;
    }
    
    // Get user from localStorage
    const userString = localStorage.getItem('user_' + username);
    
    // Check if user exists
    if (!userString) {
        alert('User not found');
        return;
    }
    
    // Convert string back to object
    const user = JSON.parse(userString);
    
    // Check password
    if (user.password !== password) {
        alert('Incorrect password');
        return;
    }
    
    // Save current user session
    localStorage.setItem('currentUser', username);
    
    // Redirect to dashboard
    window.location.href = 'dashboard.html';
}

// Check if user is already logged in
window.addEventListener('DOMContentLoaded', function() {
    const currentUser = localStorage.getItem('currentUser');
    if (currentUser) {
        window.location.href = 'dashboard.html';
    }
});
