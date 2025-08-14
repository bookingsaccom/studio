import type { Table, Floor } from './types';

let floors: Floor[] = [
    { id: 'floor-1', name: 'Main Dining Room' },
    { id: 'floor-2', name: 'Patio' },
];

let tables: Table[] = [
    { id: 'tbl-1', number: 1, name: 'Window Seat', capacity: 2, shape: 'rectangle', x: 50, y: 50, width: 96, height: 64, floorId: 'floor-1' },
    { id: 'tbl-2', number: 2, capacity: 4, shape: 'rectangle', x: 200, y: 50, width: 128, height: 64, floorId: 'floor-1' },
    { id: 'tbl-3', number: 3, name: 'Booth', capacity: 6, shape: 'rectangle', x: 50, y: 200, width: 160, height: 64, floorId: 'floor-1' },
    { id: 'tbl-4', number: 4, capacity: 4, shape: 'circle', x: 350, y: 150, width: 80, height: 80, floorId: 'floor-1' },
    { id: 'tbl-5', number: 10, name: 'Patio Table', capacity: 8, shape: 'circle', x: 500, y: 250, width: 120, height: 120, floorId: 'floor-1' },
    { id: 'tbl-patio-1', number: 21, capacity: 4, shape: 'circle', x: 80, y: 100, width: 80, height: 80, floorId: 'floor-2' },
    { id: 'tbl-patio-2', number: 22, capacity: 2, shape: 'rectangle', x: 200, y: 80, width: 96, height: 64, floorId: 'floor-2' },
];

// --- Floor Management ---
export function getFloors(): Floor[] {
    return [...floors];
}

export function addFloor(name: string) {
    floors.push({ id: `floor-${Date.now()}`, name });
}

export function updateFloor(id: string, newName: string) {
    floors = floors.map(f => f.id === id ? { ...f, name: newName } : f);
}

export function deleteFloor(id: string) {
    if (floors.length <= 1) {
        console.error("Cannot delete the last floor.");
        return;
    }
    // Also delete associated tables
    tables = tables.filter(t => t.floorId !== id);
    floors = floors.filter(f => f.id !== id);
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
}

export function addTable(table: Omit<Table, 'id'>): Table {
    const newTable = { ...table, id: `tbl-${Date.now()}`};
    tables.push(newTable);
    return newTable;
}

export function updateTable(updatedTable: Table) {
    tables = tables.map(t => t.id === updatedTable.id ? updatedTable : t);
}

export function deleteTable(id: string) {
    tables = tables.filter(t => t.id !== id);
}
