// src/pages/auth/ForgotPassword.jsx
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, ArrowLeft, Loader2, CheckCircle } from 'lucide-react';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      // Simulation d'appel API
      await new Promise(resolve => setTimeout(resolve, 2000));
      setSent(true);
    } catch (err) {
      setError(err.response?.data?.detail || 'Une erreur est survenue');
    } finally {
      setLoading(false);
    }
  };

  // Styles internes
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
      WebkitBackdropFilter: 'blur(12px)',
      border: '1px solid rgba(255, 255, 255, 0.1)',
      borderRadius: '24px',
      padding: '40px',
      width: '100%',
      max_width: '450px',
      boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
      textAlign: 'center'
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

  if (sent) {
    return (
      <div style={styles.container}>
        <style>{`
          @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
          .animate-fade { animation: fadeIn 0.5s ease-out; }
        `}</style>
        <div style={styles.card} className="animate-fade">
          <div style={{ background: 'rgba(16, 185, 129, 0.1)', width: '64px', height: '64px', borderRadius: '16px', display: 'flex', alignItems: 'center', justify_content: 'center', margin: '0 auto 20px' }}>
            <CheckCircle color="#10b981" size={32} />
          </div>
          <h2 style={{ fontSize: '24px', marginBottom: '10px' }}>Email envoyé !</h2>
          <p style={{ color: '#94a3b8', marginBottom: '25px' }}>Lien envoyé à <strong>{email}</strong></p>
          
          <div style={{ background: 'rgba(0,0,0,0.2)', padding: '15px', borderRadius: '12px', textAlign: 'left', fontSize: '14px', marginBottom: '25px' }}>
            <p style={{ margin: '5px 0' }}>📧 Vérifiez votre boîte de réception</p>
            <p style={{ margin: '5px 0' }}>📁 Pensez à vérifier vos spams</p>
          </div>

          <Link to="/login" style={{ ...styles.button, textDecoration: 'none' }}>Retour à la connexion</Link>
          <button onClick={() => setSent(false)} style={{ background: 'none', border: 'none', color: '#f39c12', marginTop: '15px', cursor: 'pointer', textDecoration: 'underline' }}>Renvoyer l'email</button>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <style>{`
        .input-focus:focus { border-color: #f39c12 !important; box-shadow: 0 0 0 4px rgba(243, 156, 18, 0.15); }
        .back-link:hover { color: #f39c12 !important; }
        .submit-btn:hover { background: #e67e22 !important; transform: translateY(-2px); transition: 0.2s; }
        .spinning { animation: spin 1s linear infinite; }
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
      `}</style>

      <div style={styles.card}>
        <Link to="/login" className="back-link" style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#94a3b8', textDecoration: 'none', fontSize: '14px', marginBottom: '30px' }}>
          <ArrowLeft size={18} /> Retour
        </Link>

        <div style={{ marginBottom: '30px' }}>
          <div style={{ background: 'rgba(243, 156, 18, 0.1)', width: '60px', height: '60px', borderRadius: '16px', display: 'flex', alignItems: 'center', justify_content: 'center', margin: '0 auto 15px' }}>
            <Mail color="#f39c12" size={30} />
          </div>
          <h2 style={{ fontSize: '26px', fontWeight: 'bold' }}>Mot de passe oublié ?</h2>
          <p style={{ color: '#94a3b8', marginTop: '10px' }}>Entrez votre email pour recevoir un lien de réinitialisation.</p>
        </div>

        {error && <div style={{ background: 'rgba(239, 68, 68, 0.1)', color: '#ef4444', padding: '12px', borderRadius: '10px', marginBottom: '20px', border: '1px solid #ef4444' }}>{error}</div>}

        <form onSubmit={handleSubmit} style={{ textAlign: 'left' }}>
          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', fontSize: '14px', marginBottom: '8px' }}>Adresse email</label>
            <div style={{ position: 'relative' }}>
              <Mail style={{ position: 'absolute', left: '15px', top: '50%', transform: 'translateY(-50%)', color: '#64748b' }} size={18} />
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

          <button type="submit" className="submit-btn" style={styles.button} disabled={loading}>
            {loading ? <Loader2 className="spinning" size={20} /> : <Mail size={20} />}
            {loading ? 'Envoi en cours...' : 'Envoyer le lien'}
          </button>
        </form>

        <div style={{ marginTop: '30px', fontSize: '14px', color: '#94a3b8' }}>
          <Link to="/login" style={{ color: '#f39c12', textDecoration: 'none' }}>Se connecter</Link>
          <span style={{ margin: '0 10px' }}>•</span>
          <Link to="/select-user-type" style={{ color: '#f39c12', textDecoration: 'none' }}>Créer un compte</Link>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;