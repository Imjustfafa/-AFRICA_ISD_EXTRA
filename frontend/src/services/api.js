// src/services/api.js
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';
console.log('🔗 API URL configurée:', API_URL);

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('access_token');
    
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    
    console.log('📤 Requête:', config.method.toUpperCase(), config.url);
    if (config.data) {
      console.log('   Données:', config.data);
    }
    
    return config;
  },
  (error) => {
    console.error('❌ Erreur requête:', error);
    return Promise.reject(error);
  }
);

api.interceptors.response.use(
  (response) => {
    console.log('✅ Réponse:', response.status, response.config.url);
    return response;
  },
  (error) => {
    if (error.response) {
      console.error('❌ Erreur réponse:', {
        status: error.response.status,
        url: error.config?.url,
        data: error.response.data,
        headers: error.response.headers,
      });
      
      if (error.response.status === 401) {
        localStorage.removeItem('access_token');
        localStorage.removeItem('user_type');
        localStorage.removeItem('user_id');
        
        const currentPath = window.location.pathname;
        const isAuthPage = currentPath.includes('/login') || 
                          currentPath.includes('/register') ||
                          currentPath.includes('/select-user-type');
        
        if (!isAuthPage) {
          window.location.href = '/login';
        }
      }
    } else if (error.request) {
      console.error('❌ Pas de réponse du serveur:', {
        url: error.config?.url,
        method: error.config?.method,
        message: 'Le backend ne répond pas. Vérifiez qu il est lancé sur ' + API_URL,
      });
    } else {
      console.error('❌ Erreur configuration:', error.message);
    }
    
    return Promise.reject(error);
  }
);

export default api;