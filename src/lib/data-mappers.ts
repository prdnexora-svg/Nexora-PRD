export interface Shop {
  id: string;
  name: string;
  slug: string;
  category: string;
  area: string;
  city: string;
  address: string;
  latitude: number | null;
  longitude: number | null;
  rating: number;
  reviews_count: number;
  starting_price: number;
  banner_url: string | null;
  logo_url: string | null;
  is_verified: boolean;
  is_active: boolean;
  approval_status: string;
  is_published: boolean;
}

export function mapTenantToShop(tenant: any): Shop {
  // Assuming 'reviews' and 'media_files' are joined or nested
  let rating = 4.5;
  let reviews_count = 0;
  
  if (tenant.reviews && tenant.reviews.length > 0) {
    const total = tenant.reviews.reduce((acc: number, rev: any) => acc + (rev.rating || 0), 0);
    reviews_count = tenant.reviews.length;
    rating = Number((total / reviews_count).toFixed(1));
  }

  return {
    id: tenant.id,
    name: tenant.name || 'Unnamed Business',
    slug: tenant.slug || '',
    category: tenant.business_type || 'Salon',
    area: tenant.city || 'Unknown Area', // Assuming city field holds area data as per existing code
    city: 'Jaipur', // Placeholder city
    address: tenant.address || '',
    latitude: tenant.latitude || null,
    longitude: tenant.longitude || null,
    rating,
    reviews_count,
    starting_price: tenant.starting_price || 300,
    banner_url: tenant.tenant_media?.[0]?.url || null,
    logo_url: tenant.logo_url || null,
    is_verified: tenant.is_verified || false,
    is_active: tenant.is_active || false,
    approval_status: tenant.approval_status || 'pending',
    is_published: tenant.tenant_websites?.[0]?.is_published || false,
  };
}
