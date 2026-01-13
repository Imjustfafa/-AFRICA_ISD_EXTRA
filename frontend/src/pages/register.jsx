import React, { useState } from "react";
import { registerUser } from "../services/api";
import Navbar from "../components/NavBar";
import Footer from "../components/Footer";
import "../App.css";

function RegisterPage() {
  const [form, setForm] = useState({ nom: "", email: "", mot_de_passe: "" });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = await registerUser(form);
      alert("Inscription réussie !");
    } catch (err) {
      alert("Erreur : " + err.response.data.detail);
    }
  };

  return (
    <>
      <Navbar />
      <div className="form-container">
        <h2>Créer un compte</h2>
        <form onSubmit={handleSubmit}>
          <input type="text" placeholder="Nom" value={form.nom}
            onChange={(e) => setForm({ ...form, nom: e.target.value })} />
          <input type="email" placeholder="Email" value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })} />
          <input type="password" placeholder="Mot de passe" value={form.mot_de_passe}
            onChange={(e) => setForm({ ...form, mot_de_passe: e.target.value })} />
          <button type="submit">S’inscrire</button>
        </form>
      </div>
      <Footer />
    </>
  );
}

export default RegisterPage;
