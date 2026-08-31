import "dotenv/config";
import app from "./app.js";
import { connectDatabase } from "./config/database.js";

const PORT = process.env.PORT || 3000;

async function startServer(): Promise<void> {
  await connectDatabase();

  app.listen(PORT, () => {
    console.log(`
╔══════════════════════════════════════╗
║          SENTINELOPS API             ║
║                                      ║
║  🚔 Server running                   ║
║  🌐 Port: ${PORT}                       ║
╚══════════════════════════════════════╝
    `);
  });
}

startServer();