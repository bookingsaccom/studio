import type { User } from './types';

let users: User[] = [
    { id: 'user-1', name: 'Admin User', email: 'admin@orderflow.com', role: 'Admin' },
    { id: 'user-2', name: 'Cashier User', email: 'cashier@orderflow.com', role: 'Cashier' },
];

export function getUsers(): User[] {
    return [...users];
}

export function setUsers(newUsers: User[]) {
    users = newUsers;
}
