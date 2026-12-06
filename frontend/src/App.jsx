
import { useEffect, useState } from "react";
import api from "./api";
import "./App.css";

function App() {
  const [status, setStatus] = useState("Connexion à Laravel...");
  const [error, setError] = useState("");

  useEffect(() => {
    api.get("/health")
      .then((response) => {
        setStatus(response.data.message);
      })
      .catch((err) => {
        setError(
          err.response?.data?.message ||
          "Impossible de communiquer avec le serveur Laravel."
        );
        setStatus("");
      });
  }, []);

  return (
    <main style={{ padding: "40px", fontFamily: "Arial, sans-serif" }}>
      <h1>Evolyra</h1>
      <h2>by Nexora</h2>

      <p>Plateforme intelligente de gestion académique.</p>

      <hr />

      <h3>Connexion au serveur</h3>

      {status && <p style={{ color: "green" }}>{status}</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}
    </main>
  );
}

export default App;
