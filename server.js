const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
// IMPORTANT for deployment: Use the port provided by the host (Render), or default to 3000 locally.
const PORT = process.env.PORT || 3000; 

// Middleware to parse incoming request bodies (for form data)
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Serve all static files (index.html, signup.html, CSS, etc.) from the root directory.
app.use(express.static(path.join(__dirname)));

// --- API Route Handler for Signup ---
// This is the endpoint your signup.html form will target.
app.post('/api/signup', (req, res) => {
    // Log the received data (you will see this in the Render console)
    console.log('--- SIGNUP REQUEST RECEIVED ---');
    console.log('Received data:', req.body);
    console.log('-----------------------------');

    // Send a success response back to the front-end
    res.status(200).json({ 
        success: true,
        message: 'Server is ONLINE and successfully received your request! (Database connection is next)',
        dataReceived: req.body
    });
});


// Start the server
app.listen(PORT, () => {
    console.log(`Server successfully started and listening on port ${PORT}`); 
    console.log(`Access local portal at: http://localhost:${PORT}/index.html`);
});