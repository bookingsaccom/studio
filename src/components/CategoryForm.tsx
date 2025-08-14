'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import type { Category, Printer, PrinterGroup } from '@/lib/types';
import { getPrinters, getPrinterGroups } from '@/lib/printers';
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
import { Checkbox } from '@/components/ui/checkbox';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue, SelectGroup, SelectLabel } from '@/components/ui/select';


const formSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  printToKitchen: z.boolean(),
  printerId: z.string().optional(),
});

type FormValues = z.infer<typeof formSchema>;

interface CategoryFormProps {
  category: Category | null;
  onSave: (data: Category) => void;
  onOpenChange: (isOpen: boolean) => void;
}

export default function CategoryForm({ category, onSave, onOpenChange }: CategoryFormProps) {
  const [printers, setPrinters] = React.useState<Printer[]>([]);
  const [printerGroups, setPrinterGroups] = React.useState<PrinterGroup[]>([]);

  React.useEffect(() => {
    setPrinters(getPrinters());
    setPrinterGroups(getPrinterGroups());
  }, []);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: category?.name || '',
      printToKitchen: category?.printToKitchen ?? true,
      printerId: category?.printerId || '',
    },
  });

  const onSubmit = (values: FormValues) => {
    const fullCategory: Category = {
      id: category?.id || '', 
      ...values,
    };
    onSave(fullCategory);
  };

  return (
    <Sheet open={true} onOpenChange={onOpenChange}>
      <SheetContent className="flex flex-col w-full sm:max-w-md">
        <SheetHeader>
          <SheetTitle>{category ? 'Edit Category' : 'Add New Category'}</SheetTitle>
          <SheetDescription>
            {category ? 'Update the details of this category.' : 'Create a new category for your menu items.'}
          </SheetDescription>
        </SheetHeader>
        <div className="flex-1 overflow-y-auto pr-4 py-6">
            <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 p-1" id="category-form">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                      <FormItem>
                      <FormLabel>Category Name</FormLabel>
                      <FormControl>
                          <Input {...field} />
                      </FormControl>
                      <FormMessage />
                      </FormItem>
                  )}
                />
                 <FormField
                    control={form.control}
                    name="printerId"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Assigned Printer / Group</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                            <SelectTrigger>
                                <SelectValue placeholder="Select a printer or group" />
                            </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="">None</SelectItem>
                               <SelectGroup>
                                <SelectLabel>Printer Groups</SelectLabel>
                                {printerGroups.map((group) => (
                                    <SelectItem key={group.id} value={group.id}>
                                    {group.name}
                                    </SelectItem>
                                ))}
                              </SelectGroup>
                              <SelectGroup>
                                <SelectLabel>Individual Printers</SelectLabel>
                                {printers.map((printer) => (
                                    <SelectItem key={printer.id} value={printer.id}>
                                    {printer.name} ({printer.type})
                                    </SelectItem>
                                ))}
                              </SelectGroup>
                            </SelectContent>
                        </Select>
                        <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField
                  control={form.control}
                  name="printToKitchen"
                  render={({ field }) => (
                    <FormItem className="flex flex-row items-center space-x-3 space-y-0 rounded-md border p-4">
                      <FormControl>
                        <Checkbox
                          checked={field.value}
                          onCheckedChange={field.onChange}
                        />
                      </FormControl>
                      <div className="space-y-1 leading-none">
                        <FormLabel>
                          Print to Kitchen
                        </FormLabel>
                      </div>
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
            <Button type="submit" form="category-form">Save Changes</Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
