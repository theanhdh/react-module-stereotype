/**
 * useHomeData Hook
 * Stereotype: Hook
 */

import { useState, useEffect } from 'react';
import { useApi } from '@your-org/react-framework';
import { HomeApi } from '@/api/home/HomeApi';

export function useHomeData() {
  const api = useApi();
  const [data, setData] = useState({ message: '' });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    HomeApi.getWelcomeMessage(api)
      .then((message) => {
        setData({ message });
        setLoading(false);
      })
      .catch(() => {
        setData({ message: 'Welcome!' });
        setLoading(false);
      });
  }, [api]);

  return { data, loading };
}

