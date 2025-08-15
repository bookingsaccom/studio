import type { User } from './types';

const STORAGE_KEY = 'vendetta-pos-users';

const defaultUsers: User[] = [
    { id: 'user-1', name: 'Admin User', email: 'admin@orderflow.com', role: 'Admin' },
    { id: 'user-2', name: 'Cashier User', email: 'cashier@orderflow.com', role: 'Cashier' },
];

function getStoredUsers(): User[] {
  if (typeof window === 'undefined') {
    return defaultUsers;
  }
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch (e) {
      console.error("Failed to parse users from localStorage", e);
      return defaultUsers;
    }
  }
  return defaultUsers;
}

let users: User[] = getStoredUsers();


export function getUsers(): User[] {
    return [...users];
}

export function setUsers(newUsers: User[]) {
    users = newUsers;
    if (typeof window !== 'undefined') {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
    }
}
