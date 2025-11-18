const express = require('express');
const app = express();
const PORT = 5000;

// Middleware
app.use(express.json());

// Default Route
app.get('/', (req, res) => {
    res.send("Server folder se backend chal raha hai!");
});

// Example API
app.get('/api/test', (req, res) => {
    res.json({ message: "API test successful!" });
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server running from /server folder at http://localhost:${PORT}`);
});
