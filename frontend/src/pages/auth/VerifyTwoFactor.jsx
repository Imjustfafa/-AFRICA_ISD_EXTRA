// frontend/src/pages/auth/VerifyTwoFactor.jsx

import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Shield, Loader2, Mail } from 'lucide-react';
import authService from '../../services/auth.service';

const VerifyTwoFactor = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [code, setCode] = useState(['', '', '', '', '', '']);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [resending, setResending] = useState(false);
  const [resendSuccess, setResendSuccess] = useState(false);

  const email = location.state?.email;

  useEffect(() => {
    if (!email) {
      navigate('/login');
    }
  }, [email, navigate]);

  // Gérer le changement de chaque input
  const handleChange = (index, value) => {
    if (value.length > 1) return;
    if (!/^\d*$/.test(value)) return;

    const newCode = [...code];
    newCode[index] = value;
    setCode(newCode);

    // Auto-focus sur le champ suivant
    if (value && index < 5) {
      document.getElementById(`code-input-${index + 1}`).focus();
    }
  };

  // Gérer la suppression
  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !code[index] && index > 0) {
      document.getElementById(`code-input-${index - 1}`).focus();
    }
  };

  // Gérer le collage
  const handlePaste = (e) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text').slice(0, 6);
    if (!/^\d+$/.test(pastedData)) return;

    const newCode = pastedData.split('');
    while (newCode.length < 6) newCode.push('');
    setCode(newCode);

    // Focus sur le dernier champ rempli
    const lastIndex = Math.min(pastedData.length - 1, 5);
    document.getElementById(`code-input-${lastIndex}`).focus();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const fullCode = code.join('');

    if (fullCode.length !== 6) {
      setError('Veuillez entrer un code à 6 chiffres');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await authService.verify2FA(email, fullCode);
      console.log('✅ Code 2FA validé');

      const userType = response.user?.type;
      if (userType === 'lambda') {
        navigate('/user/dashboard');
      } else if (userType === 'entreprise') {
        navigate('/entreprise/dashboard');
      } else if (userType === 'gouvernement') {
        navigate('/gouvernement/dashboard');
      } else if (userType === 'developpeur') {
        navigate('/developpeur/dashboard');
      } else if (userType === 'analyste') {
        navigate('/analyste/dashboard');
      } else {
        navigate('/dashboard');
      }
    } catch (err) {
      console.error('❌ Erreur:', err);
      setError(err.message || 'Code invalide ou expiré');
      setCode(['', '', '', '', '', '']);
      document.getElementById('code-input-0').focus();
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    setResending(true);
    setResendSuccess(false);
    setError('');

    try {
      await authService.resend2FACode(email);
      setResendSuccess(true);
      setTimeout(() => setResendSuccess(false), 3000);
    } catch (err) {
      setError('Erreur lors du renvoi du code');
    } finally {
      setResending(false);
    }
  };

  const styles = {
    page: {
      minHeight: '100vh',
      background: 'radial-gradient(circle at top right, #1e293b, #0f172a)',
      fontFamily: "'Inter', sans-serif"
    },
    header: {
      background: '#1e293b',
      padding: '20px 40px',
      display: 'flex',
      alignItems: 'center',
      gap: '20px',
      borderBottom: '1px solid rgba(255, 255, 255, 0.1)'
    },
    logo: {
      background: 'white',
      padding: '15px 25px',
      borderRadius: '8px',
      display: 'flex',
      alignItems: 'center',
      gap: '5px'
    },
    logoText: {
      fontSize: '24px',
      fontWeight: 'bold',
      margin: 0
    },
    isd: {
      color: '#1e40af' // Bleu
    },
    afrik: {
      color: '#f97316' // Orange
    },
    title: {
      fontSize: '28px',
      fontWeight: 'bold',
      color: 'white',
      margin: 0
    },
    extraAfrica: {
      color: '#f97316' // Orange
    },
    container: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '40px 20px',
      minHeight: 'calc(100vh - 80px)'
    },
    card: {
      background: 'rgba(255, 255, 255, 0.03)',
      backdropFilter: 'blur(12px)',
      border: '1px solid rgba(255, 255, 255, 0.1)',
      borderRadius: '24px',
      padding: '40px',
      width: '100%',
      maxWidth: '450px',
      boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
      color: '#f8fafc'
    },
    codeInput: {
      width: '55px',
      height: '55px',
      background: 'rgba(0, 0, 0, 0.2)',
      border: '2px solid rgba(255, 255, 255, 0.1)',
      borderRadius: '12px',
      color: 'white',
      fontSize: '24px',
      fontWeight: 'bold',
      textAlign: 'center',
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
    <div style={styles.page}>
      <style>{`
        .code-input-focus:focus {
          border-color: #f39c12 !important;
          box-shadow: 0 0 0 4px rgba(243, 156, 18, 0.15);
        }
        .submit-btn:hover:not(:disabled) {
          background: #e67e22 !important;
          transform: translateY(-2px);
        }
        .submit-btn:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }
        .spinning {
          animation: spin 1s linear infinite;
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .resend-link {
          color: #f39c12;
          cursor: pointer;
          text-decoration: none;
          font-weight: 500;
          transition: color 0.2s;
        }
        .resend-link:hover {
          color: #e67e22;
        }
        .resend-link:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }
      `}</style>

      {/* Header avec logo et titre */}
      <header style={styles.header}>
        <div style={styles.logo}>
          <h1 style={styles.logoText}>
            <span style={styles.isd}>iSD</span>
            <span style={styles.afrik}>Afrik</span>
          </h1>
        </div>
        <h1 style={styles.title}>
          ISD <span style={styles.extraAfrica}>EXTRA AFRICA</span>
        </h1>
      </header>

      {/* Contenu principal */}
      <div style={styles.container}>
        <div style={styles.card}>
          <div style={{ textAlign: 'center', marginBottom: '30px' }}>
            <div
              style={{
                background: 'rgba(243, 156, 18, 0.1)',
                width: '60px',
                height: '60px',
                borderRadius: '16px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 15px'
              }}
            >
              <Shield color="#f39c12" size={30} />
            </div>
            <h2 style={{ fontSize: '26px', fontWeight: 'bold' }}>
              Vérification du code
            </h2>
            <p style={{ color: '#94a3b8', marginTop: '10px' }}>
              Code envoyé à <span style={{ color: '#f39c12', fontWeight: '600' }}>{email}</span>
            </p>
          </div>

          {error && (
            <div
              style={{
                background: 'rgba(239, 68, 68, 0.1)',
                color: '#ef4444',
                padding: '12px',
                borderRadius: '10px',
                marginBottom: '20px',
                border: '1px solid #ef4444',
                fontSize: '14px'
              }}
            >
              {error}
            </div>
          )}

          {resendSuccess && (
            <div
              style={{
                background: 'rgba(34, 197, 94, 0.1)',
                color: '#22c55e',
                padding: '12px',
                borderRadius: '10px',
                marginBottom: '20px',
                border: '1px solid #22c55e',
                fontSize: '14px'
              }}
            >
              Code renvoyé avec succès !
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: '20px' }}>
              <label
                style={{
                  display: 'block',
                  fontSize: '14px',
                  marginBottom: '15px',
                  textAlign: 'center'
                }}
              >
                Entrez le code à 6 chiffres
              </label>
              <div
                style={{
                  display: 'flex',
                  gap: '10px',
                  justifyContent: 'center'
                }}
              >
                {code.map((digit, index) => (
                  <input
                    key={index}
                    id={`code-input-${index}`}
                    type="text"
                    inputMode="numeric"
                    maxLength="1"
                    className="code-input-focus"
                    style={styles.codeInput}
                    value={digit}
                    onChange={(e) => handleChange(index, e.target.value)}
                    onKeyDown={(e) => handleKeyDown(index, e)}
                    onPaste={index === 0 ? handlePaste : undefined}
                    disabled={loading}
                    autoFocus={index === 0}
                  />
                ))}
              </div>
            </div>

            <div
              style={{
                textAlign: 'center',
                fontSize: '13px',
                color: '#94a3b8',
                marginBottom: '20px'
              }}
            >
              Le code expire dans 15 minutes
            </div>

            <button
              type="submit"
              className="submit-btn"
              style={styles.button}
              disabled={loading || code.join('').length !== 6}
            >
              {loading ? (
                <>
                  <Loader2 className="spinning" size={20} />
                  Vérification...
                </>
              ) : (
                <>
                  <Shield size={20} />
                  Vérifier le code
                </>
              )}
            </button>
          </form>

          <div style={{ marginTop: '30px', textAlign: 'center' }}>
            <p style={{ fontSize: '14px', color: '#94a3b8', marginBottom: '10px' }}>
              Code non reçu ?
            </p>
            <button
              onClick={handleResend}
              disabled={resending}
              className="resend-link"
              style={{
                background: 'none',
                border: 'none',
                fontSize: '14px',
                padding: '0'
              }}
            >
              {resending ? (
                <>
                  <Loader2 className="spinning" size={14} style={{ display: 'inline-block', marginRight: '5px' }} />
                  Envoi en cours...
                </>
              ) : (
                <>
                  <Mail size={14} style={{ display: 'inline-block', marginRight: '5px' }} />
                  Renvoyer le code
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VerifyTwoFactor;