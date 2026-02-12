// =====================================================
// SUPABASE DATABASE TYPES
// =====================================================
// Generated types for the Thawan Thai database schema
// These match the SQL schema in supabase/migrations/

export type OrderStatus = 
  | 'pending' 
  | 'confirmed' 
  | 'preparing' 
  | 'ready' 
  | 'completed' 
  | 'cancelled';

export type PaymentMethod = 'cash' | 'card' | 'online';

export interface Database {
  public: {
    Tables: {
      categories: {
        Row: {
          id: string;
          name: string;
          name_thai: string | null;
          sort_order: number;
          is_active: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          name_thai?: string | null;
          sort_order?: number;
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          name_thai?: string | null;
          sort_order?: number;
          is_active?: boolean;
          updated_at?: string;
        };
      };
      menu_items: {
        Row: {
          id: string;
          category_id: string;
          number: string | null;
          name: string;
          name_thai: string | null;
          description: string | null;
          price: number;
          is_vegetarian: boolean;
          is_spicy: boolean;
          spicy_level: number;
          allergens: string[];
          is_available: boolean;
          sort_order: number;
          image_url: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          category_id: string;
          number?: string | null;
          name: string;
          name_thai?: string | null;
          description?: string | null;
          price: number;
          is_vegetarian?: boolean;
          is_spicy?: boolean;
          spicy_level?: number;
          allergens?: string[];
          is_available?: boolean;
          sort_order?: number;
          image_url?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          category_id?: string;
          number?: string | null;
          name?: string;
          name_thai?: string | null;
          description?: string | null;
          price?: number;
          is_vegetarian?: boolean;
          is_spicy?: boolean;
          spicy_level?: number;
          allergens?: string[];
          is_available?: boolean;
          sort_order?: number;
          image_url?: string | null;
          updated_at?: string;
        };
      };
      orders: {
        Row: {
          id: string;
          order_number: string;
          customer_name: string;
          customer_phone: string;
          customer_email: string | null;
          pickup_time: string;
          notes: string | null;
          subtotal: number;
          total: number;
          status: OrderStatus;
          payment_method: PaymentMethod;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          order_number?: string;
          customer_name: string;
          customer_phone: string;
          customer_email?: string | null;
          pickup_time: string;
          notes?: string | null;
          subtotal: number;
          total: number;
          status?: OrderStatus;
          payment_method?: PaymentMethod;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          order_number?: string;
          customer_name?: string;
          customer_phone?: string;
          customer_email?: string | null;
          pickup_time?: string;
          notes?: string | null;
          subtotal?: number;
          total?: number;
          status?: OrderStatus;
          payment_method?: PaymentMethod;
          updated_at?: string;
        };
      };
      order_items: {
        Row: {
          id: string;
          order_id: string;
          menu_item_id: string;
          menu_item_name: string;
          quantity: number;
          unit_price: number;
          total_price: number;
          notes: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          order_id: string;
          menu_item_id: string;
          menu_item_name: string;
          quantity: number;
          unit_price: number;
          total_price: number;
          notes?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          order_id?: string;
          menu_item_id?: string;
          menu_item_name?: string;
          quantity?: number;
          unit_price?: number;
          total_price?: number;
          notes?: string | null;
        };
      };
      settings: {
        Row: {
          key: string;
          value: Record<string, unknown>;
          updated_at: string;
        };
        Insert: {
          key: string;
          value: Record<string, unknown>;
          updated_at?: string;
        };
        Update: {
          key?: string;
          value?: Record<string, unknown>;
          updated_at?: string;
        };
      };
      admin_users: {
        Row: {
          id: string;
          email: string;
          password_hash: string;
          name: string;
          is_active: boolean;
          last_login: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          email: string;
          password_hash: string;
          name: string;
          is_active?: boolean;
          last_login?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          email?: string;
          password_hash?: string;
          name?: string;
          is_active?: boolean;
          last_login?: string | null;
        };
      };
    };
    Views: {
      orders_summary: {
        Row: {
          id: string;
          order_number: string;
          customer_name: string;
          customer_phone: string;
          customer_email: string | null;
          pickup_time: string;
          notes: string | null;
          subtotal: number;
          total: number;
          status: OrderStatus;
          payment_method: PaymentMethod;
          created_at: string;
          updated_at: string;
          item_count: number;
          total_items: number;
        };
      };
      daily_sales: {
        Row: {
          order_date: string;
          order_count: number;
          total_revenue: number;
          completed_orders: number;
          cancelled_orders: number;
        };
      };
    };
    Functions: {
      generate_order_number: {
        Args: Record<string, never>;
        Returns: string;
      };
    };
  };
}

// Helper types for easier use
export type Category = Database['public']['Tables']['categories']['Row'];
export type CategoryInsert = Database['public']['Tables']['categories']['Insert'];
export type CategoryUpdate = Database['public']['Tables']['categories']['Update'];

export type MenuItem = Database['public']['Tables']['menu_items']['Row'];
export type MenuItemInsert = Database['public']['Tables']['menu_items']['Insert'];
export type MenuItemUpdate = Database['public']['Tables']['menu_items']['Update'];

export type Order = Database['public']['Tables']['orders']['Row'];
export type OrderInsert = Database['public']['Tables']['orders']['Insert'];
export type OrderUpdate = Database['public']['Tables']['orders']['Update'];

export type OrderItem = Database['public']['Tables']['order_items']['Row'];
export type OrderItemInsert = Database['public']['Tables']['order_items']['Insert'];

export type Settings = Database['public']['Tables']['settings']['Row'];

// Extended types with relations
export interface OrderWithItems extends Order {
  items: OrderItem[];
}

export interface MenuItemWithCategory extends MenuItem {
  category: Category;
}

// Settings value types
export interface PopupMessageSettings {
  isEnabled: boolean;
  message: string;
}

export interface TimeSlotConfig {
  enabled: boolean;
  lunchStart: string;
  lunchEnd: string;
  dinnerStart: string;
  dinnerEnd: string;
  interval: number;
  prepTime: number;
  lunchDays: number[];
  dinnerDays: number[];
}

