// src/pages/admin/modules/CleaningDashboard.jsx
import React from 'react';
import {
  Container,
  Paper,
  Typography,
  Box,
  Grid,
  Card,
  CardContent,
  AppBar,
  Toolbar,
  Button,
  Chip,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow
} from '@mui/material';
import { CleaningServices, ExitToApp, Brightness1 } from '@mui/icons-material';
import authService from '../../../services/auth.service';

export default function CleaningDashboard({ userInfo }) {
  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#f5f5f5' }}>
      <AppBar position="static" sx={{ bgcolor: '#c62828' }}>
        <Toolbar>
          <CleaningServices sx={{ mr: 2, fontSize: 32 }} />
          <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: 'bold' }}>
            Dashboard Nettoyage de Données
          </Typography>
          <Chip label={userInfo?.nom || 'Admin'} color="secondary" sx={{ mr: 2 }} />
          <Button 
            color="inherit" 
            startIcon={<ExitToApp />} 
            onClick={() => authService.logout()}
            sx={{ bgcolor: 'rgba(255,255,255,0.1)', '&:hover': { bgcolor: 'rgba(255,255,255,0.2)' } }}
          >
            Déconnexion
          </Button>
        </Toolbar>
      </AppBar>

      <Container maxWidth="xl" sx={{ mt: 4, pb: 4 }}>
        <Paper elevation={3} sx={{ p: 4, mb: 4, background: 'linear-gradient(135deg, #c62828 0%, #b71c1c 100%)', color: 'white' }}>
          <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold' }}>
            ✨ Module de Nettoyage de Données
          </Typography>
          <Typography variant="body1">
            Bienvenue {userInfo?.nom} {userInfo?.prenom} - Garantissez la qualité de vos données
          </Typography>
        </Paper>

        <Grid container spacing={3} sx={{ mb: 4 }}>
          <Grid item xs={12} sm={6} md={3}>
            <Card sx={{ background: 'linear-gradient(135deg, #4CAF50 0%, #388E3C 100%)', color: 'white', transition: 'transform 0.2s', '&:hover': { transform: 'translateY(-5px)' } }}>
              <CardContent>
                <Typography variant="h3" sx={{ fontWeight: 'bold' }}>523</Typography>
                <Typography variant="h6" sx={{ mt: 1 }}>Données nettoyées</Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Card sx={{ background: 'linear-gradient(135deg, #FF9800 0%, #F57C00 100%)', color: 'white', transition: 'transform 0.2s', '&:hover': { transform: 'translateY(-5px)' } }}>
              <CardContent>
                <Typography variant="h3" sx={{ fontWeight: 'bold' }}>15</Typography>
                <Typography variant="h6" sx={{ mt: 1 }}>En validation</Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Card sx={{ background: 'linear-gradient(135deg, #2196F3 0%, #1976D2 100%)', color: 'white', transition: 'transform 0.2s', '&:hover': { transform: 'translateY(-5px)' } }}>
              <CardContent>
                <Typography variant="h3" sx={{ fontWeight: 'bold' }}>98%</Typography>
                <Typography variant="h6" sx={{ mt: 1 }}>Taux de qualité</Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Card sx={{ background: 'linear-gradient(135deg, #9C27B0 0%, #7B1FA2 100%)', color: 'white', transition: 'transform 0.2s', '&:hover': { transform: 'translateY(-5px)' } }}>
              <CardContent>
                <Typography variant="h3" sx={{ fontWeight: 'bold' }}>8</Typography>
                <Typography variant="h6" sx={{ mt: 1 }}>Règles actives</Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        <Paper sx={{ p: 3 }}>
          <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold', color: '#c62828' }}>
            Règles de nettoyage récentes
          </Typography>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell><strong>Règle</strong></TableCell>
                <TableCell><strong>Type</strong></TableCell>
                <TableCell><strong>Statut</strong></TableCell>
                <TableCell><strong>Appliquée</strong></TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {[
                { name: 'Suppression doublons', type: 'Déduplication', status: 'Actif', applied: '2,453 fois' },
                { name: 'Normalisation adresses', type: 'Normalisation', status: 'Actif', applied: '1,876 fois' },
                { name: 'Validation emails', type: 'Validation', status: 'Actif', applied: '3,201 fois' }
              ].map((rule, idx) => (
                <TableRow key={idx}>
                  <TableCell>{rule.name}</TableCell>
                  <TableCell><Chip label={rule.type} size="small" /></TableCell>
                  <TableCell>
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <Brightness1 sx={{ fontSize: 10, color: '#4CAF50', mr: 1 }} />
                      {rule.status}
                    </Box>
                  </TableCell>
                  <TableCell>{rule.applied}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Paper>
      </Container>
    </Box>
  );
}