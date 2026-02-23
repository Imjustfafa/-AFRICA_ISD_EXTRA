// src/pages/auth/VerifyResetCode.jsx
import React, { useState, useRef, useEffect } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { Shield, ArrowLeft, Loader2, AlertCircle } from 'lucide-react';
import authService from '../../services/auth.service';

const VerifyResetCode = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const email = location.state?.email;

  const [code, setCode] = useState(['', '', '', '', '', '']);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const inputRefs = useRef([]);

  useEffect(() => {
    // Rediriger si pas d'email
    if (!email) {
      navigate('/forgot-password');
    }
  }, [email, navigate]);

  const handleChange = (index, value) => {
    // Accepter seulement les chiffres
    if (!/^\d*$/.test(value)) return;

    const newCode = [...code];
    newCode[index] = value;
    setCode(newCode);
    setError('');

    // Auto-focus sur le champ suivant
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index, e) => {
    // Retour arrière
    if (e.key === 'Backspace' && !code[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text').slice(0, 6);
    
    if (!/^\d+$/.test(pastedData)) return;

    const newCode = pastedData.split('');
    setCode([...newCode, ...Array(6 - newCode.length).fill('')]);
    
    // Focus sur le dernier champ rempli
    const lastFilledIndex = Math.min(pastedData.length - 1, 5);
    inputRefs.current[lastFilledIndex]?.focus();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const codeString = code.join('');
    
    if (codeString.length !== 6) {
      setError('Veuillez entrer le code complet');
      return;
    }

    setError('');
    setLoading(true);

    try {
      await authService.verifyResetCode(email, codeString);
      // Rediriger vers la page de nouveau mot de passe
      navigate('/reset-password', { state: { email, code: codeString } });
    } catch (err) {
      setError(err.message);
      // Effacer le code en cas d'erreur
      setCode(['', '', '', '', '', '']);
      inputRefs.current[0]?.focus();
    } finally {
      setLoading(false);
    }
  };

  const handleResendCode = async () => {
    setLoading(true);
    setError('');
    
    try {
      await authService.requestPasswordReset(email);
      alert('Un nouveau code a été envoyé à votre email');
      setCode(['', '', '', '', '', '']);
      inputRefs.current[0]?.focus();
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
      padding: '20px',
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
    codeInput: {
      width: '50px',
      height: '60px',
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
      marginTop: '30px'
    }
  };

  return (
    <div style={styles.container}>
      <style>{`
        .code-input:focus {
          border-color: #f39c12 !important;
          box-shadow: 0 0 0 4px rgba(243, 156, 18, 0.15);
          transform: scale(1.05);
        }
        .submit-btn:hover:not(:disabled) {
          background: #e67e22 !important;
          transform: translateY(-2px);
        }
        .submit-btn:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }
        .resend-btn:hover {
          color: #f39c12 !important;
          text-decoration: underline;
        }
        .spinning {
          animation: spin 1s linear infinite;
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>

      <div style={styles.card}>
        <Link 
          to="/forgot-password" 
          style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: '8px', 
            color: '#94a3b8', 
            textDecoration: 'none', 
            fontSize: '14px', 
            marginBottom: '30px' 
          }}
        >
          <ArrowLeft size={18} /> Retour
        </Link>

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
            <Shield color="#f39c12" size={30} />
          </div>
          <h2 style={{ fontSize: '26px', fontWeight: 'bold' }}>Vérification du code</h2>
          <p style={{ color: '#94a3b8', marginTop: '10px' }}>
            Code envoyé à <strong style={{ color: '#f39c12' }}>{email}</strong>
          </p>
        </div>

        {error && (
          <div style={{ 
            background: 'rgba(239, 68, 68, 0.1)', 
            color: '#ef4444', 
            padding: '12px', 
            borderRadius: '10px', 
            marginBottom: '20px', 
            border: '1px solid #ef4444',
            display: 'flex',
            alignItems: 'center',
            gap: '10px'
          }}>
            <AlertCircle size={20} />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div style={{ 
            display: 'flex', 
            gap: '12px', 
            justifyContent: 'center', 
            marginBottom: '10px' 
          }}>
            {code.map((digit, index) => (
              <input
                key={index}
                ref={(el) => (inputRefs.current[index] = el)}
                type="text"
                maxLength="1"
                className="code-input"
                style={styles.codeInput}
                value={digit}
                onChange={(e) => handleChange(index, e.target.value)}
                onKeyDown={(e) => handleKeyDown(index, e)}
                onPaste={handlePaste}
                disabled={loading}
                autoFocus={index === 0}
              />
            ))}
          </div>

          <p style={{ 
            textAlign: 'center', 
            fontSize: '13px', 
            color: '#94a3b8', 
            marginTop: '15px' 
          }}>
            Le code expire dans 15 minutes
          </p>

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

        <div style={{ textAlign: 'center', marginTop: '25px' }}>
          <p style={{ fontSize: '14px', color: '#94a3b8', marginBottom: '10px' }}>
            Code non reçu ?
          </p>
          <button 
            onClick={handleResendCode}
            className="resend-btn"
            disabled={loading}
            style={{ 
              background: 'none', 
              border: 'none', 
              color: '#64748b', 
              fontSize: '14px',
              cursor: 'pointer',
              fontWeight: '500'
            }}
          >
            Renvoyer le code
          </button>
        </div>

        <div style={{ 
          marginTop: '30px', 
          textAlign: 'center', 
          fontSize: '14px', 
          color: '#94a3b8' 
        }}>
          <Link to="/login" style={{ color: '#f39c12', textDecoration: 'none' }}>
            Retour à la connexion
          </Link>
        </div>
      </div>
    </div>
  );
};

export default VerifyResetCode;