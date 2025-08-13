'use client';

import { useState, useEffect } from 'react';
import { Coffee, Settings, Wifi, WifiOff } from 'lucide-react';
import Link from 'next/link';
import { Button } from './ui/button';

export default function Header() {
  const [isOnline, setIsOnline] = useState(true);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    if (typeof window !== 'undefined') {
      setIsOnline(navigator.onLine);
      window.addEventListener('online', handleOnline);
      window.addEventListener('offline', handleOffline);
    }

    return () => {
      if (typeof window !== 'undefined') {
        window.removeEventListener('online', handleOnline);
        window.removeEventListener('offline', handleOffline);
      }
    };
  }, []);

  return (
    <header className="flex items-center justify-between p-4 border-b border-border bg-card/80 backdrop-blur-sm sticky top-0 z-10">
      <div className="flex items-center gap-2">
        <Coffee className="h-7 w-7 text-primary" />
        <h1 className="text-2xl font-bold tracking-tight text-foreground">Vendetta POS</h1>
      </div>
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
            {isOnline ? (
            <>
                <Wifi className="h-4 w-4 text-green-500" />
                <span>Online</span>
            </>
            ) : (
            <>
                <WifiOff className="h-4 w-4 text-destructive" />
                <span className="text-destructive">Offline</span>
            </>
            )}
        </div>
        <Button asChild variant="outline" size="sm">
            <Link href="/admin">
                <Settings className="mr-2 h-4 w-4" />
                Admin
            </Link>
        </Button>
      </div>
    </header>
  );
}
