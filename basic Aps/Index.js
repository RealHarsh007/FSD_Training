const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());

const path = require('path');

// Serve static files
app.use(express.static(path.join(__dirname, 'Static_files')));

// Serve index.html on root
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'Static_files', 'index.html'));
});

// POST route
app.post('/', (req, res) => {
    const { name } = req.body;
    res.send(`Hello, ${name}!`);
});

app.listen(port, (error) => {
    if (!error)
        console.log(`Server is running on port ${port}`);
    else
        console.log("Server is not running");
});