import type { Category } from './types';

let categories: Category[] = [
    { id: 'cat-1', name: 'Specials' },
    { id: 'cat-2', name: 'Coffee & Tea' },
    { id: 'cat-3', name: 'Sandwiches & Salads' },
    { id: 'cat-4', name: 'Bakery' },
];

export function getCategories(): Category[] {
    return [...categories];
}

export function setCategories(newCategories: Category[]) {
    categories = newCategories;
}
