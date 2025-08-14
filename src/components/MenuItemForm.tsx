'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import type { MenuItem, Modification } from '@/lib/types';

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

const formSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  description: z.string().optional(),
  price: z.coerce.number().min(0, 'Price must be a positive number'),
  category: z.enum(['Coffee & Tea', 'Bakery', 'Sandwiches & Salads', 'Specials']),
  imageUrl: z.string().url('Must be a valid URL').min(1, 'Image URL is required'),
  availableMods: z.string().optional(),
});

type FormValues = z.infer<typeof formSchema>;

interface MenuItemFormProps {
  item: MenuItem | null;
  onSave: (data: MenuItem) => void;
  onOpenChange: (isOpen: boolean) => void;
}

const parseMods = (modsString: string | undefined): Modification[] => {
    if (!modsString) return [];
    return modsString.split(',').map((mod, index) => {
        const [name, price] = mod.split(':');
        return {
            id: `mod-${name.trim().replace(/\s+/g, '-')}-${index}`,
            name: name.trim(),
            price: parseFloat(price) || 0,
        };
    }).filter(mod => mod.name);
};

const formatMods = (mods: Modification[]): string => {
    return mods.map(mod => `${mod.name}:${mod.price}`).join(', ');
};

export default function MenuItemForm({ item, onSave, onOpenChange }: MenuItemFormProps) {
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: item?.name || '',
      description: item?.description || '',
      price: item?.price || 0,
      category: item?.category || 'Coffee & Tea',
      imageUrl: item?.imageUrl || 'https://placehold.co/600x400.png',
      availableMods: item ? formatMods(item.availableMods) : '',
    },
  });

  const onSubmit = (values: FormValues) => {
    const mods = parseMods(values.availableMods);
    const fullItem: MenuItem = {
      ...(item || { id: '', availableMods: [] }), // ensure imageHint is not lost if not in form
      ...values,
      description: values.description || '', // Ensure description is a string
      availableMods: mods,
      imageHint: item?.imageHint || values.name.toLowerCase().split(' ').slice(0,2).join(' '),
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
        <div className="flex-1 overflow-y-auto">
            <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 p-1">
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
                    name="availableMods"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Available Modifications</FormLabel>
                        <FormControl>
                            <Textarea {...field} placeholder="e.g. Extra Shot:1.00, Oat Milk:0.75" />
                        </FormControl>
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
            <Button type="submit" onClick={form.handleSubmit(onSubmit)}>Save Changes</Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
