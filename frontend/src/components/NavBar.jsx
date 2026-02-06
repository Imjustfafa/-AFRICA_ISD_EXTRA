// src/components/NavBar.jsx
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, LogIn } from 'lucide-react';

const NavBar = () => {
  const navigate = useNavigate();

  const navBarStyle = {
    backgroundColor: '#172243',
    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
    position: 'sticky',
    top: 0,
    zIndex: 50,
  };

  const containerStyle = {
    maxWidth: '1280px',
    margin: '0 auto',
    padding: '0 1rem',
  };

  const flexContainerStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    height: '64px',
  };

  const logoStyle = {
    fontSize: '1.5rem',
    fontWeight: 'bold',
    color: 'white',
    textDecoration: 'none',
    display: 'flex',
    alignItems: 'center',
  };

  const linkStyle = {
    color: '#d1d5db',
    textDecoration: 'none',
    marginLeft: '2rem',
    transition: 'color 0.2s',
  };

  const buttonContainerStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
  };

  const loginButtonStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    color: '#d1d5db',
    background: 'transparent',
    border: 'none',
    cursor: 'pointer',
    fontSize: '1rem',
    transition: 'color 0.2s',
  };

  const createAccountButtonStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    background: 'linear-gradient(to right, #fb9c08, #fd8c00)',
    color: 'white',
    padding: '0.5rem 1rem',
    borderRadius: '0.5rem',
    border: 'none',
    cursor: 'pointer',
    fontSize: '1rem',
    fontWeight: '600',
    transition: 'all 0.2s',
    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
  };

  return (
    <nav style={navBarStyle}>
      <div style={containerStyle}>
        <div style={flexContainerStyle}>
          {/* Logo */}
          <Link to="/" style={logoStyle}>
            <span>ISD </span>
            <span style={{ color: '#fb9c08', marginLeft: '0.25rem' }}> EXTRA AFRIKA</span>
          </Link>

          {/* Navigation Links */}
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <Link 
              to="/" 
              style={linkStyle}
              onMouseEnter={(e) => e.target.style.color = '#fb9c08'}
              onMouseLeave={(e) => e.target.style.color = '#d1d5db'}
            >
              Accueil
            </Link>
            <Link 
              to="/features" 
              style={linkStyle}
              onMouseEnter={(e) => e.target.style.color = '#fb9c08'}
              onMouseLeave={(e) => e.target.style.color = '#d1d5db'}
            >
              Fonctionnalités
            </Link>
          </div>

          {/* Auth Buttons */}
          <div style={buttonContainerStyle}>
            {/* Bouton Se connecter */}
            <button
              onClick={() => navigate('/login')}
              style={loginButtonStyle}
              onMouseEnter={(e) => e.currentTarget.style.color = 'white'}
              onMouseLeave={(e) => e.currentTarget.style.color = '#d1d5db'}
            >
              <LogIn size={20} />
              <span>Se connecter</span>
            </button>

            {/* Bouton Créer un compte */}
            <button
              onClick={() => navigate('/select-user-type')}
              style={createAccountButtonStyle}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 10px 15px -3px rgba(0, 0, 0, 0.1)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
              }}
            >
              <User size={20} />
              <span>Créer un compte</span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default NavBar;