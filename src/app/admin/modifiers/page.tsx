'use client';

import { useState, useEffect } from 'react';
import { getModifierGroups, setModifierGroups as setGlobalModifierGroups } from '@/lib/modifiers';
import type { ModifierGroup } from '@/lib/types';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { PlusCircle, MoreHorizontal } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import ModifierGroupForm from '@/components/ModifierGroupForm';

export default function ModifierManagementPage() {
  const [modifierGroups, setModifierGroups] = useState<ModifierGroup[]>([]);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingGroup, setEditingGroup] = useState<ModifierGroup | null>(null);

  useEffect(() => {
    setModifierGroups(getModifierGroups());
  }, []);

  const handleAddNew = () => {
    setEditingGroup(null);
    setIsFormOpen(true);
  };

  const handleEdit = (group: ModifierGroup) => {
    setEditingGroup(group);
    setIsFormOpen(true);
  };

  const handleDelete = (id: string) => {
    const updatedGroups = modifierGroups.filter((group) => group.id !== id);
    setModifierGroups(updatedGroups);
    setGlobalModifierGroups(updatedGroups);
  };
  
  const handleSave = (groupData: ModifierGroup) => {
    let updatedGroups;
    if (editingGroup && groupData.id) {
      updatedGroups = modifierGroups.map(group => group.id === groupData.id ? groupData : group);
    } else {
      updatedGroups = [...modifierGroups, { ...groupData, id: `mod-group-${Date.now()}` }];
    }
    setModifierGroups(updatedGroups);
    setGlobalModifierGroups(updatedGroups);
    setIsFormOpen(false);
    setEditingGroup(null);
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
            <h1 className="text-3xl font-bold tracking-tight">Modifier Groups</h1>
            <p className="text-muted-foreground">Create and manage groups of item modifications.</p>
        </div>
        <Button onClick={handleAddNew}>
          <PlusCircle className="mr-2 h-4 w-4" />
          Add New Group
        </Button>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>All Modifier Groups</CardTitle>
          <CardDescription>View and manage all available modifier groups for your menu items.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Group Name</TableHead>
                <TableHead>Options</TableHead>
                <TableHead>
                  <span className="sr-only">Actions</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {modifierGroups.map((group) => (
                <TableRow key={group.id}>
                  <TableCell className="font-medium">{group.name}</TableCell>
                  <TableCell>
                    <div className="flex flex-wrap gap-1">
                      {group.options.map(opt => (
                        <Badge key={opt.id} variant="secondary">{opt.name} (+${opt.price.toFixed(2)})</Badge>
                      ))}
                    </div>
                  </TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-8 w-8 p-0">
                          <span className="sr-only">Open menu</span>
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => handleEdit(group)}>
                          Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          className="text-destructive"
                          onClick={() => handleDelete(group.id)}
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
        </CardContent>
      </Card>
      
      {isFormOpen && (
        <ModifierGroupForm
            group={editingGroup}
            onSave={handleSave}
            onOpenChange={setIsFormOpen}
        />
      )}
    </div>
  );
}
