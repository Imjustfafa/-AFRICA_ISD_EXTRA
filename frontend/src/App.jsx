// src/App.jsx
import React from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import NavBar from "./components/NavBar";
import Header from "./components/Header"; 
import Footer from "./components/Footer";

// ============================================
// DASHBOARD LAYOUT
// ============================================
import DashboardLayout from './layouts/DashboardLayout.jsx';

// ============================================
// DASHBOARD LAMBDA
// ============================================
import LambdaHome from './pages/dashboard/lambda/LambdaHome.jsx';
import LambdaData from './pages/dashboard/lambda/LambdaData.jsx';
import LambdaAnalytics from './pages/dashboard/lambda/LambdaAnalytics.jsx';
import LambdaReports from './pages/dashboard/lambda/LambdaReports.jsx';
import LambdaSettings from './pages/dashboard/lambda/LambdaSettings.jsx';

// ============================================
// DASHBOARD ENTREPRISE
// ============================================
import EntrepriseHome from './pages/dashboard/entreprise/EntrepriseHome.jsx';
import EntrepriseExtraction from './pages/dashboard/entreprise/Extraction.jsx';
import EntrepriseCleaning from './pages/dashboard/entreprise/Cleaning.jsx';
import EntrepriseAnalytics from './pages/dashboard/entreprise/Analytics.jsx';
import EntrepriseAPI from './pages/dashboard/entreprise/API.jsx';
import EntrepriseReports from './pages/dashboard/entreprise/Reports.jsx';
import EntrepriseTeam from './pages/dashboard/entreprise/Team.jsx';
import EntrepriseSettings from './pages/dashboard/entreprise/Settings.jsx';

// ============================================
// DASHBOARD GOUVERNEMENT
// ============================================
import GouvernementHome from './pages/dashboard/gouvernement/GouvernementHome.jsx';
import GouvernementExtraction from './pages/dashboard/gouvernement/Extraction.jsx';
import GouvernementCleaning from './pages/dashboard/gouvernement/Cleaning.jsx';
import GouvernementAnalytics from './pages/dashboard/gouvernement/Analytics.jsx';
import GouvernementAPI from './pages/dashboard/gouvernement/API.jsx';
import GouvernementReports from './pages/dashboard/gouvernement/Reports.jsx';
import GouvernementSettings from './pages/dashboard/gouvernement/Settings.jsx';

// ============================================
// DASHBOARD DÉVELOPPEUR
// ============================================
import DeveloppeurHome from './pages/dashboard/developpeur/DeveloppeurHome.jsx';
import DeveloppeurAPI from './pages/dashboard/developpeur/API.jsx';
import DeveloppeurDocs from './pages/dashboard/developpeur/Documentation.jsx';
import DeveloppeurKeys from './pages/dashboard/developpeur/APIKeys.jsx';
import DeveloppeurSettings from './pages/dashboard/developpeur/Settings.jsx';

// ============================================
// DASHBOARD ANALYSTE
// ============================================
import AnalysteHome from './pages/dashboard/analyste/AnalysteHome.jsx';
import AnalysteData from './pages/dashboard/analyste/Data.jsx';
import AnalysteAnalytics from './pages/dashboard/analyste/Analytics.jsx';
import AnalysteReports from './pages/dashboard/analyste/Reports.jsx';
import AnalysteLibrary from './pages/dashboard/analyste/Library.jsx';
import AnalysteSettings from './pages/dashboard/analyste/Settings.jsx';

// ============================================
// PAGES PUBLIQUES
// ============================================
import HomePage from "./pages/home.jsx";
import FeaturesPage from "./pages/front.jsx";

// ============================================
// AUTHENTIFICATION
// ============================================
import SelectUserType from "./pages/auth/SelectUserType.jsx";
import Login from "./pages/auth/Login.jsx";
import ForgotPassword from "./pages/auth/ForgotPassword.jsx";
import VerifyEmail from "./pages/auth/VerifyEmail.jsx";
import VerifyResetCode from './pages/auth/VerifyResetCode.jsx';
import ResetPassword from './pages/auth/ResetPassword.jsx';
import VerifyTwoFactor from "./pages/auth/VerifyTwoFactor.jsx";

// ============================================
// INSCRIPTIONS
// ============================================
import RegisterLambda from "./pages/auth/register/RegisterLambda.jsx";
import RegisterEntreprise from "./pages/auth/register/RegisterEntreprise.jsx";
import RegisterGouvernement from "./pages/auth/register/RegisterGouvernement.jsx";
import RegisterDeveloppeur from "./pages/auth/register/RegisterDeveloppeur.jsx";
import RegisterAnalyste from "./pages/auth/register/RegisterAnalyste.jsx";

