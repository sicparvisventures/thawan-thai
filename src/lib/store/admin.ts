'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { MenuItem, Category, Order, OrderItem, OrderStatus } from '@/types';
import { categories as initialCategories, menuItems as initialMenuItems } from '@/lib/data/menu';
import { generateId } from '@/lib/utils/format';
import { isSupabaseConfigured } from '@/lib/supabase';
import * as api from '@/lib/supabase/api';

interface PopupMessage {
  isEnabled: boolean;
  message: string;
  updated_at: string;
}

// Time slot configuration
interface TimeSlotConfig {
  enabled: boolean;
  lunchStart: string;  // e.g., "11:30"
  lunchEnd: string;    // e.g., "14:00"
  dinnerStart: string; // e.g., "17:00"
  dinnerEnd: string;   // e.g., "22:00"
  interval: number;    // minutes between slots (e.g., 15)
  prepTime: number;    // minimum prep time in minutes (e.g., 30)
  // Days where lunch is available (0 = Sunday, 1 = Monday, etc.)
  lunchDays: number[];
  // Days where dinner is available
  dinnerDays: number[];
}

interface AdminState {
  isAuthenticated: boolean;
  categories: Category[];
  menuItems: MenuItem[];
  orders: Order[];
  popupMessage: PopupMessage;
  timeSlotConfig: TimeSlotConfig;
  isLoading: boolean;
  useDatabase: boolean;
  
  // Auth actions
  login: (password: string) => Promise<boolean>;
  logout: () => void;
  
  // Data loading
  loadFromDatabase: () => Promise<void>;
  
  // Category actions
  addCategory: (category: Omit<Category, 'id'>) => Promise<void>;
  updateCategory: (id: string, updates: Partial<Category>) => Promise<void>;
  deleteCategory: (id: string) => Promise<void>;
  
  // Menu item actions
  addMenuItem: (item: Omit<MenuItem, 'id'>) => Promise<void>;
  updateMenuItem: (id: string, updates: Partial<MenuItem>) => Promise<void>;
  deleteMenuItem: (id: string) => Promise<void>;
  toggleItemAvailability: (id: string) => Promise<void>;
  
  // Order actions
  addOrder: (order: Omit<Order, 'id' | 'order_number' | 'created_at' | 'updated_at'>, items: Omit<OrderItem, 'id' | 'order_id'>[]) => Promise<Order>;
  updateOrderStatus: (id: string, status: OrderStatus) => Promise<void>;
  deleteOrder: (id: string) => Promise<void>;
  getOrderById: (id: string) => Order | undefined;
  getOrderByNumber: (orderNumber: string) => Order | undefined;
  
  // Popup message actions
  updatePopupMessage: (message: string, isEnabled: boolean) => Promise<void>;
  
  // Time slot actions
  updateTimeSlotConfig: (config: Partial<TimeSlotConfig>) => Promise<void>;
  getAvailableTimeSlots: () => { value: string; label: string }[];
}

// Simple password for demo (in production, use Supabase Auth)
const ADMIN_PASSWORD = process.env.ADMIN_INITIAL_PASSWORD || 'thawan2024';

// Generate a readable order number like TT-YYYYMMDD-001
const generateOrderNumber = (orders: Order[]): string => {
  const today = new Date();
  const datePrefix = `${today.getFullYear()}${String(today.getMonth() + 1).padStart(2, '0')}${String(today.getDate()).padStart(2, '0')}`;
  const todaysOrders = orders.filter(o => o.order_number.startsWith(`TT-${datePrefix}`));
  const nextNumber = todaysOrders.length + 1;
  return `TT-${datePrefix}-${String(nextNumber).padStart(3, '0')}`;
};

// Default time slot configuration based on Thawan Thai opening hours
const defaultTimeSlotConfig: TimeSlotConfig = {
  enabled: true,
  lunchStart: '11:30',
  lunchEnd: '14:00',
  dinnerStart: '17:00',
  dinnerEnd: '22:00',
  interval: 15,
  prepTime: 30,
  // Lunch available on Thursday (4), Friday (5), Sunday (0)
  lunchDays: [0, 4, 5],
  // Dinner available on Wednesday (3), Thursday (4), Friday (5), Saturday (6), Sunday (0)
  dinnerDays: [0, 3, 4, 5, 6],
};

