// Full Name: Jit Lee S. Romero
// Section: IV-BSIT C
// Activity: N6 - Middleware and API Testing
// Date: December 3, 2026

function logger(req, res, next) {
    // I-log ang oras, method, at URL bago iproseso ang request.
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.url} | Jit Lee S. Romero`);
    next();
}

function jsonHeader(req, res, next) {
    // Dito na ilagay ang JSON header para hindi paulit-ulit sa routes.
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    next();
}

module.exports = { logger, jsonHeader };

// Sanggunian: Traversy Media Node.js Crash Course at Node.js HTTP docs.
