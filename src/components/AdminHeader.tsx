'use client';

import { Coffee, Settings, Home } from 'lucide-react';
import { SidebarTrigger } from '@/components/ui/sidebar';
import Link from 'next/link';
import { Button } from './ui/button';

export default function AdminHeader() {
  return (
    <header className="flex items-center justify-between p-4 border-b border-border bg-card/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="flex items-center gap-2">
            <SidebarTrigger />
            <div className="flex items-center gap-2">
                <Coffee className="h-7 w-7 text-primary" />
                <h1 className="text-2xl font-bold tracking-tight text-foreground">Vendetta POS</h1>
                <span className="text-sm bg-primary/10 text-primary px-2 py-1 rounded-md font-medium">Admin</span>
            </div>
        </div>
      <div className="flex items-center gap-4 text-sm text-muted-foreground">
        <Button asChild variant="ghost" size="icon" className="h-8 w-8">
            <Link href="/" aria-label="Back to Point of Sale">
                <Home className="h-5 w-5" />
            </Link>
        </Button>
        <Button asChild variant="ghost" size="icon" className="h-8 w-8">
            <Link href="/admin/settings" aria-label="Settings">
                <Settings className="h-5 w-5" />
            </Link>
        </Button>
      </div>
    </header>
  );
}
