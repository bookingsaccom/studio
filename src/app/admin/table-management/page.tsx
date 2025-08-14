'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function TableManagementPage() {
  return (
    <div>
      <div className="mb-6">
        <h1 className="text-3xl font-bold tracking-tight">Table Management</h1>
        <p className="text-muted-foreground">
          Oversee your restaurant's floor plan and table statuses.
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Coming Soon</CardTitle>
          <CardDescription>
            The table management feature is currently under development.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p>Soon you'll be able to create floor plans, assign orders to tables, and track table occupancy.</p>
        </CardContent>
      </Card>
    </div>
  );
}
