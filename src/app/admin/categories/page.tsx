'use client';

import { useState, useEffect } from 'react';
import { getCategories, setCategories as setGlobalCategories } from '@/lib/categories';
import type { Category, Printer } from '@/lib/types';
import { getPrinters } from '@/lib/printers';
import { Button } from '@/components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { PlusCircle, MoreHorizontal, Printer as PrinterIcon } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import CategoryForm from '@/components/CategoryForm';

export default function CategoryManagementPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [printers, setPrinters] = useState<Printer[]>([]);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);

  useEffect(() => {
    setCategories(getCategories());
    setPrinters(getPrinters());
  }, []);

  const handleAddNew = () => {
    setEditingCategory(null);
    setIsFormOpen(true);
  };

  const handleEdit = (category: Category) => {
    setEditingCategory(category);
    setIsFormOpen(true);
  };

  const handleDelete = (id: string) => {
    const updatedCategories = categories.filter((category) => category.id !== id);
    setCategories(updatedCategories);
    setGlobalCategories(updatedCategories);
  };
  
  const handleSave = (categoryData: Category) => {
    let updatedCategories;
    if (editingCategory && categoryData.id) {
      updatedCategories = categories.map(cat => cat.id === categoryData.id ? categoryData : cat);
    } else {
      updatedCategories = [...categories, { ...categoryData, id: `cat-${Date.now()}` }];
    }
    setCategories(updatedCategories);
    setGlobalCategories(updatedCategories);
    setIsFormOpen(false);
    setEditingCategory(null);
  };
  
  const getPrinterName = (printerId?: string) => {
      if (!printerId) return 'None';
      return printers.find(p => p.id === printerId)?.name || 'Unknown';
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
            <h1 className="text-3xl font-bold tracking-tight">Category Management</h1>
            <p className="text-muted-foreground">Manage your menu categories.</p>
        </div>
        <Button onClick={handleAddNew}>
          <PlusCircle className="mr-2 h-4 w-4" />
          Add New Category
        </Button>
      </div>
      <div className="border rounded-lg">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Assigned Printer</TableHead>
              <TableHead>
                <span className="sr-only">Actions</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {categories.map((category) => (
              <TableRow key={category.id}>
                <TableCell className="font-medium">{category.name}</TableCell>
                <TableCell>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <PrinterIcon className="h-4 w-4" />
                    <span>{getPrinterName(category.printerId)}</span>
                  </div>
                </TableCell>
                <TableCell className="text-right">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" className="h-8 w-8 p-0">
                        <span className="sr-only">Open menu</span>
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onClick={() => handleEdit(category)}>
                        Edit
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        className="text-destructive"
                        onClick={() => handleDelete(category.id)}
                      >
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
      {isFormOpen && (
        <CategoryForm
            category={editingCategory}
            onSave={handleSave}
            onOpenChange={setIsFormOpen}
        />
      )}
    </div>
  );
}
