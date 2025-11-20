/**
 * Theme Core
 * 
 * Provides theming capabilities for the application
 */

import React, { createContext, useContext, ReactNode } from 'react';

export interface ThemeConfig {
  defaultTheme?: string;
  themes?: Record<string, any>;
}

export interface ThemeProvider {
  currentTheme: string;
  theme: any;
  setTheme: (themeName: string) => void;
  getTheme: (themeName?: string) => any;
}

const ThemeContext = createContext<ThemeProvider | null>(null);

export function createThemeProvider(config: ThemeConfig = {}): ThemeProvider {
  const defaultTheme = config.defaultTheme || 'default';
  const themes = config.themes || { default: {} };
  // Use plain JavaScript state instead of useState (called outside React component)
  let currentTheme = (typeof localStorage !== 'undefined' ? localStorage.getItem('app_theme') : null) || defaultTheme;

  const setTheme = (themeName: string) => {
    if (!themes[themeName]) {
      console.warn(`Theme "${themeName}" not found`);
      return;
    }
    currentTheme = themeName;
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem('app_theme', themeName);
    }
    if (typeof document !== 'undefined') {
      document.documentElement.setAttribute('data-theme', themeName);
    }
  };

  const getTheme = (themeName?: string) => {
    const theme = themeName || currentTheme;
    return themes[theme] || themes[defaultTheme] || {};
  };

  // Initialize theme on creation
  if (typeof document !== 'undefined') {
    document.documentElement.setAttribute('data-theme', currentTheme);
  }

  // Create a getter object that always returns current theme
  const provider: ThemeProvider = {
    get currentTheme() {
      return currentTheme;
    },
    get theme() {
      return getTheme();
    },
    setTheme,
    getTheme,
  };

  return provider;
}

export function ThemeProviderComponent({ value, children }: { value: ThemeProvider; children: ReactNode }) {
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useThemeContext(): ThemeProvider {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useThemeContext must be used within ThemeProviderComponent');
  }
  return context;
}

