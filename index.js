const express = require("express");

const app = express();

app.get("/", (req, res) => {
    res.json({
        message: "Hello! Node.js is running inside Docker 🚀",
        status: "success"
    });
});

app.get("/users", (req, res) => {
    res.json([
        { id: 1, name: "Saqib" },
        { id: 2, name: "Rahul" }
    ]);
});

app.get("/git-action", (req, res) => {
    res.json({
       message:"this is from git action",
       status: "success"
    });
});

app.listen(5000, "0.0.0.0", () => {
    console.log("Server running on port 5000");
});