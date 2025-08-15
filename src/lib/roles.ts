import type { Role, Permission, UserRole } from './types';

const STORAGE_KEY = 'vendetta-pos-roles';

export const allPermissions: { id: Permission, label: string }[] = [
    { id: 'manage_menu_items', label: 'Manage Menu Items' },
    { id: 'manage_modifiers', label: 'Manage Modifiers' },
    { id: 'manage_categories', label: 'Manage Categories' },
    { id: 'manage_tables', label: 'Manage Tables' },
    { id: 'manage_floor_plan', label: 'Manage Floor Plan' },
    { id: 'manage_loyalty', label: 'Manage Loyalty Program' },
    { id: 'view_reports', label: 'View Reports' },
    { id: 'manage_settings', label: 'Manage General Settings' },
    { id: 'manage_users', label: 'Manage Users' },
    { id: 'manage_roles', label: 'Manage Roles & Permissions' },
    { id: 'manage_hardware', label: 'Manage Hardware' },
];

const defaultRoles: Role[] = [
    {
        id: 'Admin',
        name: 'Administrator',
        permissions: allPermissions.map(p => p.id), // Admin has all permissions
    },
    {
        id: 'Cashier',
        name: 'Cashier',
        permissions: [], // Cashier has no permissions by default
    },
];

function getStoredRoles(): Role[] {
  if (typeof window === 'undefined') {
    return defaultRoles;
  }
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch (e) {
      console.error("Failed to parse roles from localStorage", e);
      return defaultRoles;
    }
  }
  return defaultRoles;
}

let roles: Role[] = getStoredRoles();

function saveRoles() {
    if (typeof window !== 'undefined') {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(roles));
    }
}

export function getRoles(): Role[] {
    return [...roles].sort((a,b) => a.name.localeCompare(b.name));
}

export function setRoles(roleData: Omit<Role, 'id'> & { id?: string }) {
    if (roleData.id) {
        // Update existing role
        roles = roles.map(r => r.id === roleData.id ? { ...r, ...roleData, id: r.id } : r);
    } else {
        // Add new role
        const newId = roleData.name.replace(/\s+/g, '_').toUpperCase() as UserRole;
        roles.push({ ...roleData, id: newId });
    }
    saveRoles();
}

export function deleteRole(roleId: string) {
    // Prevent deleting default roles
    if (roleId === 'Admin' || roleId === 'Cashier') {
        console.error('Cannot delete default roles.');
        return;
    }
    roles = roles.filter(r => r.id !== roleId);
    saveRoles();
}
