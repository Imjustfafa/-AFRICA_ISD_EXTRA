// src/pages/auth/register/RegisterAnalyste.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LineChart, Mail, Lock, Phone, MapPin, Loader2, User, Briefcase } from 'lucide-react';
import authService from '../../../services/auth.service';

const RegisterAnalyste = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    email: '',
    mot_de_passe: '',
    confirmPassword: '',
    nom: '',
    prenom: '',
    telephone: '',
    pays: 'BEN',
    entreprise: '',
    poste: '',
    domaine_expertise: '',
    secteurs_interet: [],
    niveau_experience: '',
    outils_analyses: [],
    certifications: '',
    linkedin_url: '',
    motivation: '',
  });

  const domainesExpertise = [
    'Analyse Économique',
    'Analyse Financière',
    'Business Intelligence',
    'Data Science',
    'Études de Marché',
    'Macroéconomie',
    'Microéconomie',
    'Statistiques',
    'Autre',
  ];

  const secteursInteret = [
    'Agriculture',
    'Banque & Finance',
    'Commerce',
    'Éducation',
    'Énergie',
    'Immobilier',
    'Industrie',
    'Santé',
    'Services',
    'Technologie',
    'Télécommunications',
    'Transport',
  ];

  const niveauxExperience = [
    'Junior (0-2 ans)',
    'Intermédiaire (2-5 ans)',
    'Senior (5-10 ans)',
    'Expert (10+ ans)',
  ];

  const outilsAnalyse = [
    'Excel',
    'Power BI',
    'Tableau',
    'Python',
    'R',
    'SQL',
    'SPSS',
    'SAS',
    'Stata',
  ];

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    
    if (type === 'checkbox') {
      const arrayName = name;
      setFormData(prev => ({
        ...prev,
        [arrayName]: checked
          ? [...prev[arrayName], value]
          : prev[arrayName].filter(item => item !== value)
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

    if (formData.secteurs_interet.length === 0) {
      setError('Veuillez sélectionner au moins un secteur d\'intérêt');
      return;
    }

    setLoading(true);

    try {
      const { confirmPassword, ...userData } = formData;
      await authService.registerAnalyste(userData);
      
      navigate('/login', { 
        state: { 
          message: 'Inscription réussie ! Vous pouvez maintenant accéder aux outils d\'analyse avancés.' 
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

  const checkboxGridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '0.75rem',
  };

  const checkboxLabelStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    cursor: 'pointer',
  };

  const checkboxStyle = {
    width: '1.125rem',
    height: '1.125rem',
    accentColor: '#fb9c08',
    cursor: 'pointer',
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
    minHeight: '100px',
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
        {/* Header */}
        <div style={headerStyle}>
          <div style={iconContainerStyle}>
            <LineChart size={40} color="white" />
          </div>
          <h2 style={titleStyle}>Analyste</h2>
          <p style={subtitleStyle}>Accédez aux outils d'analyse avancés</p>
        </div>

        {/* Error Message */}
        {error && (
          <div style={errorStyle}>
            <p style={{ color: '#dc2626', fontSize: '0.875rem', margin: 0 }}>{error}</p>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit}>
          {/* SECTION: Informations personnelles */}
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

          {/* SECTION: Informations professionnelles */}
          <h3 style={sectionTitleStyle}>Informations professionnelles</h3>

          {/* Entreprise */}
          <div style={formGroupStyle}>
            <label style={labelStyle}>Entreprise / Organisation</label>
            <div style={inputContainerStyle}>
              <Briefcase size={20} style={iconStyle} />
              <input
                type="text"
                name="entreprise"
                value={formData.entreprise}
                onChange={handleChange}
                style={inputStyle}
                onFocus={(e) => Object.assign(e.target.style, inputFocusStyle)}
                onBlur={(e) => Object.assign(e.target.style, inputStyle)}
                placeholder="Nom de votre entreprise"
              />
            </div>
          </div>

          {/* Poste */}
          <div style={formGroupStyle}>
            <label style={labelStyle}>Poste / Titre</label>
            <input
              type="text"
              name="poste"
              value={formData.poste}
              onChange={handleChange}
              style={{...inputStyle, paddingLeft: '1rem'}}
              onFocus={(e) => Object.assign(e.target.style, inputFocusStyle)}
              onBlur={(e) => Object.assign(e.target.style, {...inputStyle, paddingLeft: '1rem'})}
              placeholder="Ex: Analyste Financier Senior"
            />
          </div>

          {/* Domaine d'expertise */}
          <div style={formGroupStyle}>
            <label style={labelStyle}>Domaine d'expertise *</label>
            <select
              name="domaine_expertise"
              required
              value={formData.domaine_expertise}
              onChange={handleChange}
              style={selectStyle}
            >
              <option value="">Sélectionnez un domaine</option>
              {domainesExpertise.map((domaine) => (
                <option key={domaine} value={domaine}>{domaine}</option>
              ))}
            </select>
          </div>

          {/* Niveau d'expérience */}
          <div style={formGroupStyle}>
            <label style={labelStyle}>Niveau d'expérience *</label>
            <select
              name="niveau_experience"
              required
              value={formData.niveau_experience}
              onChange={handleChange}
              style={selectStyle}
            >
              <option value="">Sélectionnez votre niveau</option>
              {niveauxExperience.map((niveau) => (
                <option key={niveau} value={niveau}>{niveau}</option>
              ))}
            </select>
          </div>

          {/* Certifications */}
          <div style={formGroupStyle}>
            <label style={labelStyle}>Certifications</label>
            <input
              type="text"
              name="certifications"
              value={formData.certifications}
              onChange={handleChange}
              style={{...inputStyle, paddingLeft: '1rem'}}
              onFocus={(e) => Object.assign(e.target.style, inputFocusStyle)}
              onBlur={(e) => Object.assign(e.target.style, {...inputStyle, paddingLeft: '1rem'})}
              placeholder="Ex: CFA, FRM, PMP"
            />
          </div>

          {/* LinkedIn */}
          <div style={formGroupStyle}>
            <label style={labelStyle}>Profil LinkedIn</label>
            <input
              type="url"
              name="linkedin_url"
              value={formData.linkedin_url}
              onChange={handleChange}
              style={{...inputStyle, paddingLeft: '1rem'}}
              onFocus={(e) => Object.assign(e.target.style, inputFocusStyle)}
              onBlur={(e) => Object.assign(e.target.style, {...inputStyle, paddingLeft: '1rem'})}
              placeholder="https://linkedin.com/in/username"
            />
          </div>

          {/* SECTION: Secteurs d'intérêt */}
          <h3 style={sectionTitleStyle}>Secteurs d'intérêt</h3>

          {/* Secteurs d'intérêt */}
          <div style={formGroupStyle}>
            <label style={labelStyle}>Sélectionnez les secteurs * (au moins 1)</label>
            <div style={checkboxGridStyle}>
              {secteursInteret.map((secteur) => (
                <label key={secteur} style={checkboxLabelStyle}>
                  <input
                    type="checkbox"
                    name="secteurs_interet"
                    value={secteur}
                    checked={formData.secteurs_interet.includes(secteur)}
                    onChange={handleChange}
                    style={checkboxStyle}
                  />
                  <span style={{ fontSize: '0.875rem', color: '#374151' }}>{secteur}</span>
                </label>
              ))}
            </div>
          </div>

          {/* SECTION: Outils d'analyse */}
          <h3 style={sectionTitleStyle}>Outils d'analyse</h3>

          {/* Outils d'analyse */}
          <div style={formGroupStyle}>
            <label style={labelStyle}>Outils que vous maîtrisez</label>
            <div style={checkboxGridStyle}>
              {outilsAnalyse.map((outil) => (
                <label key={outil} style={checkboxLabelStyle}>
                  <input
                    type="checkbox"
                    name="outils_analyses"
                    value={outil}
                    checked={formData.outils_analyses.includes(outil)}
                    onChange={handleChange}
                    style={checkboxStyle}
                  />
                  <span style={{ fontSize: '0.875rem', color: '#374151' }}>{outil}</span>
                </label>
              ))}
            </div>
          </div>

          {/* SECTION: Motivation */}
          <h3 style={sectionTitleStyle}>Motivation</h3>

          {/* Motivation */}
          <div style={formGroupStyle}>
            <label style={labelStyle}>Pourquoi souhaitez-vous rejoindre ISD EXTRA AFRIKA ?</label>
            <textarea
              name="motivation"
              value={formData.motivation}
              onChange={handleChange}
              style={textareaStyle}
              placeholder="Décrivez brièvement vos objectifs et comment nos outils d'analyse peuvent vous aider..."
            />
          </div>

          {/* SECTION: Compte */}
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
            <p style={{ fontSize: '0.75rem', color: '#6b7280', marginTop: '0.25rem' }}>
              Au moins 8 caractères, 1 majuscule et 1 chiffre
            </p>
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

          {/* Submit Button */}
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

        {/* Login Link */}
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