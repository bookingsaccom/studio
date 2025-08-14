'use client';

import { useState, useEffect } from 'react';
import { getTables, setTables as setGlobalTables } from '@/lib/tables';
import type { Table as TableType } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Edit } from 'lucide-react';
import Link from 'next/link';

export default function FloorPlanPage() {
  const [tables, setTables] = useState<TableType[]>([]);

  useEffect(() => {
    setTables(getTables());
  }, []);

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Floor Plan</h1>
          <p className="text-muted-foreground">
            A visual representation of your restaurant's layout.
          </p>
        </div>
        <Button asChild>
            <Link href="/admin/table-management">
                <Edit className="mr-2 h-4 w-4" />
                Edit Tables & Layout
            </Link>
        </Button>
      </div>
      <Card>
        <CardHeader>
            <CardTitle>Restaurant Layout</CardTitle>
            <CardDescription>This is a read-only view of your table layout. To make changes, go to Table Management.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="relative w-full h-[600px] bg-muted/30 rounded-lg border-2 border-dashed">
            {tables.map((table) => (
              <div
                key={table.id}
                className={cn(
                  'absolute flex flex-col items-center justify-center bg-card border shadow-md transition-all',
                  'hover:shadow-xl hover:border-primary',
                  table.shape === 'rectangle' ? 'w-24 h-16 rounded-lg' : 'w-20 h-20 rounded-full'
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
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
