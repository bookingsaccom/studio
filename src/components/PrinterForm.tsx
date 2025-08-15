'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import type { Printer } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { sendTestPrint } from '@/lib/printing';
import { pingPrinter } from '@/app/actions';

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
import { useState } from 'react';

const formSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  type: z.enum(['receipt', 'kitchen', 'reports']),
  connectionType: z.enum(['network', 'bluetooth', 'system']),
  ipAddress: z.string().optional(),
}).refine(data => {
    if (data.connectionType === 'network') {
        return z.string().ip({ version: 'v4', message: "Invalid IP address" }).safeParse(data.ipAddress).success;
    }
    return true;
}, {
    message: 'A valid IP address is required for Network printers',
    path: ['ipAddress'],
});


type FormValues = z.infer<typeof formSchema>;

interface PrinterFormProps {
  printer: Printer | null;
  onSave: (data: Omit<Printer, 'id'> & { id?: string }) => void;
  onOpenChange: (isOpen: boolean) => void;
}

export default function PrinterForm({ printer, onSave, onOpenChange }: PrinterFormProps) {
  const { toast } = useToast();
  const [isPinging, setIsPinging] = useState(false);
  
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

  const onSubmit = (values: FormValues) => {
    const dataToSave = {
        id: printer?.id,
        ...values,
        ipAddress: values.connectionType === 'network' ? values.ipAddress : undefined,
    };
    onSave(dataToSave);
  };

  const handlePing = async () => {
    const ipAddress = form.getValues('ipAddress');
    if (!ipAddress) {
        toast({ variant: 'destructive', title: 'IP Address Missing', description: 'Please enter an IP address to ping.' });
        return;
    }
    setIsPinging(true);
    toast({ title: 'Pinging...', description: `Pinging printer at ${ipAddress}` });
    const result = await pingPrinter(ipAddress);
    setIsPinging(false);
    toast({
        variant: result.success ? 'default' : 'destructive',
        title: result.success ? 'Ping Successful' : 'Ping Failed',
        description: result.message,
    });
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
        
        const getPrintContent = (printerInfo: Printer) => `
            <html>
                <head><title>Test Print</title></head>
                <body style="font-family: monospace; font-size: 12px; margin: 20px;">
                    <h2 style="text-align: center; font-size: 1.2em; margin-bottom: 10px;">Test Print</h2>
                    <p><strong>Printer:</strong> ${printerInfo.name}</p>
                    <p><strong>Type:</strong> ${printerInfo.type}</p>
                    <p><strong>Connection:</strong> ${printerInfo.connectionType}</p>
                    ${printerInfo.ipAddress ? `<p><strong>IP:</strong> ${printerInfo.ipAddress}</p>` : ''}
                    <hr style="border: none; border-top: 1px dashed black; margin: 10px 0;" />
                    <p>This is a test print from Vendetta POS.</p>
                    <p>Sent at: ${new Date().toLocaleString()}</p>
                </body>
            </html>`;

        const iframe = document.createElement('iframe');
        iframe.style.position = 'absolute';
        iframe.style.width = '0';
        iframe.style.height = '0';
        iframe.style.border = '0';
        document.body.appendChild(iframe);

        const doc = iframe.contentWindow?.document;
        if (doc) {
            doc.open();
            doc.write(getPrintContent(printerDataForTest));
            doc.close();
            iframe.contentWindow?.focus();
            iframe.contentWindow?.print();
        }

        // Clean up the iframe after a delay
        setTimeout(() => {
            document.body.removeChild(iframe);
        }, 1000);

    } else { // 'network'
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
                          <SelectItem value="system">System</SelectItem>
                          <SelectItem value="bluetooth">Bluetooth</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {connectionType === 'network' && (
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
        <SheetFooter className="flex-col-reverse sm:flex-row sm:justify-between pt-4">
             <div className="flex flex-col sm:flex-row gap-2">
                 {connectionType === 'network' && (
                    <Button
                        type="button"
                        variant="outline"
                        onClick={handlePing}
                        disabled={isPinging}
                    >
                        {isPinging ? 'Pinging...' : 'Ping Printer'}
                    </Button>
                 )}
                <Button
                    type="button"
                    variant="outline"
                    onClick={handleTestPrint}
                >
                    Test Printer
                </Button>
            </div>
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