// ============================================
// ADMIN
// ============================================
import AdminLogin from "./pages/admin/AdminLogin.jsx";
import SuperAdminDashboard from "./pages/admin/Superadmindashboard.jsx";
import ExtractionDashboard from "./pages/admin/modules/ExtractionDashboard.jsx";
import CleaningDashboard from "./pages/admin/modules/CleaningDashboard.jsx";
import AnalyticsDashboard from "./pages/admin/modules/AnalyticsDashboard.jsx";
import APIDashboard from "./pages/admin/modules/APIDashboard.jsx";
import RapportsDashboard from "./pages/admin/modules/RapportsDashboard.jsx";

// ============================================
// PROTECTION
// ============================================
import ProtectedRoute from "./components/Protectedroute.jsx";

import "./App.css";

// ============================================
// COMPOSANT POUR GÉRER L'AFFICHAGE DU HEADER
// ============================================
function ConditionalHeader() {
  const location = useLocation();
  
  // Pages publiques (avec Header ISD)
  const publicPages = [
    '/',
    '/features',
    '/select-user-type',
    '/login',
    '/forgot-password',
    '/verify-email',
    '/verify-reset-code',
    '/reset-password',
    '/verify-2fa',
    '/register/lambda',
    '/register/entreprise',
    '/register/gouvernement',
    '/register/developpeur',
    '/register/analyste'
  ];
  
  // Pages admin (pas de header public)
  const adminPages = [
    '/admin/login',
    '/admin/dashboard',
    '/admin/extraction',
    '/admin/cleaning',
    '/admin/analytics',
    '/admin/api',
    '/admin/rapports'
  ];

  // Pages dashboard utilisateurs (pas de header public - géré par DashboardLayout)
  const dashboardPages = [
    '/dashboard/lambda',
    '/dashboard/entreprise',
    '/dashboard/gouvernement',
    '/dashboard/developpeur',
    '/dashboard/analyste'
  ];
  
  // Si page admin ou dashboard → pas de header public
  if (
    adminPages.some(path => location.pathname.startsWith(path)) ||
    dashboardPages.some(path => location.pathname.startsWith(path))
  ) {
    return null;
  }
  
  // Si page publique → afficher Header
  if (publicPages.some(path => location.pathname === path)) {
    return <Header />;
  }
  
  // Par défaut, afficher NavBar
  return <NavBar />;
}

// ============================================
// COMPOSANT POUR GÉRER L'AFFICHAGE DU FOOTER
// ============================================
function ConditionalFooter() {
  const location = useLocation();
  
  // Pas de footer sur les pages dashboard et admin
  const noFooterPages = [
    '/dashboard',
    '/admin'
  ];
  
  if (noFooterPages.some(path => location.pathname.startsWith(path))) {
    return null;
  }
  
  return <Footer />;
}

