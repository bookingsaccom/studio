'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function LoyaltyPage() {
  return (
    <div>
      <div className="mb-6">
        <h1 className="text-3xl font-bold tracking-tight">Loyalty Program</h1>
        <p className="text-muted-foreground">
          Manage your customer loyalty and rewards programs.
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Coming Soon</CardTitle>
          <CardDescription>
            The loyalty program management feature is currently under development.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p>Check back soon to configure rewards, manage members, and view loyalty analytics.</p>
        </CardContent>
      </Card>
    </div>
  );
}
