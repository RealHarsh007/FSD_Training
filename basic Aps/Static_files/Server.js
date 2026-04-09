const http = require('http');
const fs = require('fs');
const path = require('path');

const port = 5000;

// Serve static files (HTML, CSS, images)
function serveStaticFile(res, filePath, contentType) {
    fs.readFile(filePath, (err, data) => {
        if (err) {
            res.writeHead(404);
            res.end("File Not Found ❌");
        } else {
            res.writeHead(200, { 'Content-Type': contentType });
            res.end(data);
        }
    });
}

const server = http.createServer((req, res) => {

    // 🔥 Serve index.html
    if (req.method === 'GET' && req.url === '/') {
        return serveStaticFile(
            res,
            path.join(__dirname, 'Static_files', 'index.html'),
            'text/html'
        );
    }

    // 🔥 Serve CSS
    if (req.method === 'GET' && req.url === '/style.css') {
        return serveStaticFile(
            res,
            path.join(__dirname, 'Static_files', 'style.css'),
            'text/css'
        );
    }

    // 🔥 Serve Images
    if (req.method === 'GET' && req.url === '/login.png') {
        return serveStaticFile(
            res,
            path.join(__dirname, 'Static_files', 'login.png'),
            'image/png'
        );
    }

    if (req.method === 'GET' && req.url === '/register.png') {
        return serveStaticFile(
            res,
            path.join(__dirname, 'Static_files', 'register.png'),
            'image/png'
        );
    }

    // 🔥 Handle POST /login
    if (req.method === 'POST' && req.url === '/login') {
        let body = '';

        req.on('data', chunk => {
            body += chunk.toString();
        });

        req.on('end', () => {
            const data = JSON.parse(body);

            console.log("Login Data:", data.email, data.password);

            res.writeHead(200, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({
                message: "Login Successful",
                email: data.email
            }));
        });
    }

    // 🔥 Handle POST /register
    if (req.method === 'POST' && req.url === '/register') {
        let body = '';

        req.on('data', chunk => {
            body += chunk.toString();
        });

        req.on('end', () => {
            const data = JSON.parse(body);

            console.log("Register Data:", data.name, data.email);

            res.writeHead(200, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({
                message: "Registered Successfully",
                name: data.name
            }));
        });
    }

    // ❌ 404 fallback
    res.writeHead(404);
    res.end("Route Not Found ❌");
});

// Start server
server.listen(port, () => {
    console.log(`🚀 Server running at http://localhost:${port}`);
});