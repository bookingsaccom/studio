import type { Printer } from './types';

let printers: Printer[] = [
    { id: 'printer-receipt', name: 'Front Counter Receipt', type: 'receipt', connectionType: 'network', ipAddress: '192.168.1.10' },
    { id: 'printer-kitchen', name: 'Kitchen', type: 'kitchen', connectionType: 'network', ipAddress: '192.168.1.11' },
    { id: 'printer-bar', name: 'Bar', type: 'bar', connectionType: 'system' },
];

export function getPrinters(): Printer[] {
    return [...printers];
}

export function setPrinters(newPrinters: Printer[]) {
    printers = newPrinters;
}
