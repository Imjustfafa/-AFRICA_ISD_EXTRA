// src/pages/admin/modules/APIDashboard.jsx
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
import { Api, ExitToApp, Speed, Security, Code } from '@mui/icons-material';
import authService from '../../../services/auth.service';

export default function APIDashboard({ userInfo }) {
  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#f5f5f5' }}>
      <AppBar position="static" sx={{ bgcolor: '#f57c00' }}>
        <Toolbar>
          <Api sx={{ mr: 2, fontSize: 32 }} />
          <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: 'bold' }}>
            Dashboard API Management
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
        <Paper elevation={3} sx={{ p: 4, mb: 4, background: 'linear-gradient(135deg, #f57c00 0%, #e65100 100%)', color: 'white' }}>
          <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold' }}>
            🔌 Module Gestion API
          </Typography>
          <Typography variant="body1">
            Bienvenue {userInfo?.nom} {userInfo?.prenom} - Gérez vos endpoints et quotas
          </Typography>
        </Paper>

        <Grid container spacing={3} sx={{ mb: 4 }}>
          <Grid item xs={12} sm={6} md={3}>
            <Card sx={{ background: 'linear-gradient(135deg, #4CAF50 0%, #388E3C 100%)', color: 'white', transition: 'transform 0.2s', '&:hover': { transform: 'translateY(-5px)' } }}>
              <CardContent>
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Code sx={{ fontSize: 40 }} />
                  <Typography variant="h3" sx={{ fontWeight: 'bold' }}>42</Typography>
                </Box>
                <Typography variant="h6" sx={{ mt: 2 }}>Endpoints actifs</Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Card sx={{ background: 'linear-gradient(135deg, #2196F3 0%, #1976D2 100%)', color: 'white', transition: 'transform 0.2s', '&:hover': { transform: 'translateY(-5px)' } }}>
              <CardContent>
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Speed sx={{ fontSize: 40 }} />
                  <Typography variant="h3" sx={{ fontWeight: 'bold' }}>15.6K</Typography>
                </Box>
                <Typography variant="h6" sx={{ mt: 2 }}>Requêtes/jour</Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Card sx={{ background: 'linear-gradient(135deg, #9C27B0 0%, #7B1FA2 100%)', color: 'white', transition: 'transform 0.2s', '&:hover': { transform: 'translateY(-5px)' } }}>
              <CardContent>
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Security sx={{ fontSize: 40 }} />
                  <Typography variant="h3" sx={{ fontWeight: 'bold' }}>127</Typography>
                </Box>
                <Typography variant="h6" sx={{ mt: 2 }}>API Keys actives</Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Card sx={{ background: 'linear-gradient(135deg, #4CAF50 0%, #388E3C 100%)', color: 'white', transition: 'transform 0.2s', '&:hover': { transform: 'translateY(-5px)' } }}>
              <CardContent>
                <Typography variant="h3" sx={{ fontWeight: 'bold' }}>99.8%</Typography>
                <Typography variant="h6" sx={{ mt: 2 }}>Uptime</Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <Paper sx={{ p: 3 }}>
              <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold', color: '#f57c00' }}>
                Endpoints les plus utilisés
              </Typography>
              {[
                { endpoint: '/api/v1/data/extraction', calls: '4,523', status: 'Actif' },
                { endpoint: '/api/v1/analytics/reports', calls: '3,211', status: 'Actif' },
                { endpoint: '/api/v1/cleaning/validate', calls: '2,847', status: 'Actif' }
              ].map((ep, idx) => (
                <Box key={idx} sx={{ mb: 2, p: 2, bgcolor: '#f5f5f5', borderRadius: 1 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Typography variant="body2" sx={{ fontFamily: 'monospace' }}>{ep.endpoint}</Typography>
                    <Chip label={ep.status} size="small" color="success" />
                  </Box>
                  <Typography variant="caption" color="text.secondary">{ep.calls} appels aujourd'hui</Typography>
                </Box>
              ))}
            </Paper>
          </Grid>
          <Grid item xs={12} md={6}>
            <Paper sx={{ p: 3 }}>
              <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold', color: '#f57c00' }}>
                Quotas utilisateurs
              </Typography>
              {[
                { user: 'Développeur Pro', quota: '85%', color: '#FF9800' },
                { user: 'Enterprise Plan', quota: '42%', color: '#4CAF50' },
                { user: 'Gouvernement', quota: '67%', color: '#FF9800' }
              ].map((user, idx) => (
                <Box key={idx} sx={{ mb: 2 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                    <Typography variant="body2">{user.user}</Typography>
                    <Typography variant="body2" sx={{ fontWeight: 'bold', color: user.color }}>{user.quota}</Typography>
                  </Box>
                  <Box sx={{ height: 8, bgcolor: '#e0e0e0', borderRadius: 1, overflow: 'hidden' }}>
                    <Box sx={{ width: user.quota, height: '100%', bgcolor: user.color }} />
                  </Box>
                </Box>
              ))}
            </Paper>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}