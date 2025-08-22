import React, { useState, useEffect } from 'react';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { Container, Alert, Snackbar } from '@mui/material';

import LoginScreen from './components/LoginScreen';
import MainSystem from './components/MainSystem';
import { initializeEmployees, testFirebaseConnection } from './initializeFirestore';
import './App.css';

const theme = createTheme({
  palette: {
    primary: {
      main: '#8B4513',
      light: '#A0522D',
      dark: '#5d4e37',
    },
    secondary: {
      main: '#228B22',
      light: '#32CD32',
      dark: '#006400',
    },
    background: {
      default: '#f8f6f0',
      paper: '#ffffff',
    },
    text: {
      primary: '#4a4a4a',
      secondary: '#6b6b6b',
    },
  },
  typography: {
    fontFamily: '"Open Sans", "Segoe UI", Tahoma, Geneva, Verdana, sans-serif',
    h1: {
      fontWeight: 300,
      letterSpacing: '1px',
    },
    h2: {
      fontWeight: 300,
      letterSpacing: '0.5px',
    },
    h3: {
      fontWeight: 400,
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: '10px',
          textTransform: 'none',
          fontWeight: 400,
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          borderRadius: '12px',
        },
      },
    },
  },
});

function App() {
  const [user, setUser] = useState(null);
  const [isManager, setIsManager] = useState(false);
  const [notification, setNotification] = useState({ open: false, message: '', severity: 'info' });

  useEffect(() => {
    // Initialize Firebase and populate initial data
    const initializeApp = async () => {
      try {
        console.log('Initializing Firebase connection...');
        const isConnected = await testFirebaseConnection();
        
        if (isConnected) {
          console.log('Firebase connected successfully');
          await initializeEmployees();
        } else {
          console.error('Failed to connect to Firebase');
          showNotification('Erro ao conectar com o banco de dados', 'error');
        }
      } catch (error) {
        console.error('Error initializing app:', error);
        showNotification('Erro ao inicializar aplicação', 'error');
      }
    };

    initializeApp();

    // Check if user was logged in previously (optional - for development)
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
      try {
        const userData = JSON.parse(savedUser);
        setUser(userData);
        setIsManager(userData.is_gestor || false);
      } catch (error) {
        localStorage.removeItem('currentUser');
      }
    }
  }, []);

  const handleLogin = (userData) => {
    setUser(userData);
    setIsManager(userData.is_gestor || false);
    localStorage.setItem('currentUser', JSON.stringify(userData));
    showNotification('Login realizado com sucesso!', 'success');
  };

  const handleLogout = () => {
    setUser(null);
    setIsManager(false);
    localStorage.removeItem('currentUser');
    showNotification('Logout realizado com sucesso!', 'info');
  };

  const showNotification = (message, severity = 'info') => {
    setNotification({ open: true, message, severity });
  };

  const closeNotification = () => {
    setNotification({ ...notification, open: false });
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <div className="App">
        {!user ? (
          <LoginScreen onLogin={handleLogin} showNotification={showNotification} />
        ) : (
          <Container maxWidth="xl" sx={{ py: 3 }}>
            <MainSystem 
              user={user} 
              isManager={isManager}
              onLogout={handleLogout}
              showNotification={showNotification}
            />
          </Container>
        )}
        
        <Snackbar 
          open={notification.open} 
          autoHideDuration={4000} 
          onClose={closeNotification}
          anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
        >
          <Alert 
            onClose={closeNotification} 
            severity={notification.severity}
            sx={{ width: '100%' }}
          >
            {notification.message}
          </Alert>
        </Snackbar>
      </div>
    </ThemeProvider>
  );
}

export default App;
