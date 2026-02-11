// src/components/Footer.jsx
import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import "./Footer.css";

export default function Footer() {
  const location = useLocation();
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  // CACHER complètement le footer sur TOUTES les pages admin
  if (location.pathname.startsWith('/admin')) {
    return null;
  }

  // 5 pays couverts
  const countries = [
    { code: "TG", name: "Togo", flag: "🇹🇬" },
    { code: "BJ", name: "Bénin", flag: "🇧🇯" },
    { code: "BF", name: "Burkina Faso", flag: "🇧🇫" },
    { code: "NE", name: "Niger", flag: "🇳🇪" },
    { code: "CI", name: "Côte d'Ivoire", flag: "🇨🇮" },
  ];

  // Les 5 modules
  const modules = [
    { name: "Data Extraction", icon: "🔍" },
    { name: "Data Cleaning", icon: "✨" },
    { name: "Analytics", icon: "📊" },
    { name: "Data API", icon: "🔌" },
    { name: "Rapports", icon: "📄" },
  ];

  // Types utilisateurs
  const userTypes = [
    { name: "Utilisateur", link: "/register/lambda" },
    { name: "Entreprise", link: "/register/entreprise" },
    { name: "Gouvernement", link: "/register/gouvernement" },
    { name: "Développeur", link: "/register/developpeur" },
    { name: "Analyste", link: "/register/analyste" },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubscribed(true);
    setEmail("");
    setTimeout(() => setSubscribed(false), 3000);
  };

  return (
    <footer className="footer">
      <div className="footer-container">
        
        {/* SECTION 1 */}
        <div className="footer-section">
          <h3 className="footer-brand">ISD EXTRA AFRICA</h3>
          <p className="footer-desc">
            Plateforme de données et intelligence économique pour l'Afrique de l'Ouest
          </p>
          <p className="footer-tagline">🚀 L'Intelligence Économique Africaine</p>
          <div className="footer-contact">
            <p>✉️ contact@isdextra.africa</p>
            <p>🌍 5 pays • Multi-secteurs</p>
          </div>
        </div>

        {/* SECTION 2 */}
        <div className="footer-section">
          <h4>Nos Modules</h4>
          <ul className="footer-list">
            {modules.map((m, i) => (
              <li key={i}>
                <span className="list-icon">{m.icon}</span>
                {m.name}
              </li>
            ))}
          </ul>
        </div>

        {/* SECTION 3 */}
        <div className="footer-section">
          <h4>Couverture</h4>
          <div className="country-grid">
            {countries.map((c) => (
              <div key={c.code} className="country-tag">
                {c.flag} {c.name}
              </div>
            ))}
          </div>
          <h5 className="footer-subtitle">Types de comptes</h5>
          <ul className="footer-list-small">
            {userTypes.map((u, i) => (
              <li key={i}>
                <Link to={u.link}>{u.name}</Link>
              </li>
            ))}
          </ul>
        </div>

        {/* SECTION 4 */}
        <div className="footer-section">
          <h4>Connexion</h4>
          <div className="footer-buttons">
            <Link to="/login" className="footer-btn">🔐 Connexion</Link>
            <Link to="/select-user-type" className="footer-btn">➕ Inscription</Link>
          </div>
          
          <div className="footer-newsletter">
            <p className="newsletter-title">Newsletter</p>
            <form onSubmit={handleSubmit} className="newsletter-form">
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button type="submit">✈️</button>
            </form>
            {subscribed && <p className="success">✅ Inscrit !</p>}
          </div>

          <div className="footer-social">
            <a href="#" title="Facebook">📘</a>
            <a href="#" title="LinkedIn">💼</a>
            <a href="#" title="Twitter">🐦</a>
            <a href="#" title="YouTube">📺</a>
          </div>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} ISD EXTRA AFRICA - Groupe ISD AFRIK</p>
        <div className="footer-links">
          <Link to="/legal">Légal</Link>
          <span>•</span>
          <Link to="/privacy">Confidentialité</Link>
          <span>•</span>
          <Link to="/contact">Contact</Link>
        </div>
      </div>
    </footer>
  );
}