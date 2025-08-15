import type { Order } from './types';

const STORAGE_KEY = 'vendetta-pos-parked-sales';

function getStoredParkedSales(): Order[] {
  if (typeof window === 'undefined') {
    return [];
  }
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch (e) {
      console.error("Failed to parse parked sales from localStorage", e);
      return [];
    }
  }
  return [];
}

let parkedSales: Order[] = getStoredParkedSales();

function saveToStorage() {
    if (typeof window !== 'undefined') {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(parkedSales));
    }
}

export function getParkedSales(): Order[] {
    return [...parkedSales].sort((a, b) => b.createdAt - a.createdAt);
}

export function addParkedSale(sale: Order) {
    parkedSales.push(sale);
    saveToStorage();
}

export function removeParkedSale(saleId: string) {
    parkedSales = parkedSales.filter(sale => sale.id !== saleId);
    saveToStorage();
}

export function clearAllParkedSales() {
    parkedSales = [];
    saveToStorage();
}
