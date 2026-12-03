// Full Name: Jit Lee S. Romero
// Section: IV-BSIT C
// Activity: N6 - Middleware and API Testing
// Date: December 3, 2026

const http = require("http");
const PORT = 3001;
const { logger, jsonHeader } = require("./middleware");

// Nasa memory ang records; balik sa samples kapag ni-restart ang server.
const students = [
    { id: 1, name: "Jit Lee S. Romero", section: "IV-BSIT C" },
    { id: 2, name: "Juan Cruz", section: "IV-BSIT C" },
    { id: 3, name: "Maria Santos", section: "IV-BSIT C" }
];
let nextId = 4;

function sendJson(res, status, data) {
    res.statusCode = status;
    res.end(JSON.stringify(data));
}

// Buoin muna ang request body bago i-convert mula JSON.
function readJson(req, res, onSuccess) {
    let body = "";
    req.setEncoding("utf8");
    req.on("data", (chunk) => {
        body += chunk;
    });
    req.on("end", () => {
        let data;
        try {
            data = JSON.parse(body);
        } catch (error) {
            sendJson(res, 400, { message: "Enter a valid JSON body." });
            return;
        }
        onSuccess(data);
    });
    req.on("error", () => {
        if (!res.writableEnded) {
            sendJson(res, 400, { message: "Could not read the request body." });
        }
    });
}

function validStudent(data) {
    return data !== null && typeof data === "object" && !Array.isArray(data)
        && typeof data.name === "string" && data.name.trim() !== ""
        && typeof data.section === "string" && data.section.trim() !== "";
}

function handleRequest(req, res) {
    const pathname = new URL(req.url, "http://localhost").pathname;
    if (pathname === "/api/students") {
        if (req.method === "GET") {
            sendJson(res, 200, students);
        } else if (req.method === "POST") {
            readJson(req, res, (data) => {
                if (!validStudent(data)) {
                    sendJson(res, 400, { message: "Name and section must be non-empty text." });
                    return;
                }
                const student = { id: nextId++, name: data.name.trim(), section: data.section.trim() };
                students.push(student);
                sendJson(res, 201, student);
            });
        } else {
            res.setHeader("Allow", "GET, POST");
            sendJson(res, 405, { message: "Use GET or POST for this endpoint." });
        }
        return;
    }

    const match = pathname.match(/^\/api\/students\/([1-9]\d*)$/);
    if (!match) {
        sendJson(res, 404, { message: "Endpoint not found." });
        return;
    }
    const id = Number(match[1]);
    const index = students.findIndex((student) => student.id === id);
    if (index === -1) {
        sendJson(res, 404, { message: "Student not found." });
        return;
    }

    if (req.method === "GET") {
        sendJson(res, 200, students[index]);
    } else if (req.method === "PUT") {
        readJson(req, res, (data) => {
            if (!validStudent(data)) {
                sendJson(res, 400, { message: "Name and section must be non-empty text." });
                return;
            }
            // Hanapin ulit ang ID dahil puwedeng may ibang request na nag-delete nito.
            const currentIndex = students.findIndex((student) => student.id === id);
            if (currentIndex === -1) {
                sendJson(res, 404, { message: "Student not found." });
                return;
            }
            students[currentIndex] = { id, name: data.name.trim(), section: data.section.trim() };
            sendJson(res, 200, students[currentIndex]);
        });
    } else if (req.method === "DELETE") {
        const removed = students.splice(index, 1)[0];
        sendJson(res, 200, { message: "Student deleted.", student: removed });
    } else {
        res.setHeader("Allow", "GET, PUT, DELETE");
        sendJson(res, 405, { message: "Use GET, PUT, or DELETE for this endpoint." });
    }
}

const server = http.createServer((req, res) => {
    // next() ang magpapatuloy sa susunod na middleware o route.
    logger(req, res, () => {
        jsonHeader(req, res, () => {
            handleRequest(req, res);
        });
    });
});

server.on("error", (error) => {
    console.error(`Server error: ${error.message}`);
    process.exitCode = 1;
});

server.listen(PORT, "127.0.0.1", () => {
    console.log("Jit Lee S. Romero | IV-BSIT C | N6");
    console.log(`API running at http://localhost:${PORT}/api/students`);
});

// Sanggunian: Traversy Media Node.js Crash Course at Node.js HTTP docs.