export const useAdminStore = create<AdminState>()(
  persist(
    (set, get) => ({
      isAuthenticated: false,
      categories: initialCategories,
      menuItems: initialMenuItems,
      orders: [],
      popupMessage: {
        isEnabled: true,
        message: 'Thawan Thai is open voor Take-out! WEGENWERKEN in zijstraat: Thawan Thai blijft perfect bereikbaar, parkeren voor afhaal kan vlak voor de deur.',
        updated_at: new Date().toISOString(),
      },
      timeSlotConfig: defaultTimeSlotConfig,
      isLoading: false,
      useDatabase: isSupabaseConfigured(),

      // =====================================================
      // AUTH
      // =====================================================
      login: async (password: string) => {
        if (password === ADMIN_PASSWORD) {
          set({ isAuthenticated: true });
          // Load data from database if configured
          if (isSupabaseConfigured()) {
            await get().loadFromDatabase();
          }
          return true;
        }
        return false;
      },

      logout: () => {
        set({ isAuthenticated: false });
      },

      // =====================================================
      // DATA LOADING FROM DATABASE
      // =====================================================
      loadFromDatabase: async () => {
        if (!isSupabaseConfigured()) return;

        set({ isLoading: true });

        try {
          // Load categories
          const categories = await api.getCategories();
          if (categories.length > 0) {
            set({ categories: categories as Category[] });
          }

          // Load menu items
          const menuItems = await api.getMenuItems();
          if (menuItems.length > 0) {
            set({ menuItems: menuItems as MenuItem[] });
          }

          // Load orders
          const orders = await api.getOrders();
          if (orders.length > 0) {
            set({ orders: orders as Order[] });
          }

          // Load popup message
          const popup = await api.getPopupMessage();
          if (popup) {
            set({
              popupMessage: {
                ...popup,
                updated_at: new Date().toISOString(),
              },
            });
          }

          // Load time slot config
          const timeConfig = await api.getTimeSlotConfig();
          if (timeConfig) {
            set({ timeSlotConfig: timeConfig });
          }
        } catch (error) {
          console.error('Error loading from database:', error);
        }

        set({ isLoading: false });
      },

      // =====================================================
      // CATEGORIES
      // =====================================================
      addCategory: async (category) => {
        const newCategory: Category = {
          ...category,
          id: `cat-${generateId()}`,
        };

        // Update local state immediately
        set((state) => ({
          categories: [...state.categories, newCategory],
        }));

        // Sync to database if configured
        if (isSupabaseConfigured()) {
          await api.createCategory({
            id: newCategory.id,
            name: newCategory.name,
            name_thai: newCategory.name_thai,
            sort_order: newCategory.sort_order,
            is_active: newCategory.is_active,
          });
        }
      },

      updateCategory: async (id, updates) => {
        set((state) => ({
          categories: state.categories.map((cat) =>
            cat.id === id ? { ...cat, ...updates } : cat
          ),
        }));

        if (isSupabaseConfigured()) {
          await api.updateCategory(id, updates);
        }
      },

      deleteCategory: async (id) => {
        set((state) => ({
          categories: state.categories.filter((cat) => cat.id !== id),
          menuItems: state.menuItems.filter((item) => item.category_id !== id),
        }));

        if (isSupabaseConfigured()) {
          await api.deleteCategory(id);
        }
      },

      // =====================================================
      // MENU ITEMS
      // =====================================================
      addMenuItem: async (item) => {
        const newItem: MenuItem = {
          ...item,
          id: generateId(),
        };

        set((state) => ({
          menuItems: [...state.menuItems, newItem],
        }));

        if (isSupabaseConfigured()) {
          await api.createMenuItem({
            id: newItem.id,
            category_id: newItem.category_id,
            number: newItem.number,
            name: newItem.name,
            name_thai: newItem.name_thai,
            description: newItem.description,
            price: newItem.price,
            is_vegetarian: newItem.is_vegetarian,
            is_spicy: newItem.is_spicy,
            spicy_level: newItem.spicy_level,
            allergens: newItem.allergens,
            is_available: newItem.is_available,
            sort_order: newItem.sort_order,
            image_url: newItem.image_url,
          });
        }
      },

      updateMenuItem: async (id, updates) => {
        set((state) => ({
          menuItems: state.menuItems.map((item) =>
            item.id === id ? { ...item, ...updates } : item
          ),
        }));

        if (isSupabaseConfigured()) {
          await api.updateMenuItem(id, updates);
        }
      },

      deleteMenuItem: async (id) => {
        set((state) => ({
          menuItems: state.menuItems.filter((item) => item.id !== id),
        }));

        if (isSupabaseConfigured()) {
          await api.deleteMenuItem(id);
        }
      },

      toggleItemAvailability: async (id) => {
        const item = get().menuItems.find((i) => i.id === id);
        if (!item) return;

        const newAvailability = !item.is_available;

        set((state) => ({
          menuItems: state.menuItems.map((item) =>
            item.id === id ? { ...item, is_available: newAvailability } : item
          ),
        }));

        if (isSupabaseConfigured()) {
          await api.toggleMenuItemAvailability(id, newAvailability);
        }
      },

      // =====================================================
      // ORDERS
      // =====================================================
      addOrder: async (orderData, items) => {
        const state = get();
        const orderId = generateId();
        const orderNumber = generateOrderNumber(state.orders);
        const now = new Date().toISOString();

        const orderItems: OrderItem[] = items.map((item) => ({
          ...item,
          id: generateId(),
          order_id: orderId,
        }));

        const newOrder: Order = {
          ...orderData,
          id: orderId,
          order_number: orderNumber,
          created_at: now,
          updated_at: now,
          items: orderItems,
        };

        // Update local state immediately
        set((state) => ({
          orders: [newOrder, ...state.orders],
        }));

        // Sync to database if configured
        if (isSupabaseConfigured()) {
          const dbOrder = await api.createOrder(
            {
              customer_name: orderData.customer_name,
              customer_phone: orderData.customer_phone,
              customer_email: orderData.customer_email ?? null,
              pickup_time: orderData.pickup_time,
              notes: orderData.notes ?? null,
              subtotal: orderData.subtotal,
              total: orderData.total,
              status: orderData.status,
              payment_method: orderData.payment_method,
            },
            items.map((item) => ({
              menu_item_id: item.menu_item_id,
              menu_item_name: item.menu_item?.name || 'Unknown',
              quantity: item.quantity,
              unit_price: item.unit_price,
              total_price: item.total_price,
              notes: item.notes,
            }))
          );

          // Update with database-generated order number
          if (dbOrder) {
            set((state) => ({
              orders: state.orders.map((o) =>
                o.id === orderId
                  ? { ...o, order_number: dbOrder.order_number, id: dbOrder.id }
                  : o
              ),
            }));
            return { ...newOrder, order_number: dbOrder.order_number, id: dbOrder.id };
          }
        }

        return newOrder;
      },

      updateOrderStatus: async (id, status) => {
        const now = new Date().toISOString();

        set((state) => ({
          orders: state.orders.map((order) =>
            order.id === id
              ? { ...order, status, updated_at: now }
              : order
          ),
        }));

        if (isSupabaseConfigured()) {
          await api.updateOrderStatus(id, status);
        }
      },

      getOrderById: (id) => {
        return get().orders.find((order) => order.id === id);
      },

      getOrderByNumber: (orderNumber) => {
        return get().orders.find((order) => order.order_number === orderNumber);
      },

      deleteOrder: async (id) => {
        set((state) => ({
          orders: state.orders.filter((order) => order.id !== id),
        }));

        if (isSupabaseConfigured()) {
          await api.deleteOrder(id);
        }
      },

      // =====================================================
      // POPUP MESSAGE
      // =====================================================
      updatePopupMessage: async (message, isEnabled) => {
        set({
          popupMessage: {
            message,
            isEnabled,
            updated_at: new Date().toISOString(),
          },
        });

        if (isSupabaseConfigured()) {
          await api.updatePopupMessage({ message, isEnabled });
        }
      },

      // =====================================================
      // TIME SLOTS
      // =====================================================
      updateTimeSlotConfig: async (config) => {
        set((state) => ({
          timeSlotConfig: { ...state.timeSlotConfig, ...config },
        }));

        if (isSupabaseConfigured()) {
          await api.updateTimeSlotConfig(config);
        }
      },

      getAvailableTimeSlots: () => {
        const state = get();
        const config = state.timeSlotConfig;
        const options: { value: string; label: string }[] = [];

        if (!config.enabled) {
          return [{ value: '', label: 'Bestellingen momenteel gesloten' }];
        }

        const now = new Date();
        const currentDay = now.getDay();
        const currentHour = now.getHours();
        const currentMinutes = now.getMinutes();

        // Check if restaurant is closed today (Monday = 1, Tuesday = 2)
        if (currentDay === 1 || currentDay === 2) {
          return [{ value: '', label: 'Gesloten vandaag' }];
        }

        // Parse time string to hours and minutes
        const parseTime = (time: string): { hour: number; min: number } => {
          const [hour, min] = time.split(':').map(Number);
          return { hour, min };
        };

        // Generate time slots for a period
        const generateSlots = (
          startTime: string,
          endTime: string,
          minStartHour: number,
          minStartMin: number
        ) => {
          const start = parseTime(startTime);
          const end = parseTime(endTime);

          let hour = Math.max(start.hour, minStartHour);
          let min = hour === minStartHour ? Math.max(start.min, minStartMin) : start.min;

          // Round up to next interval
          min = Math.ceil(min / config.interval) * config.interval;
          if (min >= 60) {
            hour++;
            min = 0;
          }

          while (hour < end.hour || (hour === end.hour && min <= 0)) {
            if (hour >= start.hour) {
              const timeStr = `${hour.toString().padStart(2, '0')}:${min.toString().padStart(2, '0')}`;
              options.push({ value: timeStr, label: timeStr });
            }

            min += config.interval;
            if (min >= 60) {
              hour++;
              min = 0;
            }
          }
        };

        // Calculate minimum start time based on prep time
        let minHour = currentHour;
        let minMin = currentMinutes + config.prepTime;
        if (minMin >= 60) {
          minHour += Math.floor(minMin / 60);
          minMin = minMin % 60;
        }

        // Check if lunch is available today
        const lunchAvailable = config.lunchDays.includes(currentDay);
        const dinnerAvailable = config.dinnerDays.includes(currentDay);

        // Generate lunch slots if available and not past lunch time
        if (lunchAvailable) {
          const lunchEnd = parseTime(config.lunchEnd);
          if (minHour < lunchEnd.hour || (minHour === lunchEnd.hour && minMin < lunchEnd.min)) {
            generateSlots(config.lunchStart, config.lunchEnd, minHour, minMin);
          }
        }

        // Generate dinner slots if available
        if (dinnerAvailable) {
          const dinnerStart = parseTime(config.dinnerStart);
          const dinnerEnd = parseTime(config.dinnerEnd);

          // If we're before dinner, start from dinner start time
          if (minHour < dinnerStart.hour) {
            generateSlots(config.dinnerStart, config.dinnerEnd, dinnerStart.hour, dinnerStart.min);
          } else if (minHour < dinnerEnd.hour || (minHour === dinnerEnd.hour && minMin < dinnerEnd.min)) {
            generateSlots(config.dinnerStart, config.dinnerEnd, minHour, minMin);
          }
        }

        if (options.length === 0) {
          return [{ value: '', label: 'Geen tijdslots beschikbaar vandaag' }];
        }

        return [{ value: '', label: 'Kies ophaaltijd' }, ...options];
      },
    }),
    {
      name: 'thawan-thai-admin',
      partialize: (state) => ({
        isAuthenticated: state.isAuthenticated,
        categories: state.categories,
        menuItems: state.menuItems,
        orders: state.orders,
        popupMessage: state.popupMessage,
        timeSlotConfig: state.timeSlotConfig,
      }),
    }
  )
);
