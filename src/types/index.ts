// Category type
export interface Category {
  id: string;
  name: string;
  name_thai?: string;
  sort_order: number;
  is_active: boolean;
}

// Menu Item type
export interface MenuItem {
  id: string;
  category_id: string;
  number?: string;
  name: string;
  name_thai?: string;
  description?: string;
  price: number;
  is_vegetarian: boolean;
  is_spicy: boolean;
  spicy_level: number;
  allergens: string[];
  is_available: boolean;
  sort_order: number;
  image_url?: string;
  // Joined
  category?: Category;
}

// Order types
export type OrderStatus = 
  | 'pending' 
  | 'confirmed' 
  | 'preparing' 
  | 'ready' 
  | 'completed' 
  | 'cancelled';

export type PaymentMethod = 'cash' | 'card' | 'online';

export interface Order {
  id: string;
  order_number: string;
  customer_name: string;
  customer_phone: string;
  customer_email?: string;
  pickup_time: string;
  notes?: string;
  subtotal: number;
  total: number;
  status: OrderStatus;
  payment_method: PaymentMethod;
  created_at: string;
  updated_at: string;
  // Joined
  items?: OrderItem[];
}

export interface OrderItem {
  id: string;
  order_id: string;
  menu_item_id: string;
  quantity: number;
  unit_price: number;
  total_price: number;
  notes?: string;
  // Joined
  menu_item?: MenuItem;
}

// Cart types (client-side)
export interface CartItem {
  menuItem: MenuItem;
  quantity: number;
  notes?: string;
}

export interface Cart {
  items: CartItem[];
  subtotal: number;
  total: number;
}

// Opening hours type
export interface OpeningHours {
  day: string;
  lunch?: string;
  dinner?: string;
  closed?: boolean;
  note?: string;
}

// Restaurant info
export interface RestaurantInfo {
  name: string;
  address: string;
  city: string;
  postalCode: string;
  phone: string;
  email: string;
  vat: string;
  openingHours: OpeningHours[];
}

