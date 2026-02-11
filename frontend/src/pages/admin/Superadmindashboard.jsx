// src/pages/admin/SuperAdminDashboard.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Shield, 
  Users, 
  Database, 
  Settings, 
  LogOut,
  UserCog,
  BarChart3,
  Globe,
  FileText
} from 'lucide-react';
import authService from '../../services/auth.service';
import api from '../../services/api';

const SuperAdminDashboard = ({ userInfo }) => {
  const navigate = useNavigate();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await api.get('/admin/stats');
      setStats(response.data);
    } catch (error) {
      console.error('Erreur chargement stats:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    authService.logout();
  };

  const cards = [
    {
      title: 'Gestion des Sous-Admins',
      description: 'Gérer les 5 sous-admins par module',
      icon: UserCog,
      color: '#fb9c08',
      link: '/admin/sous-admins',
      count: stats?.sous_admins || 5
    },
    {
      title: 'Gestion des Utilisateurs',
      description: 'Tous les utilisateurs de la plateforme',
      icon: Users,
      color: '#172243',
      link: '/admin/users',
      count: '0' // TODO: récupérer du backend
    },
    {
      title: 'Analytics Globaux',
      description: 'Statistiques de toute la plateforme',
      icon: BarChart3,
      color: '#fb9c08',
      link: '/admin/analytics',
    },
    {
      title: 'Données Multi-Pays',
      description: '5 pays couverts',
      icon: Globe,
      color: '#172243',
      link: '/admin/countries',
      count: '5'
    },
    {
      title: 'Validation Gouvernement',
      description: 'Comptes gouvernementaux en attente',
      icon: FileText,
      color: '#fb9c08',
      link: '/admin/validation',
      count: '0' // TODO: récupérer du backend
    },
    {
      title: 'Configuration',
      description: 'Paramètres de la plateforme',
      icon: Settings,
      color: '#172243',
      link: '/admin/settings',
    },
  ];

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#f5f7fa' }}>
      {/* Header */}
      <header className="shadow-md" style={{ backgroundColor: '#172243' }}>
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Shield className="w-8 h-8" style={{ color: '#fb9c08' }} />
              <div>
                <h1 className="text-2xl font-bold text-white">
                  Super Admin Dashboard
                </h1>
                <p className="text-sm text-gray-300">ISD EXTRA AFRICA</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="text-sm text-white font-semibold">
                  {userInfo?.prenom} {userInfo?.nom}
                </p>
                <p className="text-xs text-gray-300">{userInfo?.email}</p>
              </div>
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 px-4 py-2 rounded-lg text-white hover:bg-white/10 transition"
              >
                <LogOut className="w-4 h-4" />
                Déconnexion
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Welcome Section */}
        <div className="mb-8 p-6 bg-white rounded-2xl shadow-md">
          <h2 className="text-2xl font-bold mb-2" style={{ color: '#172243' }}>
            Bienvenue, {userInfo?.prenom} ! 👋
          </h2>
          <p className="text-gray-600">
            Vous avez un accès complet à tous les modules et pays de la plateforme ISD EXTRA AFRICA.
          </p>
        </div>

        {/* Stats Cards */}
        {stats && (
          <div className="mb-8 p-6 bg-white rounded-2xl shadow-md">
            <h3 className="text-lg font-bold mb-4" style={{ color: '#172243' }}>
              📊 Statistiques Admins
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              <div className="p-4 rounded-lg" style={{ backgroundColor: '#f0f4f8' }}>
                <p className="text-sm text-gray-600">Total Admins</p>
                <p className="text-2xl font-bold" style={{ color: '#172243' }}>
                  {stats.total_admins}
                </p>
              </div>
              <div className="p-4 rounded-lg" style={{ backgroundColor: '#fff5e6' }}>
                <p className="text-sm text-gray-600">Super Admins</p>
                <p className="text-2xl font-bold" style={{ color: '#fb9c08' }}>
                  {stats.super_admins}
                </p>
              </div>
              <div className="p-4 rounded-lg" style={{ backgroundColor: '#f0f4f8' }}>
                <p className="text-sm text-gray-600">Sous-Admins</p>
                <p className="text-2xl font-bold" style={{ color: '#172243' }}>
                  {stats.sous_admins}
                </p>
              </div>
              <div className="p-4 rounded-lg" style={{ backgroundColor: '#e6f7ed' }}>
                <p className="text-sm text-gray-600">Actifs</p>
                <p className="text-2xl font-bold text-green-600">
                  {stats.admins_actifs}
                </p>
              </div>
              <div className="p-4 rounded-lg" style={{ backgroundColor: '#fee' }}>
                <p className="text-sm text-gray-600">Inactifs</p>
                <p className="text-2xl font-bold text-red-600">
                  {stats.admins_inactifs}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Action Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {cards.map((card, index) => {
            const Icon = card.icon;
            return (
              <button
                key={index}
                onClick={() => navigate(card.link)}
                className="group p-6 bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 text-left relative overflow-hidden"
              >
                {/* Background gradient on hover */}
                <div 
                  className="absolute inset-0 opacity-0 group-hover:opacity-5 transition-opacity"
                  style={{ backgroundColor: card.color }}
                />
                
                {/* Icon */}
                <div 
                  className="w-14 h-14 rounded-xl flex items-center justify-center mb-4"
                  style={{ backgroundColor: card.color + '15' }}
                >
                  <Icon className="w-7 h-7" style={{ color: card.color }} />
                </div>

                {/* Content */}
                <h3 className="text-lg font-bold mb-2" style={{ color: '#172243' }}>
                  {card.title}
                </h3>
                <p className="text-sm text-gray-600 mb-4">
                  {card.description}
                </p>

                {/* Count badge */}
                {card.count && (
                  <div 
                    className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-semibold"
                    style={{ backgroundColor: card.color + '15', color: card.color }}
                  >
                    {card.count}
                  </div>
                )}

                {/* Arrow */}
                <div className="mt-4 flex items-center gap-2 text-sm font-semibold group-hover:gap-3 transition-all" style={{ color: card.color }}>
                  Accéder
                  <span>→</span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Les 5 Modules */}
        <div className="mt-8 p-6 bg-white rounded-2xl shadow-md">
          <h3 className="text-lg font-bold mb-4" style={{ color: '#172243' }}>
            🔧 Les 5 Modules de la Plateforme
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {[
              { name: 'Extraction', icon: '🔍', admin: 'admin.extraction@isdafrik.com' },
              { name: 'Cleaning', icon: '✨', admin: 'admin.cleaning@isdafrik.com' },
              { name: 'Analytics', icon: '📊', admin: 'admin.analytics@isdafrik.com' },
              { name: 'API', icon: '🔌', admin: 'admin.api@isdafrik.com' },
              { name: 'Rapports', icon: '📄', admin: 'admin.rapports@isdafrik.com' },
            ].map((module, index) => (
              <div key={index} className="p-4 rounded-lg border-2 border-gray-100 hover:border-orange-200 transition">
                <div className="text-3xl mb-2">{module.icon}</div>
                <p className="font-semibold" style={{ color: '#172243' }}>{module.name}</p>
                <p className="text-xs text-gray-500 mt-1">{module.admin}</p>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};

export default SuperAdminDashboard;