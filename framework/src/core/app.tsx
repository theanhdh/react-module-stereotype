/**
 * Application Core
 * 
 * Main entry point for creating and configuring React applications
 * with the framework's auto-wiring capabilities.
 */

import React, { Suspense, type ComponentType } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { createRouter, RouteConfig } from './routing';
import { createStore, StoreRegistry } from './state';
import { createApiClient, ApiClient } from './api';
import { createAuthProvider, AuthProvider } from './auth';
import { createThemeProvider, type ThemeProvider as ThemeProviderType, ThemeProviderComponent } from './theme';
import { createI18nProvider, type I18nProvider as I18nProviderType, I18nProviderComponent } from './i18n';
import { AuthProviderComponent } from './auth';
import { FrameworkContext } from '../context/FrameworkContext';
import { discoverModules } from '../utils/moduleDiscovery';

export interface AppConfig {
  /** Root element selector */
  rootSelector?: string;
  /** Pages module (auto-discovered or manual) */
  pages?: () => Promise<Record<string, ComponentType<any>>>;
  /** Layouts module */
  layouts?: () => Promise<Record<string, ComponentType<any>>>;
  /** Features module */
  features?: () => Promise<Record<string, ComponentType<any>>>;
  /** Stores module */
  stores?: () => Promise<Record<string, any>>;
  /** API configuration */
  api?: {
    baseURL?: string;
    timeout?: number;
    headers?: Record<string, string>;
  };
  /** Authentication configuration */
  auth?: {
    tokenKey?: string;
    loginPath?: string;
    onAuthChange?: (isAuthenticated: boolean) => void;
  };
  /** Theme configuration */
  theme?: {
    defaultTheme?: string;
    themes?: Record<string, any>;
  };
  /** Internationalization configuration */
  i18n?: {
    defaultLocale?: string;
    locales?: string[];
    translations?: Record<string, Record<string, string>>;
  };
  /** Loading fallback component */
  loadingFallback?: ComponentType;
  /** Error boundary component */
  errorBoundary?: ComponentType<{ error: Error; resetError: () => void }>;
}

export interface AppInstance {
  mount: (selector?: string) => void;
  unmount: () => void;
  getRouter: () => RouteConfig;
  getStore: () => StoreRegistry;
  getApi: () => ApiClient;
  getAuth: () => AuthProvider;
}

export function createApp(config: AppConfig): AppInstance {
  let root: Root | null = null;
  let routes: RouteConfig[] = [];
  let storeRegistry: StoreRegistry | null = null;
  let apiClient: ApiClient | null = null;
  let authProvider: AuthProvider | null = null;
  let themeProvider: ThemeProviderType | null = null;
  let i18nProvider: I18nProviderType | null = null;

  // Initialize framework services
  const initializeFramework = async () => {
    // Discover and load modules
    const modules = await discoverModules(config);

    // Initialize API client
    apiClient = createApiClient(config.api || {});

    // Initialize stores
    if (config.stores) {
      const stores = await config.stores();
      storeRegistry = createStore(stores);
    } else {
      storeRegistry = createStore({});
    }

    // Initialize auth
    authProvider = createAuthProvider(config.auth || {});

    // Initialize theme
    themeProvider = createThemeProvider(config.theme || {});

    // Initialize i18n
    i18nProvider = createI18nProvider(config.i18n || {});

    // Auto-discover routes from pages
    if (config.pages) {
      const pages = await config.pages();
      routes = Object.entries(pages).map(([name, component]) => {
        // Convert "HomePage" -> "/home", "DashboardPage" -> "/dashboard"
        let path = name.replace(/Page$/, ''); // Remove "Page" suffix
        path = path.replace(/([A-Z])/g, '-$1').toLowerCase(); // Convert PascalCase to kebab-case
        path = path.replace(/^-/, ''); // Remove leading dash
        return {
          path: `/${path}`,
          component: React.lazy(() => Promise.resolve({ default: component })),
          meta: {
            title: name.replace(/Page$/, ''),
          },
        };
      });
      
      // Add default route to home page if it exists
      const homePage = Object.keys(pages).find(name => 
        name.toLowerCase().replace(/page$/, '') === 'home'
      );
      if (homePage) {
        routes.unshift({
          path: '/',
          component: React.lazy(() => Promise.resolve({ default: pages[homePage] })),
          meta: {
            title: 'Home',
          },
        });
      }
    }
  };

  const AppComponent: React.FC = () => {
    const [initialized, setInitialized] = React.useState(false);
    const [error, setError] = React.useState<Error | null>(null);

    React.useEffect(() => {
      initializeFramework()
        .then(() => setInitialized(true))
        .catch((err) => setError(err));
    }, []);

    if (error) {
      const ErrorBoundary = config.errorBoundary || DefaultErrorBoundary;
      return (
        <ErrorBoundary
          error={error}
          resetError={() => {
            setError(null);
            setInitialized(false);
            initializeFramework()
              .then(() => setInitialized(true))
              .catch((err) => setError(err));
          }}
        />
      );
    }

    if (!initialized || !storeRegistry || !apiClient || !authProvider || !themeProvider || !i18nProvider) {
      const LoadingFallback = config.loadingFallback || DefaultLoadingFallback;
      return <LoadingFallback />;
    }

    const router = createRouter(routes);

    return (
      <FrameworkContext.Provider
        value={{
          store: storeRegistry,
          api: apiClient,
          auth: authProvider,
          theme: themeProvider,
          i18n: i18nProvider,
        }}
      >
        <BrowserRouter>
          <ThemeProviderComponent value={themeProvider}>
            <I18nProviderComponent value={i18nProvider}>
              <AuthProviderComponent value={authProvider}>
                <Suspense fallback={<DefaultLoadingFallback />}>
                  {router}
                </Suspense>
              </AuthProviderComponent>
            </I18nProviderComponent>
          </ThemeProviderComponent>
        </BrowserRouter>
      </FrameworkContext.Provider>
    );
  };

  return {
    mount: (selector?: string) => {
      const rootElement = document.querySelector(selector || config.rootSelector || '#root');
      if (!rootElement) {
        throw new Error(`Root element not found: ${selector || config.rootSelector || '#root'}`);
      }
      root = createRoot(rootElement);
      root.render(<AppComponent />);
    },
    unmount: () => {
      if (root) {
        root.unmount();
        root = null;
      }
    },
    getRouter: () => routes as any,
    getStore: () => storeRegistry!,
    getApi: () => apiClient!,
    getAuth: () => authProvider!,
  };
}

const DefaultLoadingFallback: React.FC = () => (
  <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
    <div>Loading...</div>
  </div>
);

const DefaultErrorBoundary: React.FC<{ error: Error; resetError: () => void }> = ({ error, resetError }) => (
  <div style={{ padding: '20px' }}>
    <h1>Application Error</h1>
    <pre>{error.message}</pre>
    <button onClick={resetError}>Retry</button>
  </div>
);

