// src/pages/home.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Database, BarChart3, Shield, Zap } from 'lucide-react';

const HomePage = () => {
  const navigate = useNavigate();

  // Styles
  const heroSectionStyle = {
    background: 'linear-gradient(to bottom right, #172243, #1a2951)',
    color: 'white',
    padding: '6rem 1rem',
    position: 'relative',
  };

  const containerStyle = {
    maxWidth: '1280px',
    margin: '0 auto',
    textAlign: 'center',
  };

  const titleStyle = {
    fontSize: '3.5rem',
    fontWeight: 'bold',
    marginBottom: '1.5rem',
    lineHeight: '1.2',
  };

  const subtitleStyle = {
    fontSize: '1.5rem',
    color: '#d1d5db',
    marginBottom: '2rem',
    maxWidth: '48rem',
    margin: '0 auto 2rem',
  };

  const descriptionStyle = {
    fontSize: '1.125rem',
    color: '#9ca3af',
    marginBottom: '3rem',
    maxWidth: '42rem',
    margin: '0 auto 3rem',
  };

  const buttonContainerStyle = {
    display: 'flex',
    flexDirection: 'row',
    gap: '1rem',
    justifyContent: 'center',
    flexWrap: 'wrap',
  };

  const primaryButtonStyle = {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.5rem',
    background: 'linear-gradient(to right, #fb9c08, #fd8c00)',
    color: 'white',
    padding: '1rem 2rem',
    borderRadius: '0.5rem',
    fontSize: '1.125rem',
    fontWeight: '600',
    border: 'none',
    cursor: 'pointer',
    transition: 'all 0.2s',
    boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
  };

  const secondaryButtonStyle = {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.5rem',
    background: 'white',
    color: '#172243',
    padding: '1rem 2rem',
    borderRadius: '0.5rem',
    fontSize: '1.125rem',
    fontWeight: '600',
    border: 'none',
    cursor: 'pointer',
    transition: 'all 0.2s',
    boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
  };

  const featuresSectionStyle = {
    maxWidth: '1280px',
    margin: '0 auto',
    padding: '5rem 1rem',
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
    marginBottom: '3rem',
    fontSize: '1.125rem',
  };

  const gridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '2rem',
  };

  const featureCardStyle = {
    background: 'white',
    padding: '1.5rem',
    borderRadius: '1rem',
    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
    transition: 'box-shadow 0.2s',
  };

  const iconContainerStyle = {
    display: 'inline-flex',
    padding: '0.75rem',
    borderRadius: '0.75rem',
    background: 'linear-gradient(to bottom right, #fb9c08, #fd8c00)',
    marginBottom: '1rem',
  };

  const featureTitleStyle = {
    fontSize: '1.25rem',
    fontWeight: 'bold',
    color: '#172243',
    marginBottom: '0.5rem',
  };

  const featureDescStyle = {
    color: '#6b7280',
  };

  const ctaSectionStyle = {
    background: 'linear-gradient(to right, #172243, #1a2951)',
    color: 'white',
    padding: '4rem 1rem',
    textAlign: 'center',
  };

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(to bottom right, #f9fafb, #f3f4f6)' }}>
      {/* Hero Section */}
      <div style={heroSectionStyle}>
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
                e.currentTarget.style.boxShadow = '0 20px 25px -5px rgba(0, 0, 0, 0.1)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 10px 15px -3px rgba(0, 0, 0, 0.1)';
              }}
            >
              <span>Créer un compte </span>
              <ArrowRight size={20} />
            </button>

            <button
              onClick={() => navigate('/login')}
              style={secondaryButtonStyle}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-4px)';
                e.currentTarget.style.boxShadow = '0 20px 25px -5px rgba(0, 0, 0, 0.1)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 10px 15px -3px rgba(0, 0, 0, 0.1)';
              }}
            >
              <span>Se connecter</span>
            </button>
          </div>
        </div>

        {/* Wave SVG */}
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, width: '100%' }}>
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ display: 'block', width: '100%' }}>
            <path d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="#f9fafb"/>
          </svg>
        </div>
      </div>

      {/* Features Section */}
      <div style={featuresSectionStyle}>
        <h2 style={sectionTitleStyle}>
          Pourquoi choisir ISD  EXTRA AFRIKA ?
        </h2>
        <p style={sectionSubtitleStyle}>
          Une plateforme complète pour vos besoins en données économiques
        </p>

        <div style={gridStyle}>
          {/* Feature 1 */}
          <div 
            style={featureCardStyle}
            onMouseEnter={(e) => e.currentTarget.style.boxShadow = '0 10px 15px -3px rgba(0, 0, 0, 0.1)'}
            onMouseLeave={(e) => e.currentTarget.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)'}
          >
            <div style={iconContainerStyle}>
              <Database size={32} color="white" />
            </div>
            <h3 style={featureTitleStyle}>Extraction de Données</h3>
            <p style={featureDescStyle}>Collecte automatisée depuis multiples sources fiables</p>
          </div>

          {/* Feature 2 */}
          <div 
            style={featureCardStyle}
            onMouseEnter={(e) => e.currentTarget.style.boxShadow = '0 10px 15px -3px rgba(0, 0, 0, 0.1)'}
            onMouseLeave={(e) => e.currentTarget.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)'}
          >
            <div style={iconContainerStyle}>
              <Zap size={32} color="white" />
            </div>
            <h3 style={featureTitleStyle}>Nettoyage Intelligent</h3>
            <p style={featureDescStyle}>Données propres et cohérentes à forte valeur ajoutée</p>
          </div>

          {/* Feature 3 */}
          <div 
            style={featureCardStyle}
            onMouseEnter={(e) => e.currentTarget.style.boxShadow = '0 10px 15px -3px rgba(0, 0, 0, 0.1)'}
            onMouseLeave={(e) => e.currentTarget.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)'}
          >
            <div style={iconContainerStyle}>
              <BarChart3 size={32} color="white" />
            </div>
            <h3 style={featureTitleStyle}>Analytics Avancés</h3>
            <p style={featureDescStyle}>Dashboards interactifs et visualisations puissantes</p>
          </div>

          {/* Feature 4 */}
          <div 
            style={featureCardStyle}
            onMouseEnter={(e) => e.currentTarget.style.boxShadow = '0 10px 15px -3px rgba(0, 0, 0, 0.1)'}
            onMouseLeave={(e) => e.currentTarget.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)'}
          >
            <div style={iconContainerStyle}>
              <Shield size={32} color="white" />
            </div>
            <h3 style={featureTitleStyle}>Sécurisé & Fiable</h3>
            <p style={featureDescStyle}>Données cryptées et infrastructure hautement disponible</p>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div style={ctaSectionStyle}>
        <div style={{ maxWidth: '56rem', margin: '0 auto', padding: '0 1rem' }}>
          <h2 style={{ fontSize: '2.25rem', fontWeight: 'bold', marginBottom: '1.5rem' }}>
            Prêt à commencer ?
          </h2>
          <p style={{ fontSize: '1.25rem', color: '#d1d5db', marginBottom: '2rem' }}>
            Rejoignez des centaines d'entreprises et institutions qui nous font confiance
          </p>
          <button
            onClick={() => navigate('/select-user-type')}
            style={{ ...primaryButtonStyle, margin: '0 auto' }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-4px)';
              e.currentTarget.style.boxShadow = '0 20px 25px -5px rgba(0, 0, 0, 0.1)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 10px 15px -3px rgba(0, 0, 0, 0.1)';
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