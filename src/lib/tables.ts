import type { Table } from './types';

let tables: Table[] = [
    { id: 'tbl-1', number: 1, name: 'Window Seat', capacity: 2 },
    { id: 'tbl-2', number: 2, capacity: 4 },
    { id: 'tbl-3', number: 3, name: 'Booth', capacity: 6 },
    { id: 'tbl-4', number: 4, capacity: 4 },
    { id: 'tbl-5', number: 10, name: 'Patio Table', capacity: 8 },
];

export function getTables(): Table[] {
    return [...tables].sort((a, b) => a.number - b.number);
}

export function setTables(newTables: Table[]) {
    tables = newTables;
}
