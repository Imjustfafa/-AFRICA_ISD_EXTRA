// src/pages/auth/VerifyEmail.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Mail, CheckCircle, XCircle, Loader2 } from 'lucide-react';
//import './VerifyEmail.css';

const VerifyEmail = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [status, setStatus] = useState('loading'); // loading | success | error
  const [message, setMessage] = useState('');

  const token = searchParams.get('token');

  useEffect(() => {
    verifyEmail();
  }, []);

  const verifyEmail = async () => {
    if (!token) {
      setStatus('error');
      setMessage('Token de vérification manquant');
      return;
    }

    try {
      // TODO: Appel API pour vérifier l'email
      // const response = await api.post('/auth/verify-email', { token });
      
      // Simulation
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      setStatus('success');
      setMessage('Votre email a été vérifié avec succès !');
      
      // Rediriger vers login après 3 secondes
      setTimeout(() => {
        navigate('/login', { 
          state: { message: 'Email vérifié ! Vous pouvez maintenant vous connecter.' }
        });
      }, 3000);
    } catch (error) {
      setStatus('error');
      setMessage(error.response?.data?.detail || 'Échec de la vérification');
    }
  };

  const handleResend = async () => {
    setStatus('loading');
    try {
      // TODO: Appel API pour renvoyer l'email
      // await api.post('/auth/resend-verification');
      
      await new Promise(resolve => setTimeout(resolve, 1500));
      setStatus('success');
      setMessage('Email de vérification renvoyé !');
    } catch (error) {
      setStatus('error');
      setMessage('Erreur lors de l\'envoi');
    }
  };

  return (
    <div className="verify-email-container">
      <div className="verify-email-card">
        {/* Loading State */}
        {status === 'loading' && (
          <>
            <div className="icon-wrapper loading">
              <Loader2 className="icon spinning" />
            </div>
            <h2 className="verify-title">Vérification en cours...</h2>
            <p className="verify-description">
              Veuillez patienter pendant que nous vérifions votre email
            </p>
          </>
        )}

        {/* Success State */}
        {status === 'success' && (
          <>
            <div className="icon-wrapper success">
              <CheckCircle className="icon" />
            </div>
            <h2 className="verify-title">Email vérifié !</h2>
            <p className="verify-description">
              {message}
            </p>
            <div className="success-box">
              <p>✅ Votre compte est maintenant activé</p>
              <p>🚀 Redirection vers la connexion...</p>
            </div>
            <button 
              onClick={() => navigate('/login')}
              className="action-btn primary"
            >
              Se connecter maintenant
            </button>
          </>
        )}

        {/* Error State */}
        {status === 'error' && (
          <>
            <div className="icon-wrapper error">
              <XCircle className="icon" />
            </div>
            <h2 className="verify-title">Vérification échouée</h2>
            <p className="verify-description error-text">
              {message}
            </p>
            <div className="error-box">
              <p>❌ Le lien a peut-être expiré</p>
              <p>⏰ Les liens sont valides 24h</p>
              <p>📧 Demandez un nouveau lien</p>
            </div>
            <button 
              onClick={handleResend}
              className="action-btn secondary"
            >
              <Mail className="btn-icon" />
              Renvoyer l'email
            </button>
            <button 
              onClick={() => navigate('/login')}
              className="link-btn"
            >
              Retour à la connexion
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default VerifyEmail;