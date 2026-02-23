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
  Chip,
  Avatar,
  LinearProgress
} from '@mui/material';
import { 
  Api, 
  ExitToApp, 
  Speed, 
  Security, 
  Code, 
  Dns, 
  Hub, 
  WifiTethering 
} from '@mui/icons-material';
import authService from '../../../services/auth.service';

// Palette EXTRA
const DEEP_NAVY = '#172243';
const EXTRA_ORANGE = '#fb9c08';

export default function APIDashboard({ userInfo }) {
  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#f4f7f9', display: 'flex', flexDirection: 'column' }}>
      {/* HEADER TECH */}
      <AppBar position="sticky" sx={{ bgcolor: DEEP_NAVY, borderBottom: `2px solid ${EXTRA_ORANGE}` }}>
        <Toolbar sx={{ justifyContent: 'space-between' }}>
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <Hub sx={{ mr: 2, fontSize: 32, color: EXTRA_ORANGE }} />
            <Typography variant="h5" sx={{ fontWeight: 900, letterSpacing: 1 }}>
              EXTRA <span style={{ color: EXTRA_ORANGE }}>API GATEWAY</span>
            </Typography>
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Chip 
              icon={<WifiTethering sx={{ color: '#4CAF50 !important' }} />}
              label="SERVER ONLINE" 
              sx={{ bgcolor: 'rgba(76, 175, 80, 0.1)', color: '#4CAF50', fontWeight: 'bold', border: '1px solid #4CAF50' }} 
            />
            <Button 
              variant="contained"
              startIcon={<ExitToApp />} 
              onClick={() => authService.logout()}
              sx={{ 
                bgcolor: EXTRA_ORANGE, 
                color: DEEP_NAVY,
                fontWeight: '800',
                '&:hover': { bgcolor: '#e58e06' }
              }}
            >
              Déconnexion
            </Button>
          </Box>
        </Toolbar>
      </AppBar>

      <Container maxWidth="xl" sx={{ mt: 5, pb: 5 }}>
        {/* BANNIÈRE D'ÉTAT SYSTÈME */}
        <Paper elevation={0} sx={{ 
          p: 4, mb: 5, borderRadius: 4, 
          background: `linear-gradient(90deg, ${DEEP_NAVY} 0%, #1c2d5a 100%)`,
          color: 'white',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderLeft: `8px solid ${EXTRA_ORANGE}`
        }}>
          <Box>
            <Typography variant="h4" sx={{ fontWeight: 900, mb: 1 }}>
              🔌 Console de Gestion <span style={{ color: EXTRA_ORANGE }}>API</span>
            </Typography>
            <Typography variant="body1" sx={{ opacity: 0.7 }}>
              Opérateur : {userInfo?.nom || 'Admin'} | Monitoring global des endpoints et quotas.
            </Typography>
          </Box>
          <Dns sx={{ fontSize: 80, opacity: 0.1, color: EXTRA_ORANGE }} />
        </Paper>

        {/* STATS RAPIDES - DESIGN FUTURISTE */}
        <Grid container spacing={3} sx={{ mb: 5 }}>
          {[
            { label: 'Endpoints Actifs', val: '42', icon: <Code />, color: EXTRA_ORANGE },
            { label: 'Requêtes / 24h', val: '15.6K', icon: <Speed />, color: '#00d2ff' },
            { label: 'Clés API', val: '127', icon: <Security />, color: '#9d50bb' },
            { label: 'Uptime Global', val: '99.8%', icon: <Dns />, color: '#4CAF50' }
          ].map((stat, i) => (
            <Grid item xs={12} sm={6} md={3} key={i}>
              <Card sx={{ 
                bgcolor: DEEP_NAVY, 
                color: 'white', 
                borderRadius: 4,
                position: 'relative',
                overflow: 'hidden',
                '&:hover': { transform: 'translateY(-5px)', boxShadow: `0 10px 20px ${DEEP_NAVY}66` }
              }}>
                <CardContent sx={{ p: 3 }}>
                  <Box sx={{ color: stat.color, mb: 1 }}>{stat.icon}</Box>
                  <Typography variant="h3" sx={{ fontWeight: 900 }}>{stat.val}</Typography>
                  <Typography variant="subtitle2" sx={{ opacity: 0.6, textTransform: 'uppercase' }}>{stat.label}</Typography>
                  {/* Petit effet de ligne décorative */}
                  <Box sx={{ position: 'absolute', bottom: 0, left: 0, width: '100%', height: '4px', bgcolor: stat.color }} />
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        <Grid container spacing={4}>
          {/* LISTE DES ENDPOINTS STYLE "TERMINAL" */}
          <Grid item xs={12} md={7}>
            <Paper sx={{ p: 4, borderRadius: 4, boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
              <Typography variant="h6" sx={{ fontWeight: 800, mb: 3, color: DEEP_NAVY }}>
                <span style={{ borderBottom: `3px solid ${EXTRA_ORANGE}` }}>TRAFFIC</span> TEMPS RÉEL
              </Typography>
              
              {[
                { method: 'GET', endpoint: '/api/v1/data/extraction', calls: '4,523', load: 75 },
                { method: 'POST', endpoint: '/api/v1/analytics/reports', calls: '3,211', load: 45 },
                { method: 'PUT', endpoint: '/api/v1/cleaning/validate', calls: '2,847', load: 30 }
              ].map((ep, idx) => (
                <Box key={idx} sx={{ 
                  mb: 2, p: 2, 
                  bgcolor: '#f8f9fa', 
                  borderRadius: 2, 
                  display: 'flex', 
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  border: '1px solid #eee'
                }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Typography sx={{ fontWeight: 'bold', color: EXTRA_ORANGE, fontFamily: 'monospace', width: 50 }}>
                      {ep.method}
                    </Typography>
                    <Typography sx={{ fontWeight: 600, color: DEEP_NAVY, fontSize: '0.9rem' }}>
                      {ep.endpoint}
                    </Typography>
                  </Box>
                  <Box sx={{ textAlign: 'right' }}>
                    <Typography variant="body2" sx={{ fontWeight: 800 }}>{ep.calls}</Typography>
                    <Typography variant="caption" color="text.secondary">appels</Typography>
                  </Box>
                </Box>
              ))}
            </Paper>
          </Grid>

          {/* MONITORING QUOTAS DESIGN */}
          <Grid item xs={12} md={5}>
            <Paper sx={{ p: 4, borderRadius: 4, bgcolor: DEEP_NAVY, color: 'white' }}>
              <Typography variant="h6" sx={{ fontWeight: 800, mb: 4 }}>
                MONITORING <span style={{ color: EXTRA_ORANGE }}>QUOTAS</span>
              </Typography>
              
              {[
                { user: 'Développeur Pro', quota: 85, color: EXTRA_ORANGE },
                { user: 'Enterprise Plan', quota: 42, color: '#4CAF50' },
                { user: 'Gouvernement', quota: 67, color: '#00d2ff' }
              ].map((u, idx) => (
                <Box key={idx} sx={{ mb: 4 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                    <Typography variant="body2" sx={{ fontWeight: 'bold' }}>{u.user}</Typography>
                    <Typography variant="body2" sx={{ color: u.color, fontWeight: 'bold' }}>{u.quota}%</Typography>
                  </Box>
                  <LinearProgress 
                    variant="determinate" 
                    value={u.quota} 
                    sx={{ 
                      height: 10, 
                      borderRadius: 5, 
                      bgcolor: 'rgba(255,255,255,0.1)',
                      '& .MuiLinearProgress-bar': { bgcolor: u.color }
                    }} 
                  />
                </Box>
              ))}
              
              <Button 
                fullWidth 
                variant="contained" 
                sx={{ mt: 2, bgcolor: 'rgba(255,255,255,0.1)', color: 'white', '&:hover': { bgcolor: 'rgba(255,255,255,0.2)' } }}
              >
                Voir tous les utilisateurs
              </Button>
            </Paper>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}