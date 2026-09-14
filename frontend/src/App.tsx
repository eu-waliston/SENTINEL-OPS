import { useAuth } from "./contexts/AuthContext";
import Login from "./pages/Login";
import Users from "./pages/Users";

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

      <Users />
    </main>
  );
}

export default App;