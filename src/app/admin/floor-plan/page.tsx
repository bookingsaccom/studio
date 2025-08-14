'use client';

import { useState, useEffect, useRef } from 'react';
import { getTables, setTables as setGlobalTables } from '@/lib/tables';
import type { Table as TableType } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { PlusCircle, MoreHorizontal } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import TableForm from '@/components/TableForm';
import { useToast } from '@/hooks/use-toast';


export default function FloorPlanPage() {
  const [tables, setTables] = useState<TableType[]>([]);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTable, setEditingTable] = useState<TableType | null>(null);
  
  const [draggingTable, setDraggingTable] = useState<{ id: string; offsetX: number; offsetY: number } | null>(null);
  const layoutRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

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
    toast({ title: 'Table Deleted', description: 'The table has been removed from the floor plan.' });
  };
  
  const handleSave = (tableData: Omit<TableType, 'id' | 'x' | 'y'> & { id?: string }) => {
    let updatedTables;
    if (editingTable && tableData.id) {
      updatedTables = tables.map(t => t.id === tableData.id ? { ...t, ...tableData } : t);
    } else {
      updatedTables = [...tables, { ...tableData, id: `tbl-${Date.now()}`, x: 10, y: 10 } as TableType];
    }
    setTables(updatedTables);
    setGlobalTables(updatedTables);
    setIsFormOpen(false);
    setEditingTable(null);
    toast({ title: 'Table Saved', description: 'The table details have been updated.' });
  };
  
  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>, table: TableType) => {
    if (!layoutRef.current) return;
    const layoutRect = layoutRef.current.getBoundingClientRect();
    const targetRect = e.currentTarget.getBoundingClientRect();
    setDraggingTable({
      id: table.id,
      offsetX: e.clientX - targetRect.left,
      offsetY: e.clientY - targetRect.top,
    });
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!draggingTable || !layoutRef.current) return;

    const layoutRect = layoutRef.current.getBoundingClientRect();
    const newX = e.clientX - layoutRect.left - draggingTable.offsetX;
    const newY = e.clientY - layoutRect.top - draggingTable.offsetY;

    setTables(prevTables =>
      prevTables.map(t =>
        t.id === draggingTable.id ? { ...t, x: Math.max(0, newX), y: Math.max(0, newY) } : t
      )
    );
  };

  const handleMouseUp = () => {
    if (draggingTable) {
        setGlobalTables(tables);
        setDraggingTable(null);
        toast({ title: 'Layout Updated', description: 'Table position has been saved.'});
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Floor Plan Editor</h1>
          <p className="text-muted-foreground">
            Drag and drop tables to arrange your layout. Add or edit tables as needed.
          </p>
        </div>
        <Button onClick={handleAddNew}>
          <PlusCircle className="mr-2 h-4 w-4" />
          Add New Table
        </Button>
      </div>
      <Card>
        <CardHeader>
            <CardTitle>Restaurant Layout</CardTitle>
            <CardDescription>Click and drag tables to move them. Use the menu on each table to edit or delete.</CardDescription>
        </CardHeader>
        <CardContent>
          <div
            ref={layoutRef}
            className="relative w-full h-[600px] bg-muted/30 rounded-lg border-2 border-dashed overflow-hidden"
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
          >
            {tables.map((table) => (
              <div
                key={table.id}
                onMouseDown={(e) => handleMouseDown(e, table)}
                className={cn(
                  'absolute flex flex-col items-center justify-center bg-card border shadow-md transition-shadow cursor-grab',
                  'hover:shadow-xl hover:border-primary',
                  table.shape === 'rectangle' ? 'w-24 h-16 rounded-lg' : 'w-20 h-20 rounded-full',
                   draggingTable?.id === table.id && 'shadow-2xl scale-105 cursor-grabbing z-10'
                )}
                style={{
                  left: `${table.x}px`,
                  top: `${table.y}px`,
                }}
              >
                <div className="font-bold text-lg">{table.number}</div>
                <div className="text-xs text-muted-foreground">
                  {table.name || `Cap: ${table.capacity}`}
                </div>
                <div className="absolute top-1 right-1">
                     <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" className="h-6 w-6 p-0 opacity-50 hover:opacity-100">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => handleEdit(table)}>
                            Edit Details
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            className="text-destructive"
                            onClick={() => handleDelete(table.id)}
                          >
                            Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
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
