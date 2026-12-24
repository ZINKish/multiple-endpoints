const express = require('express');

const app = express();

const PORT = 1990;

// Home route
app.get('/home', (req, res) => {
    res.send('Welcome to the home page');
});

// Contact Us route
app.get('/contact-us', (req, res) => {
    res.send('Contact us');
});

// About route
app.get('/about', (req, res) => {
    res.send('about us');
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});