'use client';

import { Coffee, Settings } from 'lucide-react';
import { SidebarTrigger } from '@/components/ui/sidebar';
import Link from 'next/link';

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
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <Link href="/admin/settings">
            <Settings className="h-5 w-5" />
        </Link>
      </div>
    </header>
  );
}
