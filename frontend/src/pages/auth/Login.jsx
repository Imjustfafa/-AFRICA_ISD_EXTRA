// src/pages/auth/Login.jsx
import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Mail, Lock, Loader2, LogIn } from 'lucide-react';
import authService from '../../services/auth.service';

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    email: '',
    password: '', // On garde 'password' ici pour l'état interne du formulaire
  });

  // Message de succès après inscription
  const successMessage = location.state?.message;

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      // APPEL AU SERVICE : authService.login se chargera d'envoyer 'mot_de_passe' au backend
      const response = await authService.login(formData.email, formData.password);
      
      console.log("Connexion réussie ! Type utilisateur :", response.user_type);

      // REDIRECTION BASÉE SUR LA RÉPONSE DU TOKEN (auth.py renvoie user_type)
      // Nous utilisons une redirection immédiate après le stockage du token
      const destination = {
        'lambda': '/dashboard',
        'entreprise': '/dashboard/entreprise',
        'gouvernement': '/dashboard/gouvernement',
        'developpeur': '/dashboard/developpeur',
        'analyste': '/dashboard/analyste',
        'admin': '/admin/dashboard'
      }[response.user_type] || '/dashboard';

      navigate(destination);

    } catch (err) {
      // GESTION DES ERREURS AMÉLIORÉE
      // Si le backend renvoie un message précis (ex: "Email ou mot de passe incorrect")
      const errorMessage = err.response?.data?.detail || 'Erreur de connexion au serveur';
      
      // Cas particulier de l'erreur 422 (souvent un problème de format côté client)
      if (err.response?.status === 422) {
        setError("Erreur de format de données. Veuillez vérifier vos saisies.");
      } else {
        setError(errorMessage);
      }
      
      console.error('Login error detail:', err.response?.data);
    } finally {
      setLoading(false);
    }
  };

  // --- STYLES (Inchangés pour garder votre beau design) ---
  const containerStyle = {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #172243 0%, #1a2951 100%)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '2rem 1rem',
  };

  const cardStyle = {
    background: 'white',
    borderRadius: '1.5rem',
    boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
    padding: '3rem',
    width: '100%',
    maxWidth: '500px',
  };

  const headerStyle = { textAlign: 'center', marginBottom: '2rem' };
  const iconContainerStyle = {
    width: '80px', height: '80px', margin: '0 auto 1.5rem',
    background: 'linear-gradient(135deg, #fb9c08, #fd8c00)',
    borderRadius: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center',
  };

  const titleStyle = { fontSize: '2rem', fontWeight: 'bold', color: '#172243', marginBottom: '0.5rem' };
  const subtitleStyle = { color: '#6b7280', fontSize: '1rem' };
  const successStyle = { background: '#d1fae5', border: '1px solid #86efac', borderRadius: '0.75rem', padding: '1rem', marginBottom: '1.5rem' };
  const errorStyle = { background: '#fee2e2', border: '1px solid #fecaca', borderRadius: '0.75rem', padding: '1rem', marginBottom: '1.5rem' };
  const formGroupStyle = { marginBottom: '1.5rem' };
  const labelStyle = { display: 'block', fontSize: '0.875rem', fontWeight: '600', color: '#374151', marginBottom: '0.5rem' };
  const inputContainerStyle = { position: 'relative' };
  const iconStyle = { position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: '#9ca3af' };
  
  const inputStyle = {
    width: '100%', padding: '0.75rem 1rem 0.75rem 3rem',
    border: '2px solid #e5e7eb', borderRadius: '0.75rem', fontSize: '1rem',
    transition: 'all 0.2s', boxSizing: 'border-box',
  };

  const buttonStyle = {
    width: '100%', padding: '1rem', background: 'linear-gradient(135deg, #fb9c08, #fd8c00)',
    color: 'white', border: 'none', borderRadius: '0.75rem', fontSize: '1.125rem',
    fontWeight: '600', cursor: loading ? 'not-allowed' : 'pointer',
    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem',
    opacity: loading ? 0.7 : 1, boxShadow: '0 4px 12px rgba(251, 156, 8, 0.3)',
  };

  return (
    <div style={containerStyle}>
      <div style={cardStyle}>
        <div style={headerStyle}>
          <div style={iconContainerStyle}>
            <LogIn size={40} color="white" />
          </div>
          <h2 style={titleStyle}>Connexion</h2>
          <p style={subtitleStyle}>Accédez à votre compte ISD AFRIK</p>
        </div>

        {successMessage && (
          <div style={successStyle}>
            <p style={{ color: '#059669', fontSize: '0.875rem', margin: 0 }}>✓ {successMessage}</p>
          </div>
        )}

        {error && (
          <div style={errorStyle}>
            <p style={{ color: '#dc2626', fontSize: '0.875rem', margin: 0 }}>{error}</p>
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div style={formGroupStyle}>
            <label style={labelStyle}>Email</label>
            <div style={inputContainerStyle}>
              <Mail size={20} style={iconStyle} />
              <input
                type="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                style={inputStyle}
                placeholder="votre@email.com"
              />
            </div>
          </div>

          <div style={formGroupStyle}>
            <label style={labelStyle}>Mot de passe</label>
            <div style={inputContainerStyle}>
              <Lock size={20} style={iconStyle} />
              <input
                type="password"
                name="password"
                required
                value={formData.password}
                onChange={handleChange}
                style={inputStyle}
                placeholder="Votre mot de passe"
              />
            </div>
            <div style={{ textAlign: 'right', marginTop: '0.5rem' }}>
              <button type="button" onClick={() => navigate('/forgot-password')} 
                      style={{ background: 'none', border: 'none', color: '#fb9c08', fontSize: '0.875rem', cursor: 'pointer', textDecoration: 'underline' }}>
                Mot de passe oublié ?
              </button>
            </div>
          </div>

          <button type="submit" disabled={loading} style={buttonStyle}>
            {loading ? (
              <><Loader2 size={20} className="animate-spin" /><span>Vérification...</span></>
            ) : (
              <span>Se connecter</span>
            )}
          </button>
        </form>

        <div style={{ textAlign: 'center', marginTop: '1.5rem', color: '#6b7280' }}>
          <p style={{ fontSize: '0.875rem' }}>
            Pas encore de compte ?{' '}
            <button onClick={() => navigate('/select-user-type')} 
                    style={{ background: 'none', border: 'none', color: '#fb9c08', fontWeight: '600', cursor: 'pointer', textDecoration: 'underline' }}>
              S'inscrire
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;