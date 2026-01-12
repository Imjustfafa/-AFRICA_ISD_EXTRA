import React from "react";
import "../App.css";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div>
          <strong>AFRICA ISD EXTRA</strong> — Plateforme d'extraction de données
        </div>
        <div className="footer-right">
          <small>© {new Date().getFullYear()} — Tous droits réservés</small>
        </div>
      </div>
    </footer>
  );
}