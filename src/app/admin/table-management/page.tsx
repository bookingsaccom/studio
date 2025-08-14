'use client';

import { useState, useEffect } from 'react';
import { getTables, setTables as setGlobalTables } from '@/lib/tables';
import type { Table as TableType } from '@/lib/types';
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
import TableForm from '@/components/TableForm';

export default function TableManagementPage() {
  const [tables, setTables] = useState<TableType[]>([]);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTable, setEditingTable] = useState<TableType | null>(null);

  useEffect(() => {
    setTables(getTables());
  }, []);

  const handleAddNew = () => {
    setEditingTable(null);
    setIsFormOpen(true);
  };

  const handleEdit = (table: TableType) => {
    setEditingTable(table);
    setIsFormOpen(true);
  };

  const handleDelete = (id: string) => {
    const updatedTables = tables.filter((table) => table.id !== id);
    setTables(updatedTables);
    setGlobalTables(updatedTables);
  };
  
  const handleSave = (tableData: Omit<TableType, 'id'> & { id?: string }) => {
    let updatedTables;
    if (editingTable && tableData.id) {
      updatedTables = tables.map(t => t.id === tableData.id ? { ...t, ...tableData } : t);
    } else {
      updatedTables = [...tables, { ...tableData, id: `tbl-${Date.now()}` } as TableType];
    }
    setTables(updatedTables);
    setGlobalTables(updatedTables);
    setIsFormOpen(false);
    setEditingTable(null);
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
            <h1 className="text-3xl font-bold tracking-tight">Table Management</h1>
            <p className="text-muted-foreground">Manage your restaurant's tables.</p>
        </div>
        <Button onClick={handleAddNew}>
          <PlusCircle className="mr-2 h-4 w-4" />
          Add New Table
        </Button>
      </div>
      <div className="border rounded-lg">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Number</TableHead>
              <TableHead>Name/Descriptor</TableHead>
              <TableHead>Capacity</TableHead>
              <TableHead>
                <span className="sr-only">Actions</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {tables.map((table) => (
              <TableRow key={table.id}>
                <TableCell className="font-medium">{table.number}</TableCell>
                <TableCell>{table.name || '-'}</TableCell>
                <TableCell>{table.capacity}</TableCell>
                <TableCell className="text-right">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" className="h-8 w-8 p-0">
                        <span className="sr-only">Open menu</span>
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onClick={() => handleEdit(table)}>
                        Edit
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        className="text-destructive"
                        onClick={() => handleDelete(table.id)}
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
        <TableForm
            table={editingTable}
            onSave={handleSave}
            onOpenChange={setIsFormOpen}
        />
      )}
    </div>
  );
}
