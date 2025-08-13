'use client';

import type { MenuItem } from '@/lib/types';
import { Button } from '@/components/ui/button';

interface MenuItemCardProps {
  item: MenuItem;
  onAddItem: (item: MenuItem) => void;
}

export default function MenuItemCard({ item, onAddItem }: MenuItemCardProps) {
  return (
    <Button
      variant="outline"
      className="h-24 w-full flex-col items-center justify-center p-2 text-center whitespace-normal transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
      onClick={() => onAddItem(item)}
    >
        <span className="font-semibold">{item.name}</span>
        <span className="text-muted-foreground">${item.price.toFixed(2)}</span>
    </Button>
  );
}
