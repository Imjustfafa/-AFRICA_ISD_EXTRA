// src/components/ProtectedRoute.jsx
import React, { useEffect, useState } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import authService from '../services/auth.service';
import { Loader2 } from 'lucide-react';

const ProtectedRoute = ({ children, requiredUserType, requiredLevel, requiredModule }) => {
  const [loading, setLoading] = useState(true);
  const [authorized, setAuthorized] = useState(false);
  const [userInfo, setUserInfo] = useState(null);
  const location = useLocation();

  useEffect(() => {
    checkAuth();
  }, []);

  // 🔑 FONCTION POUR DÉCODER LE JWT
  const decodeJWT = (token) => {
    try {
      const base64Url = token.split('.')[1];
      const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
      const jsonPayload = decodeURIComponent(
        atob(base64)
          .split('')
          .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
          .join('')
      );
      return JSON.parse(jsonPayload);
    } catch (error) {
      console.error('❌ Erreur décodage JWT:', error);
      return null;
    }
  };

  const checkAuth = async () => {
    try {
      // Vérifier si l'utilisateur est authentifié
      if (!authService.isAuthenticated()) {
        console.log('❌ Non authentifié');
        setAuthorized(false);
        setLoading(false);
        return;
      }

      const userType = authService.getUserType();
      console.log('🔍 Type utilisateur:', userType);

      // Vérifier le type d'utilisateur requis
      if (requiredUserType && userType !== requiredUserType) {
        console.log('❌ Type utilisateur incorrect. Requis:', requiredUserType, 'Actuel:', userType);
        setAuthorized(false);
        setLoading(false);
        return;
      }

      // ✅ SI C'EST UN ADMIN : DÉCODER LE JWT AU LIEU D'APPELER L'API
      if (userType === 'admin') {
        const token = authService.getToken();
        const decodedToken = decodeJWT(token);
        
        if (!decodedToken) {
          console.log('❌ Token invalide');
          setAuthorized(false);
          setLoading(false);
          return;
        }

        console.log('🔓 JWT Admin décodé:', decodedToken);

        // Construire l'objet adminInfo à partir du token
        const adminInfo = {
          id: parseInt(decodedToken.sub),
          email: decodedToken.email,
          niveau_admin: decodedToken.niveau,
          module_assigne: decodedToken.module || null,
          type: decodedToken.type,
        };

        console.log('👤 Admin Info reconstruit:', adminInfo);
        setUserInfo(adminInfo);

        // Vérifier le niveau admin requis
        if (requiredLevel && adminInfo.niveau_admin !== requiredLevel) {
          console.log('❌ Niveau admin incorrect. Requis:', requiredLevel, 'Actuel:', adminInfo.niveau_admin);
          setAuthorized(false);
          setLoading(false);
          return;
        }

        // Vérifier le module requis (pour sous-admins)
        if (requiredModule && adminInfo.module_assigne !== requiredModule) {
          // Super admin a accès à tout
          if (adminInfo.niveau_admin !== 'super_admin') {
            console.log('❌ Module incorrect. Requis:', requiredModule, 'Actuel:', adminInfo.module_assigne);
            setAuthorized(false);
            setLoading(false);
            return;
          }
        }

        console.log('✅ Admin autorisé');
      } else {
        // Pour les utilisateurs normaux, récupérer les infos depuis l'API
        console.log('🔍 Récupération infos utilisateur normal...');
        const userData = await authService.getCurrentUser();
        console.log('✅ User Info:', userData);
        setUserInfo(userData);
      }

      setAuthorized(true);
      setLoading(false);
    } catch (error) {
      console.error('❌ Erreur de vérification auth:', error);
      setAuthorized(false);
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-12 h-12 animate-spin mx-auto mb-4" style={{ color: '#fb9c08' }} />
          <p className="text-gray-600">Vérification des accès...</p>
        </div>
      </div>
    );
  }

  if (!authorized) {
    console.log('❌ Non autorisé, redirection...');
    // Rediriger vers la page de connexion appropriée
    const redirectTo = requiredUserType === 'admin' ? '/admin/login' : '/login';
    return <Navigate to={redirectTo} state={{ from: location }} replace />;
  }

  console.log('✅ Accès autorisé, affichage du composant');
  // Cloner les children et leur passer les infos utilisateur
  return React.cloneElement(children, { userInfo });
};

export default ProtectedRoute;