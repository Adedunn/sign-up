const wrapper = document.querySelector('.wrapper');
const signInLink = document.querySelector('.signIn-link');
const signUpLink = document.querySelector('.signUp-link');
const loginForm = document.getElementById('loginForm');
const signupForm = document.getElementById('signupForm');

// Toggle between sign-in and sign-up forms
signInLink.addEventListener('click', (e) => {
    e.preventDefault();
    wrapper.classList.remove('active');
});
// signInLink.addEventListener('click', (e) => {
//     e.preventDefault();
// })
signUpLink.addEventListener('click', (e) => {
    e.preventDefault();
    wrapper.classList.add('active');
});

// Handle login form submission
loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const username = document.getElementById('loginUsername').value;
    const password = document.getElementById('loginPassword').value;

    try {
        const response = await fetch('http://localhost:3000/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, password })
        });

        const data = await response.json();
        alert(data.message || (response.ok ? 'Login successful!' : 'Login failed!'));
    } catch (error) {
        alert('Error connecting to server!');
    }
});

// Handle signup form submission
signupForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const username = document.getElementById('signupUsername').value;
    const email = document.getElementById('signupEmail').value;
    const password = document.getElementById('signupPassword').value;

    try {
        const response = await fetch('http://localhost:3000/signup', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, email, password })
        });

        const data = await response.json();
        alert(data.message || (response.ok ? 'Sign-up successful!' : 'Sign-up failed!'));
    } catch (error) {
        alert('Error connecting to server!');
    }
});