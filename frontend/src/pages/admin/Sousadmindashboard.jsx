// src/pages/admin/SousAdminDashboard.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Shield, 
  LogOut,
  Database,
  Settings,
  BarChart3,
  FileText,
  AlertCircle
} from 'lucide-react';
import authService from '../../services/auth.service';

const SousAdminDashboard = ({ userInfo }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    authService.logout();
  };

  // Configuration par module
  const moduleConfig = {
    extraction: {
      title: 'Data Extraction',
      icon: '🔍',
      color: '#fb9c08',
      description: 'Gestion de l\'extraction automatique de données',
      sections: [
        { name: 'Sources de données', link: '/admin/extraction/sources', icon: Database },
        { name: 'Tâches d\'extraction', link: '/admin/extraction/taches', icon: Settings },
        { name: 'Monitoring', link: '/admin/extraction/monitoring', icon: BarChart3 },
        { name: 'Logs', link: '/admin/extraction/logs', icon: FileText },
      ]
    },
    cleaning: {
      title: 'Data Cleaning & Enrichment',
      icon: '✨',
      color: '#172243',
      description: 'Nettoyage et enrichissement des données',
      sections: [
        { name: 'Règles de nettoyage', link: '/admin/cleaning/regles', icon: Settings },
        { name: 'Validation données', link: '/admin/cleaning/validation', icon: Database },
        { name: 'Enrichissement', link: '/admin/cleaning/enrichissement', icon: BarChart3 },
        { name: 'Métriques qualité', link: '/admin/cleaning/qualite', icon: FileText },
      ]
    },
    analytics: {
      title: 'Data Analytics & Dashboards',
      icon: '📊',
      color: '#fb9c08',
      description: 'Gestion des tableaux de bord et analytics',
      sections: [
        { name: 'Dashboards', link: '/admin/analytics/dashboards', icon: BarChart3 },
        { name: 'Configuration KPI', link: '/admin/analytics/kpi', icon: Settings },
        { name: 'Alertes', link: '/admin/analytics/alertes', icon: AlertCircle },
        { name: 'Exports', link: '/admin/analytics/exports', icon: FileText },
      ]
    },
    api: {
      title: 'Data API',
      icon: '🔌',
      color: '#172243',
      description: 'Gestion de l\'API et des accès développeurs',
      sections: [
        { name: 'Endpoints', link: '/admin/api/endpoints', icon: Database },
        { name: 'Clés API', link: '/admin/api/keys', icon: Settings },
        { name: 'Quotas & Monitoring', link: '/admin/api/quotas', icon: BarChart3 },
        { name: 'Logs API', link: '/admin/api/logs', icon: FileText },
      ]
    },
    rapports: {
      title: 'Rapports Stratégiques & Veille',
      icon: '📄',
      color: '#fb9c08',
      description: 'Création et gestion des rapports économiques',
      sections: [
        { name: 'Bibliothèque rapports', link: '/admin/rapports/bibliotheque', icon: FileText },
        { name: 'Création rapports', link: '/admin/rapports/creation', icon: Settings },
        { name: 'Veille économique', link: '/admin/rapports/veille', icon: BarChart3 },
        { name: 'Abonnements', link: '/admin/rapports/abonnements', icon: Database },
      ]
    },
  };

  const module = userInfo?.module_assigne;
  const config = moduleConfig[module] || moduleConfig.extraction;

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#f5f7fa' }}>
      {/* Header */}
      <header className="shadow-md" style={{ backgroundColor: config.color }}>
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="text-4xl">{config.icon}</div>
              <div>
                <h1 className="text-2xl font-bold text-white">
                  {config.title}
                </h1>
                <p className="text-sm text-gray-200">Sous-Admin • ISD EXTRA AFRICA</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="text-sm text-white font-semibold">
                  {userInfo?.prenom} {userInfo?.nom}
                </p>
                <p className="text-xs text-gray-200">{userInfo?.email}</p>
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
          <h2 className="text-2xl font-bold mb-2" style={{ color: config.color }}>
            Bienvenue, {userInfo?.prenom} ! 👋
          </h2>
          <p className="text-gray-600 mb-4">
            {config.description}
          </p>
          
          {/* Pays autorisés */}
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-sm font-semibold text-gray-700">Pays couverts:</span>
            {userInfo?.pays_autorises?.map((pays) => (
              <span 
                key={pays} 
                className="px-3 py-1 rounded-full text-sm font-semibold"
                style={{ backgroundColor: config.color + '15', color: config.color }}
              >
                {pays}
              </span>
            ))}
          </div>
        </div>

        {/* Sections du module */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {config.sections.map((section, index) => {
            const Icon = section.icon;
            return (
              <button
                key={index}
                onClick={() => navigate(section.link)}
                className="group p-6 bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 text-left relative overflow-hidden"
              >
                {/* Background gradient on hover */}
                <div 
                  className="absolute inset-0 opacity-0 group-hover:opacity-5 transition-opacity"
                  style={{ backgroundColor: config.color }}
                />
                
                {/* Icon */}
                <div 
                  className="w-14 h-14 rounded-xl flex items-center justify-center mb-4"
                  style={{ backgroundColor: config.color + '15' }}
                >
                  <Icon className="w-7 h-7" style={{ color: config.color }} />
                </div>

                {/* Content */}
                <h3 className="text-lg font-bold mb-2" style={{ color: '#172243' }}>
                  {section.name}
                </h3>

                {/* Arrow */}
                <div className="mt-4 flex items-center gap-2 text-sm font-semibold group-hover:gap-3 transition-all" style={{ color: config.color }}>
                  Accéder
                  <span>→</span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Permissions */}
        <div className="mt-8 p-6 bg-white rounded-2xl shadow-md">
          <h3 className="text-lg font-bold mb-4" style={{ color: '#172243' }}>
            🔑 Vos Permissions
          </h3>
          <div className="flex flex-wrap gap-2">
            {userInfo?.permissions?.map((perm, index) => (
              <span 
                key={index}
                className="px-3 py-1 rounded-lg text-sm font-medium bg-gray-100 text-gray-700"
              >
                {perm}
              </span>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};

export default SousAdminDashboard;