// src/components/Header.jsx
import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import logo from '../assets/image/isd_logo.png';

const Header = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const headerStyle = {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    padding: '1rem 3rem',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    background: 'rgba(23, 34, 67, 0.95)',
    backdropFilter: 'blur(10px)',
    boxShadow: '0 2px 10px rgba(0, 0, 0, 0.1)',
    zIndex: 1000,
  };

  const logoContainerStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
    cursor: 'pointer',
  };

  const logoImageStyle = {
    height: '45px',
    width: 'auto',
  };

  const logoTextStyle = {
    fontSize: '1.25rem',
    fontWeight: 'bold',
    color: 'white',
    letterSpacing: '0.5px',
  };

  const logoAccentStyle = {
    color: '#fb9c08',
  };

  const navStyle = {
    display: 'flex',
    gap: '2rem',
    alignItems: 'center',
  };

  const navLinkStyle = {
    color: 'white',
    fontSize: '0.95rem',
    fontWeight: '500',
    cursor: 'pointer',
    transition: 'color 0.2s',
    textDecoration: 'none',
    padding: '0.5rem',
  };

  const outlineButtonStyle = {
    color: 'white',
    background: 'transparent',
    border: '2px solid rgba(255, 255, 255, 0.3)',
    padding: '0.6rem 1.5rem',
    borderRadius: '0.5rem',
    fontSize: '0.95rem',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.3s',
  };

  const primaryButtonStyle = {
    background: 'linear-gradient(135deg, #fb9c08 0%, #fd8c00 100%)',
    color: 'white',
    padding: '0.6rem 1.5rem',
    borderRadius: '0.5rem',
    fontSize: '0.95rem',
    fontWeight: '600',
    border: 'none',
    cursor: 'pointer',
    transition: 'all 0.3s',
    boxShadow: '0 10px 25px rgba(251, 156, 8, 0.3)',
  };

  // Ne pas afficher le header sur certaines pages (optionnel)
  const hideHeaderPages = ['/admin/dashboard', '/user/dashboard'];
  if (hideHeaderPages.includes(location.pathname)) {
    return null;
  }

  return (
    <header style={headerStyle}>
      <div style={logoContainerStyle} onClick={() => navigate('/')}>
        <img src={logo} alt="ISD Logo" style={logoImageStyle} />
        <span style={logoTextStyle}>
          ISD <span style={logoAccentStyle}>EXTRA AFRICA</span>
        </span>
      </div>
      <nav style={navStyle}>
        <a 
          style={navLinkStyle}
          onClick={() => navigate('/')}
          onMouseEnter={(e) => e.currentTarget.style.color = '#fb9c08'}
          onMouseLeave={(e) => e.currentTarget.style.color = 'white'}
        >
          Accueil
        </a>
        <a 
          style={navLinkStyle}
          onMouseEnter={(e) => e.currentTarget.style.color = '#fb9c08'}
          onMouseLeave={(e) => e.currentTarget.style.color = 'white'}
        >
          Fonctionnalités
        </a>
        <button
          onClick={() => navigate('/login')}
          style={outlineButtonStyle}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
            e.currentTarget.style.borderColor = 'white';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'transparent';
            e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.3)';
          }}
        >
          Se connecter
        </button>
        <button
          onClick={() => navigate('/select-user-type')}
          style={primaryButtonStyle}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-2px)';
            e.currentTarget.style.boxShadow = '0 15px 30px rgba(251, 156, 8, 0.4)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = '0 10px 25px rgba(251, 156, 8, 0.3)';
          }}
        >
          Créer un compte
        </button>
      </nav>
    </header>
  );
};

export default Header;