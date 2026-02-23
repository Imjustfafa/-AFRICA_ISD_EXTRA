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
  Avatar,
  Divider,
  Chip
} from '@mui/material';
import { 
  Analytics, 
  ExitToApp, 
  TrendingUp, 
  Assessment, 
  Notifications, 
  QueryStats, 
  ArrowUpward 
} from '@mui/icons-material';
import authService from '../../../services/auth.service';

// Couleurs EXTRA
const DEEP_NAVY = '#172243';
const EXTRA_ORANGE = '#fb9c08';

export default function AnalyticsDashboard({ userInfo }) {
  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#f0f2f5', display: 'flex', flexDirection: 'column' }}>
      {/* BARRE DE NAVIGATION LUXE */}
      <AppBar position="sticky" sx={{ bgcolor: DEEP_NAVY, boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }}>
        <Toolbar sx={{ justifyContent: 'space-between' }}>
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <Box sx={{ 
              bgcolor: EXTRA_ORANGE, 
              p: 1, 
              borderRadius: 2, 
              display: 'flex', 
              mr: 2,
              boxShadow: `0 0 15px ${EXTRA_ORANGE}66`
            }}>
              <Analytics sx={{ color: DEEP_NAVY, fontSize: 28 }} />
            </Box>
            <Typography variant="h5" sx={{ fontWeight: 800, letterSpacing: 1, color: '#fff' }}>
              EXTRA <span style={{ color: EXTRA_ORANGE }}>ANALYTICS</span>
            </Typography>
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Avatar sx={{ bgcolor: EXTRA_ORANGE, color: DEEP_NAVY, fontWeight: 'bold' }}>
                {userInfo?.nom?.charAt(0) || 'A'}
              </Avatar>
              <Box sx={{ display: { xs: 'none', sm: 'block' } }}>
                <Typography variant="subtitle2" sx={{ color: '#fff', lineHeight: 1 }}>{userInfo?.nom || 'Administrateur'}</Typography>
                <Typography variant="caption" sx={{ color: EXTRA_ORANGE }}>Sous-Admin Analytics</Typography>
              </Box>
            </Box>
            <Button 
              variant="outlined"
              startIcon={<ExitToApp />} 
              onClick={() => authService.logout()}
              sx={{ 
                color: EXTRA_ORANGE, 
                borderColor: EXTRA_ORANGE,
                fontWeight: 'bold',
                '&:hover': { bgcolor: EXTRA_ORANGE, color: DEEP_NAVY, borderColor: EXTRA_ORANGE }
              }}
            >
              Quitter
            </Button>
          </Box>
        </Toolbar>
      </AppBar>

      <Container maxWidth="xl" sx={{ mt: 5, pb: 5 }}>
        {/* HEADER DYNAMIQUE */}
        <Paper elevation={0} sx={{ 
          p: 5, 
          mb: 5, 
          borderRadius: 4,
          background: `linear-gradient(135deg, ${DEEP_NAVY} 0%, #2a3a6d 100%)`, 
          color: 'white',
          position: 'relative',
          overflow: 'hidden',
          boxShadow: '0 10px 30px rgba(23, 34, 67, 0.3)'
        }}>
          <Box sx={{ position: 'relative', zIndex: 2 }}>
            <Typography variant="h3" sx={{ fontWeight: 900, mb: 1 }}>
              Intelligence <span style={{ color: EXTRA_ORANGE }}>Data</span>
            </Typography>
            <Typography variant="h6" sx={{ opacity: 0.8, fontWeight: 300 }}>
              Bienvenue dans votre centre de commande, {userInfo?.prenom}. Vos indicateurs sont au vert.
            </Typography>
          </Box>
          <QueryStats sx={{ 
            position: 'absolute', 
            right: -20, 
            bottom: -20, 
            fontSize: 200, 
            color: 'rgba(251, 156, 8, 0.1)',
            transform: 'rotate(-15deg)'
          }} />
        </Paper>

        {/* CARTES KPI HAUT DE GAMME */}
        <Grid container spacing={4} sx={{ mb: 5 }}>
          {[
            { label: 'Dashboards', val: '18', icon: <Assessment />, color: '#4CAF50', growth: '+2%' },
            { label: 'KPI Configurés', val: '34', icon: <TrendingUp />, color: EXTRA_ORANGE, growth: '+12%' },
            { label: 'Alertes Système', val: '07', icon: <Notifications />, color: '#f44336', growth: '-5%' }
          ].map((item, i) => (
            <Grid item xs={12} md={4} key={i}>
              <Card sx={{ 
                borderRadius: 4, 
                boxShadow: '0 4px 20px rgba(0,0,0,0.05)',
                border: '1px solid rgba(0,0,0,0.05)',
                transition: 'all 0.3s ease',
                '&:hover': { transform: 'scale(1.02)', boxShadow: '0 12px 30px rgba(0,0,0,0.1)' }
              }}>
                <CardContent sx={{ p: 4 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                    <Box sx={{ bgcolor: `${item.color}15`, p: 1.5, borderRadius: 3, color: item.color }}>
                      {item.icon}
                    </Box>
                    <Chip 
                      label={item.growth} 
                      size="small" 
                      sx={{ bgcolor: `${item.color}15`, color: item.color, fontWeight: 'bold' }} 
                    />
                  </Box>
                  <Typography variant="h3" sx={{ fontWeight: 800, color: DEEP_NAVY }}>{item.val}</Typography>
                  <Typography variant="subtitle1" sx={{ color: 'text.secondary', fontWeight: 500 }}>{item.label}</Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        <Grid container spacing={4}>
          {/* ZONE GRAPHIQUE PRINCIPALE */}
          <Grid item xs={12} lg={8}>
            <Paper sx={{ 
              p: 4, 
              height: 500, 
              borderRadius: 4, 
              display: 'flex', 
              flexDirection: 'column',
              justifyContent: 'center', 
              alignItems: 'center',
              border: '2px dashed #ddd',
              bgcolor: '#fff'
            }}>
              <Box sx={{ textAlign: 'center' }}>
                <Box sx={{ position: 'relative', display: 'inline-flex', mb: 3 }}>
                   <Analytics sx={{ fontSize: 80, color: `${DEEP_NAVY}20` }} />
                </Box>
                <Typography variant="h5" sx={{ fontWeight: 'bold', color: DEEP_NAVY, mb: 1 }}>
                  Visualisation Flux de Données
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Connexion au moteur de rendu graphique en cours...
                </Typography>
              </Box>
            </Paper>
          </Grid>

          {/* KPI LATÉRAUX DESIGN */}
          <Grid item xs={12} lg={4}>
            <Paper sx={{ p: 4, borderRadius: 4, height: '100%', bgcolor: '#fff', boxShadow: '0 4px 20px rgba(0,0,0,0.05)' }}>
              <Typography variant="h6" sx={{ fontWeight: 800, mb: 4, color: DEEP_NAVY, display: 'flex', alignItems: 'center' }}>
                PERFORMANCES <span style={{ color: EXTRA_ORANGE, marginLeft: '8px' }}>LIVE</span>
              </Typography>
              
              {[
                { name: 'Taux de croissance', value: '+12.5%', color: '#4CAF50', desc: 'Progression mensuelle' },
                { name: 'Utilisateurs actifs', value: '2,847', color: DEEP_NAVY, desc: 'Session en cours' },
                { name: 'Conversion API', value: '3.2%', color: EXTRA_ORANGE, desc: 'Requêtes validées' }
              ].map((kpi, idx) => (
                <Box key={idx} sx={{ 
                  mb: 3, 
                  p: 3, 
                  borderRadius: 3, 
                  bgcolor: '#f8f9fa',
                  transition: '0.2s',
                  '&:hover': { bgcolor: '#fff', boxShadow: '0 5px 15px rgba(0,0,0,0.05)' }
                }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <Box>
                      <Typography variant="caption" sx={{ color: 'text.secondary', textTransform: 'uppercase', fontWeight: 'bold' }}>
                        {kpi.name}
                      </Typography>
                      <Typography variant="h4" sx={{ fontWeight: 900, color: kpi.color, my: 0.5 }}>
                        {kpi.value}
                      </Typography>
                      <Typography variant="caption" sx={{ display: 'flex', alignItems: 'center', color: '#4CAF50' }}>
                        <ArrowUpward sx={{ fontSize: 14, mr: 0.5 }} /> {kpi.desc}
                      </Typography>
                    </Box>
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