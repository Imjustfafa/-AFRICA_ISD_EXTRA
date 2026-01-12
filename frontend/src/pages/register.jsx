import React, { useState } from "react";
import axios from "axios";
import "../App.css";

export default function RegisterPage() {
  const [nom, setNom] = useState("");
  const [email, setEmail] = useState("");
  const [motDePasse, setMotDePasse] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post("http://127.0.0.1:8000/auth/register", {
        nom: nom,
        email: email,
        mot_de_passe: motDePasse,
      });
      alert("Inscription réussie !");
      console.log(response.data);
    } catch (error) {
      alert("Erreur d'inscription : " + error.response.data.detail);
    }
  };

  return (
    <div className="register-wrapper">
      <form className="register-form" onSubmit={handleRegister}>
        <h2>S'inscrire</h2>
        <input
          type="text"
          placeholder="Nom"
          value={nom}
          onChange={(e) => setNom(e.target.value)}
          required
        />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Mot de passe (min 8 caractères)"
          value={motDePasse}
          onChange={(e) => setMotDePasse(e.target.value)}
          required
          minLength={8}
        />
        <button type="submit" className="btn primary large">S'inscrire</button>
      </form>
    </div>
  );
}
