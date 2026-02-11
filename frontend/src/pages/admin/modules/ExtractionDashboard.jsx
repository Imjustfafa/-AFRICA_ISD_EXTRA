// src/pages/admin/modules/ExtractionDashboard.jsx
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
  ListItemText,
  LinearProgress
} from '@mui/material';
import { CloudDownload, ExitToApp, Storage, Speed, CheckCircle, Error } from '@mui/icons-material';
import authService from '../../../services/auth.service';

export default function ExtractionDashboard({ userInfo }) {
  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#f5f5f5' }}>
      <AppBar position="static" sx={{ bgcolor: '#00796b' }}>
        <Toolbar>
          <CloudDownload sx={{ mr: 2, fontSize: 32 }} />
          <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: 'bold' }}>
            Dashboard Extraction
          </Typography>
          <Chip label={userInfo?.nom || 'Admin'} color="secondary" sx={{ mr: 2 }} />
          <Button 
            color="inherit" 
            startIcon={<ExitToApp />} 
            onClick={() => authService.logout()}
            sx={{ 
              bgcolor: 'rgba(255,255,255,0.1)',
              '&:hover': { bgcolor: 'rgba(255,255,255,0.2)' }
            }}
          >
            Déconnexion
          </Button>
        </Toolbar>
      </AppBar>

      <Container maxWidth="xl" sx={{ mt: 4, pb: 4 }}>
        <Paper elevation={3} sx={{ p: 4, mb: 4, background: 'linear-gradient(135deg, #00796b 0%, #004d40 100%)', color: 'white' }}>
          <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold' }}>
            🔍 Module d'Extraction de Données
          </Typography>
          <Typography variant="body1">
            Bienvenue {userInfo?.nom} {userInfo?.prenom} - Gérez vos sources et extractions
          </Typography>
        </Paper>

        <Grid container spacing={3} sx={{ mb: 4 }}>
          <Grid item xs={12} sm={6} md={3}>
            <Card sx={{ height: '100%', background: 'linear-gradient(135deg, #4CAF50 0%, #388E3C 100%)', color: 'white', transition: 'transform 0.2s', '&:hover': { transform: 'translateY(-5px)' } }}>
              <CardContent>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Storage sx={{ fontSize: 40 }} />
                  <Typography variant="h3" sx={{ fontWeight: 'bold' }}>12</Typography>
                </Box>
                <Typography variant="h6" sx={{ mt: 2 }}>Sources actives</Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Card sx={{ height: '100%', background: 'linear-gradient(135deg, #FF9800 0%, #F57C00 100%)', color: 'white', transition: 'transform 0.2s', '&:hover': { transform: 'translateY(-5px)' } }}>
              <CardContent>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Speed sx={{ fontSize: 40 }} />
                  <Typography variant="h3" sx={{ fontWeight: 'bold' }}>3</Typography>
                </Box>
                <Typography variant="h6" sx={{ mt: 2 }}>En cours</Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Card sx={{ height: '100%', background: 'linear-gradient(135deg, #2196F3 0%, #1976D2 100%)', color: 'white', transition: 'transform 0.2s', '&:hover': { transform: 'translateY(-5px)' } }}>
              <CardContent>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <CheckCircle sx={{ fontSize: 40 }} />
                  <Typography variant="h3" sx={{ fontWeight: 'bold' }}>47</Typography>
                </Box>
                <Typography variant="h6" sx={{ mt: 2 }}>Réussies (24h)</Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Card sx={{ height: '100%', background: 'linear-gradient(135deg, #f44336 0%, #d32f2f 100%)', color: 'white', transition: 'transform 0.2s', '&:hover': { transform: 'translateY(-5px)' } }}>
              <CardContent>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Error sx={{ fontSize: 40 }} />
                  <Typography variant="h3" sx={{ fontWeight: 'bold' }}>2</Typography>
                </Box>
                <Typography variant="h6" sx={{ mt: 2 }}>Échecs (24h)</Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        <Grid container spacing={3}>
          <Grid item xs={12} md={8}>
            <Paper sx={{ p: 3 }}>
              <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold', color: '#00796b' }}>
                Extractions récentes
              </Typography>
              <List>
                {[
                  { name: 'Données économiques Togo', status: 'Terminé', progress: 100 },
                  { name: 'Statistiques démographiques Bénin', status: 'En cours', progress: 65 },
                  { name: 'Indicateurs financiers Burkina Faso', status: 'En cours', progress: 32 }
                ].map((item, idx) => (
                  <ListItem key={idx} sx={{ borderBottom: '1px solid #eee' }}>
                    <ListItemText 
                      primary={item.name} 
                      secondary={
                        <Box sx={{ mt: 1 }}>
                          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                            <Typography variant="caption">{item.status}</Typography>
                            <Typography variant="caption">{item.progress}%</Typography>
                          </Box>
                          <LinearProgress variant="determinate" value={item.progress} />
                        </Box>
                      }
                    />
                  </ListItem>
                ))}
              </List>
            </Paper>
          </Grid>
          <Grid item xs={12} md={4}>
            <Paper sx={{ p: 3 }}>
              <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold', color: '#00796b' }}>
                🔐 Vos permissions
              </Typography>
              <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mt: 2 }}>
                {userInfo?.permissions?.slice(0, 6).map((perm, idx) => (
                  <Chip key={idx} label={perm} size="small" color="primary" variant="outlined" />
                ))}
                {userInfo?.permissions?.length > 6 && (
                  <Chip label={`+${userInfo.permissions.length - 6} plus`} size="small" />
                )}
              </Box>
            </Paper>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}