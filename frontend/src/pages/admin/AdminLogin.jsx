// src/pages/admin/AdminLogin.jsx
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
      console.log('🔐 Connexion admin...');
      
      // Connexion via authService
      const response = await authService.adminLogin(formData.email, formData.password);
      
      console.log('✅ Réponse reçue:', response);
      
      // Récupérer les infos de l'admin depuis la réponse
      const admin = response.admin;
      
      if (!admin) {
        throw new Error('Données admin manquantes dans la réponse');
      }
      
      console.log('👤 Admin:', admin.email);
      console.log('📌 Niveau:', admin.niveau_admin);
      console.log('📦 Module:', admin.module_assigne);
      
      // ✅ REDIRECTION DYNAMIQUE
      let dashboardRoute;
      
      if (admin.niveau_admin === 'super_admin') {
        dashboardRoute = '/admin/dashboard';
      } else {
        // Pour les sous-admins, rediriger selon le module
        dashboardRoute = authService.getModuleDashboardRoute(admin.module_assigne);
      }
      
      console.log('🚀 Redirection vers:', dashboardRoute);
      
      // Rediriger
      navigate(dashboardRoute, { replace: true });
      
    } catch (err) {
      console.error('❌ Erreur:', err);
      
      let errorMessage = 'Email ou mot de passe incorrect';
      
      if (err.message) {
        errorMessage = err.message;
      } else if (err.response?.data?.detail) {
        errorMessage = err.response.data.detail;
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