'use client';

import type { OrderItem } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { MinusCircle, PlusCircle, Settings2, Trash2, CreditCard, Archive, SendToBack } from 'lucide-react';
import SuggestedUpsells from './SuggestedUpsells';

interface OrderSidebarProps {
  items: OrderItem[];
  total: number;
  suggestions: string[];
  isSuggestionsLoading: boolean;
  onUpdateQuantity: (uniqueId: string, quantity: number) => void;
  onRemoveItem: (uniqueId: string) => void;
  onPayNow: () => void;
  onParkSale: () => void;
  onSendToKitchen: () => void;
  onCustomize: (item: OrderItem) => void;
  onAddSuggestion: (suggestionName: string) => void;
}

export default function OrderSidebar({
  items,
  total,
  suggestions,
  isSuggestionsLoading,
  onUpdateQuantity,
  onRemoveItem,
  onPayNow,
  onParkSale,
  onSendToKitchen,
  onCustomize,
  onAddSuggestion
}: OrderSidebarProps) {
  return (
    <div className="flex flex-col h-full">
      <div className="p-4 border-b">
        <h2 className="text-xl font-bold">Current Order</h2>
      </div>
      <ScrollArea className="flex-1">
        <div className="p-4 space-y-4">
          {items.length === 0 ? (
            <div className="text-center text-muted-foreground py-16">
              <p>Your order is empty.</p>
              <p className="text-sm">Click on items to add them.</p>
            </div>
          ) : (
            items.map((item) => (
              <div key={item.uniqueId} className="flex items-start gap-4">
                <div className="flex-1">
                  <p className="font-semibold">{item.name}</p>
                  <p className="text-sm text-muted-foreground">${(item.price + item.selectedMods.reduce((a, b) => a + b.price, 0)).toFixed(2)}</p>
                  {item.selectedMods.length > 0 && (
                    <div className="text-xs text-muted-foreground pl-2">
                      {item.selectedMods.map(mod => `+ ${mod.name}`).join(', ')}
                    </div>
                  )}
                  <div className="flex items-center gap-2 mt-2">
                    <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => onUpdateQuantity(item.uniqueId, item.quantity - 1)}>
                      <MinusCircle className="h-4 w-4" />
                    </Button>
                    <span className="w-6 text-center">{item.quantity}</span>
                    <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => onUpdateQuantity(item.uniqueId, item.quantity + 1)}>
                      <PlusCircle className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-2">
                   <p className="font-bold">${((item.price + item.selectedMods.reduce((a, b) => a + b.price, 0)) * item.quantity).toFixed(2)}</p>
                   <div className="flex gap-1">
                    {item.availableMods.length > 0 && (
                      <Button variant="outline" size="icon" className="h-7 w-7" onClick={() => onCustomize(item)}>
                        <Settings2 className="h-4 w-4" />
                      </Button>
                    )}
                    <Button variant="destructive" size="icon" className="h-7 w-7" onClick={() => onRemoveItem(item.uniqueId)}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                   </div>
                </div>
              </div>
            ))
          )}
        </div>
        <SuggestedUpsells suggestions={suggestions} isLoading={isSuggestionsLoading} onAddSuggestion={onAddSuggestion} />
      </ScrollArea>
      <div className="p-4 mt-auto border-t bg-background">
        <Separator className="my-4" />
        <div className="flex justify-between items-center text-xl font-bold mb-4">
          <span>Total</span>
          <span>${total.toFixed(2)}</span>
        </div>
        <div className="space-y-2">
           <div className="grid grid-cols-2 gap-2">
              <Button onClick={onParkSale} variant="outline" className="flex-1">
                <Archive className="mr-2 h-4 w-4" /> Park Sale
              </Button>
              <Button onClick={onSendToKitchen} variant="secondary" className="flex-1">
                <SendToBack className="mr-2 h-4 w-4" /> Send to Kitchen
              </Button>
           </div>
           <Button onClick={onPayNow} className="w-full text-lg" size="lg">
             <CreditCard className="mr-2 h-5 w-5" /> Pay Now
           </Button>
        </div>
      </div>
    </div>
  );
}
