// src/pages/admin/AdminDashboard.jsx
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Container,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Alert,
  CircularProgress,
  Box,
  Chip
} from "@mui/material";
import { ExitToApp, Shield } from "@mui/icons-material";
import api from "../../services/api";
import authService from "../../services/auth.service";

export default function AdminDashboard({ userInfo }) {
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      setError("");
      
      console.log("📤 Récupération des utilisateurs...");
      const response = await api.get("/admin/users");
      
      console.log("✅ Utilisateurs récupérés:", response.data);
      setUsers(response.data);
    } catch (err) {
      console.error("❌ Erreur récupération users:", err);
      setError(err.response?.data?.detail || "Erreur lors de la récupération des utilisateurs");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    console.log("🚪 Déconnexion admin...");
    authService.logout();
  };

  const handleDeleteUser = async (userId) => {
    if (!window.confirm("Voulez-vous vraiment supprimer cet utilisateur ?")) {
      return;
    }

    try {
      console.log(`🗑️ Suppression utilisateur ${userId}...`);
      await api.delete(`/admin/users/${userId}`);
      
      console.log("✅ Utilisateur supprimé");
      // Rafraîchir la liste
      fetchUsers();
    } catch (err) {
      console.error("❌ Erreur suppression:", err);
      alert(err.response?.data?.detail || "Erreur lors de la suppression");
    }
  };

  return (
    <div>
      {/* Barre de navigation */}
      <AppBar position="static" sx={{ bgcolor: "#fb9c08" }}>
        <Toolbar>
          <Shield sx={{ mr: 2 }} />
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            Tableau de bord Admin
          </Typography>
          
          {/* Infos admin connecté */}
          {userInfo && (
            <Box sx={{ display: "flex", alignItems: "center", mr: 2 }}>
              <Chip 
                label={userInfo.niveau_admin === "super_admin" ? "Super Admin" : "Sous-Admin"}
                color="secondary"
                size="small"
                sx={{ mr: 1 }}
              />
              <Typography variant="body2" sx={{ mr: 2 }}>
                {userInfo.email}
              </Typography>
            </Box>
          )}
          
          <Button 
            color="inherit" 
            startIcon={<ExitToApp />}
            onClick={handleLogout}
          >
            Déconnexion
          </Button>
        </Toolbar>
      </AppBar>

      {/* Contenu principal */}
      <Container sx={{ marginTop: 4 }}>
        <Paper elevation={3} sx={{ padding: 3 }}>
          <Typography variant="h5" gutterBottom>
            Liste des utilisateurs
          </Typography>

          {/* Affichage des erreurs */}
          {error && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {error}
            </Alert>
          )}

          {/* État de chargement */}
          {loading ? (
            <Box sx={{ display: "flex", justifyContent: "center", py: 4 }}>
              <CircularProgress sx={{ color: "#fb9c08" }} />
            </Box>
          ) : users.length === 0 ? (
            <Alert severity="info">
              Aucun utilisateur trouvé
            </Alert>
          ) : (
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell><strong>ID</strong></TableCell>
                  <TableCell><strong>Nom</strong></TableCell>
                  <TableCell><strong>Email</strong></TableCell>
                  <TableCell><strong>Type</strong></TableCell>
                  <TableCell><strong>Actions</strong></TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {users.map((u) => (
                  <TableRow key={u.id}>
                    <TableCell>{u.id}</TableCell>
                    <TableCell>{u.nom || "N/A"}</TableCell>
                    <TableCell>{u.email}</TableCell>
                    <TableCell>
                      <Chip 
                        label={u.type_utilisateur || u.role?.nom || "Utilisateur"}
                        size="small"
                        color="primary"
                        variant="outlined"
                      />
                    </TableCell>
                    <TableCell>
                      <Button 
                        variant="contained" 
                        color="primary" 
                        size="small"
                        sx={{ mr: 1 }}
                        onClick={() => navigate(`/admin/users/${u.id}/edit`)}
                      >
                        Modifier
                      </Button>
                      <Button 
                        variant="outlined" 
                        color="error" 
                        size="small"
                        onClick={() => handleDeleteUser(u.id)}
                      >
                        Supprimer
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </Paper>
      </Container>
    </div>
  );
}