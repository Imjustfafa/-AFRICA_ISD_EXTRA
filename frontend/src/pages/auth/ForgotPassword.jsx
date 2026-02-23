// src/pages/auth/ForgotPassword.jsx
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, ArrowLeft, Loader2 } from 'lucide-react';
import authService from '../../services/auth.service';
import NavBar from '../../components/NavBar';

const ForgotPassword = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await authService.requestPasswordReset(email);
      // Rediriger vers la page de vérification du code
      navigate('/verify-reset-code', { state: { email } });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const styles = {
    container: {
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'radial-gradient(circle at top right, #1e293b, #0f172a)',
      paddingTop: '85px', // ✅ Compensation navbar
      paddingBottom: '20px',
      paddingLeft: '20px',
      paddingRight: '20px',
      fontFamily: "'Inter', sans-serif",
      color: '#f8fafc'
    },
    card: {
      background: 'rgba(255, 255, 255, 0.03)',
      backdropFilter: 'blur(12px)',
      border: '1px solid rgba(255, 255, 255, 0.1)',
      borderRadius: '24px',
      padding: '40px',
      width: '100%',
      maxWidth: '450px',
      boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)'
    },
    input: {
      width: '100%',
      background: 'rgba(0, 0, 0, 0.2)',
      border: '1px solid rgba(255, 255, 255, 0.1)',
      borderRadius: '12px',
      padding: '14px 14px 14px 45px',
      color: 'white',
      fontSize: '15px',
      outline: 'none',
      transition: 'all 0.3s'
    },
    button: {
      width: '100%',
      background: '#f39c12',
      color: 'white',
      border: 'none',
      borderRadius: '12px',
      padding: '14px',
      fontWeight: '600',
      fontSize: '16px',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '10px',
      marginTop: '20px'
    }
  };

  return (
    <>
      {/* ✅ Navbar Externe */}
      <NavBar />

      <div style={styles.container}>
        <style>{`
          .input-focus:focus { border-color: #f39c12 !important; box-shadow: 0 0 0 4px rgba(243, 156, 18, 0.15); }
          .submit-btn:hover { background: #e67e22 !important; transform: translateY(-2px); }
          .spinning { animation: spin 1s linear infinite; }
          @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        `}</style>

        <div style={styles.card}>
          {/* Bouton Retour */}
          <Link 
            to="/login" 
            style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '8px', 
              color: '#94a3b8', 
              textDecoration: 'none', 
              fontSize: '14px', 
              marginBottom: '30px',
              transition: 'color 0.2s'
            }}
            onMouseEnter={(e) => e.currentTarget.style.color = '#f39c12'}
            onMouseLeave={(e) => e.currentTarget.style.color = '#94a3b8'}
          >
            <ArrowLeft size={18} /> Retour
          </Link>

          {/* Header */}
          <div style={{ textAlign: 'center', marginBottom: '30px' }}>
            <div style={{ 
              background: 'rgba(243, 156, 18, 0.1)', 
              width: '60px', 
              height: '60px', 
              borderRadius: '16px', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center', 
              margin: '0 auto 15px' 
            }}>
              <Mail color="#f39c12" size={30} />
            </div>
            <h2 style={{ fontSize: '26px', fontWeight: 'bold', marginBottom: '10px' }}>
              Mot de passe oublié ?
            </h2>
            <p style={{ color: '#94a3b8', marginTop: '10px', lineHeight: '1.5' }}>
              Entrez votre email pour recevoir un code de réinitialisation.
            </p>
          </div>

          {/* Error Message */}
          {error && (
            <div style={{ 
              background: 'rgba(239, 68, 68, 0.1)', 
              color: '#ef4444', 
              padding: '12px', 
              borderRadius: '10px', 
              marginBottom: '20px', 
              border: '1px solid #ef4444',
              fontSize: '14px'
            }}>
              {error}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: '20px' }}>
              <label style={{ 
                display: 'block', 
                fontSize: '14px', 
                marginBottom: '8px',
                fontWeight: '500'
              }}>
                Adresse email
              </label>
              <div style={{ position: 'relative' }}>
                <Mail 
                  style={{ 
                    position: 'absolute', 
                    left: '15px', 
                    top: '50%', 
                    transform: 'translateY(-50%)', 
                    color: '#64748b' 
                  }} 
                  size={18} 
                />
                <input
                  type="email"
                  className="input-focus"
                  style={styles.input}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="votre@email.com"
                  required
                  disabled={loading}
                />
              </div>
            </div>

            {/* Submit Button */}
            <button 
              type="submit" 
              className="submit-btn" 
              style={{
                ...styles.button,
                opacity: loading ? 0.7 : 1,
                cursor: loading ? 'not-allowed' : 'pointer'
              }} 
              disabled={loading}
            >
              {loading ? (
                <>
                  <Loader2 className="spinning" size={20} />
                  Envoi en cours...
                </>
              ) : (
                <>
                  <Mail size={20} />
                  Envoyer le code
                </>
              )}
            </button>
          </form>

          {/* ✅ BOUTONS SUPPRIMÉS - La navbar gère déjà la navigation */}
        </div>
      </div>
    </>
  );
};

export default ForgotPassword;