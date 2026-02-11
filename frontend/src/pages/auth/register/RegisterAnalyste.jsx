// src/pages/auth/register/RegisterAnalyste.jsx - CONFORME AU BACKEND
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LineChart, Mail, Lock, Phone, MapPin, Loader2, User, Briefcase } from 'lucide-react';
import authService from '../../../services/auth.service';

const RegisterAnalyste = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  const [formData, setFormData] = useState({
    // Compte
    email: '',
    mot_de_passe: '',
    confirmPassword: '',
    
    // UtilisateurAnalyste
    nom: '',
    prenom: '',
    organisation: '',
    type_organisation: '',
    fonction: '',
    specialites: [],
    pays_expertise: [],
    pays_residence: 'BEN',
    telephone: '',
    linkedin: '',
  });

  // ✅ CONFORME AU BACKEND - Valeurs acceptées par le validator
  const typesOrganisation = [
    { value: 'cabinet_conseil', label: 'Cabinet de Conseil' },
    { value: 'ong', label: 'ONG' },
    { value: 'institution_recherche', label: 'Institution de Recherche' },
    { value: 'independant', label: 'Indépendant' },
  ];

  const specialitesDisponibles = [
    'Analyse Économique',
    'Analyse Financière',
    'Business Intelligence',
    'Data Science',
    'Études de Marché',
    'Macroéconomie',
    'Microéconomie',
    'Statistiques',
    'Économie du Développement',
    'Analyse Sectorielle',
  ];

  const paysDisponibles = [
    { code: 'BEN', nom: 'Bénin', flag: '🇧🇯' },
    { code: 'TGO', nom: 'Togo', flag: '🇹🇬' },
    { code: 'BFA', nom: 'Burkina Faso', flag: '🇧🇫' },
    { code: 'NER', nom: 'Niger', flag: '🇳🇪' },
    { code: 'CIV', nom: 'Côte d\'Ivoire', flag: '🇨🇮' },
  ];

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    
    if (type === 'checkbox') {
      const arrayField = name;
      setFormData(prev => ({
        ...prev,
        [arrayField]: checked
          ? [...prev[arrayField], value]
          : prev[arrayField].filter(item => item !== value)
      }));
    } else {
      setFormData({
        ...formData,
        [name]: value,
      });
    }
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

    if (formData.specialites.length === 0) {
      setError('Veuillez sélectionner au moins une spécialité');
      return;
    }

    setLoading(true);

    try {
      const { confirmPassword, ...userData } = formData;
      await authService.registerAnalyste(userData);
      
      navigate('/login', { 
        state: { 
          message: 'Inscription réussie ! Connectez-vous pour accéder aux outils d\'analyse.' 
        } 
      });
    } catch (err) {
      setError(err.message || 'Une erreur est survenue lors de l\'inscription');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } finally {
      setLoading(false);
    }
  };

  // Styles (identiques)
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
    maxWidth: '700px',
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

  const checkboxGridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: '0.75rem',
  };

  const checkboxLabelStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    cursor: 'pointer',
    padding: '0.5rem',
    borderRadius: '0.5rem',
    transition: 'background 0.2s',
  };

  const checkboxStyle = {
    width: '1.125rem',
    height: '1.125rem',
    accentColor: '#fb9c08',
    cursor: 'pointer',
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
            <LineChart size={40} color="white" />
          </div>
          <h2 style={titleStyle}>Analyste</h2>
          <p style={subtitleStyle}>Outils d'analyse économique avancés</p>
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
                placeholder="analyste@email.com"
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

          {/* Pays de résidence */}
          <div style={formGroupStyle}>
            <label style={labelStyle}>Pays de résidence</label>
            <div style={inputContainerStyle}>
              <MapPin size={20} style={iconStyle} />
              <select
                name="pays_residence"
                value={formData.pays_residence}
                onChange={handleChange}
                style={selectStyle}
              >
                {paysDisponibles.map(p => (
                  <option key={p.code} value={p.code}>{p.flag} {p.nom}</option>
                ))}
              </select>
            </div>
          </div>

          <h3 style={sectionTitleStyle}>Informations professionnelles</h3>

          {/* Organisation */}
          <div style={formGroupStyle}>
            <label style={labelStyle}>Organisation</label>
            <div style={inputContainerStyle}>
              <Briefcase size={20} style={iconStyle} />
              <input
                type="text"
                name="organisation"
                value={formData.organisation}
                onChange={handleChange}
                style={inputStyle}
                onFocus={(e) => Object.assign(e.target.style, inputFocusStyle)}
                onBlur={(e) => Object.assign(e.target.style, inputStyle)}
                placeholder="Nom de votre organisation"
              />
            </div>
          </div>

          {/* Type organisation - ✅ CORRIGÉ */}
          <div style={formGroupStyle}>
            <label style={labelStyle}>Type d'organisation</label>
            <select
              name="type_organisation"
              value={formData.type_organisation}
              onChange={handleChange}
              style={selectStyle}
            >
              <option value="">Sélectionnez un type</option>
              {typesOrganisation.map((type) => (
                <option key={type.value} value={type.value}>
                  {type.label}
                </option>
              ))}
            </select>
          </div>

          {/* Fonction */}
          <div style={formGroupStyle}>
            <label style={labelStyle}>Fonction</label>
            <input
              type="text"
              name="fonction"
              value={formData.fonction}
              onChange={handleChange}
              style={{...inputStyle, paddingLeft: '1rem'}}
              onFocus={(e) => Object.assign(e.target.style, inputFocusStyle)}
              onBlur={(e) => Object.assign(e.target.style, {...inputStyle, paddingLeft: '1rem'})}
              placeholder="Ex: Analyste Économique Senior"
            />
          </div>

          {/* LinkedIn */}
          <div style={formGroupStyle}>
            <label style={labelStyle}>Profil LinkedIn</label>
            <input
              type="url"
              name="linkedin"
              value={formData.linkedin}
              onChange={handleChange}
              style={{...inputStyle, paddingLeft: '1rem'}}
              onFocus={(e) => Object.assign(e.target.style, inputFocusStyle)}
              onBlur={(e) => Object.assign(e.target.style, {...inputStyle, paddingLeft: '1rem'})}
              placeholder="https://linkedin.com/in/username"
            />
          </div>

          <h3 style={sectionTitleStyle}>Spécialités</h3>

          {/* Spécialités */}
          <div style={formGroupStyle}>
            <label style={labelStyle}>Sélectionnez vos spécialités * (au moins 1)</label>
            <div style={checkboxGridStyle}>
              {specialitesDisponibles.map((specialite) => (
                <label key={specialite} style={checkboxLabelStyle}>
                  <input
                    type="checkbox"
                    name="specialites"
                    value={specialite}
                    checked={formData.specialites.includes(specialite)}
                    onChange={handleChange}
                    style={checkboxStyle}
                  />
                  <span style={{ fontSize: '0.875rem', color: '#374151' }}>{specialite}</span>
                </label>
              ))}
            </div>
          </div>

          <h3 style={sectionTitleStyle}>Zones d'expertise géographique</h3>

          {/* Pays d'expertise */}
          <div style={formGroupStyle}>
            <label style={labelStyle}>Pays d'expertise (optionnel)</label>
            <div style={checkboxGridStyle}>
              {paysDisponibles.map((pays) => (
                <label key={pays.code} style={checkboxLabelStyle}>
                  <input
                    type="checkbox"
                    name="pays_expertise"
                    value={pays.code}
                    checked={formData.pays_expertise.includes(pays.code)}
                    onChange={handleChange}
                    style={checkboxStyle}
                  />
                  <span style={{ fontSize: '0.875rem', color: '#374151' }}>
                    {pays.flag} {pays.nom}
                  </span>
                </label>
              ))}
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
              <span>Créer mon compte analyste</span>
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

export default RegisterAnalyste;