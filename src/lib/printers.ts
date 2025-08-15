import type { Printer, PrinterGroup } from './types';

const PRINTERS_STORAGE_KEY = 'vendetta-pos-printers';
const GROUPS_STORAGE_KEY = 'vendetta-pos-printer-groups';

const defaultPrinters: Printer[] = [
    { id: 'printer-receipt', name: 'Front Counter Receipt', type: 'receipt', connectionType: 'network', ipAddress: '192.168.0.31' },
    { id: 'printer-kitchen', name: 'Main Kitchen', type: 'kitchen', connectionType: 'network', ipAddress: '192.168.1.11' },
    { id: 'printer-kitchen-2', name: 'Grill Station', type: 'kitchen', connectionType: 'network', ipAddress: '192.168.1.12' },
    { id: 'printer-bar', name: 'Bar', type: 'kitchen', connectionType: 'system' },
];

const defaultPrinterGroups: PrinterGroup[] = [
    { id: 'group-all-kitchen', name: 'All Kitchen Printers', printerIds: ['printer-kitchen', 'printer-kitchen-2', 'printer-bar'] },
];

function getFromStorage<T>(key: string, defaultValue: T): T {
    if (typeof window === 'undefined') {
        return defaultValue;
    }
    const stored = localStorage.getItem(key);
    if (stored) {
        try {
            return JSON.parse(stored);
        } catch (e) {
            console.error(`Failed to parse ${key} from localStorage`, e);
            return defaultValue;
        }
    }
    return defaultValue;
}

let printers: Printer[] = getFromStorage(PRINTERS_STORAGE_KEY, defaultPrinters);
let printerGroups: PrinterGroup[] = getFromStorage(GROUPS_STORAGE_KEY, defaultPrinterGroups);

export function getPrinters(): Printer[] {
    return [...printers];
}

export function setPrinters(newPrinters: Printer[]) {
    printers = newPrinters;
    if (typeof window !== 'undefined') {
        localStorage.setItem(PRINTERS_STORAGE_KEY, JSON.stringify(printers));
    }
}

export function getPrinterGroups(): PrinterGroup[] {
    return [...printerGroups];
}

export function setPrinterGroups(newGroups: PrinterGroup[]) {
    printerGroups = newGroups;
    if (typeof window !== 'undefined') {
        localStorage.setItem(GROUPS_STORAGE_KEY, JSON.stringify(printerGroups));
    }
}

export function addOrUpdatePrinterGroup(groupData: Omit<PrinterGroup, 'id'> & { id?: string }) {
    if (groupData.id) {
        printerGroups = printerGroups.map(g => g.id === groupData.id ? { ...g, ...groupData, id: g.id } : g);
    } else {
        printerGroups.push({ ...groupData, id: `p-group-${Date.now()}` });
    }
    setPrinterGroups(printerGroups);
}

export function deletePrinterGroup(id: string) {
    printerGroups = printerGroups.filter(g => g.id !== id);
    setPrinterGroups(printerGroups);
}
