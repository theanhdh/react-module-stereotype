/**
 * UserTable Widget
 * Stereotype: Widget
 */

import { useState, useEffect } from 'react';
import { useApi } from '@your-org/react-framework';
import { User } from '@/models/User';

export default function UserTableWidget() {
  const api = useApi();
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get<User[]>('/users')
      .then(setUsers)
      .finally(() => setLoading(false));
  }, [api]);

  if (loading) return <div>Loading users...</div>;

  return (
    <div className="user-table-widget">
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td>{`${user.firstName} ${user.lastName}`}</td>
              <td>{user.email}</td>
              <td>{user.role}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

