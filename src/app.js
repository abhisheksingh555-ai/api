import express from "express";

const app = express();

app.use(express.json()); // middleware --> body data readable

app.get("/", (req, res) => {
  res.send("Hello World! Server is running");
});

export default app;
