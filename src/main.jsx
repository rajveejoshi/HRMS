import React from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import { StyledEngineProvider, ThemeProvider, CssBaseline } from '@mui/material';
import theme from './theme';
import App from './App';
import { StoreProvider } from './store';
import { AuthProvider } from './auth';
import './index.css';

createRoot(document.getElementById('root')).render(
  <StyledEngineProvider injectFirst>
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <HashRouter>
        <AuthProvider>
          <StoreProvider>
            <App />
          </StoreProvider>
        </AuthProvider>
      </HashRouter>
    </ThemeProvider>
  </StyledEngineProvider>
);
