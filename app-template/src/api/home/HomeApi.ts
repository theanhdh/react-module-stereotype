/**
 * Home API
 * Stereotype: API
 * 
 * API endpoint definitions for home feature.
 */

import type { ApiClient } from '@your-org/react-framework';

export const HomeApi = {
  getWelcomeMessage: async (api: ApiClient): Promise<string> => {
    const response = await api.get<{ message: string }>('/home/welcome');
    return response.message;
  },
};

