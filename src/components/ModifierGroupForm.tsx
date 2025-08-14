'use client';

import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import type { ModifierGroup } from '@/lib/types';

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
import { Label } from '@/components/ui/label';
import { Trash2 } from 'lucide-react';

const modificationSchema = z.object({
    name: z.string().min(1, 'Option name is required'),
    price: z.coerce.number().min(0, 'Price must be positive'),
});

const formSchema = z.object({
  name: z.string().min(1, 'Group name is required'),
  options: z.array(modificationSchema).min(1, 'At least one option is required'),
});

type FormValues = z.infer<typeof formSchema>;

interface ModifierGroupFormProps {
  group: ModifierGroup | null;
  onSave: (data: ModifierGroup) => void;
  onOpenChange: (isOpen: boolean) => void;
}

export default function ModifierGroupForm({ group, onSave, onOpenChange }: ModifierGroupFormProps) {
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: group?.name || '',
      options: group?.options || [{ name: '', price: 0 }],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: 'options',
  });

  const onSubmit = (values: FormValues) => {
    const groupData: ModifierGroup = {
      id: group?.id || '',
      ...values,
      // Map options and add a unique ID if they don't have one
      options: values.options.map((opt, index) => ({
        id: group?.options[index]?.id || `mod-opt-${Date.now()}-${index}`,
        ...opt
      })),
    };
    onSave(groupData);
  };

  return (
    <Sheet open={true} onOpenChange={onOpenChange}>
      <SheetContent className="flex flex-col w-full sm:max-w-lg">
        <SheetHeader>
          <SheetTitle>{group ? 'Edit Group' : 'Add New Modifier Group'}</SheetTitle>
          <SheetDescription>
            Define a group of modifications that can be applied to menu items.
          </SheetDescription>
        </SheetHeader>
        <div className="flex-1 overflow-y-auto pr-4">
            <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 p-1" id="modifier-group-form">
                <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>Group Name</FormLabel>
                    <FormControl>
                        <Input {...field} placeholder="e.g. Size, Milk Options" />
                    </FormControl>
                    <FormMessage />
                    </FormItem>
                )}
                />
                
                <div>
                    <Label className="mb-2 block">Options</Label>
                    <div className="space-y-4">
                        {fields.map((field, index) => (
                            <div key={field.id} className="flex items-end gap-2 p-3 border rounded-md">
                                <FormField
                                    control={form.control}
                                    name={`options.${index}.name`}
                                    render={({ field }) => (
                                        <FormItem className="flex-1">
                                            <FormLabel className="text-xs">Name</FormLabel>
                                            <FormControl>
                                                <Input {...field} placeholder="e.g. Small" />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name={`options.${index}.price`}
                                    render={({ field }) => (
                                        <FormItem className="w-24">
                                            <FormLabel className="text-xs">Price</FormLabel>
                                            <FormControl>
                                                <Input type="number" step="0.01" {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <Button type="button" variant="destructive" size="icon" onClick={() => remove(index)}>
                                    <Trash2 className="h-4 w-4" />
                                </Button>
                            </div>
                        ))}
                    </div>
                     <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        className="mt-2"
                        onClick={() => append({ name: '', price: 0 })}
                        >
                        Add Option
                    </Button>
                </div>
                <FormMessage>{form.formState.errors.options?.message}</FormMessage>
            </form>
            </Form>
        </div>
        <SheetFooter className="pt-4">
            <SheetClose asChild>
                <Button type="button" variant="outline">Cancel</Button>
            </SheetClose>
            <Button type="submit" form="modifier-group-form">Save Changes</Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
