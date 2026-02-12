// =====================================================
// SUPABASE API FUNCTIONS
// =====================================================
// Database operations for Thawan Thai
// Falls back to localStorage when Supabase is not configured
// Note: These functions will only work when Supabase is properly configured

import { supabase, isSupabaseConfigured } from './client';
import type {
  Category,
  CategoryInsert,
  CategoryUpdate,
  MenuItem,
  MenuItemInsert,
  MenuItemUpdate,
  Order,
  OrderItem,
  OrderItemInsert,
  OrderWithItems,
  PopupMessageSettings,
  TimeSlotConfig,
} from './types';

// =====================================================
// CATEGORIES
// =====================================================

export async function getCategories(): Promise<Category[]> {
  if (!isSupabaseConfigured() || !supabase) {
    return [];
  }

  const { data, error } = await supabase
    .from('categories')
    .select('*')
    .order('sort_order');

  if (error) {
    console.error('Error fetching categories:', error);
    return [];
  }

  return (data || []) as Category[];
}

export async function createCategory(category: CategoryInsert): Promise<Category | null> {
  if (!isSupabaseConfigured() || !supabase) {
    return null;
  }

  const { data, error } = await supabase
    .from('categories')
    .insert(category as never)
    .select()
    .single();

  if (error) {
    console.error('Error creating category:', error);
    return null;
  }

  return data as Category;
}

export async function updateCategory(id: string, updates: CategoryUpdate): Promise<Category | null> {
  if (!isSupabaseConfigured() || !supabase) {
    return null;
  }

  const { data, error } = await supabase
    .from('categories')
    .update(updates as never)
    .eq('id', id)
    .select()
    .single();

  if (error) {
    console.error('Error updating category:', error);
    return null;
  }

  return data as Category;
}

export async function deleteCategory(id: string): Promise<boolean> {
  if (!isSupabaseConfigured() || !supabase) {
    return false;
  }

  const { error } = await supabase
    .from('categories')
    .delete()
    .eq('id', id);

  if (error) {
    console.error('Error deleting category:', error);
    return false;
  }

  return true;
}

// =====================================================
// MENU ITEMS
// =====================================================

export async function getMenuItems(): Promise<MenuItem[]> {
  if (!isSupabaseConfigured() || !supabase) {
    return [];
  }

  const { data, error } = await supabase
    .from('menu_items')
    .select('*')
    .order('category_id')
    .order('sort_order');

  if (error) {
    console.error('Error fetching menu items:', error);
    return [];
  }

  return (data || []) as MenuItem[];
}

export async function getMenuItemsByCategory(categoryId: string): Promise<MenuItem[]> {
  if (!isSupabaseConfigured() || !supabase) {
    return [];
  }

  const { data, error } = await supabase
    .from('menu_items')
    .select('*')
    .eq('category_id', categoryId)
    .eq('is_available', true)
    .order('sort_order');

  if (error) {
    console.error('Error fetching menu items by category:', error);
    return [];
  }

  return (data || []) as MenuItem[];
}

export async function createMenuItem(item: MenuItemInsert): Promise<MenuItem | null> {
  if (!isSupabaseConfigured() || !supabase) {
    return null;
  }

  const { data, error } = await supabase
    .from('menu_items')
    .insert(item as never)
    .select()
    .single();

  if (error) {
    console.error('Error creating menu item:', error);
    return null;
  }

  return data as MenuItem;
}

export async function updateMenuItem(id: string, updates: MenuItemUpdate): Promise<MenuItem | null> {
  if (!isSupabaseConfigured() || !supabase) {
    return null;
  }

  const { data, error } = await supabase
    .from('menu_items')
    .update(updates as never)
    .eq('id', id)
    .select()
    .single();

  if (error) {
    console.error('Error updating menu item:', error);
    return null;
  }

  return data as MenuItem;
}

export async function deleteMenuItem(id: string): Promise<boolean> {
  if (!isSupabaseConfigured() || !supabase) {
    return false;
  }

  const { error } = await supabase
    .from('menu_items')
    .delete()
    .eq('id', id);

  if (error) {
    console.error('Error deleting menu item:', error);
    return false;
  }

  return true;
}

export async function toggleMenuItemAvailability(id: string, isAvailable: boolean): Promise<boolean> {
  if (!isSupabaseConfigured() || !supabase) {
    return false;
  }

  const { error } = await supabase
    .from('menu_items')
    .update({ is_available: isAvailable } as never)
    .eq('id', id);

  if (error) {
    console.error('Error toggling menu item availability:', error);
    return false;
  }

  return true;
}

// =====================================================
// ORDERS
// =====================================================

export async function getOrders(): Promise<OrderWithItems[]> {
  if (!isSupabaseConfigured() || !supabase) {
    return [];
  }

  const { data: orders, error: ordersError } = await supabase
    .from('orders')
    .select('*')
    .order('created_at', { ascending: false });

  if (ordersError) {
    console.error('Error fetching orders:', ordersError);
    return [];
  }

  if (!orders || orders.length === 0) {
    return [];
  }

  // Fetch order items for all orders
  const orderIds = orders.map(o => o.id);
  const { data: items, error: itemsError } = await supabase
    .from('order_items')
    .select('*')
    .in('order_id', orderIds);

  if (itemsError) {
    console.error('Error fetching order items:', itemsError);
  }

  // Combine orders with their items
  return orders.map(order => ({
    ...order,
    items: ((items || []) as OrderItem[]).filter(item => item.order_id === order.id),
  })) as OrderWithItems[];
}

