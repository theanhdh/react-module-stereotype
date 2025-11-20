/**
 * useApi Hook
 * 
 * Provides access to the API client
 */

import { useFrameworkContext } from '../context/FrameworkContext';

export function useApi() {
  const { api } = useFrameworkContext();
  return api;
}

