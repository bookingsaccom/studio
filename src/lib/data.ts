import type { MenuItem } from './types';

let menuItems: MenuItem[] = [
  {
    id: 'coffee-1',
    name: 'Espresso',
    description: 'A concentrated coffee beverage brewed by forcing hot water under pressure through finely-ground coffee beans.',
    price: 3.00,
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'espresso shot',
    category: 'Coffee & Tea',
    availableMods: [
      { id: 'mod-shot-1', name: 'Extra Shot', price: 1.00 },
      { id: 'mod-milk-1', name: 'Steamed Milk', price: 0.50 },
    ],
  },
  {
    id: 'coffee-2',
    name: 'Cappuccino',
    description: 'An espresso-based coffee drink that originated in Italy, and is traditionally prepared with steamed milk foam.',
    price: 4.50,
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'cappuccino art',
    category: 'Coffee & Tea',
    availableMods: [
      { id: 'mod-milk-2', name: 'Oat Milk', price: 0.75 },
      { id: 'mod-milk-3', name: 'Almond Milk', price: 0.75 },
      { id: 'mod-flavor-1', name: 'Vanilla Syrup', price: 0.50 },
    ],
  },
  {
    id: 'coffee-3',
    name: 'Iced Latte',
    description: 'Chilled espresso mixed with cold milk and served over ice. A refreshing classic.',
    price: 5.00,
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'iced latte',
    category: 'Coffee & Tea',
    availableMods: [
      { id: 'mod-shot-1', name: 'Extra Shot', price: 1.00 },
      { id: 'mod-milk-2', name: 'Oat Milk', price: 0.75 },
      { id: 'mod-flavor-2', name: 'Caramel Syrup', price: 0.50 },
    ],
  },
  {
    id: 'coffee-4',
    name: 'Chai Tea Latte',
    description: 'A warm, spiced tea concentrate blended with steamed milk. A comforting and aromatic choice.',
    price: 4.75,
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'chai latte',
    category: 'Coffee & Tea',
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
    availableMods: [
      { id: 'mod-spread-1', name: 'Add Jam', price: 0.50 },
      { id: 'mod-spread-2', name: 'Add Butter', price: 0.25 },
    ],
  },
  {
    id: 'bakery-2',
    name: 'Blueberry Muffin',
    description: 'A soft, sweet, cake-like muffin studded with fresh blueberries and a crumb topping.',
    price: 3.75,
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'blueberry muffin',
    category: 'Bakery',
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
    availableMods: [
      { id: 'mod-cheese-1', name: 'Add Provolone', price: 1.50 },
      { id: 'mod-side-1', name: 'No Bacon', price: 0.00 },
    ],
  },
  {
    id: 'sandwich-2',
    name: 'Caprese Panini',
    description: 'Fresh mozzarella, ripe tomatoes, basil pesto, and a balsamic glaze grilled on ciabatta.',
    price: 11.00,
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'caprese panini',
    category: 'Sandwiches & Salads',
    availableMods: [
      { id: 'mod-meat-1', name: 'Add Prosciutto', price: 2.50 },
    ],
  },
  {
    id: 'salad-1',
    name: 'Caesar Salad',
    description: 'Crisp romaine lettuce, parmesan cheese, crunchy croutons, and a classic Caesar dressing.',
    price: 10.00,
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'caesar salad',
    category: 'Sandwiches & Salads',
    availableMods: [
      { id: 'mod-meat-2', name: 'Add Grilled Chicken', price: 4.00 },
      { id: 'mod-side-2', name: 'Dressing on side', price: 0.00 },
    ],
  },
  {
    id: 'special-1',
    name: 'Avocado Toast',
    description: 'Thick-cut artisan toast topped with fresh avocado, red pepper flakes, and a drizzle of olive oil.',
    price: 9.50,
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'avocado toast',
    category: 'Specials',
    availableMods: [
        { id: 'mod-egg-1', name: 'Add Fried Egg', price: 2.00 },
    ],
  },
];

// This function now returns a copy of the current menu items array
export function getMenuItems(): MenuItem[] {
    return [...menuItems];
}

export function setMenuItems(newItems: MenuItem[]) {
    menuItems = newItems;
}
