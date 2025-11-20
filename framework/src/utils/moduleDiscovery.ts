/**
 * Module Discovery Utilities
 * 
 * Auto-discovers modules based on file system conventions
 */

import type { ComponentType } from 'react';
import type { AppConfig } from '../core/app';

export interface DiscoveredModules {
  pages: Record<string, ComponentType<any>>;
  layouts: Record<string, ComponentType<any>>;
  features: Record<string, ComponentType<any>>;
  stores: Record<string, any>;
}

/**
 * Discovers modules from the application structure
 */
export async function discoverModules(config: AppConfig): Promise<DiscoveredModules> {
  const modules: DiscoveredModules = {
    pages: {},
    layouts: {},
    features: {},
    stores: {},
  };

  // Load pages
  if (config.pages) {
    const pagesModule = await config.pages();
    modules.pages = pagesModule;
  }

  // Load layouts
  if (config.layouts) {
    const layoutsModule = await config.layouts();
    modules.layouts = layoutsModule;
  }

  // Load features
  if (config.features) {
    const featuresModule = await config.features();
    modules.features = featuresModule;
  }

  // Load stores
  if (config.stores) {
    const storesModule = await config.stores();
    modules.stores = storesModule;
  }

  return modules;
}

/**
 * Validates module structure against stereotypes
 */
export function validateModuleStructure(modules: DiscoveredModules): {
  valid: boolean;
  errors: string[];
} {
  const errors: string[] = [];

  // Validate pages
  Object.entries(modules.pages).forEach(([name, component]) => {
    if (typeof component !== 'function' && typeof component !== 'object') {
      errors.push(`Page "${name}" must export a React component`);
    }
  });

  // Validate layouts
  Object.entries(modules.layouts).forEach(([name, component]) => {
    if (typeof component !== 'function' && typeof component !== 'object') {
      errors.push(`Layout "${name}" must export a React component`);
    }
  });

  // Validate stores
  Object.entries(modules.stores).forEach(([name, store]) => {
    if (!store.initialState || !store.actions) {
      errors.push(`Store "${name}" must have initialState and actions`);
    }
  });

  return {
    valid: errors.length === 0,
    errors,
  };
}

