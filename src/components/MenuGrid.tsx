'use client';

import type { MenuItem } from '@/lib/types';
import { getCategories } from '@/lib/categories';
import MenuItemCard from '@/components/MenuItemCard';
import { Coffee, Cookie, Sandwich, Sparkles as SpecialsIcon, HelpCircle } from 'lucide-react';
import { useMemo } from 'react';

interface MenuGridProps {
  menuItems: MenuItem[];
  onAddItem: (item: MenuItem) => void;
}

const categoryIcons: Record<string, React.ReactNode> = {
  'Coffee & Tea': <Coffee className="h-5 w-5" />,
  'Bakery': <Cookie className="h-5 w-5" />,
  'Sandwiches & Salads': <Sandwich className="h-5 w-5" />,
  'Specials': <SpecialsIcon className="h-5 w-5" />,
};

const DefaultIcon = <HelpCircle className="h-5 w-5" />;

export default function MenuGrid({ menuItems, onAddItem }: MenuGridProps) {
  const categories = useMemo(() => getCategories(), []);
  
  const groupedMenu = menuItems.reduce((acc, item) => {
    (acc[item.category] = acc[item.category] || []).push(item);
    return acc;
  }, {} as Record<string, MenuItem[]>);

  const categoryOrder = categories.map(c => c.name);

  return (
    <div className="space-y-8">
      {categoryOrder.map((category) => (
        groupedMenu[category] && (
          <div key={category}>
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-primary/10 rounded-lg text-primary">
                 {categoryIcons[category] || DefaultIcon}
              </div>
              <h2 className="text-2xl font-bold tracking-tight text-foreground">{category}</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {groupedMenu[category].map((item) => (
                <MenuItemCard key={item.id} item={item} onAddItem={onAddItem} />
              ))}
            </div>
          </div>
        )
      ))}
    </div>
  );
}
