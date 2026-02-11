// src/App.jsx
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import NavBar from "./components/NavBar";
import Footer from "./components/Footer";

// Pages publiques
import HomePage from "./pages/home.jsx";
import FeaturesPage from "./pages/front.jsx";

// Pages d'authentification
import SelectUserType from "./pages/auth/SelectUserType.jsx";
import Login from "./pages/auth/Login.jsx";
import ForgotPassword from "./pages/auth/ForgotPassword.jsx";
import VerifyEmail from "./pages/auth/VerifyEmail.jsx";

// Pages admin
import AdminLogin from "./pages/admin/AdminLogin.jsx";
import SuperAdminDashboard from "./pages/admin/Superadmindashboard.jsx";

// ✅ NOUVEAUX DASHBOARDS PAR MODULE
import ExtractionDashboard from "./pages/admin/modules/ExtractionDashboard.jsx";
import CleaningDashboard from "./pages/admin/modules/CleaningDashboard.jsx";
import AnalyticsDashboard from "./pages/admin/modules/AnalyticsDashboard.jsx";
import APIDashboard from "./pages/admin/modules/APIDashboard.jsx";
import RapportsDashboard from "./pages/admin/modules/RapportsDashboard.jsx";

// Composant de protection
import ProtectedRoute from "./components/Protectedroute.jsx";

// Pages d'inscription
import RegisterLambda from "./pages/auth/register/RegisterLambda.jsx";
import RegisterEntreprise from "./pages/auth/register/RegisterEntreprise.jsx";
import RegisterGouvernement from "./pages/auth/register/RegisterGouvernement.jsx";
import RegisterDeveloppeur from "./pages/auth/register/RegisterDeveloppeur.jsx";
import RegisterAnalyste from "./pages/auth/register/RegisterAnalyste.jsx";

// Pages utilisateur
import Settings from "./pages/user/Settings.jsx";

import "./App.css";

function App() {
  return (
    <Router>
      <div className="layout">
        <NavBar />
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

            {/* ============================================ */}
            {/* AUTHENTIFICATION ADMIN */}
            {/* ============================================ */}
            <Route path="/admin/login" element={<AdminLogin />} />

            {/* ============================================ */}
            {/* DASHBOARD SUPER ADMIN */}
            {/* ============================================ */}
            <Route 
              path="/admin/dashboard" 
              element={
                <ProtectedRoute requiredUserType="admin" requiredLevel="super_admin">
                  <SuperAdminDashboard />
                </ProtectedRoute>
              } 
            />

            {/* ============================================ */}
            {/* DASHBOARDS SOUS-ADMINS PAR MODULE */}
            {/* ============================================ */}
            
            {/* Dashboard Extraction */}
            <Route 
              path="/admin/extraction/dashboard" 
              element={
                <ProtectedRoute requiredUserType="admin" requiredModule="extraction">
                  <ExtractionDashboard />
                </ProtectedRoute>
              } 
            />

            {/* Dashboard Cleaning */}
            <Route 
              path="/admin/cleaning/dashboard" 
              element={
                <ProtectedRoute requiredUserType="admin" requiredModule="cleaning">
                  <CleaningDashboard />
                </ProtectedRoute>
              } 
            />

            {/* Dashboard Analytics */}
            <Route 
              path="/admin/analytics/dashboard" 
              element={
                <ProtectedRoute requiredUserType="admin" requiredModule="analytics">
                  <AnalyticsDashboard />
                </ProtectedRoute>
              } 
            />

            {/* Dashboard API */}
            <Route 
              path="/admin/api/dashboard" 
              element={
                <ProtectedRoute requiredUserType="admin" requiredModule="api">
                  <APIDashboard />
                </ProtectedRoute>
              } 
            />

            {/* Dashboard Rapports */}
            <Route 
              path="/admin/rapports/dashboard" 
              element={
                <ProtectedRoute requiredUserType="admin" requiredModule="rapports">
                  <RapportsDashboard />
                </ProtectedRoute>
              } 
            />

            {/* ============================================ */}
            {/* INSCRIPTIONS */}
            {/* ============================================ */}
            <Route path="/register/lambda" element={<RegisterLambda />} />
            <Route path="/register/entreprise" element={<RegisterEntreprise />} />
            <Route path="/register/gouvernement" element={<RegisterGouvernement />} />
            <Route path="/register/developpeur" element={<RegisterDeveloppeur />} />
            <Route path="/register/analyste" element={<RegisterAnalyste />} />

            {/* ============================================ */}
            {/* PAGES UTILISATEUR PROTÉGÉES */}
            {/* ============================================ */}
            <Route 
              path="/settings" 
              element={
                <ProtectedRoute>
                  <Settings />
                </ProtectedRoute>
              } 
            />
          </Routes>
        </div>
        <Footer />
      </div>
    </Router>
  );
}

export default App;