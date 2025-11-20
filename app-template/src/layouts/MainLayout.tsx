/**
 * Main Layout
 * Stereotype: Layout
 * 
 * Structural wrapper for page organization.
 */

import { Header, Footer } from '@/components';

export default function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="main-layout">
      <Header />
      <main className="main-content">{children}</main>
      <Footer />
    </div>
  );
}

