// src/pages/admin/modules/RapportsDashboard.jsx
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
  List,
  ListItem,
  ListItemText
} from '@mui/material';
import { Description, ExitToApp, Article, Visibility, Schedule } from '@mui/icons-material';
import authService from '../../../services/auth.service';

export default function RapportsDashboard({ userInfo }) {
  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#f5f5f5' }}>
      <AppBar position="static" sx={{ bgcolor: '#5e35b1' }}>
        <Toolbar>
          <Description sx={{ mr: 2, fontSize: 32 }} />
          <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: 'bold' }}>
            Dashboard Rapports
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
        <Paper elevation={3} sx={{ p: 4, mb: 4, background: 'linear-gradient(135deg, #5e35b1 0%, #4527a0 100%)', color: 'white' }}>
          <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold' }}>
            📄 Module Rapports & Veilles
          </Typography>
          <Typography variant="body1">
            Bienvenue {userInfo?.nom} {userInfo?.prenom} - Créez et publiez vos rapports
          </Typography>
        </Paper>

        <Grid container spacing={3} sx={{ mb: 4 }}>
          <Grid item xs={12} sm={6} md={3}>
            <Card sx={{ background: 'linear-gradient(135deg, #4CAF50 0%, #388E3C 100%)', color: 'white', transition: 'transform 0.2s', '&:hover': { transform: 'translateY(-5px)' } }}>
              <CardContent>
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Article sx={{ fontSize: 40 }} />
                  <Typography variant="h3" sx={{ fontWeight: 'bold' }}>156</Typography>
                </Box>
                <Typography variant="h6" sx={{ mt: 2 }}>Rapports publiés</Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Card sx={{ background: 'linear-gradient(135deg, #FF9800 0%, #F57C00 100%)', color: 'white', transition: 'transform 0.2s', '&:hover': { transform: 'translateY(-5px)' } }}>
              <CardContent>
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Schedule sx={{ fontSize: 40 }} />
                  <Typography variant="h3" sx={{ fontWeight: 'bold' }}>12</Typography>
                </Box>
                <Typography variant="h6" sx={{ mt: 2 }}>En rédaction</Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Card sx={{ background: 'linear-gradient(135deg, #2196F3 0%, #1976D2 100%)', color: 'white', transition: 'transform 0.2s', '&:hover': { transform: 'translateY(-5px)' } }}>
              <CardContent>
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Visibility sx={{ fontSize: 40 }} />
                  <Typography variant="h3" sx={{ fontWeight: 'bold' }}>45K</Typography>
                </Box>
                <Typography variant="h6" sx={{ mt: 2 }}>Vues totales</Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Card sx={{ background: 'linear-gradient(135deg, #9C27B0 0%, #7B1FA2 100%)', color: 'white', transition: 'transform 0.2s', '&:hover': { transform: 'translateY(-5px)' } }}>
              <CardContent>
                <Typography variant="h3" sx={{ fontWeight: 'bold' }}>23</Typography>
                <Typography variant="h6" sx={{ mt: 2 }}>Veilles actives</Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        <Grid container spacing={3}>
          <Grid item xs={12} md={8}>
            <Paper sx={{ p: 3 }}>
              <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold', color: '#5e35b1' }}>
                Rapports récents
              </Typography>
              <List>
                {[
                  { title: 'Analyse économique Q1 2026 - Afrique de l\'Ouest', date: 'Il y a 2 jours', views: '2,341', status: 'Publié' },
                  { title: 'Étude démographique Togo 2026', date: 'Il y a 5 jours', views: '1,876', status: 'Publié' },
                  { title: 'Veille technologique - IA en Afrique', date: 'Il y a 1 semaine', views: '3,521', status: 'Publié' }
                ].map((report, idx) => (
                  <ListItem key={idx} sx={{ borderBottom: '1px solid #eee', py: 2 }}>
                    <ListItemText
                      primary={
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <Typography variant="body1" sx={{ fontWeight: 'bold' }}>{report.title}</Typography>
                          <Chip label={report.status} size="small" color="success" />
                        </Box>
                      }
                      secondary={
                        <Box sx={{ mt: 1 }}>
                          <Typography variant="caption" color="text.secondary">
                            {report.date} • {report.views} vues
                          </Typography>
                        </Box>
                      }
                    />
                  </ListItem>
                ))}
              </List>
            </Paper>
          </Grid>
          <Grid item xs={12} md={4}>
            <Paper sx={{ p: 3, mb: 3 }}>
              <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold', color: '#5e35b1' }}>
                Templates disponibles
              </Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                {['Rapport économique', 'Étude démographique', 'Veille sectorielle', 'Analyse statistique'].map((template, idx) => (
                  <Chip key={idx} label={template} variant="outlined" color="primary" />
                ))}
              </Box>
            </Paper>
            <Paper sx={{ p: 3 }}>
              <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold', color: '#5e35b1' }}>
                Veilles programmées
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                23 veilles économiques actives
              </Typography>
              <Button variant="contained" fullWidth sx={{ bgcolor: '#5e35b1' }}>
                Gérer les veilles
              </Button>
            </Paper>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}