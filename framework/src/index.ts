/**
 * @your-org/react-framework
 * Enterprise React Application Framework
 * 
 * This framework provides convention-based auto-wiring for React applications,
 * allowing developers to focus on business logic rather than infrastructure setup.
 */

export { createApp, type AppConfig, type AppInstance } from './core/app';
export { createRouter, type RouteConfig } from './core/routing';
export { createStore, type StoreConfig } from './core/state';
export { createApiClient, type ApiConfig, type ApiClient } from './core/api';
export { createAuthProvider, type AuthConfig } from './core/auth';
export { createThemeProvider, type ThemeConfig } from './core/theme';
export { createI18nProvider, type I18nConfig } from './core/i18n';

// Framework hooks
export { useFramework } from './hooks/useFramework';
export { useStore } from './hooks/useStore';
export { useApi } from './hooks/useApi';
export { useAuth } from './hooks/useAuth';
export { useThemeContext } from './core/theme';
export { useI18nContext } from './core/i18n';

// Framework utilities
export { discoverModules } from './utils/moduleDiscovery';
export { validateStereotype } from './utils/stereotypeValidation';

// Types
export type {
  PageModule,
  LayoutModule,
  FeatureModule,
  ComponentModule,
  WidgetModule,
  ServiceModule,
  StoreModule,
  HookModule,
  ApiModule,
  ModelModule,
  AdapterModule,
} from './types/stereotypes';

