import React, { useEffect } from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import axios from "axios";

// Import pages
import HomePage from "./pages/HomePage";
import JogosPage from "./pages/JogosPage";
import LoginPage from "./pages/LoginPage";
import CadastroPage from "./pages/CadastroPage";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

function App() {
  // Test backend connection on app start
  useEffect(() => {
    const testBackendConnection = async () => {
      try {
        const response = await axios.get(`${API}/`);
        console.log("✅ Backend conectado:", response.data.message);
      } catch (error) {
        console.warn("⚠️ Erro ao conectar com o backend:", error.message);
      }
    };

    testBackendConnection();
  }, []);

  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/jogos" element={<JogosPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/cadastro" element={<CadastroPage />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
