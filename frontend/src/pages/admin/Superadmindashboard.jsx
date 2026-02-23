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
  FileText,
  Activity,
  ChevronRight,
  Lock
} from 'lucide-react';
import authService from '../../services/auth.service';
import api from '../../services/api';

const DEEP_NAVY = '#172243';
const EXTRA_ORANGE = '#fb9c08';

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

  const cards = [
    {
      title: 'Sous-Admins',
      description: 'Gérer les accès modulaires',
      icon: UserCog,
      color: EXTRA_ORANGE,
      link: '/admin/sous-admins',
      count: stats?.sous_admins || 5
    },
    {
      title: 'Utilisateurs',
      description: 'Base globale des comptes',
      icon: Users,
      color: DEEP_NAVY,
      link: '/admin/users',
      count: '1.2k'
    },
    {
      title: 'Analytics Global',
      description: 'Performances du réseau',
      icon: BarChart3,
      color: EXTRA_ORANGE,
      link: '/admin/analytics',
    },
    {
      title: 'Multi-Pays',
      description: 'Infrastructures nationales',
      icon: Globe,
      color: DEEP_NAVY,
      link: '/admin/countries',
      count: '5'
    },
    {
      title: 'Validation Gov',
      description: 'Certifications en attente',
      icon: Lock,
      color: EXTRA_ORANGE,
      link: '/admin/validation',
      count: '3'
    },
    {
      title: 'Configuration',
      description: 'Système et Sécurité',
      icon: Settings,
      color: DEEP_NAVY,
      link: '/admin/settings',
    },
  ];

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#f8fafc' }}>
      {/* NAV SUPRÊME */}
      <header className="sticky top-0 z-50 border-b-4" style={{ backgroundColor: DEEP_NAVY, borderColor: EXTRA_ORANGE }}>
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="p-2 rounded-lg bg-white/5 border border-white/10">
              <Shield className="w-8 h-8" style={{ color: EXTRA_ORANGE }} />
            </div>
            <div>
              <h1 className="text-xl font-black text-white tracking-tighter">
                EXTRA <span style={{ color: EXTRA_ORANGE }}>CORE</span>
              </h1>
              <p className="text-[10px] uppercase tracking-[0.2em] text-gray-400 font-bold">Security & Governance</p>
            </div>
          </div>
          
          <div className="flex items-center gap-6">
            <div className="hidden md:block text-right border-r border-white/10 pr-6">
              <p className="text-sm font-bold text-white uppercase tracking-tight">
                {userInfo?.prenom} {userInfo?.nom}
              </p>
              <span className="text-[10px] text-orange-400 font-mono">SUPER_ADMIN_AUTH_LEVEL_01</span>
            </div>
            <button
              onClick={() => authService.logout()}
              className="p-2 rounded-full hover:bg-white/10 transition-colors text-white"
            >
              <LogOut className="w-6 h-6" />
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-10">
        {/* WELCOME BANNER */}
        <div className="relative overflow-hidden mb-10 p-8 rounded-3xl text-white shadow-2xl" 
             style={{ background: `linear-gradient(135deg, ${DEEP_NAVY} 0%, #25335d 100%)` }}>
          <div className="relative z-10">
            <h2 className="text-3xl font-black mb-2">Statut du Système : <span className="text-green-400">Opérationnel</span></h2>
            <p className="text-blue-200 max-w-xl font-light">
              Bienvenue dans l'interface de haute sécurité. Vous pilotez l'ensemble de l'écosystème <strong>ISD EXTRA AFRICA</strong>.
            </p>
          </div>
          <Activity className="absolute right-[-20px] top-[-20px] w-64 h-64 text-white opacity-5" />
        </div>

        {/* DASHBOARD GRID */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {cards.map((card, index) => (
            <div 
              key={index}
              onClick={() => navigate(card.link)}
              className="group cursor-pointer bg-white p-1 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl hover:border-orange-200 transition-all duration-300"
            >
              <div className="p-6">
                <div className="flex justify-between items-start mb-6">
                  <div className={`p-4 rounded-2xl transition-colors duration-300`} 
                       style={{ backgroundColor: `${card.color}10` }}>
                    <card.icon className="w-8 h-8" style={{ color: card.color }} />
                  </div>
                  {card.count && (
                    <span className="text-2xl font-black tracking-tighter" style={{ color: DEEP_NAVY }}>
                      {card.count}
                    </span>
                  )}
                </div>
                <h3 className="text-lg font-extrabold mb-1" style={{ color: DEEP_NAVY }}>{card.title}</h3>
                <p className="text-xs text-gray-500 font-medium mb-4 uppercase tracking-wider">{card.description}</p>
                <div className="flex items-center text-xs font-bold group-hover:translate-x-2 transition-transform" style={{ color: EXTRA_ORANGE }}>
                  GÉRER L'UNITÉ <ChevronRight className="w-4 h-4 ml-1" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* INFRASTRUCTURE OVERVIEW */}
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-8 border-b border-gray-50 flex justify-between items-center">
            <h3 className="text-xl font-black flex items-center gap-2" style={{ color: DEEP_NAVY }}>
              <Database className="w-6 h-6 text-orange-500" />
              TOPOLOGIE DES MODULES
            </h3>
            <span className="px-4 py-1 rounded-full bg-blue-50 text-blue-700 text-[10px] font-black uppercase">5 Nodes Actifs</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-5 divide-y md:divide-y-0 md:divide-x divide-gray-100">
            {[
              { name: 'EXTRACTION', icon: '🔍', status: 'SYNCHRONISÉ' },
              { name: 'CLEANING', icon: '✨', status: 'OPTIMISÉ' },
              { name: 'ANALYTICS', icon: '📊', status: 'DYNAMIQUE' },
              { name: 'API GATEWAY', icon: '🔌', status: 'STABLE' },
              { name: 'REPORTS', icon: '📄', status: 'PRÊT' },
            ].map((module, i) => (
              <div key={i} className="p-8 hover:bg-gray-50 transition-colors text-center group">
                <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">{module.icon}</div>
                <p className="text-xs font-black mb-1" style={{ color: DEEP_NAVY }}>{module.name}</p>
                <p className="text-[9px] font-bold text-green-500 tracking-widest">{module.status}</p>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};

export default SuperAdminDashboard;