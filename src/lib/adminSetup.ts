/**
 * Admin Setup Guide
 * 
 * Follow these steps to set up the admin functionality:
 */

// Step 1: Create the admin user in Supabase Auth
// Email: admin@foodio.app
// Password: (Use a secure password)

// Step 2: Run this SQL in Supabase SQL Editor to create the database tables:

const setupSQL = `
-- Create categories table
CREATE TABLE IF NOT EXISTS categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL UNIQUE,
  description TEXT,
  icon TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Create menu_items table
CREATE TABLE IF NOT EXISTS menu_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  description TEXT,
  category TEXT NOT NULL,
  price DECIMAL(10, 2) NOT NULL,
  original_price DECIMAL(10, 2),
  available BOOLEAN DEFAULT true,
  popular BOOLEAN DEFAULT false,
  prep_time TEXT NOT NULL DEFAULT '15-20 min',
  rating DECIMAL(3, 2) DEFAULT 4.5,
  review_count INTEGER DEFAULT 0,
  image TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Create orders table
CREATE TABLE IF NOT EXISTS orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  order_number TEXT NOT NULL UNIQUE,
  status TEXT DEFAULT 'Pending',
  subtotal DECIMAL(10, 2) NOT NULL,
  delivery_fee DECIMAL(10, 2) NOT NULL DEFAULT 2.99,
  total DECIMAL(10, 2) NOT NULL,
  estimated_time TEXT,
  placed_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  notes TEXT
);

-- Create order_items table
CREATE TABLE IF NOT EXISTS order_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id UUID NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  menu_item_id UUID,
  menu_item_name TEXT NOT NULL,
  menu_item_image TEXT,
  quantity INTEGER NOT NULL,
  unit_price DECIMAL(10, 2) NOT NULL,
  total_price DECIMAL(10, 2) NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Create user_profiles table if not exists
CREATE TABLE IF NOT EXISTS user_profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL UNIQUE,
  full_name TEXT,
  avatar_url TEXT,
  role TEXT DEFAULT 'user',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes
CREATE INDEX idx_menu_items_category ON menu_items(category);
CREATE INDEX idx_menu_items_available ON menu_items(available);
CREATE INDEX idx_orders_user_id ON orders(user_id);
CREATE INDEX idx_orders_status ON orders(status);
CREATE INDEX idx_order_items_order_id ON order_items(order_id);

-- Enable RLS (Row Level Security)
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE menu_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;

-- Create policies
-- Categories: Public read, admin write
CREATE POLICY "categories_select_public" ON categories
  FOR SELECT USING (true);

CREATE POLICY "categories_insert_admin" ON categories
  FOR INSERT WITH CHECK (
    EXISTS (
      SELECT 1 FROM user_profiles
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

CREATE POLICY "categories_update_admin" ON categories
  FOR UPDATE USING (
    EXISTS (
      SELECT 1 FROM user_profiles
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

CREATE POLICY "categories_delete_admin" ON categories
  FOR DELETE USING (
    EXISTS (
      SELECT 1 FROM user_profiles
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- Menu Items: Public read, admin write
CREATE POLICY "menu_items_select_public" ON menu_items
  FOR SELECT USING (true);

CREATE POLICY "menu_items_insert_admin" ON menu_items
  FOR INSERT WITH CHECK (
    EXISTS (
      SELECT 1 FROM user_profiles
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

CREATE POLICY "menu_items_update_admin" ON menu_items
  FOR UPDATE USING (
    EXISTS (
      SELECT 1 FROM user_profiles
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

CREATE POLICY "menu_items_delete_admin" ON menu_items
  FOR DELETE USING (
    EXISTS (
      SELECT 1 FROM user_profiles
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- Orders: Users see their own, admins see all
CREATE POLICY "orders_select_own_or_admin" ON orders
  FOR SELECT USING (
    auth.uid() = user_id OR
    EXISTS (
      SELECT 1 FROM user_profiles
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

CREATE POLICY "orders_insert_authenticated" ON orders
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "orders_update_admin" ON orders
  FOR UPDATE USING (
    EXISTS (
      SELECT 1 FROM user_profiles
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- Order Items: Users see their own order items, admins see all
CREATE POLICY "order_items_select_own_or_admin" ON order_items
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM orders
      WHERE orders.id = order_items.order_id
      AND (orders.user_id = auth.uid() OR
           EXISTS (
             SELECT 1 FROM user_profiles
             WHERE id = auth.uid() AND role = 'admin'
           ))
    )
  );

CREATE POLICY "order_items_insert_authenticated" ON order_items
  FOR INSERT WITH CHECK (
    EXISTS (
      SELECT 1 FROM orders
      WHERE orders.id = order_items.order_id
      AND orders.user_id = auth.uid()
    )
  );

-- User Profiles: Public read, users edit own, admins edit all
CREATE POLICY "user_profiles_select_public" ON user_profiles
  FOR SELECT USING (true);

CREATE POLICY "user_profiles_insert_authenticated" ON user_profiles
  FOR INSERT WITH CHECK (auth.uid() = id);

CREATE POLICY "user_profiles_update_own_or_admin" ON user_profiles
  FOR UPDATE USING (
    auth.uid() = id OR
    EXISTS (
      SELECT 1 FROM user_profiles
      WHERE id = auth.uid() AND role = 'admin'
    )
  );
`;

