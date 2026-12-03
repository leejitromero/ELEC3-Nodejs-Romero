# N6 - Middleware and API Testing

Jit Lee S. Romero | IV-BSIT C

From the repository root, run:

```sh
node set2/n6-middleware/index.js
```

Use Postman or Thunder Client to send requests to `http://localhost:3001`. No extra npm packages are needed. Records reset when the server restarts.

| Method | Endpoint | Action | Status |
| --- | --- | --- | --- |
| GET | /api/students | Get all students. | 200 |
| GET | /api/students/1 | Get student 1. | 200 |
| POST | /api/students | Add a student. | 201 |
| PUT | /api/students/4 | Update student 4. | 200 |
| DELETE | /api/students/4 | Delete student 4. | 200 |

Run these in order on a fresh server. For POST, choose a JSON body:

```json
{"name":"Ana Reyes","section":"IV-BSIT C"}
```

For PUT, use the ID returned by POST and change the section:

```json
{"name":"Ana Reyes","section":"IV-BSIT A"}
```

POST and PUT use `Content-Type: application/json`. The logger prints the date/time, method, URL, and author's name. The second middleware sets the JSON response header. Both call `next()` before the route handler.

The five screenshots below show successful requests and responses with the terminal logger and author name. The DELETE screenshot includes logs for all five endpoints.

The written explanation is in `N6_answers.docx`. Press Ctrl+C to stop the server.

## Screenshots

| Request | Screenshot |
| --- | --- |
| GET all | [200 OK](screenshots/N6_GET_ALL.png) |
| GET one | [200 OK](screenshots/N6_GET_ONE.png) |
| POST | [201 Created](screenshots/N6_POST.png) |
| PUT | [200 OK](screenshots/N6_PUT.png) |
| DELETE and all logger entries | [200 OK](screenshots/N6_DELETE.png) |
