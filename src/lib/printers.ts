import type { Printer } from './types';

let printers: Printer[] = [
    { id: 'printer-receipt', name: 'Front Counter Receipt', ipAddress: '192.168.1.10', type: 'receipt' },
    { id: 'printer-kitchen', name: 'Kitchen', ipAddress: '192.168.1.11', type: 'kitchen' },
    { id: 'printer-bar', name: 'Bar', ipAddress: '192.168.1.12', type: 'bar' },
];

export function getPrinters(): Printer[] {
    return [...printers];
}

export function setPrinters(newPrinters: Printer[]) {
    printers = newPrinters;
}
