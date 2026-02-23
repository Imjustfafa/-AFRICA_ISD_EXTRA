// frontend/src/services/auth.service.js

import api from './api';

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

  // Erreurs standards
  if (status === 400 && data.detail) return data.detail;
  if (status === 401) return data.detail || 'Email ou mot de passe incorrect';
  if (status === 403) return data.detail || 'Accès non autorisé';
  if (status === 404) return data.detail || 'Ressource non trouvée';
  if (status >= 500) return 'Erreur interne du serveur. Veuillez réessayer plus tard.';

  return data.detail || data.message || 'Une erreur est survenue';
}

// ============================================
// SERVICE D'AUTHENTIFICATION
// ============================================

const authService = {
  
  // ============================================
  // INSCRIPTIONS
  // ============================================
  
  registerLambda: async (userData) => {
    try {
      const response = await api.post('/auth/register/lambda', userData);
      return response.data;
    } catch (error) {
      throw new Error(extractErrorMessage(error));
    }
  },

  registerEntreprise: async (userData) => {
    try {
      const response = await api.post('/auth/register/entreprise', userData);
      return response.data;
    } catch (error) {
      throw new Error(extractErrorMessage(error));
    }
  },

  registerGouvernement: async (userData) => {
    try {
      const response = await api.post('/auth/register/gouvernement', userData);
      return response.data;
    } catch (error) {
      throw new Error(extractErrorMessage(error));
    }
  },

  registerDeveloppeur: async (userData) => {
    try {
      const response = await api.post('/auth/register/developpeur', userData);
      return response.data;
    } catch (error) {
      console.log('🔍 ERREUR DÉTAILLÉE:', JSON.stringify(error.response?.data, null, 2));
      throw new Error(extractErrorMessage(error));
    }
  },

  registerAnalyste: async (userData) => {
    try {
      const response = await api.post('/auth/register/analyste', userData);
      return response.data;
    } catch (error) {
      throw new Error(extractErrorMessage(error));
    }
  },

  // ============================================
  // CONNEXION UTILISATEUR AVEC 2FA
  // ============================================
  
  /**
   * ÉTAPE 1 : Connexion initiale (génère code 2FA)
   */
  login: async (email, password) => {
    try {
      console.log('🔐 Tentative de connexion...');
      
      const response = await api.post('/auth/login', {
        email,
        mot_de_passe: password
      });
      
      console.log('✅ Réponse login:', response.data);
      
      // Si 2FA requis, retourner les infos
      if (response.data.requires_2fa) {
        return {
          requires_2fa: true,
          email: response.data.email,
          message: response.data.message
        };
      }
      
      // Si connexion directe (ne devrait pas arriver normalement)
      if (response.data.access_token) {
        localStorage.setItem('access_token', response.data.access_token);
        localStorage.setItem('user', JSON.stringify(response.data.user));
        localStorage.setItem('user_type', response.data.user?.type);
        localStorage.setItem('user_id', response.data.user?.id);
        return response.data;
      }
      
      throw new Error('Format de réponse invalide');
      
    } catch (error) {
      console.error('❌ Erreur login:', error);
      throw new Error(extractErrorMessage(error));
    }
  },

  /**
   * ÉTAPE 2 : Vérification du code 2FA
   */
  verify2FA: async (email, code) => {
    try {
      console.log('🔐 Vérification code 2FA...');
      
      const response = await api.post('/auth/verify-2fa', null, {
        params: { email, code }
      });
      
      console.log('✅ Code 2FA validé:', response.data);
      
      if (!response.data.access_token) {
        throw new Error('Token manquant dans la réponse');
      }
      
      if (!response.data.user) {
        throw new Error('Données utilisateur manquantes');
      }
      
      // Sauvegarder le token et les infos user
      localStorage.setItem('access_token', response.data.access_token);
      localStorage.setItem('user', JSON.stringify(response.data.user));
      localStorage.setItem('user_type', response.data.user.type);
      localStorage.setItem('user_id', response.data.user.id);
      
      return response.data;
      
    } catch (error) {
      console.error('❌ Erreur vérification 2FA:', error);
      throw new Error(extractErrorMessage(error));
    }
  },

  /**
   * Renvoyer le code 2FA
   */
  resend2FACode: async (email) => {
    try {
      console.log('🔄 Renvoi du code 2FA...');
      
      // Récupérer le mot de passe depuis sessionStorage si disponible
      // Sinon, l'utilisateur devra se reconnecter
      const response = await api.post('/auth/login', {
        email,
        mot_de_passe: '' // Le backend va juste renvoyer un nouveau code
      });
      
      return response.data;
      
    } catch (error) {
      console.error('❌ Erreur renvoi code:', error);
      throw new Error('Veuillez vous reconnecter pour recevoir un nouveau code');
    }
  },

  // ============================================
  // CONNEXION ADMIN (SANS 2FA)
  // ============================================
  
  adminLogin: async (email, password) => {
    try {
      console.log('🔐 Tentative de connexion admin...');
      
      const response = await api.post('/admin/login', {
        email,
        mot_de_passe: password
      });
      
      console.log('✅ Réponse admin:', response.data);
      
      if (!response.data.access_token) {
        throw new Error('Token manquant dans la réponse');
      }
      
      // Stocker le token
      localStorage.setItem('access_token', response.data.access_token);
      localStorage.setItem('user_type', 'admin');
      localStorage.setItem('user_id', response.data.user_id);
      
      // Récupérer les infos admin via /admin/me
      try {
        const adminInfoResponse = await api.get('/admin/me');
        const admin = adminInfoResponse.data;
        
        console.log('👤 Admin connecté:', admin);
        console.log('📌 Module assigné:', admin.module_assigne);
        
        // Stocker toutes les infos de l'admin
        localStorage.setItem('admin', JSON.stringify(admin));
        localStorage.setItem('admin_niveau', admin.niveau_admin);
        localStorage.setItem('admin_email', admin.email);
        localStorage.setItem('admin_module', admin.module_assigne || '');
        localStorage.setItem('admin_permissions', JSON.stringify(admin.permissions || []));
        
        return {
          ...response.data,
          admin: admin
        };
      } catch (error) {
        console.error('❌ Erreur récupération infos admin:', error);
        // Continuer quand même avec les données de base
        return response.data;
      }
      
    } catch (error) {
      console.error('❌ Erreur login admin:', error);
      throw new Error(extractErrorMessage(error));
    }
  },

  // ============================================
  // GESTION DES DASHBOARDS ADMIN
  // ============================================
  
  /**
   * Retourne la route du dashboard en fonction du module assigné
   */
  getModuleDashboardRoute: (moduleAssigne) => {
    const routes = {
      'extraction': '/admin/extraction/dashboard',
      'cleaning': '/admin/cleaning/dashboard',
      'analytics': '/admin/analytics/dashboard',
      'api': '/admin/api/dashboard',
      'rapports': '/admin/rapports/dashboard'
    };
    
    console.log('🗺️ Recherche de route pour module:', moduleAssigne);
    
    // Si pas de module (super admin) ou module inconnu
    if (!moduleAssigne || !routes[moduleAssigne]) {
      console.log('🎯 Route par défaut: /admin/dashboard');
      return '/admin/dashboard';
    }
    
    console.log('🎯 Route trouvée:', routes[moduleAssigne]);
    return routes[moduleAssigne];
  },

  /**
   * Récupère les informations de l'admin connecté depuis localStorage
   */
  getCurrentAdminInfo: () => {
    const adminStr = localStorage.getItem('admin');
    return adminStr ? JSON.parse(adminStr) : null;
  },

  /**
   * Récupère le module assigné de l'admin connecté
   */
  getAdminModule: () => {
    return localStorage.getItem('admin_module') || null;
  },

  /**
   * Récupère le niveau de l'admin (super_admin ou sous_admin)
   */
  getAdminNiveau: () => {
    return localStorage.getItem('admin_niveau') || null;
  },

  /**
   * Récupère les permissions de l'admin
   */
  getAdminPermissions: () => {
    const permsStr = localStorage.getItem('admin_permissions');
    try {
      return permsStr ? JSON.parse(permsStr) : [];
    } catch {
      return [];
    }
  },

  /**
   * Vérifie si l'admin a une permission spécifique
   */
  hasPermission: (permission) => {
    const permissions = authService.getAdminPermissions();
    return permissions.includes(permission) || permissions.includes('tout_acces');
  },

  // ============================================
  // RÉINITIALISATION DE MOT DE PASSE
  // ============================================
  
  requestPasswordReset: async (email) => {
    try {
      console.log('📧 Demande de réinitialisation pour:', email);
      const response = await api.post('/password-reset/request', { email });
      console.log('✅ Code envoyé');
      return response.data;
    } catch (error) {
      console.error('❌ Erreur:', error);
      throw new Error(extractErrorMessage(error));
    }
  },

  verifyResetCode: async (email, code) => {
    try {
      console.log('🔍 Vérification du code pour:', email);
      const response = await api.post('/password-reset/verify-code', { email, code });
      console.log('✅ Code vérifié');
      return response.data;
    } catch (error) {
      console.error('❌ Code invalide');
      throw new Error(extractErrorMessage(error));
    }
  },

  resetPassword: async (email, code, newPassword) => {
    try {
      console.log('🔐 Réinitialisation du mot de passe');
      const response = await api.post('/password-reset/reset', {
        email,
        code,
        new_password: newPassword
      });
      console.log('✅ Mot de passe réinitialisé');
      return response.data;
    } catch (error) {
      console.error('❌ Erreur réinitialisation');
      throw new Error(extractErrorMessage(error));
    }
  },

  // ============================================
  // DÉCONNEXION
  // ============================================
  
  logout: () => {
    // Supprimer toutes les données
    localStorage.removeItem('access_token');
    localStorage.removeItem('user');
    localStorage.removeItem('user_type');
    localStorage.removeItem('user_id');
    localStorage.removeItem('admin');
    localStorage.removeItem('admin_niveau');
    localStorage.removeItem('admin_email');
    localStorage.removeItem('admin_module');
    localStorage.removeItem('admin_permissions');
    
    // Rediriger vers la page de connexion
    window.location.href = '/login';
  },

  // ============================================
  // RÉCUPÉRATION PROFIL
  // ============================================
  
  getCurrentUser: async () => {
    try {
      const response = await api.get('/auth/me');
      return response.data;
    } catch (error) {
      throw new Error(extractErrorMessage(error));
    }
  },

  getCurrentAdmin: async () => {
    try {
      const response = await api.get('/admin/me');
      return response.data;
    } catch (error) {
      throw new Error(extractErrorMessage(error));
    }
  },

  // ============================================
  // HELPERS
  // ============================================
  
  isAuthenticated: () => {
    return !!localStorage.getItem('access_token');
  },

  isAdmin: () => {
    return localStorage.getItem('user_type') === 'admin';
  },

  isSuperAdmin: () => {
    return authService.getAdminNiveau() === 'super_admin';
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

  getUser: () => {
    const userStr = localStorage.getItem('user');
    try {
      return userStr ? JSON.parse(userStr) : null;
    } catch {
      return null;
    }
  }
};

export default authService;