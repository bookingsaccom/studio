export interface Modification {
  id: string;
  name: string;
  price: number;
}

export interface ModifierGroup {
  id: string;
  name: string;
  options: Modification[];
}

export interface Category {
  id: string;
  name: string;
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  imageHint: string;
  category: string; // Now a string to hold the category name
  availableMods: Modification[]; // Will be derived from modifier groups at runtime
  modifierGroupIds?: string[];
}

export interface OrderItem extends MenuItem {
  quantity: number;
  selectedMods: Modification[];
  uniqueId: string;
}

export interface Order {
  id: string;
  items: OrderItem[];
  total: number;
  status: 'new' | 'preparing' | 'ready' | 'completed';
}

export type UserRole = 'Admin' | 'Cashier';

export interface User {
    id: string;
    name: string;
    email: string;
    role: UserRole;
}
