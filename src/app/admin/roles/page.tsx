'use client';

import { useState, useEffect } from 'react';
import { getRoles, setRoles as setGlobalRoles, deleteRole as deleteGlobalRole } from '@/lib/roles';
import type { Role } from '@/lib/types';
import { Button } from '@/components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { PlusCircle, MoreHorizontal } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useToast } from '@/hooks/use-toast';
import RoleForm from '@/components/RoleForm';

export default function RoleManagementPage() {
  const [roles, setRoles] = useState<Role[]>([]);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingRole, setEditingRole] = useState<Role | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    setRoles(getRoles());
  }, []);

  const handleAddNew = () => {
    setEditingRole(null);
    setIsFormOpen(true);
  };

  const handleEdit = (role: Role) => {
    if (role.id === 'Admin') {
        toast({ variant: 'destructive', title: 'Action Not Allowed', description: 'The Admin role cannot be edited.' });
        return;
    }
    setEditingRole(role);
    setIsFormOpen(true);
  };

  const handleDelete = (roleId: string) => {
    if (roleId === 'Admin' || roleId === 'Cashier') {
        toast({ variant: 'destructive', title: 'Action Not Allowed', description: 'Default roles cannot be deleted.' });
        return;
    }
    deleteGlobalRole(roleId);
    setRoles(getRoles());
    toast({ title: 'Role Deleted', description: 'The role has been removed.' });
  };
  
  const handleSave = (roleData: Omit<Role, 'id'> & { id?: string }) => {
    setGlobalRoles(roleData);
    setRoles(getRoles());
    setIsFormOpen(false);
    setEditingRole(null);
    toast({ title: 'Role Saved', description: 'The role has been saved successfully.' });
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
            <h1 className="text-3xl font-bold tracking-tight">Roles & Permissions</h1>
            <p className="text-muted-foreground">Define what users can do based on their assigned role.</p>
        </div>
        <Button onClick={handleAddNew}>
          <PlusCircle className="mr-2 h-4 w-4" />
          Add New Role
        </Button>
      </div>
      <div className="border rounded-lg">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Role Name</TableHead>
              <TableHead>Permissions</TableHead>
              <TableHead>
                <span className="sr-only">Actions</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {roles.map((role) => (
              <TableRow key={role.id}>
                <TableCell className="font-medium">{role.name}</TableCell>
                <TableCell>{role.id === 'Admin' ? 'All' : `${role.permissions.length} permissions`}</TableCell>
                <TableCell className="text-right">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" className="h-8 w-8 p-0">
                        <span className="sr-only">Open menu</span>
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onClick={() => handleEdit(role)}>
                        Edit Permissions
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        className="text-destructive"
                        onClick={() => handleDelete(role.id)}
                      >
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
      {isFormOpen && (
        <RoleForm
            role={editingRole}
            onSave={handleSave}
            onOpenChange={setIsFormOpen}
        />
      )}
    </div>
  );
}
