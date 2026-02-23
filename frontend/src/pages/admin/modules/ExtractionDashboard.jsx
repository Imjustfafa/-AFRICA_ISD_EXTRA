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
  LinearProgress,
  Avatar
} from '@mui/material';
import { 
  CloudDownload, 
  ExitToApp, 
  Storage, 
  Speed, 
  CheckCircle, 
  Error, 
  Lan, 
  Sync, 
  VpnKey 
} from '@mui/icons-material';
import authService from '../../../services/auth.service';

const DEEP_NAVY = '#172243';
const EXTRA_ORANGE = '#fb9c08';

export default function ExtractionDashboard({ userInfo }) {
  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#f0f4f8', pb: 6 }}>
      {/* NAVBAR STYLE "CORE" */}
      <AppBar position="sticky" sx={{ bgcolor: DEEP_NAVY, boxShadow: '0 2px 15px rgba(0,0,0,0.2)' }}>
        <Toolbar>
          <Lan sx={{ mr: 2, fontSize: 30, color: EXTRA_ORANGE }} />
          <Typography variant="h5" sx={{ flexGrow: 1, fontWeight: 900, letterSpacing: 0.5 }}>
            EXTRA <span style={{ color: EXTRA_ORANGE }}>ENGINE</span>
          </Typography>
          
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
            <Box sx={{ textAlign: 'right', display: { xs: 'none', sm: 'block' } }}>
              <Typography variant="caption" sx={{ color: EXTRA_ORANGE, display: 'block', fontWeight: 'bold' }}>EXTRACTION NODE 01</Typography>
              <Typography variant="body2" sx={{ color: '#fff' }}>{userInfo?.nom || 'Admin'}</Typography>
            </Box>
            <Button 
              variant="contained" 
              size="small"
              startIcon={<ExitToApp />} 
              onClick={() => authService.logout()}
              sx={{ bgcolor: EXTRA_ORANGE, color: DEEP_NAVY, fontWeight: 'bold', '&:hover': { bgcolor: '#e58e06' } }}
            >
              Logout
            </Button>
          </Box>
        </Toolbar>
      </AppBar>

      <Container maxWidth="xl" sx={{ mt: 5 }}>
        {/* HEADER D'INGÉNIERIE */}
        <Paper elevation={0} sx={{ 
          p: 4, mb: 5, borderRadius: 4, 
          background: `linear-gradient(135deg, ${DEEP_NAVY} 0%, #1c2d5a 100%)`, 
          color: 'white',
          position: 'relative',
          overflow: 'hidden'
        }}>
          <Box sx={{ position: 'relative', zIndex: 1 }}>
            <Typography variant="h3" sx={{ fontWeight: 900, mb: 1 }}>
              Data <span style={{ color: EXTRA_ORANGE }}>Mining</span> Center
            </Typography>
            <Typography variant="h6" sx={{ opacity: 0.7, fontWeight: 300 }}>
              Monitoring des pipelines d'extraction et des flux de données transfrontaliers.
            </Typography>
          </Box>
          <CloudDownload sx={{ position: 'absolute', right: 20, top: '50%', transform: 'translateY(-50%)', fontSize: 150, color: 'rgba(251, 156, 8, 0.05)' }} />
        </Paper>

        {/* METRICS PIPELINE */}
        <Grid container spacing={3} sx={{ mb: 5 }}>
          {[
            { label: 'Sources Connectées', val: '12', icon: <Storage />, color: EXTRA_ORANGE },
            { label: 'Processus Actifs', val: '03', icon: <Sync />, color: '#2196F3' },
            { label: 'Sync Succès (24h)', val: '47', icon: <CheckCircle />, color: '#4CAF50' },
            { label: 'Anomalies', val: '02', icon: <Error />, color: '#f44336' }
          ].map((stat, i) => (
            <Grid item xs={12} sm={6} md={3} key={i}>
              <Card sx={{ 
                borderRadius: 4, 
                boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
                bgcolor: stat.label === 'Anomalies' && stat.val !== '0' ? '#fff1f0' : '#fff'
              }}>
                <CardContent>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                    <Avatar sx={{ bgcolor: `${stat.color}15`, color: stat.color }}>{stat.icon}</Avatar>
                    <Typography variant="h3" sx={{ fontWeight: 900, color: DEEP_NAVY }}>{stat.val}</Typography>
                  </Box>
                  <Typography variant="subtitle2" sx={{ color: 'text.secondary', fontWeight: 'bold' }}>{stat.label}</Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        <Grid container spacing={4}>
          {/* LISTE DES TÂCHES - STYLE PROCESSUS */}
          <Grid item xs={12} md={8}>
            <Paper sx={{ p: 4, borderRadius: 4, minHeight: 400 }}>
              <Typography variant="h6" sx={{ fontWeight: 800, mb: 4, color: DEEP_NAVY }}>
                PIPELINES EN <span style={{ color: EXTRA_ORANGE }}>COURS</span>
              </Typography>
              <List disablePadding>
                {[
                  { name: 'Données économiques Togo', status: 'Optimal', progress: 100, color: '#4CAF50' },
                  { name: 'Statistiques démographiques Bénin', status: 'Extraction...', progress: 65, color: EXTRA_ORANGE },
                  { name: 'Indicateurs financiers Burkina Faso', status: 'Initialisation', progress: 32, color: '#2196F3' }
                ].map((item, idx) => (
                  <ListItem key={idx} sx={{ px: 0, py: 3, borderBottom: '1px solid #f0f0f0' }}>
                    <Box sx={{ width: '100%' }}>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1.5 }}>
                        <Typography sx={{ fontWeight: 700, color: DEEP_NAVY }}>{item.name}</Typography>
                        <Chip 
                          label={item.status} 
                          size="small" 
                          sx={{ bgcolor: `${item.color}15`, color: item.color, fontWeight: 'bold' }} 
                        />
                      </Box>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                        <LinearProgress 
                          variant="determinate" 
                          value={item.progress} 
                          sx={{ 
                            flexGrow: 1, height: 8, borderRadius: 4, bgcolor: '#eee',
                            '& .MuiLinearProgress-bar': { bgcolor: item.color }
                          }} 
                        />
                        <Typography variant="caption" sx={{ fontWeight: 800, minWidth: 35 }}>{item.progress}%</Typography>
                      </Box>
                    </Box>
                  </ListItem>
                ))}
              </List>
            </Paper>
          </Grid>

          {/* PERMISSIONS & SÉCURITÉ */}
          <Grid item xs={12} md={4}>
            <Paper sx={{ p: 4, borderRadius: 4, bgcolor: DEEP_NAVY, color: 'white' }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 4 }}>
                <VpnKey sx={{ color: EXTRA_ORANGE }} />
                <Typography variant="h6" sx={{ fontWeight: 800 }}>VOS PRIVILÈGES</Typography>
              </Box>
              
              <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                {userInfo?.permissions?.map((perm, idx) => (
                  <Chip 
                    key={idx} 
                    label={perm} 
                    sx={{ 
                      bgcolor: 'rgba(255,255,255,0.05)', 
                      color: EXTRA_ORANGE, 
                      border: `1px solid ${EXTRA_ORANGE}44`,
                      fontWeight: 'bold',
                      fontSize: '0.7rem'
                    }} 
                  />
                )) || <Typography variant="caption">Aucune permission spécifique listée.</Typography>}
              </Box>

              <Box sx={{ mt: 6, p: 2, borderRadius: 2, bgcolor: 'rgba(251, 156, 8, 0.1)', borderLeft: `4px solid ${EXTRA_ORANGE}` }}>
                <Typography variant="caption" sx={{ color: EXTRA_ORANGE, fontWeight: 'bold', display: 'block' }}>SÉCURITÉ</Typography>
                <Typography variant="body2" sx={{ opacity: 0.8 }}>Session sécurisée via tunnel SSL. Vos accès sont enregistrés.</Typography>
              </Box>
            </Paper>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}