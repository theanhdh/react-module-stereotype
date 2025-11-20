# @your-org/react-framework

Enterprise React application framework with convention-based auto-wiring.

## Installation

```bash
npm install @your-org/react-framework
```

## Usage

### Basic Setup

```typescript
import { createApp } from '@your-org/react-framework';

const app = createApp({
  pages: () => import('./pages'),
  stores: () => import('./stores'),
  api: {
    baseURL: 'http://localhost:3000/api',
  },
});

app.mount('#root');
```

### Configuration Options

```typescript
const app = createApp({
  // Pages module (auto-discovered routes)
  pages: () => import('./pages'),
  
  // Layouts module
  layouts: () => import('./layouts'),
  
  // Features module
  features: () => import('./features'),
  
  // Stores module (auto-registered)
  stores: () => import('./stores'),
  
  // API configuration
  api: {
    baseURL: 'http://localhost:3000/api',
    timeout: 30000,
    headers: {
      'X-Custom-Header': 'value',
    },
  },
  
  // Authentication configuration
  auth: {
    tokenKey: 'auth_token',
    loginPath: '/login',
    onAuthChange: (isAuthenticated) => {
      console.log('Auth changed:', isAuthenticated);
    },
  },
  
  // Theme configuration
  theme: {
    defaultTheme: 'light',
    themes: {
      light: { /* theme config */ },
      dark: { /* theme config */ },
    },
  },
  
  // Internationalization configuration
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'es', 'fr'],
    translations: {
      en: { /* translations */ },
      es: { /* translations */ },
    },
  },
  
  // Custom loading fallback
  loadingFallback: () => <CustomLoader />,
  
  // Custom error boundary
  errorBoundary: ({ error, resetError }) => (
    <CustomError error={error} onRetry={resetError} />
  ),
});
```

## Hooks

### useFramework

Access all framework services:

```typescript
import { useFramework } from '@your-org/react-framework';

function MyComponent() {
  const { store, api, auth, theme, i18n } = useFramework();
  // ...
}
```

### useStore

Access a specific store:

```typescript
import { useStore } from '@your-org/react-framework';

function MyComponent() {
  const userStore = useStore('user');
  const user = userStore.user;
  userStore.setUser(newUser);
}
```

### useApi

Access the API client:

```typescript
import { useApi } from '@your-org/react-framework';

function MyComponent() {
  const api = useApi();
  const data = await api.get('/users');
}
```

### useAuth

Access authentication:

```typescript
import { useAuth } from '@your-org/react-framework';

function MyComponent() {
  const auth = useAuth();
  if (auth.isAuthenticated) {
    // ...
  }
  auth.login(token, user);
  auth.logout();
}
```

## Store Definition

Stores must follow this structure:

```typescript
export const MyStore = {
  initialState: {
    data: null,
    loading: false,
  },
  actions: {
    setData: (set, get, data) => {
      set({ data });
    },
    setLoading: (set, get, loading) => {
      set({ loading });
    },
  },
  persist: true,  // Optional: persist to localStorage
  devtools: true, // Optional: enable Redux DevTools
};
```

## API

The framework provides a pre-configured axios instance with:
- Automatic auth token injection
- Request/response interceptors
- Error handling
- Type-safe methods

## TypeScript

Full TypeScript support with exported types:

```typescript
import type {
  AppConfig,
  AppInstance,
  RouteConfig,
  StoreConfig,
  ApiConfig,
  AuthConfig,
  ThemeConfig,
  I18nConfig,
} from '@your-org/react-framework';
```

## Module Discovery

The framework automatically discovers:
- Routes from `pages/` exports
- Stores from `stores/` exports
- Features from `features/` exports

## License

MIT

