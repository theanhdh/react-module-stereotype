/**
 * User Store
 * Stereotype: Store
 * 
 * Global state management for user data.
 */

export const UserStore = {
  initialState: {
    user: null as any,
    isLoading: false,
    error: null as string | null,
  },
  actions: {
    setUser: (set: any, _get: any, user: any) => {
      set({ user });
    },
    setLoading: (set: any, _get: any, isLoading: boolean) => {
      set({ isLoading });
    },
    setError: (set: any, _get: any, error: string | null) => {
      set({ error });
    },
    clearUser: (set: any, _get: any) => {
      set({ user: null, error: null });
    },
  },
  persist: true,
  devtools: true,
};

