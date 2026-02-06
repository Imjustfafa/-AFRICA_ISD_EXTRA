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
import AdminLogin from "./pages/admin/AdminLogin.jsx";

// Pages d'inscription
import RegisterLambda from "./pages/auth/register/RegisterLambda.jsx";
import RegisterEntreprise from "./pages/auth/register/RegisterEntreprise.jsx";
import RegisterGouvernement from "./pages/auth/register/RegisterGouvernement.jsx";
import RegisterDeveloppeur from "./pages/auth/register/RegisterDeveloppeur.jsx";
import RegisterAnalyste from "./pages/auth/register/RegisterAnalyste.jsx";

import "./App.css";

function App() {
  return (
    <Router>
      <div className="layout">
        <NavBar />
        <div className="content">
          <Routes>
            {/* Routes publiques */}
            <Route path="/" element={<HomePage />} />
            <Route path="/features" element={<FeaturesPage />} />

            {/* Authentification */}
            <Route path="/select-user-type" element={<SelectUserType />} />
            <Route path="/login" element={<Login />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/admin/login" element={<AdminLogin />} />

            {/* Inscriptions */}
            <Route path="/register/lambda" element={<RegisterLambda />} />
            <Route path="/register/entreprise" element={<RegisterEntreprise />} />
            <Route path="/register/gouvernement" element={<RegisterGouvernement />} />
            <Route path="/register/developpeur" element={<RegisterDeveloppeur />} />
            <Route path="/register/analyste" element={<RegisterAnalyste />} />
          </Routes>
        </div>
        <Footer />
      </div>
    </Router>
  );
}

export default App;