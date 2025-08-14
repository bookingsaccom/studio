import type { Printer, PrinterGroup } from './types';

let printers: Printer[] = [
    { id: 'printer-receipt', name: 'Front Counter Receipt', type: 'receipt', connectionType: 'network', ipAddress: '192.168.1.10' },
    { id: 'printer-kitchen', name: 'Main Kitchen', type: 'kitchen', connectionType: 'network', ipAddress: '192.168.1.11' },
    { id: 'printer-kitchen-2', name: 'Grill Station', type: 'kitchen', connectionType: 'network', ipAddress: '192.168.1.12' },
    { id: 'printer-bar', name: 'Bar', type: 'kitchen', connectionType: 'system' },
];

let printerGroups: PrinterGroup[] = [
    { id: 'group-all-kitchen', name: 'All Kitchen Printers', printerIds: ['printer-kitchen', 'printer-kitchen-2', 'printer-bar'] },
];


export function getPrinters(): Printer[] {
    return [...printers];
}

export function setPrinters(newPrinters: Printer[]) {
    printers = newPrinters;
}

export function getPrinterGroups(): PrinterGroup[] {
    return [...printerGroups];
}

export function setPrinterGroups(newGroups: PrinterGroup[]) {
    printerGroups = newGroups;
}

export function addOrUpdatePrinterGroup(groupData: Omit<PrinterGroup, 'id'> & { id?: string }) {
    if (groupData.id) {
        printerGroups = printerGroups.map(g => g.id === groupData.id ? { ...g, ...groupData, id: g.id } : g);
    } else {
        printerGroups.push({ ...groupData, id: `p-group-${Date.now()}` });
    }
}

export function deletePrinterGroup(id: string) {
    printerGroups = printerGroups.filter(g => g.id !== id);
}
