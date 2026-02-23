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
  TableRow,
  Avatar,
  IconButton
} from '@mui/material';
import { 
  CleaningServices, 
  ExitToApp, 
  CheckCircle, 
  AutoFixHigh, 
  Rule, 
  VerifiedUser,
  MoreVert,
  History
} from '@mui/icons-material';
import authService from '../../../services/auth.service';

const DEEP_NAVY = '#172243';
const EXTRA_ORANGE = '#fb9c08';

export default function CleaningDashboard({ userInfo }) {
  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#f8f9fa', pb: 6 }}>
      {/* NAVBAR CLEAN DESIGN */}
      <AppBar position="sticky" sx={{ bgcolor: '#fff', borderBottom: `3px solid ${EXTRA_ORANGE}`, elevation: 0 }}>
        <Toolbar>
          <CleaningServices sx={{ mr: 2, fontSize: 32, color: DEEP_NAVY }} />
          <Typography variant="h5" sx={{ flexGrow: 1, fontWeight: 900, color: DEEP_NAVY, letterSpacing: -0.5 }}>
            EXTRA <span style={{ color: EXTRA_ORANGE }}>CLEANING</span>
          </Typography>
          
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Typography variant="body2" sx={{ color: DEEP_NAVY, fontWeight: 'bold', display: { xs: 'none', md: 'block' } }}>
              {userInfo?.prenom} {userInfo?.nom}
            </Typography>
            <Avatar sx={{ bgcolor: DEEP_NAVY, width: 35, height: 35 }}>
              <VerifiedUser sx={{ fontSize: 20, color: EXTRA_ORANGE }} />
            </Avatar>
            <IconButton onClick={() => authService.logout()} sx={{ color: DEEP_NAVY }}>
              <ExitToApp />
            </IconButton>
          </Box>
        </Toolbar>
      </AppBar>

      <Container maxWidth="xl" sx={{ mt: 5 }}>
        {/* HERO SECTION - QUALITÉ DES DONNÉES */}
        <Paper elevation={0} sx={{ 
          p: 5, mb: 5, borderRadius: 5, 
          background: `linear-gradient(135deg, ${DEEP_NAVY} 0%, #25335d 100%)`, 
          color: 'white',
          boxShadow: '0 20px 40px rgba(23, 34, 67, 0.2)'
        }}>
          <Grid container alignItems="center">
            <Grid item xs={12} md={8}>
              <Typography variant="h3" sx={{ fontWeight: 900, mb: 1 }}>
                Data <span style={{ color: EXTRA_ORANGE }}>Integrity</span>
              </Typography>
              <Typography variant="h6" sx={{ opacity: 0.8, fontWeight: 300 }}>
                Module de normalisation et de purification. Qualité actuelle du dataset : <strong>98.2%</strong>
              </Typography>
            </Grid>
            <Grid item xs={12} md={4} sx={{ textAlign: 'right', display: { xs: 'none', md: 'block' } }}>
              <AutoFixHigh sx={{ fontSize: 120, color: EXTRA_ORANGE, opacity: 0.2 }} />
            </Grid>
          </Grid>
        </Paper>

        {/* STATS DE NETTOYAGE */}
        <Grid container spacing={3} sx={{ mb: 5 }}>
          {[
            { label: 'Données purifiées', val: '523', icon: <CheckCircle />, color: '#4CAF50' },
            { label: 'En attente validation', val: '15', icon: <History />, color: EXTRA_ORANGE },
            { label: 'Règles actives', val: '08', icon: <Rule />, color: '#2196F3' },
            { label: 'Doublons supprimés', val: '1.2k', icon: <CleaningServices />, color: '#9C27B0' }
          ].map((stat, i) => (
            <Grid item xs={12} sm={6} md={3} key={i}>
              <Card sx={{ 
                borderRadius: 4, 
                border: '1px solid #eef0f2',
                transition: '0.3s',
                '&:hover': { boxShadow: '0 10px 20px rgba(0,0,0,0.05)', transform: 'translateY(-5px)' }
              }}>
                <CardContent sx={{ textAlign: 'center', p: 3 }}>
                  <Box sx={{ color: stat.color, mb: 1 }}>{stat.icon}</Box>
                  <Typography variant="h4" sx={{ fontWeight: 900, color: DEEP_NAVY }}>{stat.val}</Typography>
                  <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 'bold', textTransform: 'uppercase' }}>
                    {stat.label}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* TABLEAU DES RÈGLES - STYLE ÉPURÉ */}
        <Paper sx={{ borderRadius: 4, overflow: 'hidden', border: '1px solid #eef0f2', boxShadow: '0 4px 12px rgba(0,0,0,0.03)' }}>
          <Box sx={{ p: 3, display: 'flex', justifyContent: 'space-between', alignItems: 'center', bgcolor: '#fff' }}>
            <Typography variant="h6" sx={{ fontWeight: 800, color: DEEP_NAVY }}>
              Protocole de Nettoyage <span style={{ color: EXTRA_ORANGE }}>ACTIF</span>
            </Typography>
            <Button size="small" variant="outlined" sx={{ borderColor: EXTRA_ORANGE, color: EXTRA_ORANGE, fontWeight: 'bold' }}>
              Nouvelle Règle
            </Button>
          </Box>
          <Table>
            <TableHead sx={{ bgcolor: '#f8f9fa' }}>
              <TableRow>
                <TableCell sx={{ fontWeight: 'bold', color: DEEP_NAVY }}>NOM DE LA RÈGLE</TableCell>
                <TableCell sx={{ fontWeight: 'bold', color: DEEP_NAVY }}>CATÉGORIE</TableCell>
                <TableCell sx={{ fontWeight: 'bold', color: DEEP_NAVY }}>STATUT</TableCell>
                <TableCell sx={{ fontWeight: 'bold', color: DEEP_NAVY }}>FRÉQUENCE D'USAGE</TableCell>
                <TableCell align="right"></TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {[
                { name: 'Déduplication ID', type: 'Système', status: 'Actif', count: '2,453', color: '#4CAF50' },
                { name: 'Normalisation Tel', type: 'Formatage', status: 'Actif', count: '1,876', color: '#4CAF50' },
                { name: 'Filtrage Spam Email', type: 'Sécurité', status: 'En Pause', count: '3,201', color: EXTRA_ORANGE }
              ].map((row, idx) => (
                <TableRow key={idx} sx={{ '&:hover': { bgcolor: '#fffcf7' } }}>
                  <TableCell sx={{ fontWeight: 600 }}>{row.name}</TableCell>
                  <TableCell>
                    <Chip label={row.type} size="small" sx={{ fontWeight: 'bold', fontSize: '0.7rem' }} />
                  </TableCell>
                  <TableCell>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: row.color }} />
                      <Typography variant="body2" sx={{ fontWeight: 500 }}>{row.status}</Typography>
                    </Box>
                  </TableCell>
                  <TableCell sx={{ color: 'text.secondary', fontWeight: 'bold' }}>{row.count} exécutions</TableCell>
                  <TableCell align="right">
                    <IconButton size="small"><MoreVert /></IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Paper>
      </Container>
    </Box>
  );
}