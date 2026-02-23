// src/pages/auth/SelectUserType.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Building2, Landmark, Code2, LineChart } from 'lucide-react';
import NavBar from '../../components/NavBar';

const SelectUserType = () => {
  const navigate = useNavigate();
  const [selectedType, setSelectedType] = useState(null);

  const userTypes = [
    {
      id: 'lambda',
      title: 'Utilisateur',
      subtitle: 'Accès basique',
      icon: User,
      description: 'Consultation de données publiques et rapports gratuits',
      route: '/register/lambda',
    },
    {
      id: 'entreprise',
      title: 'Entreprise',
      subtitle: 'Solutions B2B',
      icon: Building2,
      description: 'Analytics avancés, API et données multi-pays',
      route: '/register/entreprise',
    },
    {
      id: 'gouvernement',
      title: 'Services Publics',
      subtitle: 'Solutions B2G',
      icon: Landmark,
      description: 'Rapports stratégiques et veille économique',
      route: '/register/gouvernement',
    },
    {
      id: 'developpeur',
      title: 'Développeur',
      subtitle: 'Accès API',
      icon: Code2,
      description: 'Intégration API et clés d\'accès',
      route: '/register/developpeur',
    },
    {
      id: 'analyste',
      title: 'Analyste',
      subtitle: 'Outils avancés',
      icon: LineChart,
      description: 'Analyse de données et rapports personnalisés',
      route: '/register/analyste',
    },
  ];

  const handleCardClick = (type) => {
    setSelectedType(type.id);
    setTimeout(() => {
      navigate(type.route);
    }, 300);
  };

  // ✅ STYLES ADAPTÉS AVEC PADDING-TOP
  const containerStyle = {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #172243 0%, #1a2951 100%)',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: '105px', // ✅ Compensation navbar (65px + 40px marge)
    paddingBottom: '2rem',
    paddingLeft: '1rem',
    paddingRight: '1rem',
  };

  const contentStyle = {
    width: '100%',
    maxWidth: '1400px',
  };

  const headerStyle = {
    textAlign: 'center',
    marginBottom: '3rem',
  };

  const titleStyle = {
    fontSize: '3rem',
    fontWeight: 'bold',
    color: 'white',
    marginBottom: '1rem',
  };

  const subtitleStyle = {
    fontSize: '1.25rem',
    color: '#d1d5db',
  };

  const gridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(5, 1fr)',
    gap: '1.5rem',
    marginBottom: '2rem',
  };

  const getCardStyle = (typeId) => ({
    background: selectedType === typeId ? 'white' : 'rgba(255, 255, 255, 0.1)',
    backdropFilter: 'blur(10px)',
    border: selectedType === typeId ? '3px solid #fb9c08' : '2px solid rgba(255, 255, 255, 0.2)',
    borderRadius: '1.5rem',
    padding: '2rem 1.5rem',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    textAlign: 'center',
    transform: selectedType === typeId ? 'scale(1.05) translateY(-10px)' : 'scale(1)',
    boxShadow: selectedType === typeId 
      ? '0 20px 40px rgba(251, 156, 8, 0.3)' 
      : '0 8px 20px rgba(0, 0, 0, 0.3)',
  });

  const iconContainerStyle = (typeId) => ({
    width: '80px',
    height: '80px',
    margin: '0 auto 1.5rem',
    background: selectedType === typeId 
      ? 'linear-gradient(135deg, #fb9c08, #fd8c00)' 
      : 'rgba(251, 156, 8, 0.2)',
    borderRadius: '1rem',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'all 0.3s ease',
  });

  const cardTitleStyle = (typeId) => ({
    fontSize: '1.5rem',
    fontWeight: 'bold',
    color: selectedType === typeId ? '#172243' : 'white',
    marginBottom: '0.5rem',
    transition: 'color 0.3s ease',
  });

  const cardSubtitleStyle = (typeId) => ({
    fontSize: '0.875rem',
    fontWeight: '600',
    color: selectedType === typeId ? '#fb9c08' : '#fb9c08',
    marginBottom: '1rem',
    transition: 'color 0.3s ease',
  });

  const cardDescStyle = (typeId) => ({
    fontSize: '0.875rem',
    color: selectedType === typeId ? '#6b7280' : 'rgba(255, 255, 255, 0.8)',
    lineHeight: '1.5',
    transition: 'color 0.3s ease',
  });

  const loginLinkStyle = {
    textAlign: 'center',
    color: 'white',
    marginTop: '2rem',
  };

  return (
    <>
      {/* ✅ Navbar Externe */}
      <NavBar />

      {/* ✅ Contenu avec padding-top */}
      <div style={containerStyle}>
        <div style={contentStyle}>
          {/* Header */}
          <div style={headerStyle}>
            <h1 style={titleStyle}>Qui êtes-vous ?</h1>
            <p style={subtitleStyle}>
              Choisissez le type de compte qui correspond à vos besoins
            </p>
          </div>

          {/* Cards Grid */}
          <div style={gridStyle}>
            {userTypes.map((type) => {
              const Icon = type.icon;
              return (
                <div
                  key={type.id}
                  style={getCardStyle(type.id)}
                  onClick={() => handleCardClick(type)}
                  onMouseEnter={(e) => {
                    if (selectedType !== type.id) {
                      e.currentTarget.style.transform = 'translateY(-5px)';
                      e.currentTarget.style.boxShadow = '0 12px 25px rgba(0, 0, 0, 0.4)';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (selectedType !== type.id) {
                      e.currentTarget.style.transform = 'scale(1)';
                      e.currentTarget.style.boxShadow = '0 8px 20px rgba(0, 0, 0, 0.3)';
                    }
                  }}
                >
                  {/* Icon */}
                  <div style={iconContainerStyle(type.id)}>
                    <Icon 
                      size={40} 
                      color={selectedType === type.id ? 'white' : '#fb9c08'} 
                    />
                  </div>

                  {/* Content */}
                  <h3 style={cardTitleStyle(type.id)}>{type.title}</h3>
                  <p style={cardSubtitleStyle(type.id)}>{type.subtitle}</p>
                  <p style={cardDescStyle(type.id)}>{type.description}</p>
                </div>
              );
            })}
          </div>

          {/* Login Link */}
          <div style={loginLinkStyle}>
            <p style={{ fontSize: '1rem', marginBottom: '0.5rem' }}>
              Vous avez déjà un compte ?{' '}
              <button
                onClick={() => navigate('/login')}
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#fb9c08',
                  fontWeight: '600',
                  fontSize: '1rem',
                  cursor: 'pointer',
                  textDecoration: 'underline',
                }}
              >
                Se connecter
              </button>
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default SelectUserType;