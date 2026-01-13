import React, { useState } from "react";
import { loginUser } from "../services/api";
import Navbar from "../components/NavBar";
import Footer from "../components/Footer";
import "../App.css";

function LoginPage() {
  const [form, setForm] = useState({ username: "", password: "" });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = await loginUser(form);
      localStorage.setItem("token", data.access_token);
      alert("Connexion réussie !");
    } catch (err) {
      alert("Erreur : " + err.response.data.detail);
    }
  };

  return (
    <>
      <Navbar />
      <div className="form-container">
        <h2>Se connecter</h2>
        <form onSubmit={handleSubmit}>
          <input type="email" placeholder="Email" value={form.username}
            onChange={(e) => setForm({ ...form, username: e.target.value })} />
          <input type="password" placeholder="Mot de passe" value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })} />
          <button type="submit">Connexion</button>
        </form>
      </div>
      <Footer />
    </>
  );
}

export default LoginPage;
