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

interface ParkSaleDialogProps {
  onOpenChange: (isOpen: boolean) => void;
  onConfirm: (name: string) => void;
}

export default function ParkSaleDialog({ onOpenChange, onConfirm }: ParkSaleDialogProps) {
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
          <DialogTitle>Park Sale</DialogTitle>
          <DialogDescription>
            Enter a name to identify this sale later.
          </DialogDescription>
        </DialogHeader>
        <div className="py-4">
            <Label htmlFor="sale-name">Sale Name (e.g., Table 5, John D.)</Label>
            <Input 
                id="sale-name" 
                value={name} 
                onChange={(e) => setName(e.target.value)}
                placeholder="Required"
            />
        </div>
        <DialogFooter>
          <Button variant="ghost" onClick={() => onOpenChange(false)}>Cancel</Button>
          <Button onClick={handleConfirm} disabled={!name.trim()}>Confirm & Park</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
