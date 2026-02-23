// src/pages/home.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Database, BarChart3, Shield, Zap } from 'lucide-react';
import NavBar from '../components/NavBar';

const HomePage = () => {
  const navigate = useNavigate();

  // ✅ STYLES AVEC VOS COULEURS #172243 et #fb9c08
  const heroSectionStyle = {
    background: 'linear-gradient(135deg, #172243 0%, #1a2951 50%, #1e3a5f 100%)',
    color: 'white',
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    paddingBottom: '4rem',
    paddingLeft: '2rem',
    paddingRight: '2rem',
    position: 'relative',
    overflow: 'hidden',
  };

  const backgroundPatternStyle = {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    opacity: 0.05,
    backgroundImage: `radial-gradient(circle at 25% 25%, rgba(251, 156, 8, 0.4) 0%, transparent 50%),
                      radial-gradient(circle at 75% 75%, rgba(251, 156, 8, 0.3) 0%, transparent 50%)`,
  };

  const containerStyle = {
    maxWidth: '1200px',
    margin: '0 auto',
    textAlign: 'center',
    position: 'relative',
    zIndex: 1,
  };

  const titleStyle = {
    fontSize: '3.5rem',
    fontWeight: 'bold',
    marginBottom: '1.5rem',
    lineHeight: '1.2',
  };

  const subtitleStyle = {
    fontSize: '1.3rem',
    color: '#d1d5db',
    marginBottom: '1.5rem',
    maxWidth: '50rem',
    margin: '0 auto 1.5rem',
    lineHeight: '1.6',
  };

  const descriptionStyle = {
    fontSize: '1.05rem',
    color: '#9ca3af',
    marginBottom: '3rem',
    maxWidth: '45rem',
    margin: '0 auto 3rem',
    lineHeight: '1.7',
  };

  const buttonContainerStyle = {
    display: 'flex',
    gap: '1.5rem',
    justifyContent: 'center',
    flexWrap: 'wrap',
  };

  const primaryButtonStyle = {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.75rem',
    background: 'linear-gradient(135deg, #fb9c08 0%, #fd8c00 100%)',
    color: 'white',
    padding: '1.1rem 2.5rem',
    borderRadius: '0.75rem',
    fontSize: '1.1rem',
    fontWeight: '600',
    border: 'none',
    cursor: 'pointer',
    transition: 'all 0.3s',
    boxShadow: '0 10px 25px rgba(251, 156, 8, 0.3)',
  };

  const secondaryButtonStyle = {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.75rem',
    background: 'rgba(255, 255, 255, 0.95)',
    color: '#172243',
    padding: '1.1rem 2.5rem',
    borderRadius: '0.75rem',
    fontSize: '1.1rem',
    fontWeight: '600',
    border: '2px solid transparent',
    cursor: 'pointer',
    transition: 'all 0.3s',
    boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)',
  };

  const featuresSectionStyle = {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '6rem 2rem',
    background: '#ffffff',
  };

  const sectionTitleStyle = {
    fontSize: '2.5rem',
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#172243',
    marginBottom: '1rem',
  };

  const sectionSubtitleStyle = {
    textAlign: 'center',
    color: '#6b7280',
    marginBottom: '4rem',
    fontSize: '1.15rem',
  };

  const gridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '2.5rem',
  };

  const featureCardStyle = {
    background: 'white',
    padding: '2rem',
    borderRadius: '1.25rem',
    boxShadow: '0 4px 20px rgba(23, 34, 67, 0.08)',
    transition: 'all 0.3s',
    border: '1px solid rgba(23, 34, 67, 0.08)',
  };

  const iconContainerStyle = {
    display: 'inline-flex',
    padding: '1rem',
    borderRadius: '1rem',
    background: 'linear-gradient(135deg, #fb9c08 0%, #fd8c00 100%)',
    marginBottom: '1.5rem',
    boxShadow: '0 8px 16px rgba(251, 156, 8, 0.3)',
  };

  const featureTitleStyle = {
    fontSize: '1.35rem',
    fontWeight: 'bold',
    color: '#172243',
    marginBottom: '0.75rem',
  };

  const featureDescStyle = {
    color: '#6b7280',
    lineHeight: '1.6',
    fontSize: '0.95rem',
  };

  const ctaSectionStyle = {
    background: 'linear-gradient(135deg, #172243 0%, #1a2951 100%)',
    color: 'white',
    padding: '5rem 2rem',
    textAlign: 'center',
  };

  return (
    <div style={{ minHeight: '100vh', background: '#ffffff' }}>
      {/* ✅ Navbar avec fond blanc */}
      <NavBar />

      {/* Hero Section */}
      <div style={heroSectionStyle}>
        <div style={backgroundPatternStyle}></div>
        <div style={containerStyle}>
          <h1 style={titleStyle}>
            Bienvenue sur <span style={{ color: '#fb9c08' }}>ISD EXTRA AFRIKA</span>
          </h1>
          <p style={subtitleStyle}>
            Plateforme de données multi-pays pour l'intelligence économique africaine
          </p>
          <p style={descriptionStyle}>
            Extraction, nettoyage, analyse et diffusion de données pour le Togo, Bénin, Burkina Faso, Niger et Côte d'Ivoire
          </p>

          {/* CTA Buttons */}
          <div style={buttonContainerStyle}>
            <button
              onClick={() => navigate('/select-user-type')}
              style={primaryButtonStyle}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-4px)';
                e.currentTarget.style.boxShadow = '0 20px 40px rgba(251, 156, 8, 0.4)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 10px 25px rgba(251, 156, 8, 0.3)';
              }}
            >
              <span>Créer un compte</span>
              <ArrowRight size={20} />
            </button>

            <button
              onClick={() => navigate('/login')}
              style={secondaryButtonStyle}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-4px)';
                e.currentTarget.style.borderColor = '#fb9c08';
                e.currentTarget.style.boxShadow = '0 20px 40px rgba(0, 0, 0, 0.15)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.borderColor = 'transparent';
                e.currentTarget.style.boxShadow = '0 10px 25px rgba(0, 0, 0, 0.1)';
              }}
            >
              <span>Se connecter</span>
            </button>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div style={featuresSectionStyle}>
        <h2 style={sectionTitleStyle}>
          Pourquoi choisir ISD EXTRA AFRIKA ?
        </h2>
        <p style={sectionSubtitleStyle}>
          Une plateforme complète pour vos besoins en données économiques
        </p>

        <div style={gridStyle}>
          {/* Feature 1 */}
          <div 
            style={featureCardStyle}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-8px)';
              e.currentTarget.style.boxShadow = '0 12px 30px rgba(23, 34, 67, 0.15)';
              e.currentTarget.style.borderColor = '#fb9c08';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 4px 20px rgba(23, 34, 67, 0.08)';
              e.currentTarget.style.borderColor = 'rgba(23, 34, 67, 0.08)';
            }}
          >
            <div style={iconContainerStyle}>
              <Database size={28} color="white" />
            </div>
            <h3 style={featureTitleStyle}>Extraction de Données</h3>
            <p style={featureDescStyle}>Collecte automatisée depuis multiples sources fiables</p>
          </div>

          {/* Feature 2 */}
          <div 
            style={featureCardStyle}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-8px)';
              e.currentTarget.style.boxShadow = '0 12px 30px rgba(23, 34, 67, 0.15)';
              e.currentTarget.style.borderColor = '#fb9c08';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 4px 20px rgba(23, 34, 67, 0.08)';
              e.currentTarget.style.borderColor = 'rgba(23, 34, 67, 0.08)';
            }}
          >
            <div style={iconContainerStyle}>
              <Zap size={28} color="white" />
            </div>
            <h3 style={featureTitleStyle}>Nettoyage Intelligent</h3>
            <p style={featureDescStyle}>Données propres et cohérentes à forte valeur ajoutée</p>
          </div>

          {/* Feature 3 */}
          <div 
            style={featureCardStyle}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-8px)';
              e.currentTarget.style.boxShadow = '0 12px 30px rgba(23, 34, 67, 0.15)';
              e.currentTarget.style.borderColor = '#fb9c08';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 4px 20px rgba(23, 34, 67, 0.08)';
              e.currentTarget.style.borderColor = 'rgba(23, 34, 67, 0.08)';
            }}
          >
            <div style={iconContainerStyle}>
              <BarChart3 size={28} color="white" />
            </div>
            <h3 style={featureTitleStyle}>Analytics Avancés</h3>
            <p style={featureDescStyle}>Dashboards interactifs et visualisations puissantes</p>
          </div>

          {/* Feature 4 */}
          <div 
            style={featureCardStyle}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-8px)';
              e.currentTarget.style.boxShadow = '0 12px 30px rgba(23, 34, 67, 0.15)';
              e.currentTarget.style.borderColor = '#fb9c08';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 4px 20px rgba(23, 34, 67, 0.08)';
              e.currentTarget.style.borderColor = 'rgba(23, 34, 67, 0.08)';
            }}
          >
            <div style={iconContainerStyle}>
              <Shield size={28} color="white" />
            </div>
            <h3 style={featureTitleStyle}>Sécurisé & Fiable</h3>
            <p style={featureDescStyle}>Données cryptées et infrastructure hautement disponible</p>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div style={ctaSectionStyle}>
        <div style={{ maxWidth: '56rem', margin: '0 auto', padding: '0 2rem' }}>
          <h2 style={{ fontSize: '2.5rem', fontWeight: 'bold', marginBottom: '1.5rem' }}>
            Prêt à commencer ?
          </h2>
          <p style={{ fontSize: '1.2rem', color: '#d1d5db', marginBottom: '2.5rem' }}>
            Rejoignez des centaines d'entreprises et institutions qui nous font confiance
          </p>
          <button
            onClick={() => navigate('/select-user-type')}
            style={primaryButtonStyle}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-4px)';
              e.currentTarget.style.boxShadow = '0 20px 40px rgba(251, 156, 8, 0.4)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 10px 25px rgba(251, 156, 8, 0.3)';
            }}
          >
            <span>Choisir mon type de compte</span>
            <ArrowRight size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default HomePage;