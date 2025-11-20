/**
 * Module Stereotype Type Definitions
 * 
 * These types define the contract for each module stereotype in the framework.
 * All modules must conform to these interfaces.
 */

import { ComponentType, ReactNode } from 'react';

/**
 * Page Module Stereotype
 * Top-level route components that compose features and layouts
 */
export interface PageModule {
  /** The page component */
  component: ComponentType<any>;
  /** Route path (auto-discovered from file location or explicitly defined) */
  path?: string;
  /** Route metadata */
  meta?: {
    title?: string;
    requiresAuth?: boolean;
    roles?: string[];
  };
}

/**
 * Layout Module Stereotype
 * Structural wrappers for page organization
 */
export interface LayoutModule {
  /** The layout component */
  component: ComponentType<{ children: ReactNode }>;
  /** Layout name/identifier */
  name: string;
}

/**
 * Feature Module Stereotype
 * Self-contained business feature modules
 */
export interface FeatureModule {
  /** The feature component */
  component: ComponentType<any>;
  /** Feature name/identifier */
  name: string;
  /** Feature metadata */
  meta?: {
    title?: string;
    description?: string;
  };
}

/**
 * Component Module Stereotype
 * Reusable presentational/container components
 */
export interface ComponentModule {
  /** The component */
  component: ComponentType<any>;
  /** Component name */
  name: string;
  /** Component props interface (for documentation) */
  props?: Record<string, any>;
}

/**
 * Widget Module Stereotype
 * Complex UI blocks with internal state
 */
export interface WidgetModule {
  /** The widget component */
  component: ComponentType<any>;
  /** Widget name */
  name: string;
  /** Widget configuration */
  config?: Record<string, any>;
}

/**
 * Service Module Stereotype
 * Business logic and operations
 */
export interface ServiceModule {
  /** Service name */
  name: string;
  /** Service methods */
  methods: Record<string, (...args: any[]) => any>;
}

/**
 * Store Module Stereotype
 * State management stores
 */
export interface StoreModule {
  /** Store name */
  name: string;
  /** Store initial state */
  initialState: Record<string, any>;
  /** Store actions */
  actions: Record<string, (...args: any[]) => any>;
}

/**
 * Hook Module Stereotype
 * Reusable React hooks
 */
export interface HookModule {
  /** Hook name */
  name: string;
  /** The hook function */
  hook: (...args: any[]) => any;
}

/**
 * API Module Stereotype
 * API endpoint definitions
 */
export interface ApiModule {
  /** API group name */
  name: string;
  /** API endpoints */
  endpoints: Record<string, {
    method: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
    url: string;
    params?: Record<string, any>;
  }>;
}

/**
 * Model Module Stereotype
 * Data structure definitions
 */
export interface ModelModule {
  /** Model name */
  name: string;
  /** Model schema (Zod, Yup, etc.) */
  schema?: any;
  /** TypeScript type definition */
  type?: any;
}

/**
 * Adapter Module Stereotype
 * External system integration adapters
 */
export interface AdapterModule {
  /** Adapter name */
  name: string;
  /** Adapter interface */
  interface: Record<string, any>;
}

