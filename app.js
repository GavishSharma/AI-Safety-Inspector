import express from "express";
import cors from "cors";

import config from "./config/config.js";
import analyzeRoutes from "./routes/analyze.js";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.json({
        message: "AI Safety Inspector Backend Running"
    });
});

app.use("/analyze", analyzeRoutes);

app.listen(config.port, () => {
    console.log(`Server running on http://localhost:${config.port}`);
});
