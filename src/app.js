const express = require("express");

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
    res.send("Backend Cron Automation Running");
});

module.exports = app;
