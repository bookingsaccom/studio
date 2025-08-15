import type { ModifierGroup } from './types';

const STORAGE_KEY = 'vendetta-pos-modifiers';

const defaultModifierGroups: ModifierGroup[] = [
  {
    id: 'mod-group-espresso',
    name: 'Espresso Options',
    options: [
      { id: 'mod-shot-1', name: 'Extra Shot', price: 1.00 },
      { id: 'mod-milk-1', name: 'Steamed Milk', price: 0.50 },
    ],
  },
  {
    id: 'mod-group-milk',
    name: 'Milk Options',
    options: [
      { id: 'mod-milk-2', name: 'Oat Milk', price: 0.75 },
      { id: 'mod-milk-3', name: 'Almond Milk', price: 0.75 },
    ],
  },
  {
    id: 'mod-group-syrup',
    name: 'Syrup Flavors',
    options: [
      { id: 'mod-flavor-1', name: 'Vanilla Syrup', price: 0.50 },
      { id: 'mod-flavor-2', name: 'Caramel Syrup', price: 0.50 },
    ],
  },
  {
    id: 'mod-group-spreads',
    name: 'Spreads',
    options: [
      { id: 'mod-spread-1', name: 'Add Jam', price: 0.50 },
      { id: 'mod-spread-2', name: 'Add Butter', price: 0.25 },
    ],
  },
  {
    id: 'mod-group-sandwich-adds',
    name: 'Sandwich Add-ons',
    options: [
      { id: 'mod-cheese-1', name: 'Add Provolone', price: 1.50 },
      { id: 'mod-side-1', name: 'No Bacon', price: 0.00 },
    ],
  },
  {
    id: 'mod-group-panini-adds',
    name: 'Panini Add-ons',
    options: [
      { id: 'mod-meat-1', name: 'Add Prosciutto', price: 2.50 },
    ],
  },
  {
    id: 'mod-group-salad-adds',
    name: 'Salad Add-ons',
    options: [
       { id: 'mod-meat-2', name: 'Add Grilled Chicken', price: 4.00 },
       { id: 'mod-side-2', name: 'Dressing on side', price: 0.00 },
    ],
  },
    {
    id: 'mod-group-toast-adds',
    name: 'Toast Add-ons',
    options: [
        { id: 'mod-egg-1', name: 'Add Fried Egg', price: 2.00 },
    ],
  }
];

function getStoredModifierGroups(): ModifierGroup[] {
  if (typeof window === 'undefined') {
    return defaultModifierGroups;
  }
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch (e) {
      console.error("Failed to parse modifier groups from localStorage", e);
      return defaultModifierGroups;
    }
  }
  return defaultModifierGroups;
}

let modifierGroups: ModifierGroup[] = getStoredModifierGroups();

export function getModifierGroups(): ModifierGroup[] {
    return [...modifierGroups];
}

export function setModifierGroups(newGroups: ModifierGroup[]) {
    modifierGroups = newGroups;
    if (typeof window !== 'undefined') {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(modifierGroups));
    }
}
