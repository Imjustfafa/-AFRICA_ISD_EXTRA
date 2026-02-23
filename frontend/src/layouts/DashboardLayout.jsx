// src/layouts/DashboardLayout.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate, Outlet, useLocation } from 'react-router-dom';
import {
  Menu,
  X,
  Home,
  Database,
  BarChart3,
  FileText,
  Settings,
  LogOut,
  User,
  ChevronDown,
  Bell,
  Search,
} from 'lucide-react';
import authService from '../services/auth.service';

const DashboardLayout = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [user, setUser] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [profileDropdown, setProfileDropdown] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadUser();
  }, []);

  const loadUser = async () => {
    try {
      const userData = await authService.getCurrentUser();
      setUser(userData);
    } catch (error) {
      console.error('Erreur chargement utilisateur:', error);
      navigate('/login');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    authService.logout();
    navigate('/login');
  };

  if (loading) {
    return (
      <div style={{
        height: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #172243 0%, #1a2951 100%)',
      }}>
        <div style={{ textAlign: 'center', color: 'white' }}>
          <div style={{
            width: '50px',
            height: '50px',
            border: '4px solid rgba(251, 156, 8, 0.2)',
            borderTop: '4px solid #fb9c08',
            borderRadius: '50%',
            margin: '0 auto 1rem',
            animation: 'spin 1s linear infinite',
          }} />
          <p>Chargement...</p>
        </div>
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      {/* Sidebar */}
      <Sidebar
        open={sidebarOpen}
        userType={user?.type}
        currentPath={location.pathname}
        onNavigate={navigate}
      />

      {/* Main Content */}
      <div style={{
        ...styles.mainContent,
        marginLeft: sidebarOpen ? '280px' : '0',
      }}>
        {/* Header */}
        <Header
          user={user}
          sidebarOpen={sidebarOpen}
          onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
          profileDropdown={profileDropdown}
          onToggleProfile={() => setProfileDropdown(!profileDropdown)}
          onLogout={handleLogout}
        />

        {/* Content Area */}
        <div style={styles.content}>
          <Outlet context={{ user }} />
        </div>
      </div>
    </div>
  );
};

// ============================================
// SIDEBAR COMPONENT
// ============================================

const Sidebar = ({ open, userType, currentPath, onNavigate }) => {
  const menuItems = getMenuItems(userType);

  return (
    <div style={{
      ...styles.sidebar,
      transform: open ? 'translateX(0)' : 'translateX(-100%)',
    }}>
      {/* Logo */}
      <div style={styles.sidebarHeader}>
        <div style={styles.logo}>
          <div style={styles.logoIcon}>ISD</div>
          <div>
            <div style={styles.logoTitle}>EXTRA AFRICA</div>
            <div style={styles.logoSubtitle}>Data Platform</div>
          </div>
        </div>
      </div>

      {/* User Type Badge */}
      <div style={styles.userTypeBadge}>
        <div style={styles.badgeIcon}>
          {getUserTypeIcon(userType)}
        </div>
        <div>
          <div style={styles.badgeTitle}>{getUserTypeLabel(userType)}</div>
          <div style={styles.badgeSubtitle}>Compte {userType}</div>
        </div>
      </div>

      {/* Menu Items */}
      <nav style={styles.nav}>
        {menuItems.map((item, index) => (
          <div key={index}>
            {item.divider && <div style={styles.divider} />}
            {item.label && <div style={styles.sectionLabel}>{item.label}</div>}
            {item.path && (
              <button
                onClick={() => onNavigate(item.path)}
                style={{
                  ...styles.menuItem,
                  ...(currentPath === item.path ? styles.menuItemActive : {}),
                }}
                onMouseEnter={(e) => {
                  if (currentPath !== item.path) {
                    e.currentTarget.style.background = 'rgba(251, 156, 8, 0.1)';
                  }
                }}
                onMouseLeave={(e) => {
                  if (currentPath !== item.path) {
                    e.currentTarget.style.background = 'transparent';
                  }
                }}
              >
                <item.icon size={20} />
                <span>{item.name}</span>
                {item.badge && (
                  <span style={styles.badge}>{item.badge}</span>
                )}
              </button>
            )}
          </div>
        ))}
      </nav>

      {/* Footer */}
      <div style={styles.sidebarFooter}>
        <div style={styles.footerText}>Version 1.0.0</div>
        <div style={styles.footerText}>© 2026 ISD AFRIK</div>
      </div>
    </div>
  );
};

// ============================================
// HEADER COMPONENT
// ============================================

const Header = ({
  user,
  sidebarOpen,
  onToggleSidebar,
  profileDropdown,
  onToggleProfile,
  onLogout,
}) => {
  return (
    <header style={styles.header}>
      {/* Left Section */}
      <div style={styles.headerLeft}>
        <button
          onClick={onToggleSidebar}
          style={styles.menuButton}
          onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(251, 156, 8, 0.1)'}
          onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
        >
          {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Search Bar */}
        <div style={styles.searchContainer}>
          <Search size={20} style={styles.searchIcon} />
          <input
            type="text"
            placeholder="Rechercher..."
            style={styles.searchInput}
          />
        </div>
      </div>

      {/* Right Section */}
      <div style={styles.headerRight}>
        {/* Notifications */}
        <button
          style={styles.iconButton}
          onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(251, 156, 8, 0.1)'}
          onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
        >
          <Bell size={20} />
          <span style={styles.notificationBadge}>3</span>
        </button>

        {/* Profile Dropdown */}
        <div style={{ position: 'relative' }}>
          <button
            onClick={onToggleProfile}
            style={styles.profileButton}
            onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(251, 156, 8, 0.1)'}
            onMouseLeave={(e) => e.currentTarget.style.background = profileDropdown ? 'rgba(251, 156, 8, 0.1)' : 'transparent'}
          >
            <div style={styles.avatar}>
              {getUserInitials(user)}
            </div>
            <div style={styles.profileInfo}>
              <div style={styles.profileName}>{getUserName(user)}</div>
              <div style={styles.profileRole}>{getUserTypeLabel(user?.type)}</div>
            </div>
            <ChevronDown size={16} />
          </button>

          {/* Dropdown Menu */}
          {profileDropdown && (
            <div style={styles.dropdown}>
              <button
                onClick={() => {
                  onToggleProfile();
                  // Navigate to profile
                }}
                style={styles.dropdownItem}
                onMouseEnter={(e) => e.currentTarget.style.background = '#f3f4f6'}
                onMouseLeave={(e) => e.currentTarget.style.background = 'white'}
              >
                <User size={16} />
                <span>Mon profil</span>
              </button>
              <button
                onClick={() => {
                  onToggleProfile();
                  // Navigate to settings
                }}
                style={styles.dropdownItem}
                onMouseEnter={(e) => e.currentTarget.style.background = '#f3f4f6'}
                onMouseLeave={(e) => e.currentTarget.style.background = 'white'}
              >
                <Settings size={16} />
                <span>Paramètres</span>
              </button>
              <div style={styles.dropdownDivider} />
              <button
                onClick={onLogout}
                style={{...styles.dropdownItem, color: '#dc2626'}}
                onMouseEnter={(e) => e.currentTarget.style.background = '#fee2e2'}
                onMouseLeave={(e) => e.currentTarget.style.background = 'white'}
              >
                <LogOut size={16} />
                <span>Déconnexion</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

// ============================================
// HELPER FUNCTIONS
// ============================================

const getMenuItems = (userType) => {
  const commonItems = [
    { path: `/dashboard/${userType}`, name: 'Accueil', icon: Home },
  ];

  const typeSpecificItems = {
    lambda: [
      { label: 'DONNÉES' },
      { path: '/dashboard/lambda/data', name: 'Consulter les données', icon: Database },
      { path: '/dashboard/lambda/analytics', name: 'Tableaux de bord', icon: BarChart3 },
      { path: '/dashboard/lambda/reports', name: 'Rapports', icon: FileText },
      { divider: true },
      { label: 'COMPTE' },
      { path: '/dashboard/lambda/settings', name: 'Paramètres', icon: Settings },
    ],
    entreprise: [
      { label: 'MODULES' },
      { path: '/dashboard/entreprise/extraction', name: 'Extraction', icon: Database, badge: 'Pro' },
      { path: '/dashboard/entreprise/cleaning', name: 'Nettoyage', icon: Database },
      { path: '/dashboard/entreprise/analytics', name: 'Analytics', icon: BarChart3 },
      { path: '/dashboard/entreprise/api', name: 'API', icon: Database },
      { path: '/dashboard/entreprise/reports', name: 'Rapports', icon: FileText },
      { divider: true },
      { label: 'GESTION' },
      { path: '/dashboard/entreprise/team', name: 'Équipe', icon: User },
      { path: '/dashboard/entreprise/settings', name: 'Paramètres', icon: Settings },
    ],
    // ... autres types
  };

  return [...commonItems, ...(typeSpecificItems[userType] || [])];
};

const getUserTypeIcon = (type) => {
  const icons = {
    lambda: '👤',
    entreprise: '🏢',
    gouvernement: '🏛️',
    developpeur: '💻',
    analyste: '📊',
  };
  return icons[type] || '👤';
};

const getUserTypeLabel = (type) => {
  const labels = {
    lambda: 'Utilisateur Standard',
    entreprise: 'Entreprise',
    gouvernement: 'Gouvernement',
    developpeur: 'Développeur',
    analyste: 'Analyste',
  };
  return labels[type] || 'Utilisateur';
};

const getUserInitials = (user) => {
  if (!user) return '?';
  if (user.prenom && user.nom) {
    return `${user.prenom[0]}${user.nom[0]}`.toUpperCase();
  }
  if (user.email) {
    return user.email[0].toUpperCase();
  }
  return '?';
};

const getUserName = (user) => {
  if (!user) return 'Utilisateur';
  if (user.prenom && user.nom) {
    return `${user.prenom} ${user.nom}`;
  }
  if (user.nom_entreprise) {
    return user.nom_entreprise;
  }
  return user.email || 'Utilisateur';
};

// ============================================
// STYLES
// ============================================

const styles = {
  container: {
    display: 'flex',
    minHeight: '100vh',
    background: '#f9fafb',
  },
  
  // SIDEBAR
  sidebar: {
    position: 'fixed',
    left: 0,
    top: 0,
    bottom: 0,
    width: '280px',
    background: 'linear-gradient(180deg, #172243 0%, #1a2951 100%)',
    color: 'white',
    transition: 'transform 0.3s ease',
    zIndex: 1000,
    display: 'flex',
    flexDirection: 'column',
    overflowY: 'auto',
  },
  sidebarHeader: {
    padding: '1.5rem',
    borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
  },
  logo: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
  },
  logoIcon: {
    width: '40px',
    height: '40px',
    background: 'linear-gradient(135deg, #fb9c08, #fd8c00)',
    borderRadius: '0.5rem',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: 'bold',
    fontSize: '0.875rem',
  },
  logoTitle: {
    fontSize: '0.875rem',
    fontWeight: 'bold',
    color: '#fb9c08',
  },
  logoSubtitle: {
    fontSize: '0.75rem',
    color: 'rgba(255, 255, 255, 0.6)',
  },
  userTypeBadge: {
    margin: '1rem',
    padding: '1rem',
    background: 'rgba(251, 156, 8, 0.1)',
    borderRadius: '0.75rem',
    border: '1px solid rgba(251, 156, 8, 0.3)',
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
  },
  badgeIcon: {
    fontSize: '1.5rem',
  },
  badgeTitle: {
    fontSize: '0.875rem',
    fontWeight: '600',
  },
  badgeSubtitle: {
    fontSize: '0.75rem',
    color: 'rgba(255, 255, 255, 0.6)',
  },
  nav: {
    flex: 1,
    padding: '1rem 0',
  },
  sectionLabel: {
    padding: '0.5rem 1.5rem',
    fontSize: '0.75rem',
    fontWeight: '600',
    color: 'rgba(255, 255, 255, 0.5)',
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
  },
  menuItem: {
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    padding: '0.75rem 1.5rem',
    background: 'transparent',
    border: 'none',
    color: 'white',
    cursor: 'pointer',
    transition: 'all 0.2s',
    fontSize: '0.875rem',
    textAlign: 'left',
  },
  menuItemActive: {
    background: 'rgba(251, 156, 8, 0.2)',
    borderLeft: '3px solid #fb9c08',
    paddingLeft: 'calc(1.5rem - 3px)',
  },
  badge: {
    marginLeft: 'auto',
    padding: '0.125rem 0.5rem',
    background: '#fb9c08',
    borderRadius: '0.375rem',
    fontSize: '0.75rem',
    fontWeight: '600',
  },
  divider: {
    height: '1px',
    background: 'rgba(255, 255, 255, 0.1)',
    margin: '0.5rem 1.5rem',
  },
  sidebarFooter: {
    padding: '1rem 1.5rem',
    borderTop: '1px solid rgba(255, 255, 255, 0.1)',
    textAlign: 'center',
  },
  footerText: {
    fontSize: '0.75rem',
    color: 'rgba(255, 255, 255, 0.5)',
    marginBottom: '0.25rem',
  },

  // MAIN CONTENT
  mainContent: {
    flex: 1,
    transition: 'margin-left 0.3s ease',
  },

  // HEADER
  header: {
    height: '70px',
    background: 'white',
    borderBottom: '1px solid #e5e7eb',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '0 2rem',
    position: 'sticky',
    top: 0,
    zIndex: 100,
  },
  headerLeft: {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
  },
  menuButton: {
    width: '40px',
    height: '40px',
    background: 'transparent',
    border: 'none',
    borderRadius: '0.5rem',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: '#172243',
    transition: 'all 0.2s',
  },
  searchContainer: {
    position: 'relative',
    width: '300px',
  },
  searchIcon: {
    position: 'absolute',
    left: '1rem',
    top: '50%',
    transform: 'translateY(-50%)',
    color: '#9ca3af',
  },
  searchInput: {
    width: '100%',
    padding: '0.625rem 1rem 0.625rem 3rem',
    border: '2px solid #e5e7eb',
    borderRadius: '0.5rem',
    fontSize: '0.875rem',
    outline: 'none',
    transition: 'all 0.2s',
  },
  headerRight: {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
  },
  iconButton: {
    position: 'relative',
    width: '40px',
    height: '40px',
    background: 'transparent',
    border: 'none',
    borderRadius: '0.5rem',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: '#172243',
    transition: 'all 0.2s',
  },
  notificationBadge: {
    position: 'absolute',
    top: '5px',
    right: '5px',
    width: '18px',
    height: '18px',
    background: '#dc2626',
    color: 'white',
    borderRadius: '50%',
    fontSize: '0.75rem',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: '600',
  },
  profileButton: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    padding: '0.5rem',
    background: 'transparent',
    border: 'none',
    borderRadius: '0.5rem',
    cursor: 'pointer',
    transition: 'all 0.2s',
  },
  avatar: {
    width: '40px',
    height: '40px',
    background: 'linear-gradient(135deg, #fb9c08, #fd8c00)',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: 'white',
    fontWeight: '600',
    fontSize: '0.875rem',
  },
  profileInfo: {
    textAlign: 'left',
  },
  profileName: {
    fontSize: '0.875rem',
    fontWeight: '600',
    color: '#172243',
  },
  profileRole: {
    fontSize: '0.75rem',
    color: '#6b7280',
  },
  dropdown: {
    position: 'absolute',
    top: 'calc(100% + 0.5rem)',
    right: 0,
    background: 'white',
    borderRadius: '0.75rem',
    boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)',
    minWidth: '200px',
    padding: '0.5rem',
    zIndex: 1000,
  },
  dropdownItem: {
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    padding: '0.75rem 1rem',
    background: 'white',
    border: 'none',
    borderRadius: '0.5rem',
    cursor: 'pointer',
    fontSize: '0.875rem',
    color: '#172243',
    textAlign: 'left',
    transition: 'all 0.2s',
  },
  dropdownDivider: {
    height: '1px',
    background: '#e5e7eb',
    margin: '0.5rem 0',
  },

  // CONTENT
  content: {
    padding: '2rem',
  },
};

export default DashboardLayout;
