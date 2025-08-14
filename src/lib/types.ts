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

export type PrinterConnectionType = 'network' | 'bluetooth' | 'system' | 'opos';

export interface Printer {
  id: string;
  name: string;
  type: 'receipt' | 'kitchen' | 'reports';
  connectionType: PrinterConnectionType;
  ipAddress?: string; // For network printers
}

export interface PrinterGroup {
  id: string;
  name: string;
  printerIds: string[];
}

export interface Category {
  id: string;
  name: string;
  printToKitchen: boolean;
  printerId?: string; // Can be a Printer ID or a PrinterGroup ID
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  imageHint: string;
  category: string;
  availableMods: Modification[];
  modifierGroupIds?: string[];
  sku?: string;
  soh?: number; // Stock on Hand
  weight?: number;
  costPrice?: number;
  barcode?: string;
}

export interface OrderItem extends MenuItem {
  quantity: number;
  selectedMods: Modification[];
  uniqueId: string;
}

export interface Order {
  id:string;
  name: string; // To identify parked sales
  createdAt: number; // Timestamp
  items: OrderItem[];
  total: number;
}

export type UserRole = 'Admin' | 'Cashier' | string;

export interface User {
    id: string;
    name: string;
    email: string;
    role: UserRole;
}

export interface Floor {
    id: string;
    name: string;
}

export interface Table {
  id: string;
  number: number;
  name?: string;
  capacity: number;
  shape: 'rectangle' | 'circle';
  x: number;
  y: number;
  width: number;
  height: number;
  floorId: string;
}

export type Permission = 
  | 'manage_menu_items'
  | 'manage_modifiers'
  | 'manage_categories'
  | 'manage_tables'
  | 'manage_loyalty'
  | 'view_reports'
  | 'manage_settings'
  | 'manage_users'
  | 'manage_roles'
  | 'manage_hardware'
  | 'manage_floor_plan';

export interface Role {
    id: UserRole;
    name: string;
    permissions: Permission[];
}
