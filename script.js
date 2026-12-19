//your JS code here. If required.
let form = document.querySelector("form");
let username = document.getElementById("username");
let password = document.getElementById("password");
let checkbox = document.getElementById("checkbox");
let existing = document.getElementById("existing");


const fontSizeInput = document.getElementById('fontsize');
const fontColorInput = document.getElementById('fontcolor');
const form = document.querySelector('form');

// Apply saved preferences when the page loads
const cookies = document.cookie.split('; ');

cookies.forEach(cookie => {
    const [name, value] = cookie.split('=');

    if (name === 'fontsize') {
        document.documentElement.style.setProperty(
            '--fontsize',
            value + 'px'
        );
        fontSizeInput.value = value;
    }

    if (name === 'fontcolor') {
        document.documentElement.style.setProperty(
            '--fontcolor',
            value
        );
        fontColorInput.value = value;
    }
});

// Save preferences when the form is submitted
form.addEventListener('submit', function(e) {
    e.preventDefault();

    const fontSize = fontSizeInput.value;
    const fontColor = fontColorInput.value;

    if (fontSize < 8 || fontSize > 72 || fontSize === '') {
        alert('Font size must be between 8 and 72.');
        return;
    }

    // Store preferences in cookies
    document.cookie = `fontsize=${fontSize}; max-age=31536000; path=/`;
    document.cookie = `fontcolor=${fontColor}; max-age=31536000; path=/`;

    // Apply preferences immediately
    document.documentElement.style.setProperty(
        '--fontsize',
        fontSize + 'px'
    );

    document.documentElement.style.setProperty(
        '--fontcolor',
        fontColor
    );
});







