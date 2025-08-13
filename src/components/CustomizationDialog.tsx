'use client';

import { useState, useEffect } from 'react';
import type { OrderItem, Modification } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetFooter, SheetDescription } from '@/components/ui/sheet';

interface CustomizationDialogProps {
  item: OrderItem;
  onSave: (item: OrderItem, mods: Modification[]) => void;
  onOpenChange: (isOpen: boolean) => void;
}

export default function CustomizationDialog({ item, onSave, onOpenChange }: CustomizationDialogProps) {
  const [selectedMods, setSelectedMods] = useState<Modification[]>(item.selectedMods);

  useEffect(() => {
    setSelectedMods(item.selectedMods);
  }, [item]);

  const handleModToggle = (mod: Modification, checked: boolean) => {
    if (checked) {
      setSelectedMods([...selectedMods, mod]);
    } else {
      setSelectedMods(selectedMods.filter((m) => m.id !== mod.id));
    }
  };

  const handleSave = () => {
    onSave(item, selectedMods);
  };

  return (
    <Sheet open={true} onOpenChange={onOpenChange}>
      <SheetContent className="flex flex-col">
        <SheetHeader>
          <SheetTitle>Customize {item.name}</SheetTitle>
          <SheetDescription>
            Make it yours. Select any modifications you'd like to add.
          </SheetDescription>
        </SheetHeader>
        <div className="flex-1 py-4 space-y-4">
          <h3 className="font-semibold">Available Options</h3>
          {item.availableMods.map((mod) => (
            <div key={mod.id} className="flex items-center space-x-3 p-2 rounded-md hover:bg-secondary">
              <Checkbox
                id={`mod-${mod.id}`}
                checked={selectedMods.some((m) => m.id === mod.id)}
                onCheckedChange={(checked) => handleModToggle(mod, !!checked)}
              />
              <Label htmlFor={`mod-${mod.id}`} className="flex-1 text-base cursor-pointer">
                {mod.name}
              </Label>
              <span className="font-medium">+${mod.price.toFixed(2)}</span>
            </div>
          ))}
        </div>
        <SheetFooter>
          <Button onClick={handleSave} className="w-full">Save Changes</Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
