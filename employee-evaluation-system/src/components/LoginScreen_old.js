import React, { useState } from 'react';
import {
  Box,
  Paper,
  TextField,
  Button,
  Typography,
  Container,
  Alert,
  Stack,
  CircularProgress
} from '@mui/material';
import { employeeAPI } from '../services/api';

const LoginScreen = ({ onLogin, showNotification }) => {
  const [credentials, setCredentials] = useState({ matricula: '', senha: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setCredentials({
      ...credentials,
      [e.target.name]: e.target.value
    });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const user = await employeeAPI.authenticate(credentials.matricula, credentials.senha);
      onLogin(user);
    } catch (error) {
      console.error('Login error:', error);
      setError('Matrícula ou senha incorreta. Use sua matrícula como senha.');
    } finally {
      setLoading(false);
    }
  };

  const handleManagerAccess = async () => {
    const senha = prompt('Digite a senha do gestor:');
    if (senha === 'gestor123') {
      const adminUser = {
        id: 'admin',
        matricula: 'ADMIN',
        nome: 'Administrador Geral',
        setor: 'ADMINISTRAÇÃO',
        is_gestor: true
      };
      onLogin(adminUser);
    } else {
      showNotification('Senha do gestor incorreta!', 'error');
    }
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #8B4513 0%, #A0522D 50%, #CD853F 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        py: 4
      }}
    >
      <Container maxWidth="sm">
        <Paper
          elevation={20}
          sx={{
            p: 5,
            borderRadius: 4,
            textAlign: 'center',
            boxShadow: '0 20px 60px rgba(0,0,0,0.3)'
          }}
        >
          <Typography variant="h3" component="h1" color="primary.main" gutterBottom>
            Sistema de Avaliação
          </Typography>
          <Typography variant=\"h6\" color=\"text.secondary\" sx={{ mb: 4 }}>
            Acesso para Autoavaliação
          </Typography>

          {error && (
            <Alert severity=\"error\" sx={{ mb: 3 }}>
              {error}
            </Alert>
          )}

          <Box component=\"form\" onSubmit={handleSubmit}>
            <Stack spacing={3}>
              <TextField
                name=\"matricula\"
                label=\"Matrícula\"
                variant=\"outlined\"
                fullWidth
                required
                value={credentials.matricula}
                onChange={handleChange}
                disabled={loading}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    borderRadius: 2
                  }
                }}
              />

              <TextField
                name=\"senha\"
                label=\"Senha\"
                type=\"password\"
                variant=\"outlined\"
                fullWidth
                required
                value={credentials.senha}
                onChange={handleChange}
                disabled={loading}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    borderRadius: 2
                  }
                }}
              />

              <Button
                type=\"submit\"
                variant=\"contained\"
                size=\"large\"
                fullWidth
                disabled={loading}
                sx={{
                  py: 2,
                  background: 'linear-gradient(135deg, #8B4513 0%, #A0522D 100%)',
                  boxShadow: '0 5px 15px rgba(139, 69, 19, 0.3)',
                  '&:hover': {
                    background: 'linear-gradient(135deg, #A0522D 0%, #CD853F 100%)',
                    boxShadow: '0 8px 25px rgba(139, 69, 19, 0.4)',
                    transform: 'translateY(-2px)'
                  }
                }}
              >
                {loading ? <CircularProgress size={24} color=\"inherit\" /> : 'Entrar'}
              </Button>

              <Button
                variant=\"contained\"
                size=\"large\"
                fullWidth
                onClick={handleManagerAccess}
                disabled={loading}
                sx={{
                  py: 2,
                  background: 'linear-gradient(135deg, #228B22 0%, #32CD32 100%)',
                  boxShadow: '0 5px 15px rgba(34, 139, 34, 0.3)',
                  '&:hover': {
                    background: 'linear-gradient(135deg, #32CD32 0%, #228B22 100%)',
                    boxShadow: '0 8px 25px rgba(34, 139, 34, 0.4)',
                    transform: 'translateY(-2px)'
                  }
                }}
              >
                Acesso Gestor
              </Button>
            </Stack>
          </Box>
        </Paper>
      </Container>
    </Box>
  );
};

export default LoginScreen;