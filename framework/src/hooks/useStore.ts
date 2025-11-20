/**
 * useStore Hook
 * 
 * Provides access to a specific store
 */

import { useFrameworkContext } from '../context/FrameworkContext';

export function useStore<T = any>(storeName: string): T {
  const { store } = useFrameworkContext();
  const storeHook = store.getStore(storeName);
  // Zustand stores are hooks themselves, so we call it directly
  return storeHook() as T;
}

