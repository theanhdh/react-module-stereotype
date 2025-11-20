/**
 * User Service
 * Stereotype: Service
 * 
 * Business logic and operations.
 */

import { User } from '@/models/User';

export class UserService {
  /**
   * Validates user email
   */
  static validateEmail(email: string): boolean {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  /**
   * Formats user full name
   */
  static formatFullName(user: User): string {
    return `${user.firstName} ${user.lastName}`.trim();
  }

  /**
   * Exports users to CSV format
   */
  static exportToCSV(users: User[]): string {
    const headers = ['ID', 'Name', 'Email', 'Role'];
    const rows = users.map(user => [
      user.id,
      this.formatFullName(user),
      user.email,
      user.role,
    ]);

    return [headers, ...rows]
      .map(row => row.join(','))
      .join('\n');
  }

  /**
   * Calculates user age from birth date
   */
  static calculateAge(birthDate: Date): number {
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    
    return age;
  }
}

