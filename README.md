# Task API

A simple in-memory CRUD API for managing a to-do list, built with Node.js, Express, and Swagger UI.

> **Note:** Tasks are stored in memory only (no database yet), so data resets whenever the server restarts.

## How to Run

1. Install dependencies:
   ```bash
   npm install

```
2. Start the server:
   ```bash
   npm start
   ```
   The server runs at `http://localhost:3000`.

## Endpoints

| Method | Path | Description | Status Codes |
| :--- | :--- | :--- | :--- |
| `GET` | `/` | API metadata | `200` |
| `GET` | `/health` | Health check | `200` |
| `GET` | `/tasks` | List all tasks | `200` |
| `GET` | `/tasks/:id` | Get a single task by ID | `200`, `404` |
| `POST` | `/tasks` | Create a new task | `201`, `400` |
| `PUT` | `/tasks/:id` | Update a task's `title` and/or `done` status | `200`, `400`, `404` |
| `DELETE` | `/tasks/:id` | Delete a task by ID | `204`, `404` |
| `GET` | `/docs` | Interactive Swagger UI documentation | `200` |

## Example `curl -i` Output

```text
$ curl -i -X POST http://localhost:3000/tasks -H "Content-Type: application/json" -d '{"title":"Buy milk"}'

HTTP/1.1 201 Created
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 40
ETag: W/"28-PpSBYV7i68cXyGc7AhjVpkZkY5Q"
Date: Wed, 23 Dec 2026 17:30:56 GMT
Connection: keep-alive
Keep-Alive: timeout=5

{"id":4,"title":"Buy milk","done":false}
```

## Swagger UI

![Swagger UI Screenshot](swagger.png)