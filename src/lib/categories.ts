import type { Category } from './types';

let categories: Category[] = [
    { id: 'cat-1', name: 'Specials', printToKitchen: true, printerId: 'printer-kitchen' },
    { id: 'cat-2', name: 'Coffee & Tea', printToKitchen: false, printerId: 'printer-bar' },
    { id: 'cat-3', name: 'Sandwiches & Salads', printToKitchen: true, printerId: 'printer-kitchen' },
    { id: 'cat-4', name: 'Bakery', printToKitchen: false },
];

export function getCategories(): Category[] {
    return [...categories];
}

export function setCategories(newCategories: Category[]) {
    categories = newCategories;
}
