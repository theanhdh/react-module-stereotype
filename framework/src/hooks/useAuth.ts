/**
 * useAuth Hook
 * 
 * Provides access to authentication
 */

import { useAuthContext } from '../core/auth';

export function useAuth() {
  return useAuthContext();
}

