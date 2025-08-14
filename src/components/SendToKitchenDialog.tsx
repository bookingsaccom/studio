'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

interface SendToKitchenDialogProps {
  onOpenChange: (isOpen: boolean) => void;
  onConfirm: (name: string) => void;
}

export default function SendToKitchenDialog({ onOpenChange, onConfirm }: SendToKitchenDialogProps) {
    const [name, setName] = useState('');

    const handleConfirm = () => {
        if (name.trim()) {
            onConfirm(name.trim());
        }
    };

  return (
    <Dialog open={true} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Send Order to Kitchen</DialogTitle>
          <DialogDescription>
            Enter a table number or tab name for this order. This will also park the sale.
          </DialogDescription>
        </DialogHeader>
        <div className="py-4">
            <Label htmlFor="kitchen-order-name">Table / Tab Name</Label>
            <Input 
                id="kitchen-order-name" 
                value={name} 
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g., Table 12, Bar Tab"
            />
        </div>
        <DialogFooter>
          <Button variant="ghost" onClick={() => onOpenChange(false)}>Cancel</Button>
          <Button onClick={handleConfirm} disabled={!name.trim()}>Send to Kitchen</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
