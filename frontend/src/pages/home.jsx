import React from "react";
import "../App.css";

function HomePage() {
  return (
    <div className="home-container">
      <header className="hero">
        <h1>AFRICA ISD EXTRA</h1>
        <h2>pour une extraction de données ultra-performante</h2>
        <p>
          Collectez, nettoyez et structurez des volumes massifs de données.
          Conçu pour le data-engineering, le big data et le web scraping industriel.
        </p>
        <div className="hero-buttons">
          <a href="/register" className="btn-primary">Créer un compte</a>
          <a href="/upload" className="btn-secondary">Importer un document →</a>
        </div>
      </header>
    </div>
  );
}

export default HomePage;
