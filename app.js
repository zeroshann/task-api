const express = require("express");
const swaggerUi = require("swagger-ui-express");
const openapiDocument = require("./openapi.json");

const app = express();
app.use(express.json());
const PORT = 3000;

// STAGE 2: Our temporary database
const tasks = [
    {
        id: 1,
        title: "Study Express",
        done: false
    },
    {
        id: 2,
        title: "Finish Internship",
        done: false
    },
    {
        id: 3,
        title: "Practice CRUD",
        done: false
    }
];

// STAGE 1: Home endpoint
app.get("/", (req, res) => {
    res.json({
        name: "Task API",
        version: "1.0",
        endpoints: ["/tasks"]
    });
});

// STAGE 1: Health endpoint
app.get("/health", (req, res) => {
    res.json({
        status: "ok"
    });
});

// STAGE 2: Get all tasks
app.get("/tasks", (req, res) => {
    res.json(tasks);
});

// STAGE 2: Get a single task by ID
app.get("/tasks/:id", (req, res) => {
    const id = Number(req.params.id);

    const task = tasks.find(t => t.id === id);

    if (!task) {
        return res.status(404).json({
            error: `Task ${req.params.id} not found`
        });
    }

    res.json(task);
});

// STAGE 3: Create a new task
app.post("/tasks", (req, res) => {
    const title = req.body?.title;

    if (!title || typeof title !== "string" || title.trim() === "") {
        return res.status(400).json({
            error: "Title is required and must be a non-empty string"
        });
    }

    const nextId = tasks.length > 0 ? Math.max(...tasks.map(t => t.id)) + 1 : 1;

    const newTask = {
        id: nextId,
        title: title.trim(),
        done: false
    };

    tasks.push(newTask);
    res.status(201).json(newTask);
});

// STAGE 4: Update a task by ID
app.put("/tasks/:id", (req, res) => {
    const id = Number(req.params.id);
    const task = tasks.find(t => t.id === id);

    if (!task) {
        return res.status(404).json({
            error: `Task ${req.params.id} not found`
        });
    }

    const { title, done } = req.body || {};

    // Reject empty body or invalid field types
    if (title === undefined && done === undefined) {
        return res.status(400).json({
            error: "Provide at least 'title' or 'done' to update"
        });
    }

    if (title !== undefined) {
        if (typeof title !== "string" || title.trim() === "") {
            return res.status(400).json({
                error: "Title must be a non-empty string"
            });
        }
        task.title = title.trim();
    }

    if (done !== undefined) {
        if (typeof done !== "boolean") {
            return res.status(400).json({
                error: "Done must be a boolean (true or false)"
            });
        }
        task.done = done;
    }

    res.json(task);
});

// STAGE 4: Delete a task by ID
app.delete("/tasks/:id", (req, res) => {
    const id = Number(req.params.id);
    const index = tasks.findIndex(t => t.id === id);

    if (index === -1) {
        return res.status(404).json({
            error: `Task ${req.params.id} not found`
        });
    }

    tasks.splice(index, 1);
    res.status(204).send();
}); 

// STAGE 5: Swagger UI docs
app.use("/docs", swaggerUi.serve, swaggerUi.setup(openapiDocument));

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
