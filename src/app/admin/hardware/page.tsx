'use client';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { CheckCircle, XCircle, Settings, HardDrive } from 'lucide-react';

const devices = [
  {
    name: 'Receipt Printer',
    status: 'connected',
    description: 'For printing customer receipts.',
  },
  {
    name: 'EFTPOS Terminal',
    status: 'disconnected',
    description: 'For processing card payments.',
  },
  {
    name: 'Cash Drawer',
    status: 'disconnected',
    description: 'Connected via receipt printer.',
  },
  {
    name: 'Barcode Scanner',
    status: 'connected',
    description: 'For scanning items and coupons.',
  },
  {
    name: 'Kitchen Display System (KDS)',
    status: 'connected',
    description: 'Displays orders for kitchen staff.',
  },
    {
    name: 'Customer Facing Display',
    status: 'disconnected',
    description: 'Shows order details to the customer.',
  },
];

export default function HardwarePage() {
    const { toast } = useToast();

    const handleConfigure = (deviceName: string) => {
        toast({
            title: `Configure ${deviceName}`,
            description: 'Hardware configuration is not yet implemented.',
        });
    }

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-3xl font-bold tracking-tight">Hardware Management</h1>
        <p className="text-muted-foreground">
          Connect and manage your external POS devices.
        </p>
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {devices.map((device) => (
          <Card key={device.name}>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>{device.name}</span>
                {device.status === 'connected' ? (
                  <CheckCircle className="h-6 w-6 text-green-500" />
                ) : (
                  <XCircle className="h-6 w-6 text-destructive" />
                )}
              </CardTitle>
              <CardDescription>{device.description}</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="flex items-center text-sm">
                    <span className="text-muted-foreground mr-2">Status:</span>
                    <span className={device.status === 'connected' ? 'text-green-600' : 'text-destructive'}>
                        {device.status === 'connected' ? 'Connected' : 'Disconnected'}
                    </span>
                </div>
            </CardContent>
            <CardFooter>
              <Button variant="outline" onClick={() => handleConfigure(device.name)}>
                <Settings className="mr-2 h-4 w-4" />
                Configure
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
