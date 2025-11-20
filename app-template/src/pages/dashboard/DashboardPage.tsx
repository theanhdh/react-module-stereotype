/**
 * Dashboard Page
 * Stereotype: Page
 */

import DashboardLayout from '@/layouts/DashboardLayout';
import DashboardFeature from '@/features/dashboard/DashboardFeature';

export default function DashboardPage() {
  return (
    <DashboardLayout>
      <DashboardFeature />
    </DashboardLayout>
  );
}

