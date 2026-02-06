// src/services/api.js
import axios from 'axios';

// URL du backend depuis les variables d'environnement
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

console.log('🔗 API URL configurée:', API_URL);

// Créer une instance axios
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Intercepteur pour ajouter le token à chaque requête
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token') || localStorage.getItem('admin_token');
    
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    
    // Log de la requête pour debugging
    console.log('📤 Requête:', config.method.toUpperCase(), config.url, config.data);
    
    return config;
  },
  (error) => {
    console.error('❌ Erreur requête:', error);
    return Promise.reject(error);
  }
);

// Intercepteur pour gérer les réponses et erreurs
api.interceptors.response.use(
  (response) => {
    // Log de la réponse pour debugging
    console.log('📥 Réponse:', response.status, response.config.url, response.data);
    return response;
  },
  (error) => {
    // Log détaillé de l'erreur
    if (error.response) {
      // Le serveur a répondu avec un code d'erreur
      console.error('❌ Erreur réponse:', {
        status: error.response.status,
        url: error.config?.url,
        data: error.response.data,
        headers: error.response.headers,
      });
      
      // Si 401, déconnecter l'utilisateur
      if (error.response.status === 401) {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        localStorage.removeItem('user_type');
        
        // Ne rediriger que si on n'est pas déjà sur une page d'auth
        if (!window.location.pathname.includes('/login') && 
            !window.location.pathname.includes('/register') &&
            !window.location.pathname.includes('/select-user-type')) {
          window.location.href = '/login';
        }
      }
    } else if (error.request) {
      // La requête a été envoyée mais pas de réponse
      console.error('❌ Pas de réponse du serveur:', {
        url: error.config?.url,
        method: error.config?.method,
        message: 'Le backend ne répond pas. Vérifiez qu\'il est lancé sur ' + API_URL,
      });
    } else {
      // Erreur lors de la configuration de la requête
      console.error('❌ Erreur configuration:', error.message);
    }
    
    return Promise.reject(error);
  }
);

export default api;