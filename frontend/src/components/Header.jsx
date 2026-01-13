import React from "react";
import { Link } from "react-router-dom";
import logo from "../assets/image/isd_logo.png";
import "../App.css";

export default function Header() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link to="/" className="brand-link">
          <img src={logo} alt="ISD Afrik" className="brand-logo" />
        </Link>

        <nav className="nav-links">
          <Link to="/">Accueil</Link>
          <Link to="/features">Fonctionnalités</Link>
          <Link to="/extraction"> Tache Extraction</Link>
          <Link to="/contact">Contact</Link>
        </nav>

        <div className="header-cta">
          <Link className="btn outline small" to="/login">Se connecter</Link>
          <Link className="btn primary small" to="/register">Créer un compte</Link>
        </div>
      </div>
    </header>
  );
}