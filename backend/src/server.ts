import "dotenv/config";

import app from "./app.js";

import { connectDatabase } from "./config/database.js";

const PORT = process.env.PORT || 3000;
const NODE_ENV = process.env.NODE_ENV || "development";

async function startServer(): Promise<void> {
    try {
        // ============================================================
        // CONEXÃO COM O BANCO DE DADOS
        // ============================================================

        console.log("\n");
        console.log("╔══════════════════════════════════════════════════════╗");
        console.log("║                                                      ║");
        console.log("║                  SENTINELOPS API                     ║");
        console.log("║                                                      ║");
        console.log("╚══════════════════════════════════════════════════════╝");
        console.log("");

        console.log("🔄 Inicializando servidor...");
        console.log("🗄️  Conectando ao banco de dados...");

        await connectDatabase();

        console.log("✅ Banco de dados conectado");
        console.log("");

        // ============================================================
        // INICIALIZAÇÃO DO SERVIDOR
        // ============================================================

        app.listen(PORT, () => {
            console.log("🚔 SentinelOps API iniciada com sucesso!");
            console.log("");
            console.log("──────────────────────────────────────────────────────");
            console.log(`🌐  URL:         http://localhost:${PORT}`);
            console.log(`🔌  Porta:       ${PORT}`);
            console.log(`⚙️   Ambiente:    ${NODE_ENV}`);
            console.log(`🗄️   Database:    Connected`);
            console.log(`❤️   Health:      http://localhost:${PORT}/api/health`);
            console.log("──────────────────────────────────────────────────────");
            console.log("");
            console.log("📡 Aguardando requisições...");
            console.log("");
        });
    } catch (error) {
        // ============================================================
        // TRATAMENTO DE ERRO NA INICIALIZAÇÃO
        // ============================================================

        console.error("");
        console.error("❌ Falha ao iniciar o SentinelOps API");
        console.error("");

        console.error(error);

        process.exit(1);
    }
}

startServer();