export async function getOrderById(id: string): Promise<OrderWithItems | null> {
  if (!isSupabaseConfigured() || !supabase) {
    return null;
  }

  const { data: order, error: orderError } = await supabase
    .from('orders')
    .select('*')
    .eq('id', id)
    .single();

  if (orderError || !order) {
    console.error('Error fetching order:', orderError);
    return null;
  }

  const { data: items, error: itemsError } = await supabase
    .from('order_items')
    .select('*')
    .eq('order_id', id);

  if (itemsError) {
    console.error('Error fetching order items:', itemsError);
  }

  return {
    ...order,
    items: (items || []) as OrderItem[],
  } as OrderWithItems;
}

export async function createOrder(
  order: Omit<Order, 'id' | 'order_number' | 'created_at' | 'updated_at'>,
  items: Omit<OrderItemInsert, 'order_id'>[]
): Promise<OrderWithItems | null> {
  if (!isSupabaseConfigured() || !supabase) {
    return null;
  }

  // Create the order (order_number is auto-generated by trigger)
  const { data: newOrder, error: orderError } = await supabase
    .from('orders')
    .insert(order as never)
    .select()
    .single();

  if (orderError || !newOrder) {
    console.error('Error creating order:', orderError);
    return null;
  }

  // Create order items
  const orderItems = items.map(item => ({
    ...item,
    order_id: (newOrder as Order).id,
  }));

  const { data: newItems, error: itemsError } = await supabase
    .from('order_items')
    .insert(orderItems as never)
    .select();

  if (itemsError) {
    console.error('Error creating order items:', itemsError);
  }

  return {
    ...(newOrder as Order),
    items: (newItems || []) as OrderItem[],
  };
}

export async function updateOrderStatus(id: string, status: Order['status']): Promise<boolean> {
  if (!isSupabaseConfigured() || !supabase) {
    return false;
  }

  const { error } = await supabase
    .from('orders')
    .update({ status } as never)
    .eq('id', id);

  if (error) {
    console.error('Error updating order status:', error);
    return false;
  }

  return true;
}

export async function deleteOrder(id: string): Promise<boolean> {
  if (!isSupabaseConfigured() || !supabase) {
    return false;
  }

  // Order items are deleted automatically due to CASCADE
  const { error } = await supabase
    .from('orders')
    .delete()
    .eq('id', id);

  if (error) {
    console.error('Error deleting order:', error);
    return false;
  }

  return true;
}

// =====================================================
// SETTINGS
// =====================================================

export async function getPopupMessage(): Promise<PopupMessageSettings | null> {
  if (!isSupabaseConfigured() || !supabase) {
    return null;
  }

  const { data, error } = await supabase
    .from('settings')
    .select('value')
    .eq('key', 'popup_message')
    .single();

  if (error) {
    console.error('Error fetching popup message:', error);
    return null;
  }

  return data?.value as PopupMessageSettings;
}

export async function updatePopupMessage(settings: PopupMessageSettings): Promise<boolean> {
  if (!isSupabaseConfigured() || !supabase) {
    return false;
  }

  const { error } = await supabase
    .from('settings')
    .upsert({
      key: 'popup_message',
      value: settings as unknown as Record<string, unknown>,
    } as never);

  if (error) {
    console.error('Error updating popup message:', error);
    return false;
  }

  return true;
}

export async function getTimeSlotConfig(): Promise<TimeSlotConfig | null> {
  if (!isSupabaseConfigured() || !supabase) {
    return null;
  }

  const { data, error } = await supabase
    .from('settings')
    .select('value')
    .eq('key', 'time_slot_config')
    .single();

  if (error) {
    console.error('Error fetching time slot config:', error);
    return null;
  }

  return data?.value as TimeSlotConfig;
}

export async function updateTimeSlotConfig(config: Partial<TimeSlotConfig>): Promise<boolean> {
  if (!isSupabaseConfigured() || !supabase) {
    return false;
  }

  // Get current config first
  const current = await getTimeSlotConfig();
  const updated = { ...current, ...config };

  const { error } = await supabase
    .from('settings')
    .upsert({
      key: 'time_slot_config',
      value: updated as unknown as Record<string, unknown>,
    } as never);

  if (error) {
    console.error('Error updating time slot config:', error);
    return false;
  }

  return true;
}

// =====================================================
// REPORTS
// =====================================================

interface DailySales {
  order_date: string;
  order_count: number;
  total_revenue: number;
  completed_orders: number;
  cancelled_orders: number;
}

export async function getDailySales(startDate?: string, endDate?: string): Promise<DailySales[]> {
  if (!isSupabaseConfigured() || !supabase) {
    return [];
  }

  let query = supabase
    .from('daily_sales')
    .select('*')
    .order('order_date', { ascending: false });

  if (startDate) {
    query = query.gte('order_date', startDate);
  }
  if (endDate) {
    query = query.lte('order_date', endDate);
  }

  const { data, error } = await query;

  if (error) {
    console.error('Error fetching daily sales:', error);
    return [];
  }

  return (data || []) as DailySales[];
}

export async function getOrdersForReport(startDate: string, endDate: string): Promise<OrderWithItems[]> {
  if (!isSupabaseConfigured() || !supabase) {
    return [];
  }

  const { data: orders, error: ordersError } = await supabase
    .from('orders')
    .select('*')
    .gte('created_at', startDate)
    .lte('created_at', endDate)
    .order('created_at', { ascending: false });

  if (ordersError) {
    console.error('Error fetching orders for report:', ordersError);
    return [];
  }

  if (!orders || orders.length === 0) {
    return [];
  }

  const orderIds = orders.map(o => o.id);
  const { data: items } = await supabase
    .from('order_items')
    .select('*')
    .in('order_id', orderIds);

  return orders.map(order => ({
    ...order,
    items: ((items || []) as OrderItem[]).filter(item => item.order_id === order.id),
  })) as OrderWithItems[];
}
