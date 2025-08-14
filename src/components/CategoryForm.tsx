'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import type { Category } from '@/lib/types';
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

const formSchema = z.object({
  name: z.string().min(1, 'Name is required'),
});

type FormValues = z.infer<typeof formSchema>;

interface CategoryFormProps {
  category: Category | null;
  onSave: (data: Category) => void;
  onOpenChange: (isOpen: boolean) => void;
}

export default function CategoryForm({ category, onSave, onOpenChange }: CategoryFormProps) {
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: category?.name || '',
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
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 p-1" id="category-form">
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
