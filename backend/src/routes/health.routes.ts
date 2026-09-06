import { Router } from "express";
import mongoose from "mongoose";

const router = Router();


// ============================================================
// HEALTH CHECK
// ============================================================

// Verifica o estado atual da API e da conexão com o banco de dados
router.get("/", (_req, res) => {

    // Estado da conexão com o MongoDB
    const databaseConnected = mongoose.connection.readyState === 1;

    // Define o status geral do serviço
    const apiStatus = databaseConnected ? "healthy" : "degraded";

    // Define o status HTTP de acordo com a saúde do serviço
    const httpStatus = databaseConnected ? 200 : 503;

    res.status(httpStatus).json({

        // Indica se todos os serviços necessários estão funcionando
        success: databaseConnected,

        // Identificação da aplicação
        service: "SentinelOps API",

        // Estado geral da API
        status: apiStatus,

        // Informações do ambiente
        environment: process.env.NODE_ENV || "development",

        // Estado da conexão com o banco de dados
        database: {
            status: databaseConnected ? "connected" : "disconnected",
            type: "MongoDB"
        },

        // Tempo em que o processo da API está em execução
        uptime: Math.floor(process.uptime()),

        // Data e hora da verificação
        timestamp: new Date().toISOString()

    });

});


export default router;