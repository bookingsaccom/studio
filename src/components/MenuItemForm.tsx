'use client';

import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import type { MenuItem, ModifierGroup, Category } from '@/lib/types';
import { getModifierGroups } from '@/lib/modifiers';
import { getCategories } from '@/lib/categories';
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
import { Trash2 } from 'lucide-react';
import { Separator } from './ui/separator';

const formSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  description: z.string().optional(),
  price: z.coerce.number().min(0, 'Price must be a positive number'),
  category: z.string().min(1, 'Category is required'),
  imageUrl: z.string().url('Must be a valid URL').min(1, 'Image URL is required'),
  modifierGroupIds: z.array(z.object({ id: z.string().min(1) })).optional(),
  sku: z.string().optional(),
  soh: z.coerce.number().optional(),
  weight: z.coerce.number().optional(),
  costPrice: z.coerce.number().optional(),
  barcode: z.string().optional(),
});

type FormValues = z.infer<typeof formSchema>;

interface MenuItemFormProps {
  item: MenuItem | null;
  onSave: (data: MenuItem) => void;
  onOpenChange: (isOpen: boolean) => void;
}


export default function MenuItemForm({ item, onSave, onOpenChange }: MenuItemFormProps) {
  const [modifierGroups, setModifierGroups] = React.useState<ModifierGroup[]>([]);
  const [categories, setCategories] = React.useState<Category[]>([]);

  React.useEffect(() => {
    setModifierGroups(getModifierGroups());
    setCategories(getCategories());
  }, []);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: item?.name || '',
      description: item?.description || '',
      price: item?.price || 0,
      category: item?.category || '',
      imageUrl: item?.imageUrl || 'https://placehold.co/600x400.png',
      modifierGroupIds: item?.modifierGroupIds?.map(id => ({ id })) || [],
      sku: item?.sku || '',
      soh: item?.soh || undefined,
      weight: item?.weight || undefined,
      costPrice: item?.costPrice || undefined,
      barcode: item?.barcode || '',
    },
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "modifierGroupIds",
  });

  const onSubmit = (values: FormValues) => {
    const fullItem: MenuItem = {
      id: item?.id || '', // Keep existing id or it'll be generated on parent
      ...values,
      description: values.description || '', // Ensure description is a string
      availableMods: [], // This is now derived from modifierGroups
      imageHint: item?.imageHint || values.name.toLowerCase().split(' ').slice(0,2).join(' '),
      modifierGroupIds: values.modifierGroupIds?.map(m => m.id) || [],
    };
    onSave(fullItem);
  };
  
  const selectedModifierGroupIds = form.watch('modifierGroupIds')?.map(m => m.id) || [];
  const availableModifierGroups = modifierGroups.filter(g => !selectedModifierGroupIds.includes(g.id));

  return (
    <Sheet open={true} onOpenChange={onOpenChange}>
      <SheetContent className="flex flex-col w-full sm:max-w-2xl">
        <SheetHeader>
          <SheetTitle>{item ? 'Edit Item' : 'Add New Item'}</SheetTitle>
          <SheetDescription>
            {item ? 'Update the details of this menu item.' : 'Fill out the form to add a new item to the menu.'}
          </SheetDescription>
        </SheetHeader>
        <div className="flex-1 overflow-y-auto pr-4">
            <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 p-1" id="menu-item-form">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-6">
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
                                    {categories.map((cat) => (
                                        <SelectItem key={cat.id} value={cat.name}>
                                        {cat.name}
                                        </SelectItem>
                                    ))}
                                    </SelectContent>
                                </Select>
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
                    </div>
                    <div className="space-y-6">
                       <div className="grid grid-cols-2 gap-4">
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
                                name="costPrice"
                                render={({ field }) => (
                                    <FormItem>
                                    <FormLabel>Cost Price</FormLabel>
                                    <FormControl>
                                        <Input type="number" step="0.01" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                    </FormItem>
                                )}
                            />
                       </div>
                        <FormField
                            control={form.control}
                            name="sku"
                            render={({ field }) => (
                                <FormItem>
                                <FormLabel>SKU</FormLabel>
                                <FormControl>
                                    <Input {...field} />
                                </FormControl>
                                <FormMessage />
                                </FormItem>
                            )}
                        />
                         <FormField
                            control={form.control}
                            name="barcode"
                            render={({ field }) => (
                                <FormItem>
                                <FormLabel>Barcode</FormLabel>
                                <FormControl>
                                    <Input {...field} />
                                </FormControl>
                                <FormMessage />
                                </FormItem>
                            )}
                        />
                        <div className="grid grid-cols-2 gap-4">
                            <FormField
                                control={form.control}
                                name="soh"
                                render={({ field }) => (
                                    <FormItem>
                                    <FormLabel>Stock on Hand</FormLabel>
                                    <FormControl>
                                        <Input type="number" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="weight"
                                render={({ field }) => (
                                    <FormItem>
                                    <FormLabel>Weight (g)</FormLabel>
                                    <FormControl>
                                        <Input type="number" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                    </FormItem>
                                )}
                            />
                        </div>
                    </div>
                </div>

                <Separator />
                
                <div>
                  <FormLabel>Modifier Groups</FormLabel>
                  <div className="space-y-2 mt-2">
                    {fields.map((field, index) => (
                      <div key={field.id} className="flex items-center gap-2">
                        <FormField
                          control={form.control}
                          name={`modifierGroupIds.${index}.id`}
                          render={({ field }) => (
                            <FormItem className="flex-1">
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                    <FormControl>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select a modifier group" />
                                    </SelectTrigger>
                                    </FormControl>
                                    <SelectContent>
                                    {modifierGroups.map((group) => (
                                        <SelectItem 
                                            key={group.id} 
                                            value={group.id}
                                            disabled={selectedModifierGroupIds.includes(group.id) && field.value !== group.id}
                                        >
                                        {group.name}
                                        </SelectItem>
                                    ))}
                                    </SelectContent>
                                </Select>
                               <FormMessage />
                            </FormItem>
                          )}
                        />
                        <Button type="button" variant="destructive" size="icon" onClick={() => remove(index)}>
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    ))}
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => append({ id: '' })}
                      disabled={availableModifierGroups.length === 0}
                    >
                      Add Modifier Group
                    </Button>
                    <FormMessage>{form.formState.errors.modifierGroupIds?.message}</FormMessage>
                  </div>
                </div>
            </form>
            </Form>
        </div>
        <SheetFooter className="pt-4 mt-auto">
            <SheetClose asChild>
                <Button type="button" variant="outline">Cancel</Button>
            </SheetClose>
            <Button type="submit" form="menu-item-form">Save Changes</Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
