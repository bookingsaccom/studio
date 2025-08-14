'use client';

import { useState, useEffect } from 'react';
import { getRoles, setRoles as setGlobalRoles, allPermissions } from '@/lib/roles';
import type { Role, Permission } from '@/lib/types';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';

export default function RoleManagementPage() {
  const [roles, setRoles] = useState<Role[]>([]);
  const { toast } = useToast();

  useEffect(() => {
    setRoles(getRoles());
  }, []);

  const handlePermissionChange = (roleId: string, permissionId: Permission, checked: boolean) => {
    setRoles(prevRoles =>
      prevRoles.map(role => {
        if (role.id === roleId) {
          const newPermissions = checked
            ? [...role.permissions, permissionId]
            : role.permissions.filter(p => p !== permissionId);
          return { ...role, permissions: newPermissions };
        }
        return role;
      })
    );
  };

  const handleSaveChanges = () => {
    setGlobalRoles(roles);
    toast({
      title: 'Permissions Saved',
      description: 'Role permissions have been updated successfully.',
    });
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Roles & Permissions</h1>
          <p className="text-muted-foreground">Define what users can do based on their assigned role.</p>
        </div>
        <Button onClick={handleSaveChanges}>Save All Changes</Button>
      </div>
      <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-2">
        {roles.map(role => (
          <Card key={role.id}>
            <CardHeader>
              <CardTitle>{role.name}</CardTitle>
              <CardDescription>Permissions for the {role.name} role.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {allPermissions.map(permission => (
                <div key={permission.id} className="flex items-center space-x-3">
                  <Checkbox
                    id={`${role.id}-${permission.id}`}
                    checked={role.permissions.includes(permission.id)}
                    onCheckedChange={(checked) => handlePermissionChange(role.id, permission.id, !!checked)}
                    disabled={role.id === 'Admin'}
                  />
                  <Label htmlFor={`${role.id}-${permission.id}`} className="font-normal">
                    {permission.label}
                  </Label>
                </div>
              ))}
            </CardContent>
            {role.id === 'Admin' && (
                <CardFooter>
                    <p className="text-xs text-muted-foreground">
                        The Administrator role always has all permissions.
                    </p>
                </CardFooter>
            )}
          </Card>
        ))}
      </div>
    </div>
  );
}
