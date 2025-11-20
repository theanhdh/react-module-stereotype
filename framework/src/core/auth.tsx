/**
 * Authentication Core
 * 
 * Handles authentication state and token management
 */

import React, { createContext, useContext, ReactNode } from 'react';

export interface AuthConfig {
  tokenKey?: string;
  loginPath?: string;
  onAuthChange?: (isAuthenticated: boolean) => void;
}

export interface AuthProvider {
  isAuthenticated: boolean;
  user: any | null;
  login: (token: string, user?: any) => void;
  logout: () => void;
  setUser: (user: any) => void;
}

const AuthContext = createContext<AuthProvider | null>(null);

export function createAuthProvider(config: AuthConfig = {}): AuthProvider {
  const tokenKey = config.tokenKey || 'auth_token';
  // Use plain JavaScript state instead of useState (called outside React component)
  let isAuthenticated = typeof localStorage !== 'undefined' ? !!localStorage.getItem(tokenKey) : false;
  let user: any | null = null;

  const login = (token: string, userData?: any) => {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(tokenKey, token);
    }
    isAuthenticated = true;
    if (userData) {
      user = userData;
    }
    if (config.onAuthChange) {
      config.onAuthChange(true);
    }
  };

  const logout = () => {
    if (typeof localStorage !== 'undefined') {
      localStorage.removeItem(tokenKey);
    }
    isAuthenticated = false;
    user = null;
    if (config.onAuthChange) {
      config.onAuthChange(false);
    }
    if (config.loginPath && typeof window !== 'undefined') {
      window.location.href = config.loginPath;
    }
  };

  const setUser = (userData: any) => {
    user = userData;
  };

  // Create a getter object that always returns current state
  const provider: AuthProvider = {
    get isAuthenticated() {
      return isAuthenticated;
    },
    get user() {
      return user;
    },
    login,
    logout,
    setUser,
  };

  return provider;
}

export function AuthProviderComponent({ value, children }: { value: AuthProvider; children: ReactNode }) {
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuthContext(): AuthProvider {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuthContext must be used within AuthProviderComponent');
  }
  return context;
}

