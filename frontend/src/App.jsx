// src/App.jsx
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import NavBar from "./components/NavBar";
import Footer from "./components/Footer";
import HomePage from "./pages/Home";
import FeaturesPage from "./pages/front";
import TasksPage from "./pages/taches";
import ExtractPage from "./pages/Source";
import ContactPage from "./pages/Dashboard";
import LoginPage from "./pages/login";
import RegisterPage from "./pages/register";
import "./App.css";

function App() {
  return (
    <Router>
      <div className="layout">
        <NavBar />
        <div className="content">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/features" element={<FeaturesPage />} />
            <Route path="/tasks" element={<TasksPage />} />
            <Route path="/extract" element={<ExtractPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
          </Routes>
        </div>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
