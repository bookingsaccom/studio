import type { Category } from './types';

const STORAGE_KEY = 'vendetta-pos-categories';

const defaultCategories: Category[] = [
    { id: 'cat-1', name: 'Specials', printToKitchen: true, printerId: 'printer-kitchen' },
    { id: 'cat-2', name: 'Coffee & Tea', printToKitchen: false, printerId: 'printer-bar' },
    { id: 'cat-3', name: 'Sandwiches & Salads', printToKitchen: true, printerId: 'printer-kitchen' },
    { id: 'cat-4', name: 'Bakery', printToKitchen: false },
];

function getStoredCategories(): Category[] {
  if (typeof window === 'undefined') {
    return defaultCategories;
  }
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch (e) {
      console.error("Failed to parse categories from localStorage", e);
      return defaultCategories;
    }
  }
  return defaultCategories;
}

let categories: Category[] = getStoredCategories();

export function getCategories(): Category[] {
    return [...categories];
}

export function setCategories(newCategories: Category[]) {
    categories = newCategories;
    if (typeof window !== 'undefined') {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(categories));
    }
}
