'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { ChefHat, PackageCheck, PartyPopper } from 'lucide-react';

interface OrderStatusProps {
  onNewOrder: () => void;
}

type Status = 'preparing' | 'ready' | 'completed';

const statusInfo = {
  preparing: {
    icon: <ChefHat className="h-12 w-12 text-primary" />,
    title: 'We are preparing your order!',
    description: 'Our team is handcrafting your items with care.',
    progress: 33,
  },
  ready: {
    icon: <PackageCheck className="h-12 w-12 text-green-500" />,
    title: 'Your order is ready!',
    description: 'Please come to the counter to pick it up.',
    progress: 66,
  },
  completed: {
    icon: <PartyPopper className="h-12 w-12 text-accent" />,
    title: 'Enjoy your meal!',
    description: 'Thank you for your order. We hope to see you again soon.',
    progress: 100,
  },
};

export default function OrderStatus({ onNewOrder }: OrderStatusProps) {
  const [status, setStatus] = useState<Status>('preparing');
  const [progress, setProgress] = useState(10);

  useEffect(() => {
    const timers: NodeJS.Timeout[] = [];
    if (status === 'preparing') {
      timers.push(setTimeout(() => setStatus('ready'), 4000));
    }
    if (status === 'ready') {
      timers.push(setTimeout(() => setStatus('completed'), 4000));
    }
    
    const interval = setInterval(() => {
        setProgress(prev => {
            if (prev >= statusInfo[status].progress) {
                if(status === 'completed') clearInterval(interval);
                return statusInfo[status].progress;
            }
            return prev + 1;
        })
    }, 100);

    return () => {
        timers.forEach(clearTimeout);
        clearInterval(interval);
    }
  }, [status]);

  const currentStatus = statusInfo[status];

  return (
    <div className="flex flex-col items-center justify-center h-full p-8 text-center bg-card">
      <div className="animate-in fade-in-50 zoom-in-95 duration-500">
        {currentStatus.icon}
      </div>
      <h2 className="mt-6 text-3xl font-bold tracking-tight">{currentStatus.title}</h2>
      <p className="mt-2 text-lg text-muted-foreground">{currentStatus.description}</p>
      
      <div className="w-full max-w-md mt-8">
        <Progress value={progress} className="h-3" />
        <div className="flex justify-between w-full mt-2 text-xs text-muted-foreground">
            <span>Preparing</span>
            <span>Ready</span>
            <span>Completed</span>
        </div>
      </div>

      <Button size="lg" className="mt-12" onClick={onNewOrder}>
        Start a New Order
      </Button>
    </div>
  );
}
