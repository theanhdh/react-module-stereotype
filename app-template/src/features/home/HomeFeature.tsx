/**
 * Home Feature
 * Stereotype: Feature
 * 
 * Self-contained business feature module.
 */

import { WelcomeWidget } from '@/widgets';
import { useHomeData } from './hooks/useHomeData';

export default function HomeFeature() {
  const { data, loading } = useHomeData();

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <div className="home-feature">
      <WelcomeWidget message={data.message} />
    </div>
  );
}

