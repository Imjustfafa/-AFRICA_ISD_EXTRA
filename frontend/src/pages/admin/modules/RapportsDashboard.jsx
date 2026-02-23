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
  ListItemText,
  Avatar,
  IconButton
} from '@mui/material';
import { 
  Description, 
  ExitToApp, 
  Article, 
  Visibility, 
  Schedule, 
  PostAdd, 
  DownloadForOffline,
  Share,
  AutoGraph
} from '@mui/icons-material';
import authService from '../../../services/auth.service';

const DEEP_NAVY = '#172243';
const EXTRA_ORANGE = '#fb9c08';

export default function RapportsDashboard({ userInfo }) {
  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#f4f5f7', pb: 6 }}>
      {/* NAVBAR PRESTIGE */}
      <AppBar position="sticky" sx={{ bgcolor: DEEP_NAVY, color: '#fff' }}>
        <Toolbar sx={{ justifyContent: 'space-between' }}>
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <Description sx={{ mr: 2, fontSize: 32, color: EXTRA_ORANGE }} />
            <Typography variant="h5" sx={{ fontWeight: 900, letterSpacing: -0.5 }}>
              EXTRA <span style={{ color: EXTRA_ORANGE }}>REPORTS</span>
            </Typography>
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Button 
              variant="contained" 
              startIcon={<PostAdd />}
              sx={{ bgcolor: EXTRA_ORANGE, color: DEEP_NAVY, fontWeight: 'bold', '&:hover': { bgcolor: '#e58e06' } }}
            >
              Nouveau Rapport
            </Button>
            <IconButton onClick={() => authService.logout()} sx={{ color: '#fff' }}>
              <ExitToApp />
            </IconButton>
          </Box>
        </Toolbar>
      </AppBar>

      <Container maxWidth="xl" sx={{ mt: 5 }}>
        {/* HEADER DYNAMIQUE */}
        <Paper elevation={0} sx={{ 
          p: 5, mb: 5, borderRadius: 4, 
          background: `linear-gradient(135deg, ${DEEP_NAVY} 0%, #2a3a6d 100%)`, 
          color: 'white',
          position: 'relative'
        }}>
          <Grid container alignItems="center">
            <Grid item xs={12} md={7}>
              <Typography variant="h3" sx={{ fontWeight: 900, mb: 1 }}>
                Centre de <span style={{ color: EXTRA_ORANGE }}>Veille</span>
              </Typography>
              <Typography variant="h6" sx={{ opacity: 0.8, fontWeight: 300 }}>
                Gérez la diffusion de l'intelligence économique. {userInfo?.prenom}, 12 rapports attendent votre validation.
              </Typography>
            </Grid>
          </Grid>
          <AutoGraph sx={{ position: 'absolute', right: 40, bottom: -10, fontSize: 180, color: 'rgba(251, 156, 8, 0.07)' }} />
        </Paper>

        {/* INDICATEURS DE DIFFUSION */}
        <Grid container spacing={3} sx={{ mb: 5 }}>
          {[
            { label: 'Rapports Publiés', val: '156', icon: <Article />, color: '#4CAF50' },
            { label: 'Brouillons', val: '12', icon: <Schedule />, color: EXTRA_ORANGE },
            { label: 'Lectures Totales', val: '45.2K', icon: <Visibility />, color: '#2196F3' },
            { label: 'Veilles Actives', val: '23', icon: <AutoGraph />, color: '#9C27B0' }
          ].map((stat, i) => (
            <Grid item xs={12} sm={6} md={3} key={i}>
              <Card sx={{ 
                borderRadius: 4, 
                boxShadow: '0 4px 15px rgba(0,0,0,0.04)',
                border: '1px solid #e0e4e8'
              }}>
                <CardContent>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                    <Avatar sx={{ bgcolor: `${stat.color}10`, color: stat.color }}>{stat.icon}</Avatar>
                    <Typography variant="h3" sx={{ fontWeight: 900, color: DEEP_NAVY }}>{stat.val}</Typography>
                  </Box>
                  <Typography variant="subtitle2" sx={{ color: 'text.secondary', fontWeight: 'bold', textTransform: 'uppercase' }}>{stat.label}</Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        <Grid container spacing={4}>
          {/* DERNIÈRES PUBLICATIONS - STYLE MAGAZINE */}
          <Grid item xs={12} md={8}>
            <Paper sx={{ p: 4, borderRadius: 4 }}>
              <Typography variant="h6" sx={{ fontWeight: 800, mb: 4, color: DEEP_NAVY }}>
                DOCUMENTS <span style={{ color: EXTRA_ORANGE }}>RÉCENTS</span>
              </Typography>
              <List disablePadding>
                {[
                  { title: "Analyse économique Q1 2026 - Afrique de l'Ouest", date: '2 jours', views: '2.3k', cat: 'Économie' },
                  { title: 'Étude démographique Togo 2026', date: '5 jours', views: '1.8k', cat: 'Démographie' },
                  { title: 'Veille technologique - IA en Afrique', date: '1 sem.', views: '3.5k', cat: 'Tech' }
                ].map((report, idx) => (
                  <ListItem key={idx} sx={{ 
                    px: 2, py: 3, mb: 2, borderRadius: 2, bgcolor: '#f8f9fa',
                    '&:hover': { bgcolor: '#fff', boxShadow: '0 5px 15px rgba(0,0,0,0.05)' }
                  }}>
                    <ListItemText
                      primary={<Typography sx={{ fontWeight: 800, color: DEEP_NAVY, mb: 0.5 }}>{report.title}</Typography>}
                      secondary={
                        <Box sx={{ display: 'flex', gap: 2, mt: 1 }}>
                          <Chip label={report.cat} size="small" sx={{ height: 20, fontSize: '0.65rem', fontWeight: 900, bgcolor: DEEP_NAVY, color: '#fff' }} />
                          <Typography variant="caption" sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                            <Schedule sx={{ fontSize: 14 }} /> {report.date}
                          </Typography>
                          <Typography variant="caption" sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                            <Visibility sx={{ fontSize: 14 }} /> {report.views}
                          </Typography>
                        </Box>
                      }
                    />
                    <Box sx={{ display: 'flex', gap: 1 }}>
                      <IconButton size="small" sx={{ color: EXTRA_ORANGE }}><DownloadForOffline /></IconButton>
                      <IconButton size="small"><Share /></IconButton>
                    </Box>
                  </ListItem>
                ))}
              </List>
            </Paper>
          </Grid>

          {/* BARRE LATÉRALE - OUTILS */}
          <Grid item xs={12} md={4}>
            <Paper sx={{ p: 4, borderRadius: 4, mb: 3, borderLeft: `5px solid ${EXTRA_ORANGE}` }}>
              <Typography variant="subtitle1" sx={{ fontWeight: 800, mb: 3, color: DEEP_NAVY }}>MODÈLES DE STRUCTURE</Typography>
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                {['Économie', 'Démographie', 'Santé', 'Finance', 'Tech'].map((t, i) => (
                  <Chip 
                    key={i} label={t} clickable 
                    sx={{ fontWeight: 'bold', '&:hover': { bgcolor: EXTRA_ORANGE, color: DEEP_NAVY } }} 
                  />
                ))}
              </Box>
            </Paper>

            <Paper sx={{ 
              p: 4, borderRadius: 4, bgcolor: DEEP_NAVY, color: '#fff',
              background: `linear-gradient(135deg, ${DEEP_NAVY} 0%, #1c2d5a 100%)`
            }}>
              <Typography variant="subtitle1" sx={{ fontWeight: 800, mb: 2 }}>VEILLES AUTOMATIQUES</Typography>
              <Typography variant="body2" sx={{ opacity: 0.7, mb: 3 }}>
                23 flux RSS et sources API sont actuellement scannés pour vos rapports.
              </Typography>
              <Button 
                fullWidth variant="outlined" 
                sx={{ color: EXTRA_ORANGE, borderColor: EXTRA_ORANGE, fontWeight: 'bold' }}
              >
                Configurer les sources
              </Button>
            </Paper>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}