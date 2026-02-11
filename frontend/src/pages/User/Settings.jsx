// src/pages/user/Settings.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  User, 
  Mail, 
  Lock, 
  Bell, 
  Globe, 
  Shield, 
  Trash2,
  Save,
  X,
  Check
} from 'lucide-react';
import authService from '../../services/auth.service';
import './Settings.css';

const Settings = ({ userInfo }) => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('profile');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  // Profile data
  const [profileData, setProfileData] = useState({
    nom: userInfo?.nom || '',
    prenom: userInfo?.prenom || '',
    email: userInfo?.email || '',
    telephone: userInfo?.telephone || '',
    pays: userInfo?.pays || 'BEN'
  });

  // Password data
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  // Notification settings
  const [notifications, setNotifications] = useState({
    email: true,
    reports: true,
    updates: false,
    marketing: false
  });

  const tabs = [
    { id: 'profile', label: 'Profil', icon: User },
    { id: 'security', label: 'Sécurité', icon: Lock },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'preferences', label: 'Préférences', icon: Globe },
    { id: 'danger', label: 'Zone Danger', icon: Shield }
  ];

  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      // TODO: Appel API
      // await api.put('/auth/me', profileData);
      
      await new Promise(resolve => setTimeout(resolve, 1000));
      setSuccess('Profil mis à jour avec succès !');
    } catch (err) {
      setError(err.response?.data?.detail || 'Erreur lors de la mise à jour');
    } finally {
      setLoading(false);
    }
  };

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    if (passwordData.newPassword !== passwordData.confirmPassword) {
      setError('Les mots de passe ne correspondent pas');
      setLoading(false);
      return;
    }

    try {
      // TODO: Appel API
      // await api.post('/auth/change-password', passwordData);
      
      await new Promise(resolve => setTimeout(resolve, 1000));
      setSuccess('Mot de passe modifié avec succès !');
      setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
    } catch (err) {
      setError(err.response?.data?.detail || 'Erreur lors du changement');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteAccount = async () => {
    if (!window.confirm('Êtes-vous sûr de vouloir supprimer votre compte ? Cette action est irréversible.')) {
      return;
    }

    try {
      // TODO: Appel API
      // await api.delete('/auth/me');
      
      authService.logout();
      navigate('/');
    } catch (err) {
      setError('Erreur lors de la suppression du compte');
    }
  };

  return (
    <div className="settings-container">
      <div className="settings-header">
        <h1>Paramètres</h1>
        <p>Gérez vos préférences et votre compte</p>
      </div>

      <div className="settings-content">
        {/* Sidebar */}
        <div className="settings-sidebar">
          {tabs.map(tab => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id);
                  setError('');
                  setSuccess('');
                }}
                className={`sidebar-tab ${activeTab === tab.id ? 'active' : ''}`}
              >
                <Icon className="tab-icon" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Main Content */}
        <div className="settings-main">
          {/* Success/Error Messages */}
          {success && (
            <div className="alert success">
              <Check className="alert-icon" />
              {success}
            </div>
          )}
          {error && (
            <div className="alert error">
              <X className="alert-icon" />
              {error}
            </div>
          )}

          {/* Profile Tab */}
          {activeTab === 'profile' && (
            <div className="tab-content">
              <h2 className="tab-title">Informations personnelles</h2>
              <form onSubmit={handleProfileUpdate} className="settings-form">
                <div className="form-row">
                  <div className="form-group">
                    <label>Nom</label>
                    <input
                      type="text"
                      value={profileData.nom}
                      onChange={(e) => setProfileData({...profileData, nom: e.target.value})}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Prénom</label>
                    <input
                      type="text"
                      value={profileData.prenom}
                      onChange={(e) => setProfileData({...profileData, prenom: e.target.value})}
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>Email</label>
                  <input
                    type="email"
                    value={profileData.email}
                    onChange={(e) => setProfileData({...profileData, email: e.target.value})}
                    required
                  />
                  <span className="form-hint">Un email de vérification sera envoyé si vous changez d'adresse</span>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Téléphone</label>
                    <input
                      type="tel"
                      value={profileData.telephone}
                      onChange={(e) => setProfileData({...profileData, telephone: e.target.value})}
                    />
                  </div>
                  <div className="form-group">
                    <label>Pays</label>
                    <select
                      value={profileData.pays}
                      onChange={(e) => setProfileData({...profileData, pays: e.target.value})}
                    >
                      <option value="BEN">🇧🇯 Bénin</option>
                      <option value="TGO">🇹🇬 Togo</option>
                      <option value="BFA">🇧🇫 Burkina Faso</option>
                      <option value="NER">🇳🇪 Niger</option>
                      <option value="CIV">🇨🇮 Côte d'Ivoire</option>
                    </select>
                  </div>
                </div>

                <button type="submit" className="btn-primary" disabled={loading}>
                  <Save className="btn-icon" />
                  {loading ? 'Enregistrement...' : 'Enregistrer'}
                </button>
              </form>
            </div>
          )}

          {/* Security Tab */}
          {activeTab === 'security' && (
            <div className="tab-content">
              <h2 className="tab-title">Sécurité du compte</h2>
              <form onSubmit={handlePasswordChange} className="settings-form">
                <div className="form-group">
                  <label>Mot de passe actuel</label>
                  <input
                    type="password"
                    value={passwordData.currentPassword}
                    onChange={(e) => setPasswordData({...passwordData, currentPassword: e.target.value})}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Nouveau mot de passe</label>
                  <input
                    type="password"
                    value={passwordData.newPassword}
                    onChange={(e) => setPasswordData({...passwordData, newPassword: e.target.value})}
                    required
                  />
                  <span className="form-hint">Minimum 8 caractères, 1 majuscule et 1 chiffre</span>
                </div>

                <div className="form-group">
                  <label>Confirmer le nouveau mot de passe</label>
                  <input
                    type="password"
                    value={passwordData.confirmPassword}
                    onChange={(e) => setPasswordData({...passwordData, confirmPassword: e.target.value})}
                    required
                  />
                </div>

                <button type="submit" className="btn-primary" disabled={loading}>
                  <Lock className="btn-icon" />
                  {loading ? 'Modification...' : 'Changer le mot de passe'}
                </button>
              </form>
            </div>
          )}

          {/* Notifications Tab */}
          {activeTab === 'notifications' && (
            <div className="tab-content">
              <h2 className="tab-title">Préférences de notifications</h2>
              <div className="settings-list">
                <div className="setting-item">
                  <div className="setting-info">
                    <h4>Notifications par email</h4>
                    <p>Recevoir les alertes importantes par email</p>
                  </div>
                  <label className="toggle">
                    <input
                      type="checkbox"
                      checked={notifications.email}
                      onChange={(e) => setNotifications({...notifications, email: e.target.checked})}
                    />
                    <span className="toggle-slider"></span>
                  </label>
                </div>

                <div className="setting-item">
                  <div className="setting-info">
                    <h4>Rapports mensuels</h4>
                    <p>Recevoir les rapports et statistiques mensuels</p>
                  </div>
                  <label className="toggle">
                    <input
                      type="checkbox"
                      checked={notifications.reports}
                      onChange={(e) => setNotifications({...notifications, reports: e.target.checked})}
                    />
                    <span className="toggle-slider"></span>
                  </label>
                </div>

                <div className="setting-item">
                  <div className="setting-info">
                    <h4>Mises à jour produit</h4>
                    <p>Être informé des nouvelles fonctionnalités</p>
                  </div>
                  <label className="toggle">
                    <input
                      type="checkbox"
                      checked={notifications.updates}
                      onChange={(e) => setNotifications({...notifications, updates: e.target.checked})}
                    />
                    <span className="toggle-slider"></span>
                  </label>
                </div>

                <div className="setting-item">
                  <div className="setting-info">
                    <h4>Communications marketing</h4>
                    <p>Offres spéciales et nouveautés</p>
                  </div>
                  <label className="toggle">
                    <input
                      type="checkbox"
                      checked={notifications.marketing}
                      onChange={(e) => setNotifications({...notifications, marketing: e.target.checked})}
                    />
                    <span className="toggle-slider"></span>
                  </label>
                </div>
              </div>

              <button className="btn-primary">
                <Save className="btn-icon" />
                Enregistrer les préférences
              </button>
            </div>
          )}

          {/* Preferences Tab */}
          {activeTab === 'preferences' && (
            <div className="tab-content">
              <h2 className="tab-title">Préférences générales</h2>
              <div className="settings-form">
                <div className="form-group">
                  <label>Langue</label>
                  <select>
                    <option value="fr">🇫🇷 Français</option>
                    <option value="en">🇬🇧 English</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Fuseau horaire</label>
                  <select>
                    <option value="africa/lome">Africa/Lomé (GMT+0)</option>
                    <option value="africa/abidjan">Africa/Abidjan (GMT+0)</option>
                  </select>
                </div>

                <button className="btn-primary">
                  <Save className="btn-icon" />
                  Enregistrer
                </button>
              </div>
            </div>
          )}

          {/* Danger Zone Tab */}
          {activeTab === 'danger' && (
            <div className="tab-content">
              <h2 className="tab-title">Zone danger</h2>
              <div className="danger-zone">
                <div className="danger-item">
                  <div className="danger-info">
                    <h4>Supprimer mon compte</h4>
                    <p>Une fois supprimé, votre compte ne pourra pas être récupéré. Cette action est définitive.</p>
                  </div>
                  <button 
                    onClick={handleDeleteAccount}
                    className="btn-danger"
                  >
                    <Trash2 className="btn-icon" />
                    Supprimer le compte
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Settings;