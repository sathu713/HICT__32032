const express = require("express");
const mockData = require("./data");

const app = express();

const PORT = 3000;

app.use(express.json());

app.get("/", (req, res) => {
    res.send("Hello! My Node.js server is running!");
});

app.get("/api/users", (req, res) => {
    res.json(mockData);
});

app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});