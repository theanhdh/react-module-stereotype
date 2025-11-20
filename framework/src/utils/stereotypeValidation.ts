/**
 * Stereotype Validation Utilities
 * 
 * Validates modules against their stereotype definitions
 */

import {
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
} from '../types/stereotypes';

/**
 * Validates a page module against the Page stereotype
 */
export function validatePageModule(module: any): module is PageModule {
  return (
    module &&
    typeof module === 'object' &&
    (typeof module.component === 'function' || typeof module.default === 'function')
  );
}

/**
 * Validates a layout module against the Layout stereotype
 */
export function validateLayoutModule(module: any): module is LayoutModule {
  return (
    module &&
    typeof module === 'object' &&
    (typeof module.component === 'function' || typeof module.default === 'function') &&
    typeof module.name === 'string'
  );
}

/**
 * Validates a store module against the Store stereotype
 */
export function validateStoreModule(module: any): module is StoreModule {
  return (
    module &&
    typeof module === 'object' &&
    typeof module.initialState === 'object' &&
    typeof module.actions === 'object'
  );
}

/**
 * Validates a service module against the Service stereotype
 */
export function validateServiceModule(module: any): module is ServiceModule {
  return (
    module &&
    typeof module === 'object' &&
    typeof module.name === 'string' &&
    typeof module.methods === 'object'
  );
}

/**
 * Generic stereotype validator
 */
export function validateStereotype(
  module: any,
  stereotype: 'page' | 'layout' | 'feature' | 'component' | 'widget' | 'service' | 'store' | 'hook' | 'api' | 'model' | 'adapter'
): boolean {
  switch (stereotype) {
    case 'page':
      return validatePageModule(module);
    case 'layout':
      return validateLayoutModule(module);
    case 'store':
      return validateStoreModule(module);
    case 'service':
      return validateServiceModule(module);
    default:
      return true; // Other stereotypes have more flexible validation
  }
}

