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

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  imageHint: string;
  category: 'Coffee & Tea' | 'Bakery' | 'Sandwiches & Salads' | 'Specials';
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