// Step 3: Update the admin user profile to have admin role
// After creating admin@foodio.app in Auth, run this SQL:

const setAdminRole = `
UPDATE user_profiles 
SET role = 'admin' 
WHERE email = 'admin@foodio.app';
`;

// Step 4: Insert sample categories
const sampleCategories = `
INSERT INTO categories (name, description, icon) VALUES
('Burgers', 'Delicious handcrafted burgers', '🍔'),
('Pizza', 'Wood-fired authentic pizzas', '🍕'),
('Salads', 'Fresh and healthy salads', '🥗'),
('Desserts', 'Sweet treats and pastries', '🍰'),
('Beverages', 'Drinks and juices', '🥤');
`;

// Step 5: Insert sample menu items
const sampleMenuItems = `
INSERT INTO menu_items (name, description, category, price, original_price, available, popular, prep_time, rating, review_count, image) VALUES
('Classic Burger Combo', 'Juicy beef patty with lettuce, tomato, and special sauce', 'Burgers', 12.99, 15.99, true, true, '15 min', 4.8, 245, 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=400&fit=crop'),
('Veggie Delight Burger', 'Plant-based patty with avocado and sprouts', 'Burgers', 11.99, null, true, false, '12 min', 4.5, 128, 'https://images.unsplash.com/photo-1585238341710-4b85fb06c7f7?w=400&h=400&fit=crop'),
('Margherita Pizza', 'Fresh mozzarella, tomato, and basil', 'Pizza', 14.99, null, true, true, '20 min', 4.7, 187, 'https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?w=400&h=400&fit=crop'),
('Pepperoni Pizza', 'Classic pepperoni with mozzarella cheese', 'Pizza', 15.99, null, true, false, '20 min', 4.6, 156, 'https://images.unsplash.com/photo-1628840042765-356cda07f4ee?w=400&h=400&fit=crop'),
('Greek Salad', 'Feta cheese, olives, tomatoes, and cucumbers', 'Salads', 10.99, null, true, false, '5 min', 4.4, 87, 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=400&h=400&fit=crop'),
('Chocolate Cake', 'Rich decadent chocolate cake with ganache', 'Desserts', 7.99, null, true, true, '2 min', 4.9, 312, 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=400&fit=crop'),
('Fresh Orange Juice', 'Freshly squeezed orange juice', 'Beverages', 5.99, null, true, false, '3 min', 4.5, 98, 'https://images.unsplash.com/photo-1600271886742-f049cd1f3033?w=400&h=400&fit=crop');
`;

export const ADMIN_SETUP = {
  setupSQL,
  setAdminRole,
  sampleCategories,
  sampleMenuItems,
};

export const ADMIN_CREDENTIALS = {
  email: 'admin@foodio.app',
  note: 'Create this user in Supabase Auth dashboard, then set role to admin in user_profiles table',
};

export const SETUP_INSTRUCTIONS = `
=========== FOODIO ADMIN SETUP INSTRUCTIONS ===========

1. CREATE ADMIN USER:
   - Go to Supabase Dashboard > Authentication > Users
   - Click "Create user"
   - Email: admin@foodio.app
   - Password: (set a secure password)

2. RUN DATABASE SETUP SQL:
   - Go to Supabase Dashboard > SQL Editor
   - Create a new query
   - Copy and paste the complete setupSQL from above
   - Execute all queries

3. SET ADMIN ROLE:
   - After admin user is created, run setAdminRole SQL
   - This sets the admin user's role to 'admin'

4. INSERT SAMPLE DATA (Optional):
   - Run sampleCategories SQL to add food categories
   - Run sampleMenuItems SQL to add menu items

5. VERIFY SETUP:
   - Log in to admin@foodio.app at /sign-up-login-screen
   - You should be able to access /admin dashboard
   - You should see menu management options

6. TROUBLESHOOTING:
   - If you can't access /admin, check that:
     * user_profiles.role = 'admin' for your user
     * You've logged in (check via browser DevTools)
     * Middleware is properly configured
`;
