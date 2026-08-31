import express from "express";
import cors from "cors";
import helmet from "helmet";

import healthRoutes from "./routes/health.routes.js";
import { notFoundMiddleware } from "./middlewares/not-found.middleware.js";
import { errorMiddleware } from "./middlewares/error.middleware.js";

const app = express();

app.use(helmet());

app.use(cors({
    origin: process.env.FRONTEND_URL || "http://localhost:5173"
}));

app.use(express.json())
app.use(express.urlencoded({extended: true}))

app.get("/", (_req, res) => {
    res.json({
        name: "SentinelOps API",
        version: "1.0.0",
        status: "online"
    })
})

app.use("/api/health", healthRoutes);
app.use(notFoundMiddleware)
app.use(errorMiddleware)

export default app;
