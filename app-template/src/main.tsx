/**
 * Application Entry Point
 * 
 * This is where the framework is initialized and the app is mounted.
 * The framework handles all the heavy lifting - routing, state, API, auth, etc.
 */

import { createApp } from '@your-org/react-framework';

// Import pages (framework auto-discovers routes)
const pages = () => import('./pages');

// Import stores (framework auto-registers)
const stores = () => import('./stores');

// Create and configure the app
const app = createApp({
  pages,
  stores,
  api: {
    baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000/api',
    timeout: 30000,
  },
  auth: {
    tokenKey: 'auth_token',
    loginPath: '/login',
  },
  theme: {
    defaultTheme: 'light',
    themes: {
      light: {
        colors: {
          primary: '#007bff',
          secondary: '#6c757d',
        },
      },
      dark: {
        colors: {
          primary: '#0d6efd',
          secondary: '#6c757d',
        },
      },
    },
  },
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'es', 'fr'],
    translations: {
      en: {
        'welcome': 'Welcome',
        'hello': 'Hello {{name}}',
      },
      es: {
        'welcome': 'Bienvenido',
        'hello': 'Hola {{name}}',
      },
    },
  },
  loadingFallback: () => (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
      <div>Loading application...</div>
    </div>
  ),
});

// Mount the application
app.mount('#root');

