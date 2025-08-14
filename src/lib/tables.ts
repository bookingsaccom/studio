import type { Table } from './types';

let tables: Table[] = [
    { id: 'tbl-1', number: 1, name: 'Window Seat', capacity: 2, shape: 'rectangle', x: 50, y: 50, width: 96, height: 64 },
    { id: 'tbl-2', number: 2, capacity: 4, shape: 'rectangle', x: 200, y: 50, width: 128, height: 64 },
    { id: 'tbl-3', number: 3, name: 'Booth', capacity: 6, shape: 'rectangle', x: 50, y: 200, width: 160, height: 64 },
    { id: 'tbl-4', number: 4, capacity: 4, shape: 'circle', x: 350, y: 150, width: 80, height: 80 },
    { id: 'tbl-5', number: 10, name: 'Patio Table', capacity: 8, shape: 'circle', x: 500, y: 250, width: 120, height: 120 },
];

export function getTables(): Table[] {
    // In a real app, you might fetch this from a database
    return [...tables].sort((a, b) => a.number - b.number);
}

export function setTables(newTables: Table[]) {
    // In a real app, this would update the database
    tables = newTables;
}
