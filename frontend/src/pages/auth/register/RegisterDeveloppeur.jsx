// src/pages/auth/register/RegisterDeveloppeur.jsx - CONFORME AU BACKEND
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Code2, Mail, Lock, Phone, MapPin, Loader2, User, Github, Globe } from 'lucide-react';
import authService from '../../../services/auth.service';

const RegisterDeveloppeur = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  const [formData, setFormData] = useState({
    // Compte
    email: '',
    mot_de_passe: '',
    confirmPassword: '',
    
    // UtilisateurDeveloppeur
    nom: '',
    prenom: '',
    nom_projet: '',
    type_projet: '',
    entreprise: '',
    pays: 'BEN',
    site_web: '',
    github: '',
    telephone: '',
  });

  // ✅ CONFORME AU BACKEND - Valeurs acceptées par le validator
  const typesProjets = [
    { value: 'startup', label: 'Startup' },
    { value: 'personnel', label: 'Projet Personnel' },
    { value: 'recherche', label: 'Recherche / Académique' },
    { value: 'entreprise', label: 'Entreprise' },
  ];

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

    // Validations côté client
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
      // ✅ Retirer confirmPassword avant l'envoi
      const { confirmPassword, ...userData } = formData;
      
      // ✅ Appel au service
      await authService.registerDeveloppeur(userData);
      
      // ✅ Succès - Redirection
      navigate('/login', { 
        state: { 
          message: 'Inscription réussie ! Connectez-vous pour accéder à vos clés API.' 
        } 
      });
      
    } catch (err) {
      // ✅ Affichage de l'erreur
      setError(err.message || 'Une erreur est survenue lors de l\'inscription');
      
      // Scroll vers le haut pour voir l'erreur
      window.scrollTo({ top: 0, behavior: 'smooth' });
      
    } finally {
      setLoading(false);
    }
  };

  // Styles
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

  const chevronDownSvg = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%239ca3af'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E";

  const selectStyle = {
    ...inputStyle,
    paddingLeft: '1rem',
    appearance: 'none',
    backgroundImage: `url("${chevronDownSvg}")`,
    backgroundRepeat: 'no-repeat',
    backgroundPosition: 'right 0.75rem center',
    backgroundSize: '1.5rem',
    paddingRight: '3rem',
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
    border: '2px solid #dc2626',
    borderRadius: '0.75rem',
    padding: '1rem',
    marginBottom: '1.5rem',
  };

  const errorTextStyle = {
    color: '#dc2626',
    fontSize: '0.9rem',
    margin: 0,
    fontWeight: '500',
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
            <Code2 size={40} color="white" />
          </div>
          <h2 style={titleStyle}>Développeur</h2>
          <p style={subtitleStyle}>Accédez à notre API</p>
        </div>

        {error && (
          <div style={errorStyle}>
            <p style={errorTextStyle}>❌ {error}</p>
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <h3 style={sectionTitleStyle}>Informations personnelles</h3>

          {/* Nom */}
          <div style={formGroupStyle}>
            <label style={labelStyle}>Nom *</label>
            <div style={inputContainerStyle}>
              <User size={20} style={iconStyle} />
              <input
                type="text"
                name="nom"
                required
                value={formData.nom}
                onChange={handleChange}
                style={inputStyle}
                onFocus={(e) => Object.assign(e.target.style, inputFocusStyle)}
                onBlur={(e) => Object.assign(e.target.style, inputStyle)}
                placeholder="Votre nom"
              />
            </div>
          </div>

          {/* Prénom */}
          <div style={formGroupStyle}>
            <label style={labelStyle}>Prénom</label>
            <input
              type="text"
              name="prenom"
              value={formData.prenom}
              onChange={handleChange}
              style={{...inputStyle, paddingLeft: '1rem'}}
              onFocus={(e) => Object.assign(e.target.style, inputFocusStyle)}
              onBlur={(e) => Object.assign(e.target.style, {...inputStyle, paddingLeft: '1rem'})}
              placeholder="Votre prénom"
            />
          </div>

          {/* Email */}
          <div style={formGroupStyle}>
            <label style={labelStyle}>Email *</label>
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
                placeholder="dev@email.com"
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

          {/* Pays */}
          <div style={formGroupStyle}>
            <label style={labelStyle}>Pays</label>
            <div style={inputContainerStyle}>
              <MapPin size={20} style={iconStyle} />
              <select
                name="pays"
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

          <h3 style={sectionTitleStyle}>Informations professionnelles</h3>

          {/* Entreprise */}
          <div style={formGroupStyle}>
            <label style={labelStyle}>Entreprise / Organisation</label>
            <input
              type="text"
              name="entreprise"
              value={formData.entreprise}
              onChange={handleChange}
              style={{...inputStyle, paddingLeft: '1rem'}}
              onFocus={(e) => Object.assign(e.target.style, inputFocusStyle)}
              onBlur={(e) => Object.assign(e.target.style, {...inputStyle, paddingLeft: '1rem'})}
              placeholder="Nom de votre entreprise"
            />
          </div>

          <h3 style={sectionTitleStyle}>Votre projet</h3>

          {/* Nom projet */}
          <div style={formGroupStyle}>
            <label style={labelStyle}>Nom du projet</label>
            <input
              type="text"
              name="nom_projet"
              value={formData.nom_projet}
              onChange={handleChange}
              style={{...inputStyle, paddingLeft: '1rem'}}
              onFocus={(e) => Object.assign(e.target.style, inputFocusStyle)}
              onBlur={(e) => Object.assign(e.target.style, {...inputStyle, paddingLeft: '1rem'})}
              placeholder="Ex: MonApp Analytics"
            />
          </div>

          {/* Type projet - ✅ CORRIGÉ */}
          <div style={formGroupStyle}>
            <label style={labelStyle}>Type de projet</label>
            <select
              name="type_projet"
              value={formData.type_projet}
              onChange={handleChange}
              style={selectStyle}
            >
              <option value="">Sélectionnez un type</option>
              {typesProjets.map((type) => (
                <option key={type.value} value={type.value}>
                  {type.label}
                </option>
              ))}
            </select>
          </div>

          {/* Site web */}
          <div style={formGroupStyle}>
            <label style={labelStyle}>Site web / Portfolio</label>
            <div style={inputContainerStyle}>
              <Globe size={20} style={iconStyle} />
              <input
                type="url"
                name="site_web"
                value={formData.site_web}
                onChange={handleChange}
                style={inputStyle}
                onFocus={(e) => Object.assign(e.target.style, inputFocusStyle)}
                onBlur={(e) => Object.assign(e.target.style, inputStyle)}
                placeholder="https://monportfolio.com"
              />
            </div>
          </div>

          {/* GitHub */}
          <div style={formGroupStyle}>
            <label style={labelStyle}>GitHub</label>
            <div style={inputContainerStyle}>
              <Github size={20} style={iconStyle} />
              <input
                type="url"
                name="github"
                value={formData.github}
                onChange={handleChange}
                style={inputStyle}
                onFocus={(e) => Object.assign(e.target.style, inputFocusStyle)}
                onBlur={(e) => Object.assign(e.target.style, inputStyle)}
                placeholder="https://github.com/username"
              />
            </div>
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
              <span>Créer mon compte développeur</span>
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

export default RegisterDeveloppeur;