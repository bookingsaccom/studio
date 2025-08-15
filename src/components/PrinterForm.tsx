'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import type { Printer } from '@/lib/types';
import React, { useRef, useState, useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';
import { sendTestPrint } from '@/lib/printing';
import { useReactToPrint } from 'react-to-print';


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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const formSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  type: z.enum(['receipt', 'kitchen', 'reports']),
  connectionType: z.enum(['network', 'bluetooth', 'system', 'opos']),
  ipAddress: z.string().optional(),
}).refine(data => {
    if (data.connectionType === 'network' || data.connectionType === 'opos') {
        return z.string().ip({ version: 'v4', message: "Invalid IP address" }).safeParse(data.ipAddress).success;
    }
    return true;
}, {
    message: 'A valid IP address is required for Network or OPOS printers',
    path: ['ipAddress'],
});


type FormValues = z.infer<typeof formSchema>;

interface PrinterFormProps {
  printer: Printer | null;
  onSave: (data: Omit<Printer, 'id'> & { id?: string }) => void;
  onOpenChange: (isOpen: boolean) => void;
}

const TestPrintComponent = React.forwardRef<HTMLDivElement, { printer: Printer | FormValues }>(({ printer }, ref) => {
    return (
        <div ref={ref} className="p-4 font-mono text-xs">
            <h2 className="text-center font-bold text-lg mb-2">Test Print</h2>
            <p><strong>Printer:</strong> {printer.name}</p>
            <p><strong>Type:</strong> {printer.type}</p>
            <p><strong>Connection:</strong> {printer.connectionType}</p>
            {printer.ipAddress && <p><strong>IP:</strong> {printer.ipAddress}</p>}
            <hr className="my-2 border-dashed" />
            <p>This is a test print from Vendetta POS.</p>
            <p>Sent at: {new Date().toLocaleString()}</p>
        </div>
    );
});
TestPrintComponent.displayName = 'TestPrintComponent';


export default function PrinterForm({ printer, onSave, onOpenChange }: PrinterFormProps) {
  const { toast } = useToast();
  const testPrintRef = useRef<HTMLDivElement>(null);
  const [isPrinting, setIsPrinting] = useState(false);
  
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: printer?.name || '',
      type: printer?.type || 'kitchen',
      connectionType: printer?.connectionType || 'network',
      ipAddress: printer?.ipAddress || '',
    },
  });

  const connectionType = form.watch('connectionType');

  const handlePrint = useReactToPrint({
      content: () => testPrintRef.current,
      onAfterPrint: () => setIsPrinting(false),
  });

  useEffect(() => {
    if (isPrinting) {
      handlePrint();
    }
  }, [isPrinting, handlePrint]);

  const onSubmit = (values: FormValues) => {
    const dataToSave = {
        id: printer?.id,
        ...values,
        ipAddress: (values.connectionType === 'network' || values.connectionType === 'opos') ? values.ipAddress : undefined,
    };
    onSave(dataToSave);
  };
  
  const handleTestPrint = async () => {
    const isValid = await form.trigger();
    if (!isValid) return;

    const currentValues = form.getValues();
    const printerDataForTest: Printer = {
        id: printer?.id || `printer-${Date.now()}`,
        ...currentValues,
    } as Printer;

    if (printerDataForTest.connectionType === 'system' || printerDataForTest.connectionType === 'bluetooth') {
        toast({ title: 'Opening Print Dialog', description: 'Please select your printer from the system dialog.' });
        setIsPrinting(true);
    } else { // 'network' or 'opos'
        toast({
            title: 'Sending Test Print...',
            description: `Sending a test page to "${printerDataForTest.name}".`,
        });
        try {
            const result = await sendTestPrint(printerDataForTest);
            toast({
                title: 'Test Print Sent',
                description: result,
            });
        } catch (error) {
            toast({
                variant: 'destructive',
                title: 'Print Test Failed',
                description: (error as Error).message,
            });
        }
    }
  };

  return (
    <Sheet open={true} onOpenChange={onOpenChange}>
      <SheetContent className="flex flex-col w-full sm:max-w-md">
        <SheetHeader>
          <SheetTitle>{printer ? 'Edit Printer' : 'Add New Printer'}</SheetTitle>
          <SheetDescription>
            {printer ? 'Update the details for this printer.' : 'Add a new printer to your system.'}
          </SheetDescription>
        </SheetHeader>
        <div className="flex-1 overflow-y-auto py-6 pr-4">
            <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 p-1" id="printer-form">
                <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Printer Name</FormLabel>
                        <FormControl>
                            <Input {...field} placeholder="e.g. Main Kitchen Printer" />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField
                  control={form.control}
                  name="type"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Printer Type</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select a type" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="kitchen">Kitchen</SelectItem>
                          <SelectItem value="receipt">Receipt</SelectItem>
                          <SelectItem value="reports">Reports</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="connectionType"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Connection Type</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select a connection type" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="network">Network (IP)</SelectItem>
                          <SelectItem value="opos">OPOS</SelectItem>
                          <SelectItem value="system">System</SelectItem>
                          <SelectItem value="bluetooth">Bluetooth</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {(connectionType === 'network' || connectionType === 'opos') && (
                    <FormField
                        control={form.control}
                        name="ipAddress"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>IP Address</FormLabel>
                            <FormControl>
                                <Input {...field} placeholder="e.g. 192.168.1.100" />
                            </FormControl>
                            <FormMessage />
                            </FormItem>
                        )}
                    />
                )}
            </form>
            </Form>
        </div>
        {isPrinting && (
           <div style={{ display: 'none' }}>
              <TestPrintComponent ref={testPrintRef} printer={{id: '', ...form.getValues()}} />
           </div>
        )}
        <SheetFooter className="flex-col-reverse sm:flex-row sm:justify-between pt-4">
            <Button
                type="button"
                variant="outline"
                onClick={handleTestPrint}
                className="w-full sm:w-auto"
            >
                Test Printer
            </Button>
            <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-2">
                <SheetClose asChild>
                    <Button type="button" variant="outline" className="w-full sm:w-auto">Cancel</Button>
                </SheetClose>
                <Button type="submit" form="printer-form" className="w-full sm:w-auto">Save Changes</Button>
            </div>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
