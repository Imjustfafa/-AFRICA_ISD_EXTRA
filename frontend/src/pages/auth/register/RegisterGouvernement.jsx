// src/pages/auth/register/RegisterGouvernement.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Landmark, Mail, Lock, Phone, MapPin, Loader2, Upload, FileText, User, X } from 'lucide-react';
import authService from '../../../services/auth.service';

const RegisterGouvernement = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [uploadedFile, setUploadedFile] = useState(null);
  const [formData, setFormData] = useState({
    email: '',
    mot_de_passe: '',
    confirmPassword: '',
    nom_institution: '',
    type_institution: '',
    ministere: '',
    departement: '',
    adresse: '',
    ville: '',
    pays: 'BEN',
    telephone: '',
    contact_nom: '',
    contact_prenom: '',
    contact_fonction: '',
    contact_email: '',
  });

  const typesInstitution = [
    'Ministère',
    'Direction Générale',
    'Agence Gouvernementale',
    'Institution Publique',
    'Collectivité Territoriale',
    'Autre',
  ];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setError('');
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const allowedTypes = ['application/pdf', 'image/jpeg', 'image/png'];
      if (!allowedTypes.includes(file.type)) {
        setError('Format non autorisé. Utilisez PDF, JPG ou PNG.');
        return;
      }
      
      if (file.size > 5 * 1024 * 1024) {
        setError('Fichier trop volumineux. Maximum 5MB.');
        return;
      }
      
      setUploadedFile(file);
      setError('');
    }
  };

  const removeFile = () => {
    setUploadedFile(null);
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

    if (!uploadedFile) {
      setError('Veuillez joindre un document justificatif');
      return;
    }

    setLoading(true);

    try {
      const submitData = new FormData();
      const { confirmPassword, ...userData } = formData;
      
      Object.keys(userData).forEach(key => {
        submitData.append(key, userData[key]);
      });
      
      submitData.append('document_justificatif', uploadedFile);
      
      await authService.registerGouvernement(submitData);
      
      navigate('/login', { 
        state: { 
          message: 'Inscription réussie ! Votre compte est en attente de validation par un administrateur.' 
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

  const uploadAreaStyle = {
    border: '2px dashed #d1d5db',
    borderRadius: '0.75rem',
    padding: '2rem',
    textAlign: 'center',
    background: '#f9fafb',
    cursor: 'pointer',
    transition: 'all 0.2s',
  };

  const fileDisplayStyle = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '1rem',
    background: '#d1fae5',
    border: '1px solid #86efac',
    borderRadius: '0.75rem',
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
            <Landmark size={40} color="white" />
          </div>
          <h2 style={titleStyle}>Gouvernement</h2>
          <p style={subtitleStyle}>Créez votre compte institutionnel B2G</p>
          <div style={warningStyle}>
            <p style={{ fontSize: '0.875rem', color: '#92400e', margin: 0 }}>
              ⚠️ Votre compte sera validé par un administrateur sous 48h
            </p>
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div style={errorStyle}>
            <p style={{ color: '#dc2626', fontSize: '0.875rem', margin: 0 }}>{error}</p>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit}>
          {/* SECTION: Informations Institution */}
          <h3 style={sectionTitleStyle}>Informations de l'institution</h3>

          {/* Nom institution */}
          <div style={formGroupStyle}>
            <label style={labelStyle}>Nom de l'institution *</label>
            <div style={inputContainerStyle}>
              <Landmark size={20} style={iconStyle} />
              <input
                type="text"
                name="nom_institution"
                required
                value={formData.nom_institution}
                onChange={handleChange}
                style={inputStyle}
                onFocus={(e) => Object.assign(e.target.style, inputFocusStyle)}
                onBlur={(e) => Object.assign(e.target.style, inputStyle)}
                placeholder="Ex: Ministère de l'Économie"
              />
            </div>
          </div>

          {/* Type institution */}
          <div style={formGroupStyle}>
            <label style={labelStyle}>Type d'institution *</label>
            <select
              name="type_institution"
              required
              value={formData.type_institution}
              onChange={handleChange}
              style={selectStyle}
            >
              <option value="">Sélectionnez un type</option>
              {typesInstitution.map((type) => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </div>

          {/* Ministère */}
          <div style={formGroupStyle}>
            <label style={labelStyle}>Ministère de tutelle</label>
            <input
              type="text"
              name="ministere"
              value={formData.ministere}
              onChange={handleChange}
              style={{...inputStyle, paddingLeft: '1rem'}}
              onFocus={(e) => Object.assign(e.target.style, inputFocusStyle)}
              onBlur={(e) => Object.assign(e.target.style, {...inputStyle, paddingLeft: '1rem'})}
              placeholder="Si applicable"
            />
          </div>

          {/* Département */}
          <div style={formGroupStyle}>
            <label style={labelStyle}>Département/Service</label>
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

          {/* SECTION: Localisation */}
          <h3 style={sectionTitleStyle}>Localisation</h3>

          {/* Adresse */}
          <div style={formGroupStyle}>
            <label style={labelStyle}>Adresse complète *</label>
            <input
              type="text"
              name="adresse"
              required
              value={formData.adresse}
              onChange={handleChange}
              style={{...inputStyle, paddingLeft: '1rem'}}
              onFocus={(e) => Object.assign(e.target.style, inputFocusStyle)}
              onBlur={(e) => Object.assign(e.target.style, {...inputStyle, paddingLeft: '1rem'})}
              placeholder="Adresse du siège"
            />
          </div>

          {/* Ville */}
          <div style={formGroupStyle}>
            <label style={labelStyle}>Ville *</label>
            <input
              type="text"
              name="ville"
              required
              value={formData.ville}
              onChange={handleChange}
              style={{...inputStyle, paddingLeft: '1rem'}}
              onFocus={(e) => Object.assign(e.target.style, inputFocusStyle)}
              onBlur={(e) => Object.assign(e.target.style, {...inputStyle, paddingLeft: '1rem'})}
              placeholder="Ville"
            />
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

          {/* Téléphone */}
          <div style={formGroupStyle}>
            <label style={labelStyle}>Téléphone principal *</label>
            <div style={inputContainerStyle}>
              <Phone size={20} style={iconStyle} />
              <input
                type="tel"
                name="telephone"
                required
                value={formData.telephone}
                onChange={handleChange}
                style={inputStyle}
                onFocus={(e) => Object.assign(e.target.style, inputFocusStyle)}
                onBlur={(e) => Object.assign(e.target.style, inputStyle)}
                placeholder="+229 XX XX XX XX"
              />
            </div>
          </div>

          {/* SECTION: Personne de contact */}
          <h3 style={sectionTitleStyle}>Personne de contact</h3>

          {/* Nom contact */}
          <div style={formGroupStyle}>
            <label style={labelStyle}>Nom *</label>
            <div style={inputContainerStyle}>
              <User size={20} style={iconStyle} />
              <input
                type="text"
                name="contact_nom"
                required
                value={formData.contact_nom}
                onChange={handleChange}
                style={inputStyle}
                onFocus={(e) => Object.assign(e.target.style, inputFocusStyle)}
                onBlur={(e) => Object.assign(e.target.style, inputStyle)}
                placeholder="Nom"
              />
            </div>
          </div>

          {/* Prénom contact */}
          <div style={formGroupStyle}>
            <label style={labelStyle}>Prénom</label>
            <input
              type="text"
              name="contact_prenom"
              value={formData.contact_prenom}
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
              name="contact_fonction"
              required
              value={formData.contact_fonction}
              onChange={handleChange}
              style={{...inputStyle, paddingLeft: '1rem'}}
              onFocus={(e) => Object.assign(e.target.style, inputFocusStyle)}
              onBlur={(e) => Object.assign(e.target.style, {...inputStyle, paddingLeft: '1rem'})}
              placeholder="Ex: Directeur des Études"
            />
          </div>

          {/* Email contact */}
          <div style={formGroupStyle}>
            <label style={labelStyle}>Email professionnel</label>
            <div style={inputContainerStyle}>
              <Mail size={20} style={iconStyle} />
              <input
                type="email"
                name="contact_email"
                value={formData.contact_email}
                onChange={handleChange}
                style={inputStyle}
                onFocus={(e) => Object.assign(e.target.style, inputFocusStyle)}
                onBlur={(e) => Object.assign(e.target.style, inputStyle)}
                placeholder="contact@institution.gov"
              />
            </div>
          </div>

          {/* SECTION: Document justificatif */}
          <h3 style={sectionTitleStyle}>Document justificatif</h3>

          <div style={formGroupStyle}>
            <p style={{ fontSize: '0.875rem', color: '#6b7280', marginBottom: '0.75rem' }}>
              Joignez un document officiel (lettre de mission, carte professionnelle, etc.)
            </p>
            
            {!uploadedFile ? (
              <label style={uploadAreaStyle}>
                <input
                  type="file"
                  style={{ display: 'none' }}
                  accept=".pdf,.jpg,.jpeg,.png"
                  onChange={handleFileChange}
                />
                <Upload size={40} color="#9ca3af" style={{ margin: '0 auto 1rem' }} />
                <p style={{ fontSize: '0.875rem', color: '#6b7280', marginBottom: '0.5rem' }}>
                  <strong>Cliquez pour télécharger</strong> ou glissez-déposez
                </p>
                <p style={{ fontSize: '0.75rem', color: '#9ca3af' }}>
                  PDF, JPG ou PNG (MAX. 5MB)
                </p>
              </label>
            ) : (
              <div style={fileDisplayStyle}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <FileText size={32} color="#059669" />
                  <div>
                    <p style={{ fontSize: '0.875rem', fontWeight: '600', color: '#065f46', margin: 0 }}>
                      {uploadedFile.name}
                    </p>
                    <p style={{ fontSize: '0.75rem', color: '#059669', margin: 0 }}>
                      {(uploadedFile.size / 1024 / 1024).toFixed(2)} MB
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={removeFile}
                  style={{
                    padding: '0.5rem',
                    background: 'transparent',
                    border: 'none',
                    cursor: 'pointer',
                    borderRadius: '0.5rem',
                  }}
                >
                  <X size={20} color="#059669" />
                </button>
              </div>
            )}
          </div>

          {/* SECTION: Compte */}
          <h3 style={sectionTitleStyle}>Informations de connexion</h3>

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
              <span>Soumettre ma demande</span>
            )}
          </button>

          <p style={{ fontSize: '0.75rem', textAlign: 'center', color: '#6b7280', marginTop: '1rem' }}>
            En créant un compte, vous acceptez nos conditions d'utilisation
          </p>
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

export default RegisterGouvernement;