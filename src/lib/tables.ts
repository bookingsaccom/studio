import type { Table, Floor } from './types';

const FLOORS_STORAGE_KEY = 'vendetta-pos-floors';
const TABLES_STORAGE_KEY = 'vendetta-pos-tables';

const defaultFloors: Floor[] = [
    { id: 'floor-1', name: 'Main Dining Room' },
    { id: 'floor-2', name: 'Patio' },
];

const defaultTables: Table[] = [
    { id: 'tbl-1', number: 1, name: 'Window Seat', capacity: 2, shape: 'rectangle', x: 50, y: 50, width: 96, height: 64, floorId: 'floor-1' },
    { id: 'tbl-2', number: 2, capacity: 4, shape: 'rectangle', x: 200, y: 50, width: 128, height: 64, floorId: 'floor-1' },
    { id: 'tbl-3', number: 3, name: 'Booth', capacity: 6, shape: 'rectangle', x: 50, y: 200, width: 160, height: 64, floorId: 'floor-1' },
    { id: 'tbl-4', number: 4, capacity: 4, shape: 'circle', x: 350, y: 150, width: 80, height: 80, floorId: 'floor-1' },
    { id: 'tbl-5', number: 10, name: 'Patio Table', capacity: 8, shape: 'circle', x: 500, y: 250, width: 120, height: 120, floorId: 'floor-1' },
    { id: 'tbl-patio-1', number: 21, capacity: 4, shape: 'circle', x: 80, y: 100, width: 80, height: 80, floorId: 'floor-2' },
    { id: 'tbl-patio-2', number: 22, capacity: 2, shape: 'rectangle', x: 200, y: 80, width: 96, height: 64, floorId: 'floor-2' },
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

let floors: Floor[] = getFromStorage(FLOORS_STORAGE_KEY, defaultFloors);
let tables: Table[] = getFromStorage(TABLES_STORAGE_KEY, defaultTables);

function saveFloors() {
     if (typeof window !== 'undefined') {
        localStorage.setItem(FLOORS_STORAGE_KEY, JSON.stringify(floors));
    }
}

function saveTables() {
     if (typeof window !== 'undefined') {
        localStorage.setItem(TABLES_STORAGE_KEY, JSON.stringify(tables));
    }
}


// --- Floor Management ---
export function getFloors(): Floor[] {
    return [...floors];
}

export function addFloor(name: string) {
    floors.push({ id: `floor-${Date.now()}`, name });
    saveFloors();
}

export function updateFloor(id: string, newName: string) {
    floors = floors.map(f => f.id === id ? { ...f, name: newName } : f);
    saveFloors();
}

export function deleteFloor(id: string) {
    if (floors.length <= 1) {
        console.error("Cannot delete the last floor.");
        return;
    }
    // Also delete associated tables
    tables = tables.filter(t => t.floorId !== id);
    saveTables();
    floors = floors.filter(f => f.id !== id);
    saveFloors();
}


// --- Table Management ---
export function getTables(floorId?: string): Table[] {
    const filteredTables = floorId ? tables.filter(t => t.floorId === floorId) : tables;
    return [...filteredTables].sort((a, b) => a.number - b.number);
}

export function setTables(newTables: Table[], floorId: string) {
    // Remove old tables for the current floor and add the new ones
    const otherFloorTables = tables.filter(t => t.floorId !== floorId);
    tables = [...otherFloorTables, ...newTables];
    saveTables();
}

export function addTable(table: Omit<Table, 'id'>): Table {
    const newTable = { ...table, id: `tbl-${Date.now()}`};
    tables.push(newTable);
    saveTables();
    return newTable;
}

export function updateTable(updatedTable: Table) {
    tables = tables.map(t => t.id === updatedTable.id ? updatedTable : t);
    saveTables();
}

export function deleteTable(id: string) {
    tables = tables.filter(t => t.id !== id);
    saveTables();
}
