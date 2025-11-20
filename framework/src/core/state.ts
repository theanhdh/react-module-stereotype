/**
 * State Management Core
 * 
 * Provides centralized state management using Zustand
 */

import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';

export interface StoreConfig {
  name: string;
  initialState: Record<string, any>;
  actions: Record<string, (...args: any[]) => any>;
  persist?: boolean;
  devtools?: boolean;
}

export interface StoreRegistry {
  getStore: (name: string) => any;
  registerStore: (config: StoreConfig) => void;
  getAllStores: () => Record<string, any>;
}

const stores: Record<string, any> = {};

export function createStore(storeModules: Record<string, any>): StoreRegistry {
  // Register stores from modules
  Object.entries(storeModules).forEach(([name, module]) => {
    if (module.initialState && module.actions) {
      registerStore({
        name,
        initialState: module.initialState,
        actions: module.actions,
        persist: module.persist,
        devtools: module.devtools !== false,
      });
    }
  });

  return {
    getStore: (name: string) => {
      if (!stores[name]) {
        throw new Error(`Store "${name}" not found. Make sure it's registered.`);
      }
      return stores[name];
    },
    registerStore: (config: StoreConfig) => {
      registerStore(config);
    },
    getAllStores: () => stores,
  };
}

function registerStore(config: StoreConfig) {
  const { name, initialState, actions, persist: shouldPersist, devtools: enableDevtools } = config;

  let storeCreator = (set: any, get: any) => ({
    ...initialState,
    ...Object.entries(actions).reduce((acc, [actionName, actionFn]) => {
      acc[actionName] = (...args: any[]) => {
        const result = actionFn(set, get, ...args);
        return result;
      };
      return acc;
    }, {} as Record<string, any>),
  });

  if (shouldPersist) {
    storeCreator = persist(storeCreator, { name }) as any;
  }

  if (enableDevtools) {
    storeCreator = devtools(storeCreator, { name }) as any;
  }

  stores[name] = create(storeCreator);
}

