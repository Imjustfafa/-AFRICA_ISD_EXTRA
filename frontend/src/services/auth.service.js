// src/services/auth.service.js
import api from './api';

const authService = {
  // Inscription Lambda
  async registerLambda(userData) {
    try {
      const response = await api.post('/auth/register/lambda', userData);
      return response.data;
    } catch (error) {
      console.error('Erreur registerLambda:', error.response?.data || error.message);
      throw error;
    }
  },

  // Inscription Entreprise
  async registerEntreprise(userData) {
    try {
      const response = await api.post('/auth/register/entreprise', userData);
      return response.data;
    } catch (error) {
      console.error('Erreur registerEntreprise:', error.response?.data || error.message);
      throw error;
    }
  },

  // Inscription Gouvernement (avec fichier)
  async registerGouvernement(formData) {
    try {
      const response = await api.post('/auth/register/gouvernement', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      return response.data;
    } catch (error) {
      console.error('Erreur registerGouvernement:', error.response?.data || error.message);
      throw error;
    }
  },

  // Inscription Développeur
  async registerDeveloppeur(userData) {
    try {
      const response = await api.post('/auth/register/developpeur', userData);
      return response.data;
    } catch (error) {
      console.error('Erreur registerDeveloppeur:', error.response?.data || error.message);
      throw error;
    }
  },

  // Inscription Analyste
  async registerAnalyste(userData) {
    try {
      const response = await api.post('/auth/register/analyste', userData);
      return response.data;
    } catch (error) {
      console.error('Erreur registerAnalyste:', error.response?.data || error.message);
      throw error;
    }
  },

  // Connexion utilisateur
  async login(email, password) {
    try {
      const response = await api.post('/auth/login', { email, password });
      
      if (response.data.access_token) {
        localStorage.setItem('token', response.data.access_token);
        localStorage.setItem('user', JSON.stringify(response.data.user));
        localStorage.setItem('user_type', response.data.user_type);
      }
      
      return response.data;
    } catch (error) {
      console.error('Erreur login:', error.response?.data || error.message);
      throw error;
    }
  },

  // Connexion admin
  async adminLogin(email, password) {
    try {
      const response = await api.post('/admin/login', { email, password });
      
      if (response.data.access_token) {
        localStorage.setItem('admin_token', response.data.access_token);
        localStorage.setItem('admin_user', JSON.stringify(response.data.user));
        localStorage.setItem('user_type', response.data.user_type);
        if (response.data.module) {
          localStorage.setItem('admin_module', response.data.module);
        }
      }
      
      return response.data;
    } catch (error) {
      console.error('Erreur adminLogin:', error.response?.data || error.message);
      throw error;
    }
  },

  // Déconnexion
  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    localStorage.removeItem('user_type');
    localStorage.removeItem('admin_token');
    localStorage.removeItem('admin_user');
    localStorage.removeItem('admin_module');
  },

  // Récupérer l'utilisateur actuel
  getCurrentUser() {
    const userStr = localStorage.getItem('user');
    return userStr ? JSON.parse(userStr) : null;
  },

  // Vérifier si authentifié
  isAuthenticated() {
    return !!localStorage.getItem('token');
  },

  // Récupérer le type d'utilisateur
  getUserType() {
    return localStorage.getItem('user_type');
  },
};

export default authService;