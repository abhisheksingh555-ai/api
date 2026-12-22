import express from "express";

const app = express();

app.get("/", (req, res) => {
    res.send("Hello World! Server is running");
});

export default app;