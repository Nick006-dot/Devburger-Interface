import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ToastContainer } from 'react-toastify';
import { BrowserRouter } from 'react-router-dom';
import { Router } from './routes';
import { Elements } from '@stripe/react-stripe-js';
import { ThemeProvider } from 'styled-components';

import stripePromise from './config/stripeConfig';
import GlobalStyles from './styles/globalStyles';
import AppProvider from './hooks';
  import standartThemes from './styles/themes/standart.js';
  
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeProvider theme={standartThemes}>
    <AppProvider>
    <Elements stripe={stripePromise}>
    <BrowserRouter>
      <Router />
    </BrowserRouter>
    </Elements>
    <GlobalStyles />
    <ToastContainer autoClose={2000} theme='colored' />
    </AppProvider>
    </ThemeProvider>
  </StrictMode>,
)
