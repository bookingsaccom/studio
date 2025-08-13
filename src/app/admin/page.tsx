'use client';

import Link from 'next/link';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { BarChart, ClipboardList, Settings, ArrowUpRight } from 'lucide-react';

export default function AdminDashboard() {
  const quickLinks = [
    {
      title: 'Manage Menu',
      description: 'Add, edit, or remove menu items.',
      href: '/admin/menu',
      icon: ClipboardList,
    },
    {
      title: 'View Reports',
      description: 'Analyze sales and performance.',
      href: '/admin/reports',
      icon: BarChart,
    },
    {
      title: 'App Settings',
      description: 'Configure application settings.',
      href: '/admin/settings',
      icon: Settings,
    },
  ];

  return (
    <div className="container mx-auto p-4 md:p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">Admin Dashboard</h1>
        <p className="text-muted-foreground">
          Welcome back! Here's a quick overview of your restaurant management.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {quickLinks.map((link) => (
          <Card key={link.title} className="hover:shadow-md transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-lg font-medium">
                {link.title}
              </CardTitle>
              <link.icon className="h-6 w-6 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                {link.description}
              </p>
              <Button asChild variant="outline" size="sm">
                <Link href={link.href}>
                  Go to {link.title.split(' ')[0]}
                  <ArrowUpRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
