-- P0: Supabase Foundation Schema & RLS Policies
-- Execute this in your Supabase SQL Editor

-- 1. Custom Types for Roles and Enums
CREATE TYPE user_role AS ENUM ('customer', 'shop_owner', 'growth_partner', 'distributor', 'super_admin');
CREATE TYPE appointment_status AS ENUM ('pending', 'confirmed', 'completed', 'cancelled', 'no_show');
CREATE TYPE transaction_type AS ENUM ('payment', 'refund', 'payout', 'commission', 'reward');

-- 2. Profiles (Extends auth.users)
CREATE TABLE IF NOT EXISTS profiles (
  id UUID REFERENCES auth.users(id) PRIMARY KEY,
  role user_role NOT NULL DEFAULT 'customer',
  full_name TEXT,
  phone TEXT,
  avatar_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. Shops (Salons/Studios)
CREATE TABLE IF NOT EXISTS tenants (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  owner_id UUID REFERENCES profiles(id) NOT NULL,
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  description TEXT,
  business_type TEXT DEFAULT 'Salon',
  address TEXT,
  city TEXT DEFAULT 'Jaipur',
  latitude DECIMAL(9,6),
  longitude DECIMAL(9,6),
  starting_price DECIMAL(10,2) DEFAULT 0.00,
  logo_url TEXT,
  banner_url TEXT,
  is_verified BOOLEAN DEFAULT false,
  is_active BOOLEAN DEFAULT true,
  approval_status TEXT DEFAULT 'pending',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. Website Templates & Tenant Websites
CREATE TABLE IF NOT EXISTS website_templates (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  description TEXT,
  thumbnail_url TEXT,
  theme_config JSONB DEFAULT '{}'::jsonb
);

CREATE TABLE IF NOT EXISTS tenant_websites (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID REFERENCES tenants(id) UNIQUE NOT NULL,
  template_id UUID REFERENCES website_templates(id),
  custom_domain TEXT UNIQUE,
  is_published BOOLEAN DEFAULT false,
  settings JSONB DEFAULT '{}'::jsonb
);

-- 5. Services & Categories
CREATE TABLE IF NOT EXISTS service_categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID REFERENCES tenants(id) NOT NULL,
  name TEXT NOT NULL,
  sort_order INTEGER DEFAULT 0
);

CREATE TABLE IF NOT EXISTS services (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  category_id UUID REFERENCES service_categories(id) NOT NULL,
  tenant_id UUID REFERENCES tenants(id) NOT NULL,
  name TEXT NOT NULL,
  description TEXT,
  duration_minutes INTEGER NOT NULL,
  price DECIMAL(10,2) NOT NULL,
  is_active BOOLEAN DEFAULT true
);

-- 6. Staff & Working Hours
CREATE TABLE IF NOT EXISTS staff (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID REFERENCES tenants(id) NOT NULL,
  user_id UUID REFERENCES profiles(id), -- Optional: if staff can login
  name TEXT NOT NULL,
  avatar_url TEXT,
  is_active BOOLEAN DEFAULT true
);

CREATE TABLE IF NOT EXISTS staff_services (
  staff_id UUID REFERENCES staff(id),
  service_id UUID REFERENCES services(id),
  PRIMARY KEY (staff_id, service_id)
);

CREATE TABLE IF NOT EXISTS working_hours (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID REFERENCES tenants(id),
  staff_id UUID REFERENCES staff(id), -- Null means tenant general hours
  day_of_week INTEGER NOT NULL CHECK (day_of_week BETWEEN 0 AND 6),
  open_time TIME,
  close_time TIME,
  is_closed BOOLEAN DEFAULT false
);

-- 7. Customers (Tenant specific customer records)
CREATE TABLE IF NOT EXISTS customers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID REFERENCES tenants(id) NOT NULL,
  profile_id UUID REFERENCES profiles(id), -- If they have an app account
  name TEXT NOT NULL,
  phone TEXT,
  email TEXT,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(tenant_id, phone)
);

