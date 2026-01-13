// src/components/NavBar.jsx
import React from "react";
import { Link } from "react-router-dom";
import logo from "../assets/image/isd_logo.png";
import "../App.css";

function NavBar() {
  return (
    <nav className="navbar">
      <div className="nav-left">
        <img src={logo} alt="ISD Afrik" className="logo" />
        <ul className="nav-links">
          <li><Link to="/">Accueil</Link></li>
          <li><Link to="/features">Fonctionnalités</Link></li>
          <li><Link to="/tasks">Tâche</Link></li>
          <li><Link to="/extract">Extraction</Link></li>
          <li><Link to="/contact">Contact</Link></li>
        </ul>
      </div>

      <div className="nav-right">
        <ul className="nav-actions">
          <li><Link to="/login">Se connecter</Link></li>
          <li><Link to="/register">Créer un compte</Link></li>
        </ul>
        <div className="lang-switch">
          <button>FR</button>
          <button>EN</button>
        </div>
      </div>
    </nav>
  );
}

export default NavBar;
