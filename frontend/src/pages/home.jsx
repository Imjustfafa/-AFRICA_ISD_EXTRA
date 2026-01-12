// ...existing code...
import React from "react";
import { Link } from "react-router-dom";
import "../App.css";
// ...existing code...

export default function Home() {
  return (
    <>
      <section className="hero hero--blue">
        <div className="hero-left">
          <h1 className="hero-title">
            AFRICA ISD EXTRA<br />
            pour une extraction de données <span className="accent">ultra‑performante</span>
          </h1>
          <p className="hero-lead">
            Collectez, nettoyez et structurez des volumes massifs de données. Conçu pour le
            data‑engineering, le big data et le web scraping industriel.
          </p>
          <div className="hero-actions">
            <a className="btn primary large" href="/register">Créer un compte</a>
            <Link className="btn ghost large" to="/login">Importer un document →</Link>
          </div>
          ...
        </div>
      </section>
    </>
  );
}
// ...existing code...