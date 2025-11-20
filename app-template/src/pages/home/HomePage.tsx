/**
 * Home Page
 * Stereotype: Page
 * 
 * This is a top-level route component that composes features and layouts.
 */

import MainLayout from '@/layouts/MainLayout';
import HomeFeature from '@/features/home/HomeFeature';

export default function HomePage() {
  return (
    <MainLayout>
      <HomeFeature />
    </MainLayout>
  );
}

