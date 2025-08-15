import type { MenuItem } from './types';
import { getModifierGroups } from './modifiers';

const STORAGE_KEY = 'vendetta-pos-menu-items';

const defaultMenuItems: MenuItem[] = [
  {
    id: 'coffee-1',
    name: 'Espresso',
    description: 'A concentrated coffee beverage brewed by forcing hot water under pressure through finely-ground coffee beans.',
    price: 3.00,
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'espresso shot',
    category: 'Coffee & Tea',
    modifierGroupIds: ['mod-group-espresso'],
    availableMods: [],
    sku: 'CF-ESP-01',
    soh: 1000,
    costPrice: 0.50,
    barcode: '111111111',
  },
  {
    id: 'coffee-2',
    name: 'Cappuccino',
    description: 'An espresso-based coffee drink that originated in Italy, and is traditionally prepared with steamed milk foam.',
    price: 4.50,
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'cappuccino art',
    category: 'Coffee & Tea',
    modifierGroupIds: ['mod-group-milk', 'mod-group-syrup'],
    availableMods: [],
    sku: 'CF-CAP-01',
    soh: 1000,
    costPrice: 0.80,
    barcode: '222222222',
  },
  {
    id: 'coffee-3',
    name: 'Iced Latte',
    description: 'Chilled espresso mixed with cold milk and served over ice. A refreshing classic.',
    price: 5.00,
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'iced latte',
    category: 'Coffee & Tea',
    modifierGroupIds: ['mod-group-espresso', 'mod-group-milk', 'mod-group-syrup'],
    availableMods: [],
    sku: 'CF-LAT-ICED-01',
    soh: 1000,
    costPrice: 0.90,
    barcode: '333333333',
  },
  {
    id: 'coffee-4',
    name: 'Chai Tea Latte',
    description: 'A warm, spiced tea concentrate blended with steamed milk. A comforting and aromatic choice.',
    price: 4.75,
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'chai latte',
    category: 'Coffee & Tea',
    modifierGroupIds: [],
    availableMods: [],
  },
  {
    id: 'bakery-1',
    name: 'Croissant',
    description: 'A buttery, flaky, viennoiserie pastry of Austrian origin, named for its historical crescent shape.',
    price: 3.50,
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'fresh croissant',
    category: 'Bakery',
    modifierGroupIds: ['mod-group-spreads'],
    availableMods: [],
  },
  {
    id: 'bakery-2',
    name: 'Blueberry Muffin',
    description: 'A soft, sweet, cake-like muffin studded with fresh blueberries and a crumb topping.',
    price: 3.75,
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'blueberry muffin',
    category: 'Bakery',
    modifierGroupIds: [],
    availableMods: [],
  },
  {
    id: 'bakery-3',
    name: 'Chocolate Chip Cookie',
    description: 'A classic cookie, soft and chewy in the middle with crispy edges, loaded with chocolate chips.',
    price: 2.50,
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'chocolate cookie',
    category: 'Bakery',
    modifierGroupIds: [],
    availableMods: [],
  },
  {
    id: 'sandwich-1',
    name: 'Turkey Club',
    description: 'Roasted turkey, crispy bacon, lettuce, tomato, and mayo on toasted sourdough bread.',
    price: 12.50,
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'club sandwich',
    category: 'Sandwiches & Salads',
    modifierGroupIds: ['mod-group-sandwich-adds'],
    availableMods: [],
  },
  {
    id: 'sandwich-2',
    name: 'Caprese Panini',
    description: 'Fresh mozzarella, ripe tomatoes, basil pesto, and a balsamic glaze grilled on ciabatta.',
    price: 11.00,
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'caprese panini',
    category: 'Sandwiches & Salads',
    modifierGroupIds: ['mod-group-panini-adds'],
    availableMods: [],
  },
  {
    id: 'salad-1',
    name: 'Caesar Salad',
    description: 'Crisp romaine lettuce, parmesan cheese, crunchy croutons, and a classic Caesar dressing.',
    price: 10.00,
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'caesar salad',
    category: 'Sandwiches & Salads',
    modifierGroupIds: ['mod-group-salad-adds'],
    availableMods: [],
  },
  {
    id: 'special-1',
    name: 'Avocado Toast',
    description: 'Thick-cut artisan toast topped with fresh avocado, red pepper flakes, and a drizzle of olive oil.',
    price: 9.50,
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'avocado toast',
    category: 'Specials',
    modifierGroupIds: ['mod-group-toast-adds'],
    availableMods: [],
  },
];

function getStoredMenuItems(): MenuItem[] {
  if (typeof window === 'undefined') {
    return defaultMenuItems;
  }
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch (e) {
      console.error("Failed to parse menu items from localStorage", e);
      return defaultMenuItems;
    }
  }
  return defaultMenuItems;
}

let menuItems: MenuItem[] = getStoredMenuItems();


const hydrateMenuItemMods = (item: MenuItem): MenuItem => {
  const allModifierGroups = getModifierGroups();
  const availableMods = (item.modifierGroupIds || [])
    .flatMap(groupId => {
      const group = allModifierGroups.find(g => g.id === groupId);
      return group ? group.options : [];
    });
  return { ...item, availableMods };
};


export function getMenuItems(): MenuItem[] {
    return menuItems.map(hydrateMenuItemMods);
}

export function setMenuItems(newItems: MenuItem[]) {
    // Strip derived 'availableMods' before saving
    menuItems = newItems.map(({ availableMods, ...item }) => item);
    if (typeof window !== 'undefined') {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(menuItems));
    }
}
