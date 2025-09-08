import React from 'react';
import { inject } from '@vercel/analytics';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './AppRoutes.tsx';

// Inject Vercel Web Analytics in production
if (import.meta.env.PROD) {
  inject();
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);
