/**
 * Welcome Widget
 * Stereotype: Widget
 * 
 * Complex UI block with internal state.
 */

import { useState } from 'react';
import { useFramework } from '@your-org/react-framework';

interface WelcomeWidgetProps {
  message: string;
}

export default function WelcomeWidget({ message }: WelcomeWidgetProps) {
  const { i18n } = useFramework();
  const { t } = i18n;
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="welcome-widget">
      <h2>{t('welcome')}</h2>
      <p>{message}</p>
      <button onClick={() => setExpanded(!expanded)}>
        {expanded ? 'Collapse' : 'Expand'}
      </button>
      {expanded && <div>Additional content...</div>}
    </div>
  );
}

