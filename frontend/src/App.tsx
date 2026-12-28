import { useAuth } from "./contexts/AuthContext";
import Login from "./pages/Login";
import Users from "./pages/Users";
import Vehicles from "./pages/Vehicles";
import Occurrences from "./pages/Occurrences";
import Bulletins from "./pages/Bulletins";
import People from "./pages/People";

function App() {
  const { user, loading, logout } = useAuth();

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

          <p>Bem-vindo, {user.name}</p>
        </div>

        <button onClick={logout}>Sair</button>
      </header>

      <Users />
      <Vehicles />
      <Occurrences />
      <Bulletins />
      <People />
    </main>
  );
}

export default App;
