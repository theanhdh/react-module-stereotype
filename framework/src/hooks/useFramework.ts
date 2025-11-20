/**
 * useFramework Hook
 * 
 * Provides access to all framework services
 */

import { useFrameworkContext } from '../context/FrameworkContext';

export function useFramework() {
  return useFrameworkContext();
}

