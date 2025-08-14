'use client';

import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { CreditCard, Landmark, Gift, Ticket } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface PaymentDialogProps {
  total: number;
  onOpenChange: (isOpen: boolean) => void;
  onPaymentSuccess: () => void;
}

const paymentOptions = [
    { name: 'Card', icon: CreditCard },
    { name: 'Cash', icon: Landmark },
    { name: 'Loyalty Points', icon: Gift },
    { name: 'Voucher', icon: Ticket },
];

export default function PaymentDialog({ total, onOpenChange, onPaymentSuccess }: PaymentDialogProps) {
    const { toast } = useToast();

    const handlePayment = (method: string) => {
        // This is a placeholder. In a real app, you would integrate a payment gateway.
        console.log(`Processing payment of $${total.toFixed(2)} via ${method}`);
        toast({
            title: "Payment Successful!",
            description: `Paid $${total.toFixed(2)} using ${method}.`,
        });
        onPaymentSuccess();
    };

  return (
    <Dialog open={true} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Complete Payment</DialogTitle>
          <DialogDescription>
            Select a payment method to finalize the order.
          </DialogDescription>
        </DialogHeader>
        <div className="py-4">
            <div className="text-center mb-6">
                <p className="text-muted-foreground">Total Amount Due</p>
                <p className="text-4xl font-bold">${total.toFixed(2)}</p>
            </div>
            <div className="grid grid-cols-2 gap-4">
                {paymentOptions.map(option => (
                    <Button key={option.name} variant="outline" className="h-20 flex-col" onClick={() => handlePayment(option.name)}>
                        <option.icon className="h-6 w-6 mb-1" />
                        <span>{option.name}</span>
                    </Button>
                ))}
            </div>
        </div>
        <DialogFooter>
          <Button variant="ghost" onClick={() => onOpenChange(false)}>Cancel</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
