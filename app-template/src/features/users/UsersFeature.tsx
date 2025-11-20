/**
 * Users Feature
 * Stereotype: Feature
 */

import { useState } from 'react';
import { UserTableWidget } from '@/widgets';
import { Button } from '@/components';
import { UserService } from '@/services/user/UserService';

export default function UsersFeature() {
  const [users] = useState([]);

  const handleExport = () => {
    const csv = UserService.exportToCSV(users);
    // Download logic
    console.log('Exporting CSV:', csv);
  };

  return (
    <div className="users-feature">
      <div className="feature-header">
        <h1>Users</h1>
        <Button label="Export CSV" onClick={handleExport} />
      </div>
      <UserTableWidget />
    </div>
  );
}