function App() {
  return (
    <Router>
      <div className="layout">
        {/* Header conditionnel */}
        <ConditionalHeader />
        
        <div className="content">
          <Routes>
            {/* ============================================ */}
            {/* ROUTES PUBLIQUES */}
            {/* ============================================ */}
            <Route path="/" element={<HomePage />} />
            <Route path="/features" element={<FeaturesPage />} />

            {/* ============================================ */}
            {/* AUTHENTIFICATION */}
            {/* ============================================ */}
            <Route path="/select-user-type" element={<SelectUserType />} />
            <Route path="/login" element={<Login />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/verify-email" element={<VerifyEmail />} />
            <Route path="/verify-reset-code" element={<VerifyResetCode />} />
            <Route path="/reset-password" element={<ResetPassword />} />
            <Route path="/verify-2fa" element={<VerifyTwoFactor />} />

            {/* ============================================ */}
            {/* INSCRIPTIONS */}
            {/* ============================================ */}
            <Route path="/register/lambda" element={<RegisterLambda />} />
            <Route path="/register/entreprise" element={<RegisterEntreprise />} />
            <Route path="/register/gouvernement" element={<RegisterGouvernement />} />
            <Route path="/register/developpeur" element={<RegisterDeveloppeur />} />
            <Route path="/register/analyste" element={<RegisterAnalyste />} />

            {/* ============================================ */}
            {/* DASHBOARDS UTILISATEURS (PROTÉGÉS) */}
            {/* ============================================ */}
            
            {/* Dashboard Lambda */}
            <Route 
              path="/dashboard/lambda" 
              element={
                <ProtectedRoute requiredUserType="lambda">
                  <DashboardLayout />
                </ProtectedRoute>
              }
            >
              <Route index element={<LambdaHome />} />
              <Route path="data" element={<LambdaData />} />
              <Route path="analytics" element={<LambdaAnalytics />} />
              <Route path="reports" element={<LambdaReports />} />
              <Route path="settings" element={<LambdaSettings />} />
            </Route>

            {/* Dashboard Entreprise */}
            <Route 
              path="/dashboard/entreprise" 
              element={
                <ProtectedRoute requiredUserType="entreprise">
                  <DashboardLayout />
                </ProtectedRoute>
              }
            >
              <Route index element={<EntrepriseHome />} />
              <Route path="extraction" element={<EntrepriseExtraction />} />
              <Route path="cleaning" element={<EntrepriseCleaning />} />
              <Route path="analytics" element={<EntrepriseAnalytics />} />
              <Route path="api" element={<EntrepriseAPI />} />
              <Route path="reports" element={<EntrepriseReports />} />
              <Route path="team" element={<EntrepriseTeam />} />
              <Route path="settings" element={<EntrepriseSettings />} />
            </Route>

            {/* Dashboard Gouvernement */}
            <Route 
              path="/dashboard/gouvernement" 
              element={
                <ProtectedRoute requiredUserType="gouvernement">
                  <DashboardLayout />
                </ProtectedRoute>
              }
            >
              <Route index element={<GouvernementHome />} />
              <Route path="extraction" element={<GouvernementExtraction />} />
              <Route path="cleaning" element={<GouvernementCleaning />} />
              <Route path="analytics" element={<GouvernementAnalytics />} />
              <Route path="api" element={<GouvernementAPI />} />
              <Route path="reports" element={<GouvernementReports />} />
              <Route path="settings" element={<GouvernementSettings />} />
            </Route>

            {/* Dashboard Développeur */}
            <Route 
              path="/dashboard/developpeur" 
              element={
                <ProtectedRoute requiredUserType="developpeur">
                  <DashboardLayout />
                </ProtectedRoute>
              }
            >
              <Route index element={<DeveloppeurHome />} />
              <Route path="api" element={<DeveloppeurAPI />} />
              <Route path="documentation" element={<DeveloppeurDocs />} />
              <Route path="keys" element={<DeveloppeurKeys />} />
              <Route path="settings" element={<DeveloppeurSettings />} />
            </Route>

            {/* Dashboard Analyste */}
            <Route 
              path="/dashboard/analyste" 
              element={
                <ProtectedRoute requiredUserType="analyste">
                  <DashboardLayout />
                </ProtectedRoute>
              }
            >
              <Route index element={<AnalysteHome />} />
              <Route path="data" element={<AnalysteData />} />
              <Route path="analytics" element={<AnalysteAnalytics />} />
              <Route path="reports" element={<AnalysteReports />} />
              <Route path="library" element={<AnalysteLibrary />} />
              <Route path="settings" element={<AnalysteSettings />} />
            </Route>

            {/* ============================================ */}
            {/* ADMIN - AUTHENTIFICATION */}
            {/* ============================================ */}
            <Route path="/admin/login" element={<AdminLogin />} />

            {/* ============================================ */}
            {/* ADMIN - DASHBOARDS */}
            {/* ============================================ */}
            
            {/* Super Admin */}
            <Route 
              path="/admin/dashboard" 
              element={
                <ProtectedRoute requiredUserType="admin" requiredLevel="super_admin">
                  <SuperAdminDashboard />
                </ProtectedRoute>
              } 
            />

            {/* Sous-admins par module */}
            <Route 
              path="/admin/extraction/dashboard" 
              element={
                <ProtectedRoute requiredUserType="admin" requiredModule="extraction">
                  <ExtractionDashboard />
                </ProtectedRoute>
              } 
            />

            <Route 
              path="/admin/cleaning/dashboard" 
              element={
                <ProtectedRoute requiredUserType="admin" requiredModule="cleaning">
                  <CleaningDashboard />
                </ProtectedRoute>
              } 
            />

            <Route 
              path="/admin/analytics/dashboard" 
              element={
                <ProtectedRoute requiredUserType="admin" requiredModule="analytics">
                  <AnalyticsDashboard />
                </ProtectedRoute>
              } 
            />

            <Route 
              path="/admin/api/dashboard" 
              element={
                <ProtectedRoute requiredUserType="admin" requiredModule="api">
                  <APIDashboard />
                </ProtectedRoute>
              } 
            />

            <Route 
              path="/admin/rapports/dashboard" 
              element={
                <ProtectedRoute requiredUserType="admin" requiredModule="rapports">
                  <RapportsDashboard />
                </ProtectedRoute>
              } 
            />
          </Routes>
        </div>
        
        {/* Footer conditionnel */}
        <ConditionalFooter />
      </div>
    </Router>
  );
}

export default App;