-- 8. Appointments (Bookings)
CREATE TABLE IF NOT EXISTS appointments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID REFERENCES tenants(id) NOT NULL,
  customer_id UUID REFERENCES customers(id) NOT NULL,
  staff_id UUID REFERENCES staff(id),
  service_id UUID REFERENCES services(id) NOT NULL,
  start_time TIMESTAMPTZ NOT NULL,
  end_time TIMESTAMPTZ NOT NULL,
  status appointment_status DEFAULT 'pending',
  total_price DECIMAL(10,2) NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 9. Reviews & Media
CREATE TABLE IF NOT EXISTS tenant_media (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID REFERENCES tenants(id) NOT NULL,
  url TEXT NOT NULL,
  type TEXT DEFAULT 'image',
  sort_order INTEGER DEFAULT 0
);

CREATE TABLE IF NOT EXISTS reviews (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID REFERENCES tenants(id) NOT NULL,
  appointment_id UUID REFERENCES appointments(id),
  customer_id UUID REFERENCES customers(id),
  rating INTEGER CHECK (rating BETWEEN 1 AND 5),
  comment TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 10. Financials (Ledger, Transactions, Settlements)
CREATE TABLE IF NOT EXISTS wallet_ledgers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID REFERENCES tenants(id) NOT NULL,
  balance DECIMAL(10,2) DEFAULT 0.00,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS transactions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID REFERENCES tenants(id) NOT NULL,
  appointment_id UUID REFERENCES appointments(id),
  type transaction_type NOT NULL,
  amount DECIMAL(10,2) NOT NULL,
  platform_fee DECIMAL(10,2) DEFAULT 0.00, -- 10% standard fee
  net_amount DECIMAL(10,2) NOT NULL,
  status TEXT DEFAULT 'completed',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS settlements (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID REFERENCES tenants(id) NOT NULL,
  amount DECIMAL(10,2) NOT NULL,
  status TEXT DEFAULT 'pending',
  processed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 11. Rewards & Referrals
CREATE TABLE IF NOT EXISTS reward_wallets (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  profile_id UUID REFERENCES profiles(id) NOT NULL,
  balance DECIMAL(10,2) DEFAULT 0.00,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS referral_codes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  profile_id UUID REFERENCES profiles(id) NOT NULL, -- Owner of the code
  code TEXT UNIQUE NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 12. Growth Partners
CREATE TABLE IF NOT EXISTS partners (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  profile_id UUID REFERENCES profiles(id) UNIQUE NOT NULL,
  company_name TEXT,
  status TEXT DEFAULT 'active'
);

CREATE TABLE IF NOT EXISTS partner_tenant_links (
  partner_id UUID REFERENCES partners(id),
  tenant_id UUID REFERENCES tenants(id),
  linked_at TIMESTAMPTZ DEFAULT NOW(),
  PRIMARY KEY (partner_id, tenant_id)
);

CREATE TABLE IF NOT EXISTS partner_commissions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  partner_id UUID REFERENCES partners(id) NOT NULL,
  tenant_id UUID REFERENCES tenants(id) NOT NULL,
  transaction_id UUID REFERENCES transactions(id) NOT NULL,
  amount DECIMAL(10,2) NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS partner_payouts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  partner_id UUID REFERENCES partners(id) NOT NULL,
  amount DECIMAL(10,2) NOT NULL,
  status TEXT DEFAULT 'pending',
  processed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 12b. Additional Financials & Rewards
CREATE TABLE IF NOT EXISTS refunds (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  transaction_id UUID REFERENCES transactions(id) NOT NULL,
  amount DECIMAL(10,2) NOT NULL,
  reason TEXT,
  status TEXT DEFAULT 'completed',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS reward_transactions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  wallet_id UUID REFERENCES reward_wallets(id) NOT NULL,
  amount DECIMAL(10,2) NOT NULL,
  type TEXT NOT NULL,
  description TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS referrals (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  referral_code_id UUID REFERENCES referral_codes(id) NOT NULL,
  referred_profile_id UUID REFERENCES profiles(id) NOT NULL,
  status TEXT DEFAULT 'pending',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 12c. Brand & Distributor Portal
CREATE TABLE IF NOT EXISTS brand_profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  profile_id UUID REFERENCES profiles(id) UNIQUE NOT NULL,
  brand_name TEXT NOT NULL,
  description TEXT,
  status TEXT DEFAULT 'active',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS product_showcases (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  brand_id UUID REFERENCES brand_profiles(id) NOT NULL,
  name TEXT NOT NULL,
  description TEXT,
  price DECIMAL(10,2),
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS sponsored_ads (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  brand_id UUID REFERENCES brand_profiles(id) NOT NULL,
  title TEXT NOT NULL,
  content TEXT,
  budget DECIMAL(10,2),
  status TEXT DEFAULT 'active',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS leads (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID REFERENCES tenants(id),
  brand_id UUID REFERENCES brand_profiles(id),
  status TEXT DEFAULT 'new',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 12d. Admin & Auditing
CREATE TABLE IF NOT EXISTS admin_actions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  admin_id UUID REFERENCES profiles(id) NOT NULL,
  action TEXT NOT NULL,
  target_table TEXT,
  target_id UUID,
  details JSONB DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS audit_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  table_name TEXT NOT NULL,
  record_id UUID NOT NULL,
  action TEXT NOT NULL,
  old_data JSONB,
  new_data JSONB,
  changed_by UUID REFERENCES profiles(id),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS notifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  profile_id UUID REFERENCES profiles(id) NOT NULL,
  title TEXT NOT NULL,
  message TEXT,
  is_read BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE tenants ENABLE ROW LEVEL SECURITY;
ALTER TABLE website_templates ENABLE ROW LEVEL SECURITY;
ALTER TABLE tenant_websites ENABLE ROW LEVEL SECURITY;
ALTER TABLE service_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE services ENABLE ROW LEVEL SECURITY;
ALTER TABLE staff ENABLE ROW LEVEL SECURITY;
ALTER TABLE staff_services ENABLE ROW LEVEL SECURITY;
ALTER TABLE working_hours ENABLE ROW LEVEL SECURITY;
ALTER TABLE customers ENABLE ROW LEVEL SECURITY;
ALTER TABLE appointments ENABLE ROW LEVEL SECURITY;
ALTER TABLE tenant_media ENABLE ROW LEVEL SECURITY;
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE wallet_ledgers ENABLE ROW LEVEL SECURITY;
ALTER TABLE transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE settlements ENABLE ROW LEVEL SECURITY;
ALTER TABLE refunds ENABLE ROW LEVEL SECURITY;
ALTER TABLE reward_wallets ENABLE ROW LEVEL SECURITY;
ALTER TABLE reward_transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE referral_codes ENABLE ROW LEVEL SECURITY;
ALTER TABLE referrals ENABLE ROW LEVEL SECURITY;
ALTER TABLE partners ENABLE ROW LEVEL SECURITY;
ALTER TABLE partner_tenant_links ENABLE ROW LEVEL SECURITY;
ALTER TABLE partner_commissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE partner_payouts ENABLE ROW LEVEL SECURITY;
ALTER TABLE brand_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE product_showcases ENABLE ROW LEVEL SECURITY;
ALTER TABLE sponsored_ads ENABLE ROW LEVEL SECURITY;
ALTER TABLE leads ENABLE ROW LEVEL SECURITY;
ALTER TABLE admin_actions ENABLE ROW LEVEL SECURITY;
ALTER TABLE audit_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;

-- 13. RLS Policies (Core)
-- Shop Owner Policies
CREATE POLICY "Owners can view own tenant" ON tenants FOR SELECT USING (auth.uid() = owner_id);
CREATE POLICY "Owners can update own tenant" ON tenants FOR UPDATE USING (auth.uid() = owner_id);
CREATE POLICY "Owners can view own tenant websites" ON tenant_websites FOR SELECT USING (tenant_id IN (SELECT id FROM tenants WHERE owner_id = auth.uid()));
CREATE POLICY "Owners can update own tenant websites" ON tenant_websites FOR ALL USING (tenant_id IN (SELECT id FROM tenants WHERE owner_id = auth.uid()));
CREATE POLICY "Owners can manage service categories" ON service_categories FOR ALL USING (tenant_id IN (SELECT id FROM tenants WHERE owner_id = auth.uid()));
CREATE POLICY "Owners can manage services" ON services FOR ALL USING (tenant_id IN (SELECT id FROM tenants WHERE owner_id = auth.uid()));
CREATE POLICY "Owners can manage staff" ON staff FOR ALL USING (tenant_id IN (SELECT id FROM tenants WHERE owner_id = auth.uid()));
CREATE POLICY "Owners can manage staff services" ON staff_services FOR ALL USING (staff_id IN (SELECT id FROM staff WHERE tenant_id IN (SELECT id FROM tenants WHERE owner_id = auth.uid())));
CREATE POLICY "Owners can manage working hours" ON working_hours FOR ALL USING (tenant_id IN (SELECT id FROM tenants WHERE owner_id = auth.uid()));
CREATE POLICY "Owners can manage customers" ON customers FOR ALL USING (tenant_id IN (SELECT id FROM tenants WHERE owner_id = auth.uid()));
CREATE POLICY "Owners can view and update appointments" ON appointments FOR ALL USING (tenant_id IN (SELECT id FROM tenants WHERE owner_id = auth.uid()));
CREATE POLICY "Owners can manage shop media" ON tenant_media FOR ALL USING (tenant_id IN (SELECT id FROM tenants WHERE owner_id = auth.uid()));

-- Customer Policies
CREATE POLICY "Customers can view own profile" ON profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Customers can update own profile" ON profiles FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "Customers can view own appointments" ON appointments FOR SELECT USING (customer_id IN (SELECT id FROM customers WHERE profile_id = auth.uid()));
CREATE POLICY "Customers can cancel own appointments" ON appointments FOR UPDATE USING (customer_id IN (SELECT id FROM customers WHERE profile_id = auth.uid()));
CREATE POLICY "Customers can view own reward wallets" ON reward_wallets FOR SELECT USING (profile_id = auth.uid());
CREATE POLICY "Customers can view own reward transactions" ON reward_transactions FOR SELECT USING (wallet_id IN (SELECT id FROM reward_wallets WHERE profile_id = auth.uid()));
CREATE POLICY "Customers can view own referral codes" ON referral_codes FOR SELECT USING (profile_id = auth.uid());

-- Public Policies
CREATE POLICY "Public can view active tenants" ON tenants FOR SELECT USING (is_active = true);
CREATE POLICY "Public can view published websites" ON tenant_websites FOR SELECT USING (is_published = true AND tenant_id IN (SELECT id FROM tenants WHERE is_active = true));
CREATE POLICY "Public can view active services" ON services FOR SELECT USING (is_active = true AND tenant_id IN (SELECT id FROM tenants WHERE is_active = true));
CREATE POLICY "Public can view website templates" ON website_templates FOR SELECT USING (true);
CREATE POLICY "Public can view reviews" ON reviews FOR SELECT USING (tenant_id IN (SELECT id FROM tenants WHERE is_active = true));

-- Partner Policies
CREATE POLICY "Partners can view own profile" ON partners FOR SELECT USING (profile_id = auth.uid());
CREATE POLICY "Partners can view linked tenants" ON partner_tenant_links FOR SELECT USING (partner_id IN (SELECT id FROM partners WHERE profile_id = auth.uid()));
CREATE POLICY "Partners can view own commissions" ON partner_commissions FOR SELECT USING (partner_id IN (SELECT id FROM partners WHERE profile_id = auth.uid()));
CREATE POLICY "Partners can view own payouts" ON partner_payouts FOR SELECT USING (partner_id IN (SELECT id FROM partners WHERE profile_id = auth.uid()));

-- Distributor Policies
CREATE POLICY "Distributors can manage own brand profile" ON brand_profiles FOR ALL USING (profile_id = auth.uid());
CREATE POLICY "Distributors can manage own product showcases" ON product_showcases FOR ALL USING (brand_id IN (SELECT id FROM brand_profiles WHERE profile_id = auth.uid()));
CREATE POLICY "Distributors can manage own sponsored ads" ON sponsored_ads FOR ALL USING (brand_id IN (SELECT id FROM brand_profiles WHERE profile_id = auth.uid()));
CREATE POLICY "Distributors can view own leads" ON leads FOR SELECT USING (brand_id IN (SELECT id FROM brand_profiles WHERE profile_id = auth.uid()));

-- Super Admin Policies (Server-side validation recommended, but these act as a fallback)
CREATE POLICY "Super admins have full access to profiles" ON profiles FOR ALL USING (
  EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'super_admin')
);
CREATE POLICY "Super admins have full access to tenants" ON tenants FOR ALL USING (
  EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'super_admin')
);
CREATE POLICY "Super admins have full access to admin_actions" ON admin_actions FOR ALL USING (
  EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'super_admin')
);
CREATE POLICY "Super admins have full access to audit_logs" ON audit_logs FOR ALL USING (
  EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'super_admin')
);

-- Ledger / Transactions (Append-only & read-only for frontend)
CREATE POLICY "Owners can view own ledger" ON wallet_ledgers FOR SELECT USING (tenant_id IN (SELECT id FROM tenants WHERE owner_id = auth.uid()));
CREATE POLICY "Owners can view own transactions" ON transactions FOR SELECT USING (tenant_id IN (SELECT id FROM tenants WHERE owner_id = auth.uid()));
CREATE POLICY "Owners can view own settlements" ON settlements FOR SELECT USING (tenant_id IN (SELECT id FROM tenants WHERE owner_id = auth.uid()));
CREATE POLICY "Owners can view own refunds" ON refunds FOR SELECT USING (transaction_id IN (SELECT id FROM transactions WHERE tenant_id IN (SELECT id FROM tenants WHERE owner_id = auth.uid())));
-- No insert/update policies for wallet_ledgers/transactions/settlements/refunds to ensure they are modified server-side only

-- 14. Seed Demo Data
INSERT INTO website_templates (name, description, theme_config) VALUES 
('Luxury Beauty Salon', 'Elegant gold and black theme for premium salons.', '{"primary": "gold"}'),
('Modern Barber Shop', 'Dark and minimal theme for modern barbers.', '{"primary": "slate"}'),
('Spa & Wellness', 'Calm and relaxing theme for spas.', '{"primary": "green"}');

-- Create dummy auth user for demo shop owner
INSERT INTO auth.users (id, instance_id, email, encrypted_password, email_confirmed_at, raw_app_meta_data, raw_user_meta_data, created_at, updated_at, role, confirmation_token, email_change, email_change_token_new, recovery_token) 
VALUES ('00000000-0000-0000-0000-000000000000', '00000000-0000-0000-0000-000000000000', 'owner@nexora.com', crypt('password123', gen_salt('bf')), NOW(), '{"provider": "email", "providers": ["email"]}', '{}', NOW(), NOW(), 'authenticated', '', '', '', '') ON CONFLICT DO NOTHING;

INSERT INTO profiles (id, role, full_name, phone) VALUES ('00000000-0000-0000-0000-000000000000', 'shop_owner', 'Demo Owner', '+919876543210') ON CONFLICT DO NOTHING;

-- Insert demo tenant (Jaipur area: Malviya Nagar)
INSERT INTO tenants (id, owner_id, name, slug, description, address, city, is_active) VALUES 
('11111111-1111-1111-1111-111111111111', '00000000-0000-0000-0000-000000000000', 'Nexora Elite Salon', 'nexora-elite-malviya-nagar', 'Premium salon in Malviya Nagar', 'Malviya Nagar', 'Jaipur', true) ON CONFLICT DO NOTHING;

-- Insert Categories
INSERT INTO service_categories (id, tenant_id, name, sort_order) VALUES 
('22222222-2222-2222-2222-222222222221', '11111111-1111-1111-1111-111111111111', 'Hair Styling', 1),
('22222222-2222-2222-2222-222222222222', '11111111-1111-1111-1111-111111111111', 'Facials & Skin', 2),
('22222222-2222-2222-2222-222222222223', '11111111-1111-1111-1111-111111111111', 'Massage', 3) ON CONFLICT DO NOTHING;

-- Insert Services
INSERT INTO services (id, category_id, tenant_id, name, duration_minutes, price, is_active) VALUES 
('33333333-3333-3333-3333-333333333331', '22222222-2222-2222-2222-222222222221', '11111111-1111-1111-1111-111111111111', 'Classic Haircut', 30, 250.00, true),
('33333333-3333-3333-3333-333333333332', '22222222-2222-2222-2222-222222222222', '11111111-1111-1111-1111-111111111111', 'Gold Facial', 60, 1500.00, true),
('33333333-3333-3333-3333-333333333333', '22222222-2222-2222-2222-222222222223', '11111111-1111-1111-1111-111111111111', 'Swedish Massage', 60, 2000.00, true) ON CONFLICT DO NOTHING;

-- Insert Staff
INSERT INTO staff (id, tenant_id, name, is_active) VALUES 
('44444444-4444-4444-4444-444444444441', '11111111-1111-1111-1111-111111111111', 'Rahul Verma', true),
('44444444-4444-4444-4444-444444444442', '11111111-1111-1111-1111-111111111111', 'Priya Singh', true) ON CONFLICT DO NOTHING;

-- Link Staff to Services
INSERT INTO staff_services (staff_id, service_id) VALUES 
('44444444-4444-4444-4444-444444444441', '33333333-3333-3333-3333-333333333331'),
('44444444-4444-4444-4444-444444444442', '33333333-3333-3333-3333-333333333332'),
('44444444-4444-4444-4444-444444444442', '33333333-3333-3333-3333-333333333333') ON CONFLICT DO NOTHING;

-- 15. RPC for Booking (Security Definer)
CREATE OR REPLACE FUNCTION create_public_booking(
  p_tenant_id UUID,
  p_service_id UUID,
  p_staff_id UUID,
  p_customer_name TEXT,
  p_customer_phone TEXT,
  p_start_time TIMESTAMPTZ,
  p_end_time TIMESTAMPTZ,
  p_price DECIMAL
) RETURNS UUID AS $$
DECLARE
  v_customer_id UUID;
  v_appointment_id UUID;
BEGIN
  -- Find or create customer
  SELECT id INTO v_customer_id FROM customers WHERE tenant_id = p_tenant_id AND phone = p_customer_phone;
  IF NOT FOUND THEN
    INSERT INTO customers (tenant_id, name, phone) VALUES (p_tenant_id, p_customer_name, p_customer_phone) RETURNING id INTO v_customer_id;
  END IF;

  -- Create appointment
  INSERT INTO appointments (tenant_id, customer_id, staff_id, service_id, start_time, end_time, total_price)
  VALUES (p_tenant_id, v_customer_id, p_staff_id, p_service_id, p_start_time, p_end_time, p_price)
  RETURNING id INTO v_appointment_id;

  RETURN v_appointment_id;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
