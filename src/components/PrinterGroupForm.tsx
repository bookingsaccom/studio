'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import type { Printer, PrinterGroup } from '@/lib/types';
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
import { Checkbox } from './ui/checkbox';


const formSchema = z.object({
  name: z.string().min(1, 'Group name is required'),
  printerIds: z.array(z.string()).min(1, 'Select at least one printer'),
});

type FormValues = z.infer<typeof formSchema>;

interface PrinterGroupFormProps {
  group: PrinterGroup | null;
  allPrinters: Printer[];
  onSave: (data: Omit<PrinterGroup, 'id'> & { id?: string }) => void;
  onOpenChange: (isOpen: boolean) => void;
}

export default function PrinterGroupForm({ group, allPrinters, onSave, onOpenChange }: PrinterGroupFormProps) {
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: group?.name || '',
      printerIds: group?.printerIds || [],
    },
  });

  const onSubmit = (values: FormValues) => {
    onSave({ id: group?.id, ...values });
  };
  
  const kitchenPrinters = allPrinters.filter(p => p.type === 'kitchen');

  return (
    <Sheet open={true} onOpenChange={onOpenChange}>
      <SheetContent className="flex flex-col w-full sm:max-w-md">
        <SheetHeader>
          <SheetTitle>{group ? 'Edit Group' : 'Add New Printer Group'}</SheetTitle>
          <SheetDescription>
            {group ? 'Update this printer group.' : 'Create a group to print to multiple kitchen printers at once.'}
          </SheetDescription>
        </SheetHeader>
        <div className="flex-1 overflow-y-auto py-6 pr-4">
            <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 p-1" id="printer-group-form">
                <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Group Name</FormLabel>
                        <FormControl>
                            <Input {...field} placeholder="e.g., Hot Line Printers" />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                />
                
                <FormField
                  control={form.control}
                  name="printerIds"
                  render={() => (
                    <FormItem>
                      <div className="mb-4">
                        <FormLabel className="text-base">Kitchen Printers</FormLabel>
                        <p className="text-sm text-muted-foreground">Select the kitchen printers to include in this group.</p>
                      </div>
                      <div className="space-y-3">
                      {kitchenPrinters.map((printer) => (
                        <FormField
                          key={printer.id}
                          control={form.control}
                          name="printerIds"
                          render={({ field }) => {
                            return (
                              <FormItem
                                key={printer.id}
                                className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4"
                              >
                                <FormControl>
                                  <Checkbox
                                    checked={field.value?.includes(printer.id)}
                                    onCheckedChange={(checked) => {
                                      return checked
                                        ? field.onChange([...field.value || [], printer.id])
                                        : field.onChange(
                                            field.value?.filter(
                                              (value) => value !== printer.id
                                            )
                                          )
                                    }}
                                  />
                                </FormControl>
                                <div className="space-y-1 leading-none">
                                    <FormLabel className="font-normal">
                                    {printer.name}
                                    </FormLabel>
                                    <p className="text-xs text-muted-foreground">{printer.connectionType}{printer.ipAddress ? ` (${printer.ipAddress})` : ''}</p>
                                </div>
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

            </form>
            </Form>
        </div>
        <SheetFooter className="pt-4">
            <SheetClose asChild>
                <Button type="button" variant="outline">Cancel</Button>
            </SheetClose>
            <Button type="submit" form="printer-group-form">Save Changes</Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
