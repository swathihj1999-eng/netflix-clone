const express = require('express');
const cors = require('cors'); // Import CORS
const app = express();

app.use(cors()); // This tells the browser to allow port 5175 to talk to 5000
app.use(express.json());

const MOCK_USER = { email: "user@netflix.com", password: "password123" };

// Make sure the path matches your Axios call: '/api/login'
app.post('/api/login', (req, res) => {
    const { email, password } = req.body;
    console.log("Login attempt for:", email);

    if (email === MOCK_USER.email && password === MOCK_USER.password) {
        res.status(200).json({ success: true, message: "Welcome!" });
    } else {
        res.status(401).json({ success: false, message: "Invalid email or password." });
    }
});

app.listen(5000, () => console.log("🚀 Server running on http://localhost:5000"));