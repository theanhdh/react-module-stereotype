/**
 * Framework Context
 * 
 * Provides access to framework services throughout the application
 */

import React, { createContext, useContext } from 'react';
import { StoreRegistry } from '../core/state';
import { ApiClient } from '../core/api';
import { AuthProvider as AuthProviderType } from '../core/auth';
import { ThemeProvider as ThemeProviderType } from '../core/theme';
import { I18nProvider as I18nProviderType } from '../core/i18n';

export interface FrameworkContextValue {
  store: StoreRegistry;
  api: ApiClient;
  auth: AuthProviderType;
  theme: ThemeProviderType;
  i18n: I18nProviderType;
}

export const FrameworkContext = createContext<FrameworkContextValue | null>(null);

export function useFrameworkContext(): FrameworkContextValue {
  const context = useContext(FrameworkContext);
  if (!context) {
    throw new Error('useFrameworkContext must be used within FrameworkContext.Provider');
  }
  return context;
}

