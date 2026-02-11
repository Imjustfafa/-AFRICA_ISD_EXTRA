// src/pages/admin/modules/AnalyticsDashboard.jsx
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
  Chip
} from '@mui/material';
import { Analytics, ExitToApp, TrendingUp, Assessment, Notifications } from '@mui/icons-material';
import authService from '../../../services/auth.service';

export default function AnalyticsDashboard({ userInfo }) {
  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#f5f5f5' }}>
      <AppBar position="static" sx={{ bgcolor: '#1976d2' }}>
        <Toolbar>
          <Analytics sx={{ mr: 2, fontSize: 32 }} />
          <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: 'bold' }}>
            Dashboard Analytics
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
        <Paper elevation={3} sx={{ p: 4, mb: 4, background: 'linear-gradient(135deg, #1976d2 0%, #1565c0 100%)', color: 'white' }}>
          <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold' }}>
            📊 Module Analytics & KPI
          </Typography>
          <Typography variant="body1">
            Bienvenue {userInfo?.nom} {userInfo?.prenom} - Analysez vos données en temps réel
          </Typography>
        </Paper>

        <Grid container spacing={3} sx={{ mb: 4 }}>
          <Grid item xs={12} sm={6} md={4}>
            <Card sx={{ background: 'linear-gradient(135deg, #4CAF50 0%, #388E3C 100%)', color: 'white', transition: 'transform 0.2s', '&:hover': { transform: 'translateY(-5px)' } }}>
              <CardContent>
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Assessment sx={{ fontSize: 40 }} />
                  <Typography variant="h3" sx={{ fontWeight: 'bold' }}>18</Typography>
                </Box>
                <Typography variant="h6" sx={{ mt: 2 }}>Dashboards actifs</Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={4}>
            <Card sx={{ background: 'linear-gradient(135deg, #FF9800 0%, #F57C00 100%)', color: 'white', transition: 'transform 0.2s', '&:hover': { transform: 'translateY(-5px)' } }}>
              <CardContent>
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <TrendingUp sx={{ fontSize: 40 }} />
                  <Typography variant="h3" sx={{ fontWeight: 'bold' }}>34</Typography>
                </Box>
                <Typography variant="h6" sx={{ mt: 2 }}>KPI configurés</Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={4}>
            <Card sx={{ background: 'linear-gradient(135deg, #f44336 0%, #d32f2f 100%)', color: 'white', transition: 'transform 0.2s', '&:hover': { transform: 'translateY(-5px)' } }}>
              <CardContent>
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Notifications sx={{ fontSize: 40 }} />
                  <Typography variant="h3" sx={{ fontWeight: 'bold' }}>7</Typography>
                </Box>
                <Typography variant="h6" sx={{ mt: 2 }}>Alertes actives</Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        <Grid container spacing={3}>
          <Grid item xs={12} md={8}>
            <Paper sx={{ p: 3, height: 400, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(135deg, #e3f2fd 0%, #bbdefb 100%)' }}>
              <Typography variant="h6" color="text.secondary">
                📈 Graphiques d'analyse en temps réel
              </Typography>
            </Paper>
          </Grid>
          <Grid item xs={12} md={4}>
            <Paper sx={{ p: 3 }}>
              <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold', color: '#1976d2' }}>
                KPI du jour
              </Typography>
              {[
                { name: 'Taux de croissance', value: '+12.5%', color: '#4CAF50' },
                { name: 'Utilisateurs actifs', value: '2,847', color: '#2196F3' },
                { name: 'Taux de conversion', value: '3.2%', color: '#FF9800' }
              ].map((kpi, idx) => (
                <Box key={idx} sx={{ mb: 2, p: 2, borderLeft: `4px solid ${kpi.color}`, bgcolor: '#f5f5f5' }}>
                  <Typography variant="body2" color="text.secondary">{kpi.name}</Typography>
                  <Typography variant="h5" sx={{ fontWeight: 'bold', color: kpi.color }}>{kpi.value}</Typography>
                </Box>
              ))}
            </Paper>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}