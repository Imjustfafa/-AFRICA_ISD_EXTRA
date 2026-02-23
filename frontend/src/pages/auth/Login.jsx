// frontend/src/pages/auth/Login.jsx

import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Mail, Lock, Loader2, LogIn } from 'lucide-react';
import authService from '../../services/auth.service';
import NavBar from '../../components/NavBar';

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  // Message de succès après inscription ou réinitialisation
  const successMessage = location.state?.message;

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    // Effacer l'erreur quand l'utilisateur recommence à taper
    if (error) setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validation basique
    if (!formData.email || !formData.password) {
      setError('Veuillez remplir tous les champs');
      return;
    }

    setError('');
    setLoading(true);

    try {
      console.log('🔐 Tentative de connexion...');
      console.log('📧 Email:', formData.email);
      
      const response = await authService.login(formData.email, formData.password);
      
      console.log('✅ Réponse reçue:', response);
      
      // Si 2FA requis (cas normal)
      if (response.requires_2fa) {
        console.log('📧 2FA requis - Redirection vers vérification...');
        
        // Rediriger vers la page de vérification 2FA
        navigate('/verify-2fa', { 
          state: { 
            email: response.email || formData.email,
            message: response.message
          }
        });
        
      } else if (response.access_token && response.user) {
        // Connexion directe (fallback si 2FA désactivée - ne devrait pas arriver)
        console.log('✅ Connexion directe (sans 2FA)');
        
        const userType = response.user.type;
        console.log('👤 Type utilisateur:', userType);
        
        // Redirection selon le type d'utilisateur
        switch(userType) {
          case 'lambda':
            navigate('/user/dashboard');
            break;
          case 'entreprise':
            navigate('/entreprise/dashboard');
            break;
          case 'gouvernement':
            navigate('/gouvernement/dashboard');
            break;
          case 'developpeur':
            navigate('/developpeur/dashboard');
            break;
          case 'analyste':
            navigate('/analyste/dashboard');
            break;
          default:
            navigate('/dashboard');
        }
      } else {
        throw new Error('Format de réponse invalide');
      }
      
    } catch (err) {
      console.error('❌ Erreur connexion:', err);
      
      // Afficher un message d'erreur clair
      if (err.message.includes('incorrect') || err.message.includes('Invalid credentials')) {
        setError('Email ou mot de passe incorrect');
      } else if (err.message.includes('désactivé') || err.message.includes('disabled')) {
        setError('Ce compte est désactivé. Contactez l\'administrateur.');
      } else if (err.message.includes('connexion') || err.message.includes('network')) {
        setError('Erreur de connexion au serveur. Vérifiez votre connexion internet.');
      } else {
        setError(err.message || 'Erreur de connexion. Veuillez réessayer.');
      }
      
    } finally {
      setLoading(false);
    }
  };

  // ✅ STYLES RESPONSIVE
  const containerStyle = {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #172243 0%, #1a2951 100%)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: '85px', // ✅ Compensation navbar
    paddingBottom: '2rem',
    paddingLeft: '1rem',
    paddingRight: '1rem',
  };

  const cardStyle = {
    background: 'white',
    borderRadius: '1.5rem',
    boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
    padding: '2.5rem', // ✅ Réduit pour mobile
    width: '100%',
    maxWidth: '500px',
  };

  const headerStyle = { 
    textAlign: 'center', 
    marginBottom: '2rem' 
  };

  const iconContainerStyle = {
    width: '70px', // ✅ Réduit pour mobile
    height: '70px', 
    margin: '0 auto 1.5rem',
    background: 'linear-gradient(135deg, #fb9c08, #fd8c00)',
    borderRadius: '1rem', 
    display: 'flex', 
    alignItems: 'center', 
    justifyContent: 'center',
  };

  const titleStyle = { 
    fontSize: 'clamp(1.5rem, 5vw, 2rem)', // ✅ Responsive
    fontWeight: 'bold', 
    color: '#172243', 
    marginBottom: '0.5rem' 
  };

  const subtitleStyle = { 
    color: '#6b7280', 
    fontSize: 'clamp(0.875rem, 2.5vw, 1rem)' // ✅ Responsive
  };

  const successStyle = { 
    background: '#d1fae5', 
    border: '1px solid #86efac', 
    borderRadius: '0.75rem', 
    padding: '1rem', 
    marginBottom: '1.5rem',
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    fontSize: 'clamp(0.75rem, 2vw, 0.875rem)' // ✅ Responsive
  };

  const errorStyle = { 
    background: '#fee2e2', 
    border: '1px solid #fecaca', 
    borderRadius: '0.75rem', 
    padding: '1rem', 
    marginBottom: '1.5rem',
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    fontSize: 'clamp(0.75rem, 2vw, 0.875rem)' // ✅ Responsive
  };

  const formGroupStyle = { 
    marginBottom: '1.5rem' 
  };

  const labelStyle = { 
    display: 'block', 
    fontSize: 'clamp(0.8rem, 2vw, 0.875rem)', // ✅ Responsive
    fontWeight: '600', 
    color: '#374151', 
    marginBottom: '0.5rem' 
  };

  const inputContainerStyle = { 
    position: 'relative' 
  };

  const iconStyle = { 
    position: 'absolute', 
    left: '1rem', 
    top: '50%', 
    transform: 'translateY(-50%)', 
    color: '#9ca3af',
    pointerEvents: 'none'
  };
  
  const inputStyle = {
    width: '100%', 
    padding: '0.75rem 1rem 0.75rem 3rem',
    border: '2px solid #e5e7eb', 
    borderRadius: '0.75rem', 
    fontSize: 'clamp(0.875rem, 2.5vw, 1rem)', // ✅ Responsive
    transition: 'all 0.2s', 
    boxSizing: 'border-box',
    outline: 'none'
  };

  const buttonStyle = {
    width: '100%', 
    padding: '1rem', 
    background: loading 
      ? 'linear-gradient(135deg, #9ca3af, #6b7280)' 
      : 'linear-gradient(135deg, #fb9c08, #fd8c00)',
    color: 'white', 
    border: 'none', 
    borderRadius: '0.75rem', 
    fontSize: 'clamp(1rem, 3vw, 1.125rem)', // ✅ Responsive
    fontWeight: '600', 
    cursor: loading ? 'not-allowed' : 'pointer',
    display: 'flex', 
    alignItems: 'center', 
    justifyContent: 'center', 
    gap: '0.5rem',
    opacity: loading ? 0.7 : 1, 
    boxShadow: loading 
      ? 'none' 
      : '0 4px 12px rgba(251, 156, 8, 0.3)',
    transition: 'all 0.3s'
  };

  const linkButtonStyle = {
    background: 'none',
    border: 'none',
    color: '#fb9c08',
    fontSize: 'clamp(0.8rem, 2vw, 0.875rem)', // ✅ Responsive
    cursor: 'pointer',
    textDecoration: 'underline',
    padding: 0,
    fontWeight: '500',
    transition: 'color 0.2s'
  };

  const infoBoxStyle = {
    marginTop: '2rem', 
    padding: '1rem', 
    background: '#f3f4f6', 
    borderRadius: '0.75rem',
    textAlign: 'center'
  };

  return (
    <>
      {/* ✅ Navbar */}
      <NavBar />

      <div style={containerStyle}>
        {/* ✅ CSS RESPONSIVE + ANIMATIONS */}
        <style>{`
          @keyframes spin {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }
          
          .animate-spin {
            animation: spin 1s linear infinite;
          }

          /* Input focus states */
          input:focus {
            border-color: #fb9c08 !important;
            box-shadow: 0 0 0 3px rgba(251, 156, 8, 0.1) !important;
          }

          /* Mobile adjustments */
          @media (max-width: 640px) {
            .card-container {
              padding: 1.5rem !important;
            }
          }

          /* Touch-friendly buttons on mobile */
          @media (hover: none) {
            button {
              -webkit-tap-highlight-color: transparent;
            }
          }
        `}</style>

        <div style={cardStyle} className="card-container">
          {/* En-tête */}
          <div style={headerStyle}>
            <div style={iconContainerStyle}>
              <LogIn size={35} color="white" />
            </div>
            <h2 style={titleStyle}>Connexion</h2>
            <p style={subtitleStyle}>Accédez à votre compte ISD EXTRA AFRICA</p>
          </div>

          {/* Message de succès */}
          {successMessage && (
            <div style={successStyle}>
              <svg 
                style={{ minWidth: '20px', minHeight: '20px' }} 
                fill="none" 
                viewBox="0 0 24 24" 
                stroke="#059669" 
                strokeWidth={2}
              >
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" 
                />
              </svg>
              <p style={{ color: '#059669', margin: 0, flex: 1 }}>
                {successMessage}
              </p>
            </div>
          )}

          {/* Message d'erreur */}
          {error && (
            <div style={errorStyle}>
              <svg 
                style={{ minWidth: '20px', minHeight: '20px' }} 
                fill="none" 
                viewBox="0 0 24 24" 
                stroke="#dc2626" 
                strokeWidth={2}
              >
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" 
                />
              </svg>
              <p style={{ color: '#dc2626', margin: 0, flex: 1 }}>
                {error}
              </p>
            </div>
          )}

          {/* Formulaire */}
          <form onSubmit={handleSubmit}>
            {/* Email */}
            <div style={formGroupStyle}>
              <label style={labelStyle} htmlFor="email">
                Email
              </label>
              <div style={inputContainerStyle}>
                <Mail size={20} style={iconStyle} />
                <input
                  id="email"
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  style={inputStyle}
                  placeholder="votre@email.com"
                  disabled={loading}
                  autoComplete="email"
                />
              </div>
            </div>

            {/* Mot de passe */}
            <div style={formGroupStyle}>
              <label style={labelStyle} htmlFor="password">
                Mot de passe
              </label>
              <div style={inputContainerStyle}>
                <Lock size={20} style={iconStyle} />
                <input
                  id="password"
                  type="password"
                  name="password"
                  required
                  value={formData.password}
                  onChange={handleChange}
                  style={inputStyle}
                  placeholder="Votre mot de passe"
                  disabled={loading}
                  autoComplete="current-password"
                />
              </div>
              
              {/* Mot de passe oublié */}
              <div style={{ textAlign: 'right', marginTop: '0.5rem' }}>
                <button 
                  type="button" 
                  onClick={() => navigate('/forgot-password')} 
                  style={linkButtonStyle}
                  onMouseEnter={(e) => e.target.style.color = '#fd8c00'}
                  onMouseLeave={(e) => e.target.style.color = '#fb9c08'}
                >
                  Mot de passe oublié ?
                </button>
              </div>
            </div>

            {/* Bouton de connexion */}
            <button 
              type="submit" 
              disabled={loading} 
              style={buttonStyle}
              onMouseEnter={(e) => {
                if (!loading) {
                  e.target.style.transform = 'translateY(-2px)';
                  e.target.style.boxShadow = '0 6px 20px rgba(251, 156, 8, 0.4)';
                }
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = 'translateY(0)';
                e.target.style.boxShadow = loading 
                  ? 'none' 
                  : '0 4px 12px rgba(251, 156, 8, 0.3)';
              }}
            >
              {loading ? (
                <>
                  <Loader2 size={20} className="animate-spin" />
                  <span>Vérification...</span>
                </>
              ) : (
                <>
                  <LogIn size={20} />
                  <span>Se connecter</span>
                </>
              )}
            </button>
          </form>

          {/* Lien inscription */}
          <div style={{ textAlign: 'center', marginTop: '1.5rem' }}>
            <p style={{ 
              fontSize: 'clamp(0.8rem, 2vw, 0.875rem)', 
              color: '#6b7280', 
              margin: 0 
            }}>
              Pas encore de compte ?{' '}
              <button 
                onClick={() => navigate('/select-user-type')} 
                style={{...linkButtonStyle, fontWeight: '600'}}
                onMouseEnter={(e) => e.target.style.color = '#fd8c00'}
                onMouseLeave={(e) => e.target.style.color = '#fb9c08'}
              >
                S'inscrire
              </button>
            </p>
          </div>

          {/* Info 2FA */}
          <div style={infoBoxStyle}>
            <p style={{ 
              fontSize: 'clamp(0.7rem, 1.8vw, 0.75rem)', 
              color: '#6b7280', 
              margin: 0 
            }}>
              🔒 Connexion sécurisée avec double authentification
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Login;