-- =====================================================
-- THAWAN THAI TAKE-AWAY DATABASE SCHEMA
-- =====================================================
-- Dit schema ondersteunt:
-- - Menu management (categorieën, items)
-- - Bestellingen van klanten
-- - Admin instellingen (popup, tijdsloten)
-- - Honderden bestellingen per maand
-- =====================================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- =====================================================
-- CATEGORIES TABLE
-- =====================================================
CREATE TABLE IF NOT EXISTS categories (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL,
    name_thai TEXT,
    sort_order INTEGER NOT NULL DEFAULT 0,
    is_active BOOLEAN NOT NULL DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Index for sorting
CREATE INDEX idx_categories_sort ON categories(sort_order);

-- =====================================================
-- MENU ITEMS TABLE
-- =====================================================
CREATE TABLE IF NOT EXISTS menu_items (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    category_id UUID NOT NULL REFERENCES categories(id) ON DELETE CASCADE,
    number TEXT, -- e.g., "1", "2", "x 1"
    name TEXT NOT NULL,
    name_thai TEXT,
    description TEXT,
    price DECIMAL(10,2) NOT NULL,
    is_vegetarian BOOLEAN NOT NULL DEFAULT false,
    is_spicy BOOLEAN NOT NULL DEFAULT false,
    spicy_level INTEGER NOT NULL DEFAULT 0 CHECK (spicy_level >= 0 AND spicy_level <= 3),
    allergens TEXT[] DEFAULT '{}',
    is_available BOOLEAN NOT NULL DEFAULT true,
    sort_order INTEGER NOT NULL DEFAULT 0,
    image_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Indexes for common queries
CREATE INDEX idx_menu_items_category ON menu_items(category_id);
CREATE INDEX idx_menu_items_available ON menu_items(is_available);
CREATE INDEX idx_menu_items_sort ON menu_items(category_id, sort_order);

-- =====================================================
-- ORDERS TABLE
-- =====================================================
CREATE TYPE order_status AS ENUM (
    'pending',
    'confirmed', 
    'preparing',
    'ready',
    'completed',
    'cancelled'
);

CREATE TYPE payment_method AS ENUM (
    'cash',
    'card',
    'online'
);

CREATE TABLE IF NOT EXISTS orders (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    order_number TEXT NOT NULL UNIQUE,
    customer_name TEXT NOT NULL,
    customer_phone TEXT NOT NULL,
    customer_email TEXT,
    pickup_time TEXT NOT NULL,
    notes TEXT,
    subtotal DECIMAL(10,2) NOT NULL,
    total DECIMAL(10,2) NOT NULL,
    status order_status NOT NULL DEFAULT 'pending',
    payment_method payment_method NOT NULL DEFAULT 'cash',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Indexes for order queries
CREATE INDEX idx_orders_status ON orders(status);
CREATE INDEX idx_orders_created ON orders(created_at DESC);
CREATE INDEX idx_orders_number ON orders(order_number);

-- =====================================================
-- ORDER ITEMS TABLE
-- =====================================================
CREATE TABLE IF NOT EXISTS order_items (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    order_id UUID NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
    menu_item_id UUID NOT NULL REFERENCES menu_items(id),
    menu_item_name TEXT NOT NULL, -- Snapshot of name at time of order
    quantity INTEGER NOT NULL CHECK (quantity > 0),
    unit_price DECIMAL(10,2) NOT NULL,
    total_price DECIMAL(10,2) NOT NULL,
    notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Index for order lookups
CREATE INDEX idx_order_items_order ON order_items(order_id);

-- =====================================================
-- SETTINGS TABLE (for popup, timeslots, etc.)
-- =====================================================
CREATE TABLE IF NOT EXISTS settings (
    key TEXT PRIMARY KEY,
    value JSONB NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Insert default settings
INSERT INTO settings (key, value) VALUES 
(
    'popup_message',
    '{
        "isEnabled": true,
        "message": "Thawan Thai is open voor Take-out! WEGENWERKEN in zijstraat: Thawan Thai blijft perfect bereikbaar, parkeren voor afhaal kan vlak voor de deur."
    }'::jsonb
),
(
    'time_slot_config',
    '{
        "enabled": true,
        "lunchStart": "11:30",
        "lunchEnd": "14:00",
        "dinnerStart": "17:00",
        "dinnerEnd": "22:00",
        "interval": 15,
        "prepTime": 30,
        "lunchDays": [0, 4, 5],
        "dinnerDays": [0, 3, 4, 5, 6]
    }'::jsonb
)
ON CONFLICT (key) DO NOTHING;

-- =====================================================
-- ADMIN USERS TABLE (for secure authentication)
-- =====================================================
CREATE TABLE IF NOT EXISTS admin_users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    name TEXT NOT NULL,
    is_active BOOLEAN NOT NULL DEFAULT true,
    last_login TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =====================================================
-- HELPER FUNCTIONS
-- =====================================================

-- Function to generate order number (TT-YYYYMMDD-XXX)
CREATE OR REPLACE FUNCTION generate_order_number()
RETURNS TEXT AS $$
DECLARE
    today_date TEXT;
    order_count INTEGER;
    new_number TEXT;
BEGIN
    today_date := TO_CHAR(NOW(), 'YYYYMMDD');
    
    SELECT COUNT(*) + 1 INTO order_count
    FROM orders
    WHERE order_number LIKE 'TT-' || today_date || '-%';
    
    new_number := 'TT-' || today_date || '-' || LPAD(order_count::TEXT, 3, '0');
    
    RETURN new_number;
END;
$$ LANGUAGE plpgsql;

-- Trigger to auto-generate order number
CREATE OR REPLACE FUNCTION set_order_number()
RETURNS TRIGGER AS $$
BEGIN
    IF NEW.order_number IS NULL OR NEW.order_number = '' THEN
        NEW.order_number := generate_order_number();
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_set_order_number
    BEFORE INSERT ON orders
    FOR EACH ROW
    EXECUTE FUNCTION set_order_number();

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Apply updated_at triggers
CREATE TRIGGER trigger_categories_updated
    BEFORE UPDATE ON categories
    FOR EACH ROW EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER trigger_menu_items_updated
    BEFORE UPDATE ON menu_items
    FOR EACH ROW EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER trigger_orders_updated
    BEFORE UPDATE ON orders
    FOR EACH ROW EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER trigger_settings_updated
    BEFORE UPDATE ON settings
    FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- =====================================================
-- ROW LEVEL SECURITY (RLS)
-- =====================================================

-- Enable RLS on all tables
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE menu_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE admin_users ENABLE ROW LEVEL SECURITY;

-- Public read access for menu (categories and items)
CREATE POLICY "Public can read active categories" ON categories
    FOR SELECT USING (is_active = true);

CREATE POLICY "Public can read available menu items" ON menu_items
    FOR SELECT USING (is_available = true);

CREATE POLICY "Public can read settings" ON settings
    FOR SELECT USING (true);

-- Public can create orders
CREATE POLICY "Public can create orders" ON orders
    FOR INSERT WITH CHECK (true);

CREATE POLICY "Public can create order items" ON order_items
    FOR INSERT WITH CHECK (true);

-- Authenticated users (admin) have full access
CREATE POLICY "Admin full access categories" ON categories
    FOR ALL USING (auth.role() = 'authenticated');

CREATE POLICY "Admin full access menu items" ON menu_items
    FOR ALL USING (auth.role() = 'authenticated');

CREATE POLICY "Admin full access orders" ON orders
    FOR ALL USING (auth.role() = 'authenticated');

CREATE POLICY "Admin full access order items" ON order_items
    FOR ALL USING (auth.role() = 'authenticated');

CREATE POLICY "Admin full access settings" ON settings
    FOR ALL USING (auth.role() = 'authenticated');

-- =====================================================
-- VIEWS FOR COMMON QUERIES
-- =====================================================

-- View for orders with item count
CREATE OR REPLACE VIEW orders_summary AS
SELECT 
    o.*,
    COUNT(oi.id) as item_count,
    COALESCE(SUM(oi.quantity), 0) as total_items
FROM orders o
LEFT JOIN order_items oi ON o.id = oi.order_id
GROUP BY o.id;

-- View for daily sales report
CREATE OR REPLACE VIEW daily_sales AS
SELECT 
    DATE(created_at) as order_date,
    COUNT(*) as order_count,
    SUM(total) as total_revenue,
    COUNT(*) FILTER (WHERE status = 'completed') as completed_orders,
    COUNT(*) FILTER (WHERE status = 'cancelled') as cancelled_orders
FROM orders
GROUP BY DATE(created_at)
ORDER BY order_date DESC;

