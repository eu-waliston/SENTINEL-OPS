import { Router } from "express";
import mongoose from "mongoose";

const router = Router();

router.get("/", (_req, res) => {
    const databaseStatus = mongoose.connection.readyState === 1 ? "connected" : "disconnected"

    res.status(200).json({
        success: true,
        service: "SentinelOps API",
        status: "online",
        database: databaseStatus,
        timestamp: new Date().toISOString()
    })
})

export default router;