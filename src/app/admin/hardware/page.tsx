'use client';

import { useState, useEffect } from 'react';
import type { Printer } from '@/lib/types';
import { getPrinters, setPrinters as setGlobalPrinters } from '@/lib/printers';
import { Button } from '@/components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { PlusCircle, MoreHorizontal, PrinterIcon } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useToast } from '@/hooks/use-toast';
import PrinterForm from '@/components/PrinterForm';
import { Badge } from '@/components/ui/badge';

export default function HardwarePage() {
  const [printers, setPrinters] = useState<Printer[]>([]);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingPrinter, setEditingPrinter] = useState<Printer | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    setPrinters(getPrinters());
  }, []);

  const handleAddNew = () => {
    setEditingPrinter(null);
    setIsFormOpen(true);
  };

  const handleEdit = (printer: Printer) => {
    setEditingPrinter(printer);
    setIsFormOpen(true);
  };

  const handleDelete = (id: string) => {
    const updatedPrinters = printers.filter((printer) => printer.id !== id);
    setPrinters(updatedPrinters);
    setGlobalPrinters(updatedPrinters);
    toast({ title: 'Printer Deleted', description: 'The printer has been removed.' });
  };
  
  const handleSave = (printerData: Omit<Printer, 'id'> & { id?: string }) => {
    let updatedPrinters;
    if (editingPrinter && printerData.id) {
      updatedPrinters = printers.map(p => p.id === printerData.id ? { ...p, ...printerData } : p);
    } else {
      updatedPrinters = [...printers, { ...printerData, id: `printer-${Date.now()}` } as Printer];
    }
    setPrinters(updatedPrinters);
    setGlobalPrinters(updatedPrinters);
    setIsFormOpen(false);
    setEditingPrinter(null);
    toast({ title: 'Printer Saved', description: 'The printer settings have been saved.' });
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
            <h1 className="text-3xl font-bold tracking-tight">Printer Management</h1>
            <p className="text-muted-foreground">Add and configure your receipt and kitchen printers.</p>
        </div>
        <Button onClick={handleAddNew}>
          <PlusCircle className="mr-2 h-4 w-4" />
          Add New Printer
        </Button>
      </div>
      <div className="border rounded-lg">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>IP Address</TableHead>
              <TableHead>
                <span className="sr-only">Actions</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {printers.map((printer) => (
              <TableRow key={printer.id}>
                <TableCell className="font-medium flex items-center gap-2">
                    <PrinterIcon className="h-4 w-4 text-muted-foreground" />
                    {printer.name}
                </TableCell>
                <TableCell>
                    <Badge variant="secondary" className="capitalize">{printer.type}</Badge>
                </TableCell>
                <TableCell className="font-mono">{printer.ipAddress}</TableCell>
                <TableCell className="text-right">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" className="h-8 w-8 p-0">
                        <span className="sr-only">Open menu</span>
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onClick={() => handleEdit(printer)}>
                        Edit
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        className="text-destructive"
                        onClick={() => handleDelete(printer.id)}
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
        <PrinterForm
            printer={editingPrinter}
            onSave={handleSave}
            onOpenChange={setIsFormOpen}
        />
      )}
    </div>
  );
}
