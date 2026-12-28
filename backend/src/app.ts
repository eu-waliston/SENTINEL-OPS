import express from "express";
import cors from "cors";
import helmet from "helmet";

import healthRoutes from "./routes/health.routes.js";
import authRoutes from "./routes/auth.routes.js";
import userRoutes from "./routes/user.routes.js";
import vehicleRoutes from "./routes/vehicle.routes.js";

import { notFoundMiddleware } from "./middlewares/not-found.middleware.js";
import { errorMiddleware } from "./middlewares/error.middleware.js";

import occurrenceRoutes from "./routes/occurrence.routes.js";

import boRoutes from "./routes/bo.routes.js";

import personRoutes from "./routes/person.routes.js";

// ============================================================
// CONFIGURAÇÃO DA APLICAÇÃO
// ============================================================

const app = express();

// ============================================================
// MIDDLEWARES DE SEGURANÇA
// ============================================================

app.use(helmet());

app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:5173",
  }),
);

// ============================================================
// MIDDLEWARES DE PARSING
// ============================================================

app.use(express.json());

app.use(express.urlencoded({ extended: true }));

// ============================================================
// ROTA PRINCIPAL
// ============================================================

app.get("/", (_req, res) => {
  res.json({
    name: "SentinelOps API",
    version: "1.0.0",
    status: "online",
  });
});

// ============================================================
// ROTAS DA API
// ============================================================

app.use("/api/auth", authRoutes);

app.use("/api/health", healthRoutes);

app.use("/api/users", userRoutes);

app.use("/api/vehicles", vehicleRoutes);

app.use("/api/occurrences", occurrenceRoutes);

app.use("/api/bos", boRoutes);

app.use("/api/people", personRoutes);

// ============================================================
// MIDDLEWARES DE TRATAMENTO DE ERROS
// ============================================================

app.use(notFoundMiddleware);

app.use(errorMiddleware);

// ============================================================
// EXPORTAÇÃO
// ============================================================

export default app;
