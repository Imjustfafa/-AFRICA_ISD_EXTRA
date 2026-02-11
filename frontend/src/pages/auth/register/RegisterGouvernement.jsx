// src/pages/auth/register/RegisterGouvernement.jsx - CORRIGÉ SELON BDD
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Landmark, Mail, Lock, Phone, MapPin, Loader2, User } from 'lucide-react';
import authService from '../../../services/auth.service';

const RegisterGouvernement = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  // ✅ CHAMPS CORRECTS SELON models.py
  const [formData, setFormData] = useState({
    // Compte
    email: '',
    mot_de_passe: '',
    confirmPassword: '',
    
    // UtilisateurGouvernement (selon models.py)
    ministere: '',              // ✅ String(200), required
    departement: '',            // ✅ String(200), optional
    nom_responsable: '',        // ✅ String(100), required
    prenom_responsable: '',     // ✅ String(100), optional
    fonction: '',               // ✅ String(150), required
    pays: 'BEN',                // ✅ String(50), required
    telephone: '',              // ✅ String(20), optional
    telephone_bureau: '',       // ✅ String(20), optional
    adresse_bureau: '',         // ✅ Text, optional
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

    if (formData.mot_de_passe !== formData.confirmPassword) {
      setError('Les mots de passe ne correspondent pas');
      return;
    }

    if (formData.mot_de_passe.length < 8) {
      setError('Le mot de passe doit contenir au moins 8 caractères');
      return;
    }

    setLoading(true);

    try {
      const { confirmPassword, ...userData } = formData;
      await authService.registerGouvernement(userData);
      
      navigate('/login', { 
        state: { 
          message: 'Inscription réussie ! Votre compte sera validé sous 48h.' 
        } 
      });
    } catch (err) {
      setError(
        err.response?.data?.detail || 
        'Une erreur est survenue lors de l\'inscription'
      );
    } finally {
      setLoading(false);
    }
  };

  // Styles (identiques aux autres formulaires)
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
    maxWidth: '600px',
    maxHeight: '90vh',
    overflowY: 'auto',
  };

  const headerStyle = {
    textAlign: 'center',
    marginBottom: '2rem',
  };

  const iconContainerStyle = {
    width: '80px',
    height: '80px',
    margin: '0 auto 1.5rem',
    background: 'linear-gradient(135deg, #fb9c08, #fd8c00)',
    borderRadius: '1rem',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  };

  const titleStyle = {
    fontSize: '2rem',
    fontWeight: 'bold',
    color: '#172243',
    marginBottom: '0.5rem',
  };

  const subtitleStyle = {
    color: '#6b7280',
    fontSize: '1rem',
  };

  const warningStyle = {
    marginTop: '1rem',
    padding: '0.75rem',
    background: '#fef3c7',
    border: '1px solid #fcd34d',
    borderRadius: '0.75rem',
  };

  const sectionTitleStyle = {
    fontSize: '1.125rem',
    fontWeight: '600',
    color: '#172243',
    marginBottom: '1rem',
    marginTop: '2rem',
    paddingBottom: '0.5rem',
    borderBottom: '2px solid #fb9c08',
  };

  const formGroupStyle = {
    marginBottom: '1.25rem',
  };

  const labelStyle = {
    display: 'block',
    fontSize: '0.875rem',
    fontWeight: '600',
    color: '#374151',
    marginBottom: '0.5rem',
  };

  const inputContainerStyle = {
    position: 'relative',
  };

  const iconStyle = {
    position: 'absolute',
    left: '1rem',
    top: '50%',
    transform: 'translateY(-50%)',
    color: '#9ca3af',
  };

  const inputStyle = {
    width: '100%',
    padding: '0.75rem 1rem 0.75rem 3rem',
    border: '2px solid #e5e7eb',
    borderRadius: '0.75rem',
    fontSize: '1rem',
    transition: 'all 0.2s',
    boxSizing: 'border-box',
  };

  const inputFocusStyle = {
    ...inputStyle,
    borderColor: '#fb9c08',
    outline: 'none',
    boxShadow: '0 0 0 3px rgba(251, 156, 8, 0.1)',
  };

  const selectStyle = {
    ...inputStyle,
    paddingLeft: '1rem',
    appearance: 'none',
    backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%239ca3af'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E")`,
    backgroundRepeat: 'no-repeat',
    backgroundPosition: 'right 0.75rem center',
    backgroundSize: '1.5rem',
    paddingRight: '3rem',
  };

  const textareaStyle = {
    width: '100%',
    padding: '0.75rem 1rem',
    border: '2px solid #e5e7eb',
    borderRadius: '0.75rem',
    fontSize: '1rem',
    transition: 'all 0.2s',
    boxSizing: 'border-box',
    resize: 'vertical',
    minHeight: '80px',
  };

  const buttonStyle = {
    width: '100%',
    padding: '1rem',
    background: 'linear-gradient(135deg, #fb9c08, #fd8c00)',
    color: 'white',
    border: 'none',
    borderRadius: '0.75rem',
    fontSize: '1.125rem',
    fontWeight: '600',
    cursor: loading ? 'not-allowed' : 'pointer',
    transition: 'all 0.2s',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '0.5rem',
    opacity: loading ? 0.7 : 1,
    boxShadow: '0 4px 12px rgba(251, 156, 8, 0.3)',
    marginTop: '2rem',
  };

  const errorStyle = {
    background: '#fee2e2',
    border: '1px solid #fecaca',
    borderRadius: '0.75rem',
    padding: '1rem',
    marginBottom: '1.5rem',
  };

  const linkStyle = {
    textAlign: 'center',
    marginTop: '1.5rem',
    color: '#6b7280',
  };

  return (
    <div style={containerStyle}>
      <div style={cardStyle}>
        <div style={headerStyle}>
          <div style={iconContainerStyle}>
            <Landmark size={40} color="white" />
          </div>
          <h2 style={titleStyle}>Services Publics</h2>
          <p style={subtitleStyle}>Créez votre compte institutionnel</p>
          <div style={warningStyle}>
            <p style={{ fontSize: '0.875rem', color: '#92400e', margin: 0 }}>
              ⚠️ Validation sous 48h par un administrateur
            </p>
          </div>
        </div>

        {error && (
          <div style={errorStyle}>
            <p style={{ color: '#dc2626', fontSize: '0.875rem', margin: 0 }}>{error}</p>
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <h3 style={sectionTitleStyle}>Institution</h3>

          {/* Ministère */}
          <div style={formGroupStyle}>
            <label style={labelStyle}>Ministère / Institution *</label>
            <div style={inputContainerStyle}>
              <Landmark size={20} style={iconStyle} />
              <input
                type="text"
                name="ministere"
                required
                value={formData.ministere}
                onChange={handleChange}
                style={inputStyle}
                onFocus={(e) => Object.assign(e.target.style, inputFocusStyle)}
                onBlur={(e) => Object.assign(e.target.style, inputStyle)}
                placeholder="Ex: Ministère de l'Économie"
              />
            </div>
          </div>

          {/* Département */}
          <div style={formGroupStyle}>
            <label style={labelStyle}>Département / Service</label>
            <input
              type="text"
              name="departement"
              value={formData.departement}
              onChange={handleChange}
              style={{...inputStyle, paddingLeft: '1rem'}}
              onFocus={(e) => Object.assign(e.target.style, inputFocusStyle)}
              onBlur={(e) => Object.assign(e.target.style, {...inputStyle, paddingLeft: '1rem'})}
              placeholder="Ex: Direction des Statistiques"
            />
          </div>

          <h3 style={sectionTitleStyle}>Responsable</h3>

          {/* Nom responsable */}
          <div style={formGroupStyle}>
            <label style={labelStyle}>Nom *</label>
            <div style={inputContainerStyle}>
              <User size={20} style={iconStyle} />
              <input
                type="text"
                name="nom_responsable"
                required
                value={formData.nom_responsable}
                onChange={handleChange}
                style={inputStyle}
                onFocus={(e) => Object.assign(e.target.style, inputFocusStyle)}
                onBlur={(e) => Object.assign(e.target.style, inputStyle)}
                placeholder="Nom"
              />
            </div>
          </div>

          {/* Prénom responsable */}
          <div style={formGroupStyle}>
            <label style={labelStyle}>Prénom</label>
            <input
              type="text"
              name="prenom_responsable"
              value={formData.prenom_responsable}
              onChange={handleChange}
              style={{...inputStyle, paddingLeft: '1rem'}}
              onFocus={(e) => Object.assign(e.target.style, inputFocusStyle)}
              onBlur={(e) => Object.assign(e.target.style, {...inputStyle, paddingLeft: '1rem'})}
              placeholder="Prénom"
            />
          </div>

          {/* Fonction */}
          <div style={formGroupStyle}>
            <label style={labelStyle}>Fonction *</label>
            <input
              type="text"
              name="fonction"
              required
              value={formData.fonction}
              onChange={handleChange}
              style={{...inputStyle, paddingLeft: '1rem'}}
              onFocus={(e) => Object.assign(e.target.style, inputFocusStyle)}
              onBlur={(e) => Object.assign(e.target.style, {...inputStyle, paddingLeft: '1rem'})}
              placeholder="Ex: Directeur des Études"
            />
          </div>

          <h3 style={sectionTitleStyle}>Contact</h3>

          {/* Email */}
          <div style={formGroupStyle}>
            <label style={labelStyle}>Email institutionnel *</label>
            <div style={inputContainerStyle}>
              <Mail size={20} style={iconStyle} />
              <input
                type="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                style={inputStyle}
                onFocus={(e) => Object.assign(e.target.style, inputFocusStyle)}
                onBlur={(e) => Object.assign(e.target.style, inputStyle)}
                placeholder="nom@institution.gov"
              />
            </div>
          </div>

          {/* Téléphone */}
          <div style={formGroupStyle}>
            <label style={labelStyle}>Téléphone</label>
            <div style={inputContainerStyle}>
              <Phone size={20} style={iconStyle} />
              <input
                type="tel"
                name="telephone"
                value={formData.telephone}
                onChange={handleChange}
                style={inputStyle}
                onFocus={(e) => Object.assign(e.target.style, inputFocusStyle)}
                onBlur={(e) => Object.assign(e.target.style, inputStyle)}
                placeholder="+229 XX XX XX XX"
              />
            </div>
          </div>

          {/* Téléphone bureau */}
          <div style={formGroupStyle}>
            <label style={labelStyle}>Téléphone bureau</label>
            <div style={inputContainerStyle}>
              <Phone size={20} style={iconStyle} />
              <input
                type="tel"
                name="telephone_bureau"
                value={formData.telephone_bureau}
                onChange={handleChange}
                style={inputStyle}
                onFocus={(e) => Object.assign(e.target.style, inputFocusStyle)}
                onBlur={(e) => Object.assign(e.target.style, inputStyle)}
                placeholder="+229 XX XX XX XX"
              />
            </div>
          </div>

          <h3 style={sectionTitleStyle}>Localisation</h3>

          {/* Pays */}
          <div style={formGroupStyle}>
            <label style={labelStyle}>Pays *</label>
            <div style={inputContainerStyle}>
              <MapPin size={20} style={iconStyle} />
              <select
                name="pays"
                required
                value={formData.pays}
                onChange={handleChange}
                style={selectStyle}
              >
                <option value="BEN">🇧🇯 Bénin</option>
                <option value="TGO">🇹🇬 Togo</option>
                <option value="BFA">🇧🇫 Burkina Faso</option>
                <option value="NER">🇳🇪 Niger</option>
                <option value="CIV">🇨🇮 Côte d'Ivoire</option>
              </select>
            </div>
          </div>

          {/* Adresse bureau */}
          <div style={formGroupStyle}>
            <label style={labelStyle}>Adresse du bureau</label>
            <textarea
              name="adresse_bureau"
              value={formData.adresse_bureau}
              onChange={handleChange}
              style={textareaStyle}
              placeholder="Adresse complète du bureau"
            />
          </div>

          <h3 style={sectionTitleStyle}>Informations de connexion</h3>

          {/* Mot de passe */}
          <div style={formGroupStyle}>
            <label style={labelStyle}>Mot de passe *</label>
            <div style={inputContainerStyle}>
              <Lock size={20} style={iconStyle} />
              <input
                type="password"
                name="mot_de_passe"
                required
                value={formData.mot_de_passe}
                onChange={handleChange}
                style={inputStyle}
                onFocus={(e) => Object.assign(e.target.style, inputFocusStyle)}
                onBlur={(e) => Object.assign(e.target.style, inputStyle)}
                placeholder="Min. 8 caractères"
              />
            </div>
          </div>

          {/* Confirmer mot de passe */}
          <div style={formGroupStyle}>
            <label style={labelStyle}>Confirmer le mot de passe *</label>
            <div style={inputContainerStyle}>
              <Lock size={20} style={iconStyle} />
              <input
                type="password"
                name="confirmPassword"
                required
                value={formData.confirmPassword}
                onChange={handleChange}
                style={inputStyle}
                onFocus={(e) => Object.assign(e.target.style, inputFocusStyle)}
                onBlur={(e) => Object.assign(e.target.style, inputStyle)}
                placeholder="Confirmez votre mot de passe"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            style={buttonStyle}
            onMouseEnter={(e) => {
              if (!loading) {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 8px 16px rgba(251, 156, 8, 0.4)';
              }
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 4px 12px rgba(251, 156, 8, 0.3)';
            }}
          >
            {loading ? (
              <>
                <Loader2 size={20} style={{ animation: 'spin 1s linear infinite' }} />
                <span>Inscription en cours...</span>
              </>
            ) : (
              <span>Soumettre ma demande</span>
            )}
          </button>
        </form>

        <div style={linkStyle}>
          <p style={{ fontSize: '0.875rem', margin: 0 }}>
            Vous avez déjà un compte ?{' '}
            <button
              onClick={() => navigate('/login')}
              style={{
                background: 'none',
                border: 'none',
                color: '#fb9c08',
                fontWeight: '600',
                cursor: 'pointer',
                textDecoration: 'underline',
              }}
            >
              Se connecter
            </button>
          </p>
        </div>
      </div>

      <style>
        {`
          @keyframes spin {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }
        `}
      </style>
    </div>
  );
};

export default RegisterGouvernement;