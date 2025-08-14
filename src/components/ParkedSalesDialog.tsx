'use client';

import type { Order } from '@/lib/types';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetFooter,
  SheetClose,
} from '@/components/ui/sheet';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Trash2, Undo } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

interface ParkedSalesDialogProps {
  parkedSales: Order[];
  onOpenChange: (isOpen: boolean) => void;
  onRestore: (sale: Order) => void;
  onDelete: (saleId: string) => void;
}

export default function ParkedSalesDialog({ parkedSales, onOpenChange, onRestore, onDelete }: ParkedSalesDialogProps) {
  return (
    <Sheet open={true} onOpenChange={onOpenChange}>
      <SheetContent className="flex flex-col w-full sm:max-w-md">
        <SheetHeader>
          <SheetTitle>Parked Sales</SheetTitle>
          <SheetDescription>
            Select a sale to restore it to the order screen.
          </SheetDescription>
        </SheetHeader>
        <ScrollArea className="flex-1 -mx-6 px-6">
            <div className="py-4 space-y-3">
            {parkedSales.length === 0 ? (
                <div className="text-center text-muted-foreground py-16">
                    <p>No parked sales.</p>
                </div>
            ) : (
                parkedSales.map((sale) => (
                    <div key={sale.id} className="flex items-center gap-3 p-3 rounded-lg border bg-card">
                        <div className="flex-1">
                            <p className="font-semibold">{sale.name}</p>
                            <p className="text-sm text-muted-foreground">
                                {sale.items.length} items &bull; ${sale.total.toFixed(2)}
                            </p>
                             <p className="text-xs text-muted-foreground">
                                Parked {formatDistanceToNow(new Date(sale.createdAt), { addSuffix: true })}
                            </p>
                        </div>
                        <div className="flex gap-2">
                             <Button variant="outline" size="icon" onClick={() => onRestore(sale)}>
                                <Undo className="h-4 w-4" />
                            </Button>
                            <Button variant="destructive" size="icon" onClick={() => onDelete(sale.id)}>
                                <Trash2 className="h-4 w-4" />
                            </Button>
                        </div>
                    </div>
                ))
            )}
            </div>
        </ScrollArea>
        <SheetFooter className="pt-4">
            <SheetClose asChild>
                <Button type="button" variant="outline">Close</Button>
            </SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
