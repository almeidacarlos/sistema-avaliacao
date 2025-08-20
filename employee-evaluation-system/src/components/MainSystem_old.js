import React, { useState } from 'react';
import {
  Box,
  Paper,
  Typography,
  Button,
  Tabs,
  Tab,
  Stack,
  Chip
} from '@mui/material';
import {
  Assessment as AssessmentIcon,
  BarChart as ReportsIcon,
  Compare as CompareIcon,
  Logout as LogoutIcon,
  Person as PersonIcon
} from '@mui/icons-material';

import EvaluationForm from './EvaluationForm';
import ReportsTab from './ReportsTab';
import ComparisonTab from './ComparisonTab';

const MainSystem = ({ user, isManager, onLogout, showNotification }) => {
  const [activeTab, setActiveTab] = useState(0);

  const handleTabChange = (event, newValue) => {
    setActiveTab(newValue);
  };

  const tabsConfig = [
    { label: 'Avaliação', icon: <AssessmentIcon />, component: EvaluationForm },
    { label: 'Relatórios', icon: <ReportsIcon />, component: ReportsTab },
    ...(isManager ? [{ label: 'Comparação', icon: <CompareIcon />, component: ComparisonTab }] : [])
  ];

  const ActiveComponent = tabsConfig[activeTab]?.component;

  return (
    <Box>
      {/* Header */}
      <Paper
        elevation={4}
        sx={{
          mb: 4,
          p: 4,
          background: 'linear-gradient(135deg, #8B4513 0%, #A0522D 50%, #CD853F 100%)',
          color: 'white',
          borderRadius: 4
        }}
      >
        <Stack
          direction={{ xs: 'column', md: 'row' }}
          justifyContent=\"space-between\"
          alignItems={{ xs: 'flex-start', md: 'center' }}
          spacing={2}
        >
          <Box>
            <Typography variant=\"h3\" component=\"h1\" sx={{ mb: 1 }}>
              Sistema de Avaliação de Funcionários
            </Typography>
            <Stack direction=\"row\" spacing={2} alignItems=\"center\" flexWrap=\"wrap\">
              <Stack direction=\"row\" spacing={1} alignItems=\"center\">
                <PersonIcon />
                <Typography variant=\"h6\">
                  {user.nome}
                </Typography>
              </Stack>
              <Chip
                label={user.matricula}
                variant=\"outlined\"
                sx={{ 
                  borderColor: 'rgba(255,255,255,0.5)', 
                  color: 'white',
                  fontWeight: 'bold'
                }}
              />
              {isManager && (
                <Chip
                  label=\"Gestor\"
                  color=\"secondary\"
                  sx={{ fontWeight: 'bold' }}
                />
              )}
            </Stack>
            {user.setor && (
              <Typography variant=\"body1\" sx={{ mt: 1, opacity: 0.9 }}>
                Setor: {user.setor}
              </Typography>
            )}
          </Box>
          
          <Button
            variant=\"outlined\"
            startIcon={<LogoutIcon />}
            onClick={onLogout}
            sx={{
              borderColor: 'rgba(255,255,255,0.5)',
              color: 'white',
              '&:hover': {
                borderColor: 'white',
                backgroundColor: 'rgba(255,255,255,0.1)'
              }
            }}
          >
            Sair
          </Button>
        </Stack>
      </Paper>

      {/* Navigation Tabs */}
      <Paper elevation={2} sx={{ mb: 3, borderRadius: 3 }}>
        <Tabs
          value={activeTab}
          onChange={handleTabChange}
          variant=\"fullWidth\"
          sx={{
            '& .MuiTab-root': {
              py: 2,
              fontSize: '1.1rem',
              fontWeight: 400
            },
            '& .Mui-selected': {
              fontWeight: 600
            }
          }}
        >
          {tabsConfig.map((tab, index) => (
            <Tab
              key={index}
              icon={tab.icon}
              label={tab.label}
              iconPosition=\"start\"
            />
          ))}
        </Tabs>
      </Paper>

      {/* Tab Content */}
      <Paper elevation={2} sx={{ p: 4, borderRadius: 3, minHeight: '70vh' }}>
        {ActiveComponent && (
          <ActiveComponent
            user={user}
            isManager={isManager}
            showNotification={showNotification}
          />
        )}
      </Paper>
    </Box>
  );
};

export default MainSystem;