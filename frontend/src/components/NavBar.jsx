// src/components/NavBar.jsx
import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const NavBar = () => {
  const location = useLocation();
  
  // Cacher complètement la navbar sur TOUTES les pages admin (login inclus)
  if (location.pathname.includes('/admin')) {
    return null;
  }

  return (
    <nav style={{ 
      backgroundColor: '#172243',
      padding: '1rem 2rem',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
    }}>
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        maxWidth: '1200px',
        margin: '0 auto'
      }}>
        {/* Logo */}
        <Link to="/" style={{ 
          fontSize: '1.5rem', 
          fontWeight: 'bold',
          color: '#fb9c08',
          textDecoration: 'none'
        }}>
          ISD EXTRA AFRICA
        </Link>

        {/* Navigation Links */}
        <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
          <Link to="/" style={{ color: '#fff', textDecoration: 'none' }}>
            Accueil
          </Link>
          <Link to="/features" style={{ color: '#fff', textDecoration: 'none' }}>
            Fonctionnalités
          </Link>
          
          {/* Auth Buttons */}
          <Link 
            to="/login" 
            style={{ 
              color: '#fff',
              textDecoration: 'none',
              padding: '0.5rem 1rem',
              border: '2px solid #fb9c08',
              borderRadius: '0.5rem',
              transition: 'all 0.2s'
            }}
          >
            Se connecter
          </Link>
          <Link 
            to="/select-user-type" 
            style={{ 
              backgroundColor: '#fb9c08',
              color: '#fff',
              textDecoration: 'none',
              padding: '0.5rem 1rem',
              borderRadius: '0.5rem',
              fontWeight: '600',
              transition: 'all 0.2s'
            }}
          >
            Créer un compte
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default NavBar;