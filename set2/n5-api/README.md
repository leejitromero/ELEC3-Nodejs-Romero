# N5 - REST-style API

Jit Lee S. Romero | IV-BSIT C

From the repository root, run:

```sh
node set2/n5-api/index.js
```

No extra packages are needed. The API starts with three students. Changes stay in memory until the server restarts. Press Ctrl+C to stop.

Base URL: `http://localhost:3000`

| Method | Endpoint | Action | Success status |
| --- | --- | --- | --- |
| GET | /api/students | Get all students. | 200 |
| GET | /api/students/:id | Get one student. | 200 |
| POST | /api/students | Add a student; the server assigns the ID. | 201 |
| PUT | /api/students/:id | Replace the student's name and section. | 200 |
| DELETE | /api/students/:id | Delete a student. | 200 |

All responses are JSON. Missing students return 404; invalid input returns 400. POST and PUT need `Content-Type: application/json` and this body:

```json
{"name":"Ana Reyes","section":"IV-BSIT C"}
```

Replace `:id` with a student ID, such as `1`.
