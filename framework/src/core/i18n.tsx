/**
 * Internationalization Core
 * 
 * Provides i18n capabilities for the application
 */

import React, { createContext, useContext, ReactNode } from 'react';

export interface I18nConfig {
  defaultLocale?: string;
  locales?: string[];
  translations?: Record<string, Record<string, string>>;
}

export interface I18nProvider {
  locale: string;
  setLocale: (locale: string) => void;
  t: (key: string, params?: Record<string, string>) => string;
  availableLocales: string[];
}

const I18nContext = createContext<I18nProvider | null>(null);

export function createI18nProvider(config: I18nConfig = {}): I18nProvider {
  const defaultLocale = config.defaultLocale || 'en';
  const locales = config.locales || [defaultLocale];
  const translations = config.translations || {};
  // Use plain JavaScript state instead of useState (called outside React component)
  let locale = (typeof localStorage !== 'undefined' ? localStorage.getItem('app_locale') : null) || defaultLocale;

  const setLocale = (newLocale: string) => {
    if (!locales.includes(newLocale)) {
      console.warn(`Locale "${newLocale}" is not available`);
      return;
    }
    locale = newLocale;
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem('app_locale', newLocale);
    }
    if (typeof document !== 'undefined') {
      document.documentElement.setAttribute('lang', newLocale);
    }
  };

  const t = (key: string, params?: Record<string, string>): string => {
    const localeTranslations = translations[locale] || translations[defaultLocale] || {};
    let translation = localeTranslations[key] || key;

    // Replace parameters
    if (params) {
      Object.entries(params).forEach(([paramKey, paramValue]) => {
        translation = translation.replace(`{{${paramKey}}}`, paramValue);
      });
    }

    return translation;
  };

  // Initialize locale on creation
  if (typeof document !== 'undefined') {
    document.documentElement.setAttribute('lang', locale);
  }

  // Create a getter object that always returns current locale
  const provider: I18nProvider = {
    get locale() {
      return locale;
    },
    setLocale,
    t,
    availableLocales: locales,
  };

  return provider;
}

export function I18nProviderComponent({ value, children }: { value: I18nProvider; children: ReactNode }) {
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18nContext(): I18nProvider {
  const context = useContext(I18nContext);
  if (!context) {
    throw new Error('useI18nContext must be used within I18nProviderComponent');
  }
  return context;
}

