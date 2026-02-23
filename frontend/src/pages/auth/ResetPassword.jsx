// src/pages/auth/ResetPassword.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { Lock, Eye, EyeOff, Loader2, CheckCircle, AlertCircle } from 'lucide-react';
import authService from '../../services/auth.service';

const ResetPassword = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const email = location.state?.email;
  const code = location.state?.code;

  const [formData, setFormData] = useState({
    newPassword: '',
    confirmPassword: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    // Rediriger si pas d'email ou de code
    if (!email || !code) {
      console.warn('⚠️ Redirection : email ou code manquant');
      navigate('/forgot-password');
    } else {
      console.log('✅ Email et code présents:', { email, code });
    }
  }, [email, code, navigate]);

  const validatePassword = (password) => {
    const minLength = password.length >= 8;
    const hasUpperCase = /[A-Z]/.test(password);
    const hasLowerCase = /[a-z]/.test(password);
    const hasNumber = /[0-9]/.test(password);
    const hasSpecial = /[!@#$%^&*(),.?":{}|<>@]/.test(password);

    return {
      minLength,
      hasUpperCase,
      hasLowerCase,
      hasNumber,
      hasSpecial,
      isValid: minLength && hasUpperCase && hasLowerCase && hasNumber && hasSpecial
    };
  };

  const passwordStrength = validatePassword(formData.newPassword);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    console.log('🔐 Tentative de réinitialisation du mot de passe');
    console.log('   Email:', email);
    console.log('   Code:', code);

    // Validation du mot de passe
    if (!passwordStrength.isValid) {
      setError('Le mot de passe ne respecte pas tous les critères de sécurité');
      return;
    }

    // Vérification de la confirmation
    if (formData.newPassword !== formData.confirmPassword) {
      setError('Les mots de passe ne correspondent pas');
      return;
    }

    setLoading(true);

    try {
      console.log('📤 Envoi de la requête de réinitialisation...');
      const response = await authService.resetPassword(email, code, formData.newPassword);
      console.log('✅ Réponse reçue:', response);
      
      setSuccess(true);
      
      // Rediriger vers login après 3 secondes
      setTimeout(() => {
        console.log('🔄 Redirection vers /login');
        navigate('/login');
      }, 3000);
    } catch (err) {
      console.error('❌ Erreur lors de la réinitialisation:', err);
      setError(err.message || 'Une erreur est survenue lors de la réinitialisation');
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
    input: {
      width: '100%',
      background: 'rgba(0, 0, 0, 0.2)',
      border: '1px solid rgba(255, 255, 255, 0.1)',
      borderRadius: '12px',
      padding: '14px 45px 14px 14px',
      color: 'white',
      fontSize: '15px',
      outline: 'none',
      transition: 'all 0.3s',
      boxSizing: 'border-box'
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
      marginTop: '20px',
      transition: 'all 0.2s'
    }
  };

  // Écran de succès
  if (success) {
    return (
      <div style={styles.container}>
        <div style={styles.card}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ 
              background: 'rgba(16, 185, 129, 0.1)', 
              width: '80px', 
              height: '80px', 
              borderRadius: '50%', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center', 
              margin: '0 auto 20px' 
            }}>
              <CheckCircle color="#10b981" size={40} />
            </div>
            <h2 style={{ fontSize: '26px', fontWeight: 'bold', marginBottom: '10px' }}>
              ✅ Mot de passe réinitialisé !
            </h2>
            <p style={{ color: '#94a3b8', marginBottom: '30px' }}>
              Votre mot de passe a été mis à jour avec succès
            </p>
            <p style={{ fontSize: '14px', color: '#64748b' }}>
              🔄 Redirection vers la page de connexion...
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <style>{`
        .input-focus:focus {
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
        .toggle-password {
          position: absolute;
          right: 15px;
          top: 50%;
          transform: translateY(-50%);
          cursor: pointer;
          color: #64748b;
          transition: color 0.2s;
        }
        .toggle-password:hover {
          color: #f39c12;
        }
        .strength-item {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 13px;
          margin: 5px 0;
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
            <Lock color="#f39c12" size={30} />
          </div>
          <h2 style={{ fontSize: '26px', fontWeight: 'bold' }}>Nouveau mot de passe</h2>
          <p style={{ color: '#94a3b8', marginTop: '10px' }}>
            Choisissez un mot de passe sécurisé pour <strong style={{ color: '#f39c12' }}>{email}</strong>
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
          {/* Nouveau mot de passe */}
          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', fontSize: '14px', marginBottom: '8px', fontWeight: '500' }}>
              Nouveau mot de passe
            </label>
            <div style={{ position: 'relative' }}>
              <input
                type={showPassword ? 'text' : 'password'}
                name="newPassword"
                className="input-focus"
                style={styles.input}
                value={formData.newPassword}
                onChange={handleChange}
                placeholder="Entrez votre nouveau mot de passe"
                required
                disabled={loading}
                autoComplete="new-password"
              />
              <div 
                className="toggle-password"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </div>
            </div>
          </div>

          {/* Confirmation mot de passe */}
          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', fontSize: '14px', marginBottom: '8px', fontWeight: '500' }}>
              Confirmer le mot de passe
            </label>
            <div style={{ position: 'relative' }}>
              <input
                type={showConfirmPassword ? 'text' : 'password'}
                name="confirmPassword"
                className="input-focus"
                style={styles.input}
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="Confirmez votre mot de passe"
                required
                disabled={loading}
                autoComplete="new-password"
              />
              <div 
                className="toggle-password"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              >
                {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </div>
            </div>
            {formData.confirmPassword && formData.newPassword !== formData.confirmPassword && (
              <p style={{ color: '#ef4444', fontSize: '13px', marginTop: '5px' }}>
                ⚠️ Les mots de passe ne correspondent pas
              </p>
            )}
          </div>

          {/* Critères de sécurité */}
          <div style={{ 
            background: 'rgba(0, 0, 0, 0.2)', 
            padding: '15px', 
            borderRadius: '10px', 
            marginBottom: '20px',
            border: '1px solid rgba(255, 255, 255, 0.05)'
          }}>
            <p style={{ fontSize: '13px', fontWeight: '600', marginBottom: '10px', color: '#e2e8f0' }}>
              🔒 Critères de sécurité :
            </p>
            <div className="strength-item">
              <span style={{ color: passwordStrength.minLength ? '#10b981' : '#64748b', fontSize: '16px' }}>
                {passwordStrength.minLength ? '✓' : '○'}
              </span>
              <span style={{ color: passwordStrength.minLength ? '#10b981' : '#94a3b8' }}>
                Au moins 8 caractères
              </span>
            </div>
            <div className="strength-item">
              <span style={{ color: passwordStrength.hasUpperCase ? '#10b981' : '#64748b', fontSize: '16px' }}>
                {passwordStrength.hasUpperCase ? '✓' : '○'}
              </span>
              <span style={{ color: passwordStrength.hasUpperCase ? '#10b981' : '#94a3b8' }}>
                Une majuscule (A-Z)
              </span>
            </div>
            <div className="strength-item">
              <span style={{ color: passwordStrength.hasLowerCase ? '#10b981' : '#64748b', fontSize: '16px' }}>
                {passwordStrength.hasLowerCase ? '✓' : '○'}
              </span>
              <span style={{ color: passwordStrength.hasLowerCase ? '#10b981' : '#94a3b8' }}>
                Une minuscule (a-z)
              </span>
            </div>
            <div className="strength-item">
              <span style={{ color: passwordStrength.hasNumber ? '#10b981' : '#64748b', fontSize: '16px' }}>
                {passwordStrength.hasNumber ? '✓' : '○'}
              </span>
              <span style={{ color: passwordStrength.hasNumber ? '#10b981' : '#94a3b8' }}>
                Un chiffre (0-9)
              </span>
            </div>
            <div className="strength-item">
              <span style={{ color: passwordStrength.hasSpecial ? '#10b981' : '#64748b', fontSize: '16px' }}>
                {passwordStrength.hasSpecial ? '✓' : '○'}
              </span>
              <span style={{ color: passwordStrength.hasSpecial ? '#10b981' : '#94a3b8' }}>
                Un caractère spécial (!@#$%...)
              </span>
            </div>
          </div>

          <button 
            type="submit" 
            className="submit-btn" 
            style={styles.button} 
            disabled={loading || !passwordStrength.isValid || formData.newPassword !== formData.confirmPassword}
          >
            {loading ? (
              <>
                <Loader2 className="spinning" size={20} />
                Réinitialisation en cours...
              </>
            ) : (
              <>
                <Lock size={20} />
                Réinitialiser le mot de passe
              </>
            )}
          </button>
        </form>

        <div style={{ 
          marginTop: '30px', 
          textAlign: 'center', 
          fontSize: '14px', 
          color: '#94a3b8' 
        }}>
          <Link to="/login" style={{ color: '#f39c12', textDecoration: 'none', fontWeight: '500' }}>
            ← Retour à la connexion
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ResetPassword;