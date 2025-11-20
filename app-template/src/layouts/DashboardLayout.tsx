/**
 * Dashboard Layout
 * Stereotype: Layout
 */

import { Header, Sidebar } from '@/components';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="dashboard-layout">
      <Header />
      <div className="layout-content">
        <Sidebar />
        <main className="dashboard-main">{children}</main>
      </div>
    </div>
  );
}

