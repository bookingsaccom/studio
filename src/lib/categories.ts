import type { Category } from './types';

let categories: Category[] = [
    { id: 'cat-1', name: 'Specials', printToKitchen: true },
    { id: 'cat-2', name: 'Coffee & Tea', printToKitchen: false },
    { id: 'cat-3', name: 'Sandwiches & Salads', printToKitchen: true },
    { id: 'cat-4', name: 'Bakery', printToKitchen: false },
];

export function getCategories(): Category[] {
    return [...categories];
}

export function setCategories(newCategories: Category[]) {
    categories = newCategories;
}
