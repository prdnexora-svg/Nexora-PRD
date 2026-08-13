import { supabase } from './supabase';

/**
 * Utility script to seed initial demo data from the client side.
 * 
 * NOTE: Since this uses the `anon` key from `src/lib/supabase.ts`, 
 * it is subject to Row Level Security (RLS). Ensure that either:
 * 1. You have temporarily disabled RLS or added permissive INSERT policies for seeding.
 * 2. You run the equivalent SQL migration (00001_initial_schema.sql) directly in Supabase 
 *    which bypasses RLS, making this script unnecessary for initial setup.
 */
export async function seedDatabase() {
  console.log('Starting database seed...');

  // 1. Seed Website Templates
  const templates: any[] = [
    {
      name: 'Luxury Beauty Salon',
      description: 'Elegant gold and black theme for premium salons.',
      theme_config: { primary: 'gold' },
    },
    {
      name: 'Modern Barber Shop',
      description: 'Dark and minimal theme for modern barbers.',
      theme_config: { primary: 'slate' },
    },
    {
      name: 'Spa & Wellness',
      description: 'Calm and relaxing theme for spas.',
      theme_config: { primary: 'green' },
    },
  ];

  const { error: templatesError } = await (supabase
    .from('website_templates') as any)
    .upsert(templates, { onConflict: 'name' });

  if (templatesError) {
    console.warn('Error seeding templates:', templatesError.message);
  } else {
    console.log('✅ Website Templates seeded successfully.');
  }

  // 2. We assume a demo owner exists (or is created via Auth signup).
  // For the sake of this demo script, if you have an owner ID, you would insert the tenant:
  //
  // const DEMO_OWNER_ID = 'your-auth-user-uuid';
  // 
  // const { data: tenant, error: tenantError } = await supabase
  //   .from('tenants')
  //   .insert({
  //     owner_id: DEMO_OWNER_ID,
  //     name: 'Nexora Elite Salon',
  //     slug: 'nexora-elite-malviya-nagar',
  //     description: 'Premium salon in Malviya Nagar',
  //     address: 'Malviya Nagar',
  //     city: 'Jaipur',
  //     is_active: true
  //   })
  //   .select()
  //   .single();
  //
  // 3. And then insert categories for that tenant:
  // if (tenant) {
  //   await supabase.from('service_categories').insert([
  //     { tenant_id: tenant.id, name: 'Hair Styling', sort_order: 1 },
  //     { tenant_id: tenant.id, name: 'Facials & Skin', sort_order: 2 },
  //     { tenant_id: tenant.id, name: 'Massage', sort_order: 3 },
  //   ]);
  //   console.log('✅ Jaipur Tenant and Categories seeded successfully.');
  // }
}
