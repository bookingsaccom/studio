'use client';

import { useState, useEffect } from 'react';
import type { Printer, PrinterGroup } from '@/lib/types';
import { getPrinters, setPrinters as setGlobalPrinters, getPrinterGroups, deletePrinterGroup, addOrUpdatePrinterGroup } from '@/lib/printers';
import { Button } from '@/components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { PlusCircle, MoreHorizontal, Printer as PrinterIcon, Settings, CreditCard, ScanLine, Trash2 } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useToast } from '@/hooks/use-toast';
import PrinterForm from '@/components/PrinterForm';
import PrinterGroupForm from '@/components/PrinterGroupForm';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function HardwarePage() {
  const [printers, setPrinters] = useState<Printer[]>([]);
  const [printerGroups, setPrinterGroups] = useState<PrinterGroup[]>([]);

  const [isPrinterFormOpen, setIsPrinterFormOpen] = useState(false);
  const [editingPrinter, setEditingPrinter] = useState<Printer | null>(null);
  
  const [isGroupFormOpen, setIsGroupFormOpen] = useState(false);
  const [editingGroup, setEditingGroup] = useState<PrinterGroup | null>(null);

  const { toast } = useToast();

  useEffect(() => {
    setPrinters(getPrinters());
    setPrinterGroups(getPrinterGroups());
  }, []);

  // Printer Handlers
  const handleAddNewPrinter = () => {
    setEditingPrinter(null);
    setIsPrinterFormOpen(true);
  };

  const handleEditPrinter = (printer: Printer) => {
    setEditingPrinter(printer);
    setIsPrinterFormOpen(true);
  };

  const handleDeletePrinter = (id: string) => {
    const updatedPrinters = printers.filter((printer) => printer.id !== id);
    setPrinters(updatedPrinters);
    setGlobalPrinters(updatedPrinters);
    toast({ title: 'Printer Deleted', description: 'The printer has been removed.' });
  };
  
  const handleSavePrinter = (printerData: Omit<Printer, 'id'> & { id?: string }) => {
    let updatedPrinters;
    if (editingPrinter && printerData.id) {
      updatedPrinters = printers.map(p => p.id === printerData.id ? { ...p, ...printerData } as Printer : p);
    } else {
      updatedPrinters = [...printers, { ...printerData, id: `printer-${Date.now()}` } as Printer];
    }
    setPrinters(updatedPrinters);
    setGlobalPrinters(updatedPrinters);
    setIsPrinterFormOpen(false);
    setEditingPrinter(null);
    toast({ title: 'Printer Saved', description: 'The printer settings have been saved.' });
  };

  // Group Handlers
  const handleAddNewGroup = () => {
    setEditingGroup(null);
    setIsGroupFormOpen(true);
  };

  const handleEditGroup = (group: PrinterGroup) => {
    setEditingGroup(group);
    setIsGroupFormOpen(true);
  };

  const handleDeleteGroup = (id: string) => {
    deletePrinterGroup(id);
    setPrinterGroups(getPrinterGroups());
    toast({ title: 'Printer Group Deleted' });
  };

  const handleSaveGroup = (groupData: Omit<PrinterGroup, 'id'> & { id?: string }) => {
    addOrUpdatePrinterGroup(groupData);
    setPrinterGroups(getPrinterGroups());
    setIsGroupFormOpen(false);
    setEditingGroup(null);
    toast({ title: 'Printer Group Saved' });
  };

  const getPrinterNamesForGroup = (groupId: string): string => {
    const group = printerGroups.find(g => g.id === groupId);
    if (!group) return 'No printers';
    return group.printerIds
      .map(id => printers.find(p => p.id === id)?.name)
      .filter(Boolean)
      .join(', ') || 'No printers assigned';
  }

  return (
    <div>
        <div className="mb-6">
            <h1 className="text-3xl font-bold tracking-tight">Hardware Management</h1>
            <p className="text-muted-foreground">Configure printers, payment terminals, and other hardware.</p>
        </div>
        <div className="space-y-8">
            <Card>
                <CardHeader className="flex flex-row justify-between items-center">
                    <div>
                        <CardTitle>Individual Printers</CardTitle>
                        <CardDescription>Add and configure your physical receipt, kitchen, and report printers.</CardDescription>
                    </div>
                    <Button onClick={handleAddNewPrinter}>
                        <PlusCircle className="mr-2 h-4 w-4" />
                        Add Printer
                    </Button>
                </CardHeader>
                <CardContent>
                    <div className="border rounded-lg">
                        <Table>
                        <TableHeader>
                            <TableRow>
                            <TableHead>Name</TableHead>
                            <TableHead>Type</TableHead>
                            <TableHead>Connection</TableHead>
                            <TableHead>Details</TableHead>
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
                                <TableCell>
                                    <Badge variant="outline" className="capitalize">{printer.connectionType}</Badge>
                                </TableCell>
                                <TableCell className="font-mono text-xs">{printer.connectionType === 'network' ? printer.ipAddress : 'N/A'}</TableCell>
                                <TableCell className="text-right">
                                <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                    <Button variant="ghost" className="h-8 w-8 p-0">
                                        <span className="sr-only">Open menu</span>
                                        <MoreHorizontal className="h-4 w-4" />
                                    </Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent align="end">
                                    <DropdownMenuItem onClick={() => handleEditPrinter(printer)}>
                                        Edit
                                    </DropdownMenuItem>
                                    <DropdownMenuItem
                                        className="text-destructive"
                                        onClick={() => handleDeletePrinter(printer.id)}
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
                </CardContent>
            </Card>

            <Card>
                <CardHeader className="flex flex-row justify-between items-center">
                    <div>
                        <CardTitle>Printer Groups</CardTitle>
                        <CardDescription>Group multiple printers together to print to all of them at once.</CardDescription>
                    </div>
                    <Button onClick={handleAddNewGroup}>
                        <PlusCircle className="mr-2 h-4 w-4" />
                        Add Group
                    </Button>
                </CardHeader>
                <CardContent>
                    <div className="border rounded-lg">
                        <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Group Name</TableHead>
                                <TableHead>Assigned Printers</TableHead>
                                <TableHead><span className="sr-only">Actions</span></TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {printerGroups.map((group) => (
                            <TableRow key={group.id}>
                                <TableCell className="font-medium">{group.name}</TableCell>
                                <TableCell className="text-muted-foreground text-xs">{getPrinterNamesForGroup(group.id)}</TableCell>
                                <TableCell className="text-right">
                                <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                    <Button variant="ghost" className="h-8 w-8 p-0">
                                        <span className="sr-only">Open menu</span>
                                        <MoreHorizontal className="h-4 w-4" />
                                    </Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent align="end">
                                        <DropdownMenuItem onClick={() => handleEditGroup(group)}>Edit</DropdownMenuItem>
                                        <DropdownMenuItem
                                            className="text-destructive"
                                            onClick={() => handleDeleteGroup(group.id)}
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
                </CardContent>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <Card className="opacity-50">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2"><CreditCard className="h-5 w-5 text-primary" /> Payment Terminals</CardTitle>
                        <CardDescription>Manage your credit card readers.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <p className="text-sm text-muted-foreground">Coming soon...</p>
                    </CardContent>
                </Card>
                 <Card className="opacity-50">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2"><ScanLine className="h-5 w-5 text-primary" /> Barcode Scanners</CardTitle>
                        <CardDescription>Configure connected barcode scanners.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <p className="text-sm text-muted-foreground">Coming soon...</p>
                    </CardContent>
                </Card>
            </div>
        </div>

        {isPrinterFormOpen && (
            <PrinterForm
                printer={editingPrinter}
                onSave={handleSavePrinter}
                onOpenChange={setIsPrinterFormOpen}
            />
        )}
        {isGroupFormOpen && (
            <PrinterGroupForm
                group={editingGroup}
                allPrinters={printers}
                onSave={handleSaveGroup}
                onOpenChange={setIsGroupFormOpen}
            />
        )}
    </div>
  );
}
