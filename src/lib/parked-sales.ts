import type { Order } from './types';

// In a real app, this would be a database.
// For this prototype, we'll use an in-memory array.
let parkedSales: Order[] = [];

export function getParkedSales(): Order[] {
    // Return a sorted copy
    return [...parkedSales].sort((a, b) => b.createdAt - a.createdAt);
}

export function addParkedSale(sale: Order) {
    parkedSales.push(sale);
}

export function removeParkedSale(saleId: string) {
    parkedSales = parkedSales.filter(sale => sale.id !== saleId);
}

export function clearAllParkedSales() {
    parkedSales = [];
}
