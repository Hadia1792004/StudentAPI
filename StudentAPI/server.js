const express = require("express");
const studentRoutes = require("./routes/students");

const app = express();

app.use(express.json());

app.use("/students", studentRoutes);

app.get("/", (req, res) => {
    res.json({
        message: "Welcome to Student API"
    });
});

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});