// src/pages/auth/AdminLogin.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield, Mail, Lock, Loader2, AlertCircle } from 'lucide-react';
import authService from '../../services/auth.service';
import './AdminLogin.css';

const AdminLogin = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  // 🔑 FONCTION POUR DÉCODER LE JWT
  const decodeJWT = (token) => {
    try {
      const base64Url = token.split('.')[1];
      const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
      const jsonPayload = decodeURIComponent(
        atob(base64)
          .split('')
          .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
          .join('')
      );
      return JSON.parse(jsonPayload);
    } catch (error) {
      console.error('❌ Erreur décodage JWT:', error);
      return null;
    }
  };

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
      // 🔐 ÉTAPE 1 : Connexion admin
      console.log('🔐 Tentative de connexion admin...');
      const loginResponse = await authService.adminLogin(
        formData.email, 
        formData.password
      );
      console.log('✅ Connexion réussie:', loginResponse);

      // 🔍 ÉTAPE 2 : Décoder le JWT pour récupérer les infos
      const decodedToken = decodeJWT(loginResponse.access_token);
      console.log('🔓 JWT décodé:', decodedToken);

      if (!decodedToken) {
        throw new Error('Impossible de décoder le token');
      }

      // 📦 Stocker les infos admin dans localStorage
      localStorage.setItem('admin_niveau', decodedToken.niveau);
      localStorage.setItem('admin_email', decodedToken.email);
      
      // Si module_assigne existe dans le token (pour sous-admin)
      if (decodedToken.module) {
        localStorage.setItem('admin_module', decodedToken.module);
      }

      // 🚀 ÉTAPE 3 : Redirection selon le niveau
      if (decodedToken.niveau === 'super_admin') {
        console.log('🚀 Redirection super_admin vers /admin/dashboard');
        navigate('/admin/dashboard', { replace: true });
      } else if (decodedToken.niveau === 'sous_admin') {
        const module = decodedToken.module || 'extraction';
        console.log(`🚀 Redirection sous_admin vers /admin/${module}/dashboard`);
        navigate(`/admin/${module}/dashboard`, { replace: true });
      } else {
        throw new Error('Niveau admin inconnu');
      }
      
    } catch (err) {
      // 🔴 GESTION DES ERREURS
      console.error('❌ Erreur de connexion:', err);
      console.error('❌ Détails:', err.response?.data);
      
      let errorMessage = 'Identifiants incorrects';
      
      if (err.response?.data?.detail) {
        if (typeof err.response.data.detail === 'string') {
          errorMessage = err.response.data.detail;
        } else if (Array.isArray(err.response.data.detail)) {
          errorMessage = err.response.data.detail
            .map(e => `${e.loc[e.loc.length - 1]}: ${e.msg}`)
            .join(', ');
        }
      } else if (err.message) {
        errorMessage = err.message;
      }
      
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-login-container">
      {/* Left Side - Branding */}
      <div className="admin-login-left">
        <div className="admin-branding">
          <div className="admin-logo">
            <Shield className="logo-icon" />
          </div>
          <h1 className="admin-title">ISD EXTRA AFRICA</h1>
          <p className="admin-subtitle">Espace Administrateur</p>
          <div className="admin-features">
            <div className="feature-item">
              <div className="feature-icon">🔍</div>
              <span>Data Extraction</span>
            </div>
            <div className="feature-item">
              <div className="feature-icon">✨</div>
              <span>Data Cleaning</span>
            </div>
            <div className="feature-item">
              <div className="feature-icon">📊</div>
              <span>Analytics</span>
            </div>
            <div className="feature-item">
              <div className="feature-icon">🔌</div>
              <span>Data API</span>
            </div>
            <div className="feature-item">
              <div className="feature-icon">📄</div>
              <span>Rapports</span>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side - Login Form */}
      <div className="admin-login-right">
        <div className="admin-login-box">
          <div className="login-header">
            <div className="header-icon">
              <Shield />
            </div>
            <h2>Connexion Administrateur</h2>
            <p>Accédez à votre espace de gestion</p>
          </div>

          {error && (
            <div className="error-message">
              <AlertCircle className="error-icon" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="login-form">
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <div className="input-wrapper">
                <Mail className="input-icon" />
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="admin@isdafrik.com"
                  required
                  autoComplete="email"
                  disabled={loading}
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="password">Mot de passe</label>
              <div className="input-wrapper">
                <Lock className="input-icon" />
                <input
                  type="password"
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                  required
                  autoComplete="current-password"
                  disabled={loading}
                />
              </div>
            </div>

            <button 
              type="submit" 
              className="submit-btn" 
              disabled={loading}
            >
              {loading ? (
                <>
                  <Loader2 className="btn-icon spinning" />
                  Connexion en cours...
                </>
              ) : (
                <>
                  <Shield className="btn-icon" />
                  Se connecter
                </>
              )}
            </button>
          </form>

          <div className="login-footer">
            <p className="security-notice">
              🔒 Connexion sécurisée SSL
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;