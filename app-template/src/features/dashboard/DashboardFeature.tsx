/**
 * Dashboard Feature
 * Stereotype: Feature
 */

import { useStore } from '@your-org/react-framework';
import { DashboardWidget } from '@/widgets';
import { StatsCard } from '@/components';

export default function DashboardFeature() {
  const userStore = useStore('user');

  return (
    <div className="dashboard-feature">
      <h1>Dashboard</h1>
      <p>Welcome, {userStore.user?.name || 'User'}!</p>
      <div className="stats-grid">
        <StatsCard title="Total Users" value="1,234" />
        <StatsCard title="Active Sessions" value="567" />
      </div>
      <DashboardWidget />
    </div>
  );
}

