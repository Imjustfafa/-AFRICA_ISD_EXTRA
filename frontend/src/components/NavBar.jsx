// src/components/NavBar.jsx
import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import logo from '../assets/image/isd_logo.png';

const NavBar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [openDropdown, setOpenDropdown] = useState(null);
  
  // Cacher la navbar sur TOUTES les pages admin
  if (location.pathname.includes('/admin')) {
    return null;
  }

  // Modules de la plateforme
  const modules = [
    {
      icon: '🌐',
      title: 'Data Extraction',
      description: 'Collecte automatique multi-sources',
      path: '/modules/extraction'
    },
    {
      icon: '🧹',
      title: 'Data Cleaning',
      description: 'Nettoyage et enrichissement',
      path: '/modules/cleaning'
    },
    {
      icon: '📊',
      title: 'Analytics & Dashboards',
      description: 'Visualisation intelligente',
      path: '/modules/analytics'
    },
    {
      icon: '🔌',
      title: 'Data API',
      description: 'Intégration directe',
      path: '/modules/api'
    },
    {
      icon: '📄',
      title: 'Rapports Stratégiques',
      description: 'Intelligence économique',
      path: '/modules/rapports'
    }
  ];

  // Pays couverts
  const pays = [
    { flag: '🇧🇯', name: 'Bénin', path: '/pays/benin' },
    { flag: '🇹🇬', name: 'Togo', path: '/pays/togo' },
    { flag: '🇳🇪', name: 'Niger', path: '/pays/niger' },
    { flag: '🇨🇮', name: 'Côte d\'Ivoire', path: '/pays/cote-ivoire' },
    { flag: '🇧🇫', name: 'Burkina Faso', path: '/pays/burkina-faso' }
  ];

  // ✅ STYLES AVEC VOS COULEURS
  const headerStyle = {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    padding: '0 3rem',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    background: 'rgba(255, 255, 255, 0.98)',
    backdropFilter: 'blur(20px)',
    boxShadow: '0 2px 15px rgba(23, 34, 67, 0.08)',
    zIndex: 9999,
    height: '70px',
    borderBottom: '1px solid rgba(23, 34, 67, 0.08)',
  };

  const logoContainerStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
    cursor: 'pointer',
  };

  const logoImageStyle = {
    height: '40px',
    width: 'auto',
  };

  const logoTextStyle = {
    fontSize: '1.1rem',
    fontWeight: '700',
    color: '#172243',
    letterSpacing: '0.5px',
    fontFamily: "'Space Grotesk', sans-serif",
  };

  const logoAccentStyle = {
    color: '#fb9c08',
    fontWeight: '700',
  };

  const navStyle = {
    display: 'flex',
    gap: '2.5rem',
    alignItems: 'center',
  };

  const navLinkStyle = {
    color: '#172243',
    fontSize: '0.9rem',
    fontWeight: '500',
    cursor: 'pointer',
    transition: 'color 0.3s',
    textDecoration: 'none',
    padding: '0.5rem 0',
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
    gap: '0.4rem',
    opacity: 0.8,
  };

  const dropdownContainerStyle = {
    position: 'relative',
  };

  const dropdownMenuStyle = (isOpen) => ({
    position: 'absolute',
    top: 'calc(100% + 1.5rem)',
    left: '50%',
    transform: `translateX(-50%) ${isOpen ? 'translateY(0)' : 'translateY(-10px)'}`,
    background: 'white',
    border: '1px solid rgba(23, 34, 67, 0.1)',
    borderRadius: '16px',
    padding: '0.75rem',
    opacity: isOpen ? 1 : 0,
    visibility: isOpen ? 'visible' : 'hidden',
    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    boxShadow: '0 20px 40px rgba(23, 34, 67, 0.15)',
    zIndex: 1000,
    minWidth: '280px',
  });

  const megaDropdownStyle = (isOpen) => ({
    ...dropdownMenuStyle(isOpen),
    minWidth: '600px',
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: '0.5rem',
  });

  const dropdownArrowStyle = {
    content: '',
    position: 'absolute',
    top: '-6px',
    left: '50%',
    transform: 'translateX(-50%) rotate(45deg)',
    width: '12px',
    height: '12px',
    background: 'white',
    border: '1px solid rgba(23, 34, 67, 0.1)',
    borderRight: 'none',
    borderBottom: 'none',
  };

  const moduleItemStyle = {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '1rem',
    padding: '1rem',
    borderRadius: '10px',
    textDecoration: 'none',
    color: '#172243',
    transition: 'all 0.3s ease',
    cursor: 'pointer',
  };

  const moduleIconStyle = {
    fontSize: '1.8rem',
    minWidth: '45px',
    height: '45px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'rgba(251, 156, 8, 0.1)',
    borderRadius: '10px',
  };

  const paysItemStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
    padding: '0.9rem 1rem',
    borderRadius: '10px',
    textDecoration: 'none',
    color: '#172243',
    transition: 'all 0.3s ease',
    cursor: 'pointer',
  };

  const outlineButtonStyle = {
    color: '#172243',
    background: 'transparent',
    border: '1.5px solid rgba(23, 34, 67, 0.2)',
    padding: '0.6rem 1.3rem',
    borderRadius: '8px',
    fontSize: '0.9rem',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.3s',
  };

  const primaryButtonStyle = {
    background: 'linear-gradient(135deg, #fb9c08 0%, #fd8c00 100%)',
    color: 'white',
    padding: '0.6rem 1.5rem',
    borderRadius: '8px',
    fontSize: '0.9rem',
    fontWeight: '600',
    border: 'none',
    cursor: 'pointer',
    transition: 'all 0.3s',
    boxShadow: '0 4px 15px rgba(251, 156, 8, 0.3)',
  };

  return (
    <>
      <header style={headerStyle}>
        {/* Logo */}
        <div style={logoContainerStyle} onClick={() => navigate('/')}>
          <img src={logo} alt="ISD Logo" style={logoImageStyle} />
          <span style={logoTextStyle}>
            ISD <span style={logoAccentStyle}>EXTRA AFRICA</span>
          </span>
        </div>

        {/* Navigation */}
        <nav style={navStyle}>
          {/* Accueil */}
          <a 
            onClick={() => navigate('/')}
            style={navLinkStyle}
            onMouseEnter={(e) => {
              e.currentTarget.style.opacity = '1';
              e.currentTarget.style.color = '#fb9c08';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.opacity = '0.8';
              e.currentTarget.style.color = '#172243';
            }}
          >
            Accueil
          </a>

          {/* Solutions Dropdown */}
          <div 
            style={dropdownContainerStyle}
            onMouseEnter={() => setOpenDropdown('solutions')}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <a style={navLinkStyle}>
              Solutions
              <ChevronDown 
                size={16} 
                style={{ 
                  transition: 'transform 0.3s',
                  transform: openDropdown === 'solutions' ? 'rotate(180deg)' : 'rotate(0)'
                }}
              />
            </a>

            {/* Mega Dropdown */}
            <div style={megaDropdownStyle(openDropdown === 'solutions')}>
              <div style={dropdownArrowStyle}></div>
              {modules.map((module, index) => (
                <div
                  key={index}
                  style={moduleItemStyle}
                  onClick={() => {
                    navigate(module.path);
                    setOpenDropdown(null);
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = 'rgba(251, 156, 8, 0.05)';
                    e.currentTarget.style.transform = 'translateX(5px)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'transparent';
                    e.currentTarget.style.transform = 'translateX(0)';
                  }}
                >
                  <div style={moduleIconStyle}>{module.icon}</div>
                  <div>
                    <div style={{ fontWeight: '600', fontSize: '0.95rem', marginBottom: '0.3rem', color: '#172243' }}>
                      {module.title}
                    </div>
                    <div style={{ fontSize: '0.8rem', color: '#6b7280' }}>
                      {module.description}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Couverture Dropdown */}
          <div 
            style={dropdownContainerStyle}
            onMouseEnter={() => setOpenDropdown('pays')}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <a style={navLinkStyle}>
              Couverture
              <ChevronDown 
                size={16}
                style={{ 
                  transition: 'transform 0.3s',
                  transform: openDropdown === 'pays' ? 'rotate(180deg)' : 'rotate(0)'
                }}
              />
            </a>

            {/* Pays Dropdown */}
            <div style={dropdownMenuStyle(openDropdown === 'pays')}>
              <div style={dropdownArrowStyle}></div>
              {pays.map((p, index) => (
                <div
                  key={index}
                  style={paysItemStyle}
                  onClick={() => {
                    navigate(p.path);
                    setOpenDropdown(null);
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = 'rgba(251, 156, 8, 0.05)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'transparent';
                  }}
                >
                  <span style={{ fontSize: '1.5rem' }}>{p.flag}</span>
                  <span style={{ fontWeight: '500', fontSize: '0.9rem' }}>{p.name}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Tarifs */}
          <a 
            onClick={() => navigate('/tarifs')}
            style={navLinkStyle}
            onMouseEnter={(e) => {
              e.currentTarget.style.opacity = '1';
              e.currentTarget.style.color = '#fb9c08';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.opacity = '0.8';
              e.currentTarget.style.color = '#172243';
            }}
          >
            Tarifs
          </a>

          {/*A propos*/}
          <a 
            onClick={() => navigate('/A propos')}
            style={navLinkStyle}
            onMouseEnter={(e) => {
              e.currentTarget.style.opacity = '1';
              e.currentTarget.style.color = '#fb9c08';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.opacity = '0.8';
              e.currentTarget.style.color = '#172243';
            }}
          >
            A propos
          </a>
          
        </nav>

        {/* CTA Buttons */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          {/* Bouton Se connecter */}
          <button
            onClick={() => navigate('/login')}
            style={outlineButtonStyle}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = '#fb9c08';
              e.currentTarget.style.color = '#fb9c08';
              e.currentTarget.style.transform = 'translateY(-2px)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = 'rgba(23, 34, 67, 0.2)';
              e.currentTarget.style.color = '#172243';
              e.currentTarget.style.transform = 'translateY(0)';
            }}
          >
            Se connecter
          </button>

          {/* Bouton Créer un compte */}
          <button
            onClick={() => navigate('/select-user-type')}
            style={primaryButtonStyle}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.boxShadow = '0 8px 20px rgba(251, 156, 8, 0.4)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 4px 15px rgba(251, 156, 8, 0.3)';
            }}
          >
            Créer un compte
          </button>
        </div>
      </header>

      {/* Spacer pour compenser la navbar fixe */}
      <div style={{ height: '70px' }}></div>
    </>
  );
};

export default NavBar;