import React, { useState } from "react";
import axios from "axios";
import "../App.css";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [motDePasse, setMotDePasse] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post("http://127.0.0.1:8000/auth/login", {
        email: email,
        mot_de_passe: motDePasse,
      });
      console.log("Token reçu :", response.data.access_token);

      // Sauvegarde du token dans localStorage
      localStorage.setItem("token", response.data.access_token);
      alert("Connexion réussie !");
    } catch (error) {
      alert("Erreur de connexion : " + error.response.data.detail);
    }
  };

  return (
    <div className="login-wrapper">
      <form className="login-form" onSubmit={handleLogin}>
        <h2>Se connecter</h2>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Mot de passe"
          value={motDePasse}
          onChange={(e) => setMotDePasse(e.target.value)}
          required
        />
        <button type="submit" className="btn primary large">Se connecter</button>
      </form>
    </div>
  );
}
