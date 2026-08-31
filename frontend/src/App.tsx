import { useEffect, useState } from "react";

import { getHealth } from "./services/health.service";
import type { HealthResponse } from "./services/health.service";

import "./index.css";

function App() {
  const [health, setHealth] = useState<HealthResponse | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    async function checkApi() {
      try {
        const data = await getHealth();
        setHealth(data);
      } catch (error) {
        console.error("Erro ao consultar API:", error);
        setError(true);
      }
    }

    checkApi();
  }, []);

  return (
    <main>
      <h1>🚔 SentinelOps</h1>

      <p>
        Plataforma inteligente de gestão de ocorrências,
        informações operacionais e análise de dados.
      </p>

      {health && (
        <section>
          <h2>🟢 Sistema Operacional</h2>

          <p>API: {health.status}</p>
          <p>Banco de dados: {health.database}</p>
          <p>
            Última verificação:{" "}
            {new Date(health.timestamp).toLocaleString("pt-BR")}
          </p>
        </section>
      )}

      {error && (
        <section>
          <h2>🔴 Sistema Indisponível</h2>

          <p>
            Não foi possível estabelecer comunicação com a API.
          </p>
        </section>
      )}
    </main>
  );
}

export default App;