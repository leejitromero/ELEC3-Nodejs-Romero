// Full Name: Jit Lee S. Romero
// Section: IV-BSIT C
// Activity: N4 - Basic HTTP Server
// Date: December 3, 2026

const http = require("http");
const PORT = 8000;

function sendPage(res, status, title, content) {
    // HTML ang response; ilagay rin ang tamang status code.
    res.writeHead(status, { "Content-Type": "text/html; charset=utf-8" });
    res.end(`<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"><title>${title} | N4</title></head>
<body>
    <h1>${title}</h1>
    <p>Jit Lee S. Romero | IV-BSIT C | ELEC 3 - N4</p>
    <nav><a href="/">Home</a> | <a href="/about">About</a> | <a href="/contact">Contact</a></nav>
    <hr>
    ${content}
</body>
</html>`);
}

const server = http.createServer((req, res) => {
    // Kunin ang page path kahit may query sa URL.
    const pathname = new URL(req.url, "http://localhost:8000").pathname;

    if (req.method !== "GET") {
        res.setHeader("Allow", "GET");
        sendPage(res, 405, "Method not allowed", "<p>Use GET to view this page.</p>");
    } else if (pathname === "/") {
        sendPage(res, 200, "Home", "<p>Welcome to my first Node.js HTTP server.</p>");
    } else if (pathname === "/about") {
        sendPage(res, 200, "About", "<p>I am a BSIT student learning how to build Node.js web servers.</p>");
    } else if (pathname === "/contact") {
        sendPage(res, 200, "Contact", "<p>GitHub username: leejitromero</p>");
    } else {
        sendPage(res, 404, "Page not found", "<p>The requested page does not exist.</p>");
    }
});

server.on("error", (error) => {
    console.error(`Server error: ${error.message}`);
    process.exitCode = 1;
});

server.listen(PORT, "127.0.0.1", () => {
    console.log("Jit Lee S. Romero | IV-BSIT C | N4");
    console.log(`Server running at http://localhost:${PORT}`);
});

// Sanggunian: Traversy Media Node.js Crash Course at Node.js HTTP docs.
