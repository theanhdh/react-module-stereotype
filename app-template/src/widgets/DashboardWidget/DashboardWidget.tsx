/**
 * Dashboard Widget
 * Stereotype: Widget
 */

import { useState, useEffect } from 'react';
import { useApi } from '@your-org/react-framework';

export default function DashboardWidget() {
  const api = useApi();
  const [data, setData] = useState([]);

  useEffect(() => {
    api.get('/dashboard/stats')
      .then((responseData) => {
        setData(responseData);
      })
      .catch(() => setData([]));
  }, [api]);

  return (
    <div className="dashboard-widget">
      <h3>Dashboard Statistics</h3>
      {/* Widget content */}
    </div>
  );
}

