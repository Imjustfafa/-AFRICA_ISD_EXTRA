// ...existing code...
import React from "react";
import { Link } from "react-router-dom";
import "../App.css";

export default function NavBar() {
  return (
    <nav className="navbar">
      <Link to="/">Accueil</Link>
      <Link to="/dashboard">Tableau de bord</Link>
      <Link to="/login">Se connecter</Link>
      <Link to="/register">S'inscrire</Link>
    </nav>
  );
}