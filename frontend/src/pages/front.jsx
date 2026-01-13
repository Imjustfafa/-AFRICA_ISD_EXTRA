import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../App.css";
export default function Register() {
  const [nom, setNom] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  async function submit(e) {
    e.preventDefault();
    setError(null);
    const res = await fetch("/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ nom, email, password }),
    });
    if (res.ok) {
      navigate("/login");
    } else {
      const j = await res.json();
      setError(j.detail || "Erreur");
    }
  }

  return (
    <div className="auth-card">
      <h2>Créer un compte</h2>
      <form onSubmit={submit}>
        <input placeholder="Nom" value={nom} onChange={e=>setNom(e.target.value)} required />
        <input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} type="email" required />
        <input placeholder="Mot de passe" value={password} onChange={e=>setPassword(e.target.value)} type="password" required />
        <button className="btn primary" type="submit">S'inscrire</button>
        {error && <p className="error">{error}</p>}
      </form>
    </div>
  );
}