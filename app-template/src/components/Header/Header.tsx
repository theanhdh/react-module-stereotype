/**
 * Header Component
 * Stereotype: Component
 * 
 * Reusable presentational component.
 */

import { useAuth } from '@your-org/react-framework';
import { Button } from '@/components';

export default function Header() {
  const auth = useAuth();

  return (
    <header className="header">
      <div className="header-content">
        <h1>My App</h1>
        <nav>
          {auth.isAuthenticated ? (
            <Button label="Logout" onClick={auth.logout} />
          ) : (
            <Button label="Login" onClick={() => window.location.href = '/login'} />
          )}
        </nav>
      </div>
    </header>
  );
}

