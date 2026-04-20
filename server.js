const express = require('express');
const app = express();
const PORT = 3000;

// This allows Express to read the data sent from your HTML form
app.use(express.urlencoded({ extended: true }));

// 1. GET Request: Shows the initial form page
app.get('/', (req, res) => {
    res.send(`
        <div style="font-family: sans-serif; max-width: 400px; margin: 40px auto; padding: 20px; background-color: #1e1e2f; color: white; border-radius: 10px;">
            <h2 style="color: #a8a8ff;">Welcome</h2>
            <p>Please enter your name to receive a greeting.</p>
            <form action="/submit-name" method="POST">
                <input type="text" name="username" placeholder="Enter your name" required style="padding: 10px; width: 90%; margin-bottom: 15px; border-radius: 5px; border: none; background: #2d2d44; color: white;">
                <button type="submit" style="padding: 10px 20px; width: 100%; background-color: #6c63ff; color: white; border: none; border-radius: 5px; cursor: pointer;">Get Greeting</button>
            </form>
        </div>
    `);
});

// 2. POST Request: Takes the name and redirects
app.post('/submit-name', (req, res) => {
    const submittedName = req.body.username;
    // Redirect to the new page using a GET request
    res.redirect(`/greeting?name=${encodeURIComponent(submittedName)}`);
});

// 3. GET Request: Displays the final redirected page
app.get('/greeting', (req, res) => {
    const nameToDisplay = req.query.name || 'Guest';
    res.send(`
        <div style="font-family: sans-serif; max-width: 400px; margin: 40px auto; padding: 40px 20px; background-color: #1e1e2f; color: white; border-radius: 10px; text-align: center;">
            <h2 style="color: #a8a8ff;">Hello, ${nameToDisplay}!</h2>
            <br>
            <a href="/" style="color: #8c8c8c; text-decoration: none; font-size: 14px;">Go Back</a>
        </div>
    `);
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});