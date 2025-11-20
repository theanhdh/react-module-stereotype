/**
 * Users Page
 * Stereotype: Page
 */

import DashboardLayout from '@/layouts/DashboardLayout';
import UsersFeature from '@/features/users/UsersFeature';

export default function UsersPage() {
  return (
    <DashboardLayout>
      <UsersFeature />
    </DashboardLayout>
  );
}

