// src/services/auth.service.js
import api from './api';

const authService = {
  // ============================================
  // INSCRIPTIONS
  // ============================================
  
  registerLambda: async (userData) => {
    try {
      const response = await api.post('/auth/register/lambda', userData);
      return response.data;
    } catch (error) {
      const errorMessage = extractErrorMessage(error);
      throw new Error(errorMessage);
    }
  },

  registerEntreprise: async (userData) => {
    try {
      const response = await api.post('/auth/register/entreprise', userData);
      return response.data;
    } catch (error) {
      const errorMessage = extractErrorMessage(error);
      throw new Error(errorMessage);
    }
  },

  registerGouvernement: async (userData) => {
    try {
      const response = await api.post('/auth/register/gouvernement', userData);
      return response.data;
    } catch (error) {
      const errorMessage = extractErrorMessage(error);
      throw new Error(errorMessage);
    }
  },

  registerDeveloppeur: async (userData) => {
    try {
      const response = await api.post('/auth/register/developpeur', userData);
      return response.data;
    } catch (error) {
      const errorMessage = extractErrorMessage(error);
      throw new Error(errorMessage);
    }
  },
  registerDeveloppeur: async (userData) => {
  try {
    const response = await api.post('/auth/register/developpeur', userData);
    return response.data;
  } catch (error) {
    // 🔍 AFFICHER L'ERREUR COMPLÈTE
    console.log('🔍 ERREUR DÉTAILLÉE:', JSON.stringify(error.response?.data, null, 2));
    
    const errorMessage = extractErrorMessage(error);
    throw new Error(errorMessage);
  }
},

  registerAnalyste: async (userData) => {
    try {
      const response = await api.post('/auth/register/analyste', userData);
      return response.data;
    } catch (error) {
      const errorMessage = extractErrorMessage(error);
      throw new Error(errorMessage);
    }
  },

  // ============================================
  // CONNEXION UTILISATEUR
  // ============================================
  
  login: async (email, password) => {
    try {
      const response = await api.post('/auth/login', {
        email,
        mot_de_passe: password,
      });
      if (response.data.access_token) {
        localStorage.setItem('access_token', response.data.access_token);
        localStorage.setItem('user_type', response.data.user_type);
        localStorage.setItem('user_id', response.data.user_id);
      }
      return response.data;
    } catch (error) {
      const errorMessage = extractErrorMessage(error);
      throw new Error(errorMessage);
    }
  },

  // ============================================
  // CONNEXION ADMIN (ROUTE CORRIGÉE ✅)
  // ============================================
  
  adminLogin: async (email, password) => {
    try {
      const response = await api.post('/auth/admin/login', {
        email,
        mot_de_passe: password,
      });
      if (response.data.access_token) {
        localStorage.setItem('access_token', response.data.access_token);
        localStorage.setItem('user_type', 'admin');
        localStorage.setItem('user_id', response.data.user_id);
      }
      return response.data;
    } catch (error) {
      const errorMessage = extractErrorMessage(error);
      throw new Error(errorMessage);
    }
  },

  // ============================================
  // DÉCONNEXION
  // ============================================
  
  logout: () => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('user_type');
    localStorage.removeItem('user_id');
    window.location.href = '/';
  },

  // ============================================
  // RÉCUPÉRATION PROFIL
  // ============================================
  
  getCurrentUser: async () => {
    try {
      const response = await api.get('/auth/me');
      return response.data;
    } catch (error) {
      const errorMessage = extractErrorMessage(error);
      throw new Error(errorMessage);
    }
  },

  getCurrentAdmin: async () => {
    try {
      const response = await api.get('/admin/me');
      return response.data;
    } catch (error) {
      const errorMessage = extractErrorMessage(error);
      throw new Error(errorMessage);
    }
  },

  // ============================================
  // HELPERS
  // ============================================
  
  isAuthenticated: () => {
    return !!localStorage.getItem('access_token');
  },

  getUserType: () => {
    return localStorage.getItem('user_type');
  },

  getUserId: () => {
    return localStorage.getItem('user_id');
  },

  getToken: () => {
    return localStorage.getItem('access_token');
  },
};

// ============================================
// FONCTION UTILITAIRE POUR EXTRAIRE LES ERREURS
// ============================================

/**
 * Extrait un message d'erreur lisible depuis la réponse de l'API
 */
function extractErrorMessage(error) {
  // Si c'est une erreur réseau
  if (!error.response) {
    return 'Erreur de connexion au serveur. Vérifiez votre connexion internet.';
  }

  const { data, status } = error.response;

  // Erreur 422 - Validation
  if (status === 422 && data.detail) {
    if (Array.isArray(data.detail)) {
      // Erreurs de validation Pydantic
      return data.detail
        .map(err => {
          const field = err.loc[err.loc.length - 1];
          return `${field}: ${err.msg}`;
        })
        .join(', ');
    } else if (typeof data.detail === 'string') {
      return data.detail;
    }
  }

  // Erreur 400 - Bad Request
  if (status === 400 && data.detail) {
    return data.detail;
  }

  // Erreur 401 - Non autorisé
  if (status === 401) {
    return 'Email ou mot de passe incorrect';
  }

  // Erreur 403 - Interdit
  if (status === 403) {
    return 'Accès non autorisé';
  }

  // Erreur 404 - Non trouvé
  if (status === 404) {
    return 'Ressource non trouvée';
  }

  // Erreur 500 - Erreur serveur
  if (status >= 500) {
    return 'Erreur interne du serveur. Veuillez réessayer plus tard.';
  }

  // Message par défaut
  return data.detail || data.message || 'Une erreur est survenue';
}

export default authService;