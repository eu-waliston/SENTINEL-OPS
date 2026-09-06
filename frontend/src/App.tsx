import { useAuth } from "./contexts/AuthContext";
import Login from "./pages/Login";

function App() {
  const {
    user,
    loading,
    logout
  } = useAuth();

  if (loading) {
    return (
      <main className="loading-screen">
        <h1>🚔 SentinelOps</h1>
        <p>Inicializando sistema...</p>
      </main>
    );
  }

  if (!user) {
    return <Login />;
  }

  return (
    <main>
      <header className="dashboard-header">
        <div>
          <h1>🚔 SentinelOps</h1>

          <p>
            Bem-vindo, {user.name}
          </p>
        </div>

        <button onClick={logout}>
          Sair
        </button>
      </header>

      <section className="dashboard-card">
        <h2>🟢 Sistema autenticado</h2>

        <p>
          Usuário: {user.email}
        </p>

        <p>
          Perfil: {user.role}
        </p>

        <p>
          Sessão ativa.
        </p>
      </section>
    </main>
  );
}

export default App;