'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import type { MenuItem, ModifierGroup } from '@/lib/types';
import { getModifierGroups } from '@/lib/modifiers';
import React from 'react';

import { Button } from '@/components/ui/button';
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetFooter,
    SheetDescription,
    SheetClose
} from '@/components/ui/sheet';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';

const formSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  description: z.string().optional(),
  price: z.coerce.number().min(0, 'Price must be a positive number'),
  category: z.enum(['Coffee & Tea', 'Bakery', 'Sandwiches & Salads', 'Specials']),
  imageUrl: z.string().url('Must be a valid URL').min(1, 'Image URL is required'),
  modifierGroupIds: z.array(z.string()).optional(),
});

type FormValues = z.infer<typeof formSchema>;

interface MenuItemFormProps {
  item: MenuItem | null;
  onSave: (data: MenuItem) => void;
  onOpenChange: (isOpen: boolean) => void;
}


export default function MenuItemForm({ item, onSave, onOpenChange }: MenuItemFormProps) {
  const [modifierGroups, setModifierGroups] = React.useState<ModifierGroup[]>([]);

  React.useEffect(() => {
    setModifierGroups(getModifierGroups());
  }, []);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: item?.name || '',
      description: item?.description || '',
      price: item?.price || 0,
      category: item?.category || 'Coffee & Tea',
      imageUrl: item?.imageUrl || 'https://placehold.co/600x400.png',
      modifierGroupIds: item?.modifierGroupIds || [],
    },
  });

  const onSubmit = (values: FormValues) => {
    const fullItem: MenuItem = {
      id: item?.id || '', // Keep existing id or it'll be generated on parent
      ...values,
      description: values.description || '', // Ensure description is a string
      availableMods: [], // This is now derived from modifierGroups
      imageHint: item?.imageHint || values.name.toLowerCase().split(' ').slice(0,2).join(' '),
      modifierGroupIds: values.modifierGroupIds || [],
    };
    onSave(fullItem);
  };

  return (
    <Sheet open={true} onOpenChange={onOpenChange}>
      <SheetContent className="flex flex-col w-full sm:max-w-lg">
        <SheetHeader>
          <SheetTitle>{item ? 'Edit Item' : 'Add New Item'}</SheetTitle>
          <SheetDescription>
            {item ? 'Update the details of this menu item.' : 'Fill out the form to add a new item to the menu.'}
          </SheetDescription>
        </SheetHeader>
        <div className="flex-1 overflow-y-auto pr-4">
            <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 p-1" id="menu-item-form">
                <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>Name</FormLabel>
                    <FormControl>
                        <Input {...field} />
                    </FormControl>
                    <FormMessage />
                    </FormItem>
                )}
                />
                <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>Description (Optional)</FormLabel>
                    <FormControl>
                        <Textarea {...field} />
                    </FormControl>
                    <FormMessage />
                    </FormItem>
                )}
                />
                <FormField
                control={form.control}
                name="price"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>Price</FormLabel>
                    <FormControl>
                        <Input type="number" step="0.01" {...field} />
                    </FormControl>
                    <FormMessage />
                    </FormItem>
                )}
                />
                <FormField
                control={form.control}
                name="category"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>Category</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                        <SelectTrigger>
                            <SelectValue placeholder="Select a category" />
                        </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                        <SelectItem value="Coffee & Tea">Coffee & Tea</SelectItem>
                        <SelectItem value="Bakery">Bakery</SelectItem>
                        <SelectItem value="Sandwiches & Salads">Sandwiches & Salads</SelectItem>
                        <SelectItem value="Specials">Specials</SelectItem>
                        </SelectContent>
                    </Select>
                    <FormMessage />
                    </FormItem>
                )}
                />
                <FormField
                  control={form.control}
                  name="modifierGroupIds"
                  render={() => (
                    <FormItem>
                      <div className="mb-4">
                        <FormLabel className="text-base">Modifier Groups</FormLabel>
                      </div>
                      <div className="space-y-2">
                      {modifierGroups.map((group) => (
                        <FormField
                          key={group.id}
                          control={form.control}
                          name="modifierGroupIds"
                          render={({ field }) => {
                            return (
                              <FormItem
                                key={group.id}
                                className="flex flex-row items-start space-x-3 space-y-0"
                              >
                                <FormControl>
                                  <Checkbox
                                    checked={field.value?.includes(group.id)}
                                    onCheckedChange={(checked) => {
                                      return checked
                                        ? field.onChange([...(field.value || []), group.id])
                                        : field.onChange(
                                            field.value?.filter(
                                              (value) => value !== group.id
                                            )
                                          )
                                    }}
                                  />
                                </FormControl>
                                <FormLabel className="font-normal">
                                  {group.name}
                                </FormLabel>
                              </FormItem>
                            )
                          }}
                        />
                      ))}
                      </div>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                control={form.control}
                name="imageUrl"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>Image</FormLabel>
                    <FormControl>
                        <Input type="file" onChange={(e) => field.onChange(e.target.files ? URL.createObjectURL(e.target.files[0]) : '')} />
                    </FormControl>
                    <FormMessage />
                    </FormItem>
                )}
                />
            </form>
            </Form>
        </div>
        <SheetFooter className="pt-4">
            <SheetClose asChild>
                <Button type="button" variant="outline">Cancel</Button>
            </SheetClose>
            <Button type="submit" form="menu-item-form">Save Changes</Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
