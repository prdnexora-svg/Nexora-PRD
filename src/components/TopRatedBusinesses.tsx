import { useState, useEffect } from 'react';
import { MapPin, Star, ShieldCheck, ArrowRight, Check, Heart, Footprints } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { motion, AnimatePresence } from 'motion/react';
import { useFilterContext } from '../contexts/FilterContext';

const fallbackBusinesses = [
  {
    id: 'fb1',
    name: 'Luxe Hair & Skin Studio',
    city: 'Malviya Nagar',
    distance: '1.2 km',
    reviews_count: 128,
    avg_rating: 4.8,
    cover_image: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=800',
    category: 'Premium Salon',
    price: 499,
    is_open: true,
    availability: '4 slots today',
    availColor: 'text-emerald-700',
    verified: true,
    gender: 'Unisex',
    instantBooking: true
  },
  {
    id: 'fb2',
    name: 'The Men\'s Grooming Room',
    city: 'Vaishali Nagar',
    distance: '3.5 km',
    reviews_count: 85,
    avg_rating: 4.6,
    cover_image: 'https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&q=80&w=800',
    category: 'Barber Shop',
    price: 299,
    is_open: true,
    availability: 'Available now',
    availColor: 'text-emerald-700',
    verified: true,
    gender: 'Men',
    instantBooking: true
  },
  {
    id: 'fb3',
    name: 'Aura Spa & Wellness',
    city: 'C Scheme',
    distance: '4.1 km',
    reviews_count: 210,
    avg_rating: 4.9,
    cover_image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=800',
    category: 'Spa Center',
    price: 999,
    is_open: false,
    availability: 'Opens tomorrow',
    availColor: 'text-orange-700',
    verified: false,
    gender: 'Women',
    instantBooking: false
  },
  {
    id: 'fb4',
    name: 'Elegance Bridal Studio',
    city: 'Mansarovar',
    distance: '2.0 km',
    reviews_count: 64,
    avg_rating: 4.7,
    cover_image: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&q=80&w=800',
    category: 'Makeup Artist',
    price: 2499,
    is_open: true,
    availability: 'Booking fast',
    availColor: 'text-orange-700',
    verified: true,
    gender: 'Women',
    instantBooking: false
  }
];

export default function TopRatedBusinesses() {
  const [businesses, setBusinesses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const { activeFilters } = useFilterContext();

  useEffect(() => {
    async function fetchBusinesses() {
      try {
        if (!import.meta.env.VITE_SUPABASE_URL || import.meta.env.VITE_SUPABASE_URL === 'https://placeholder.supabase.co' || !import.meta.env.VITE_SUPABASE_ANON_KEY) {
          setLoading(false);
          return;
        }
        
        const { data, error } = await supabase
          .from('tenants')
          .select(`
            *,
            tenant_media(url, type),
            reviews(rating)
          `)
          .eq('is_active', true)
          .limit(8);
        
        if (error) throw error;
        setBusinesses(data || []);
      } catch (err: any) {
        console.warn('Could not fetch businesses (expected if database is unconfigured):', err.message || err);
      } finally {
        setLoading(false);
      }
    }
    fetchBusinesses();
  }, []);

  const handleAction = (action: string) => {
    setToastMessage(`${action} will be connected in the next step.`);
    setTimeout(() => setToastMessage(null), 3000);
  };

  let displayList = businesses.length > 0 ? businesses.map(shop => {
    let avgRating = 4.5;
    let reviewsCount = 0;
    if (shop.reviews && shop.reviews.length > 0) {
      reviewsCount = shop.reviews.length;
      const total = shop.reviews.reduce((acc: number, rev: any) => acc + (rev.rating || 0), 0);
      avgRating = Number((total / reviewsCount).toFixed(1));
    }
    
    return {
      id: shop.id,
      name: shop.name,
      city: shop.city || shop.address || 'Jaipur',
      distance: '2.5 km',
      reviews_count: reviewsCount,
      avg_rating: avgRating,
      cover_image: shop.tenant_media?.[0]?.url || 'https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&q=80&w=800',
      category: 'Premium Salon',
      price: 399,
      is_open: true,
      availability: 'Available today',
      availColor: 'text-emerald-700',
      verified: true,
      gender: 'Unisex',
      instantBooking: true
    };
  }) : fallbackBusinesses;

  // Apply filtering
  if (activeFilters && activeFilters.length > 0) {
    activeFilters.forEach(filter => {
      if (filter === 'Rating') {
        displayList = [...displayList].sort((a, b) => b.avg_rating - a.avg_rating);
      } else if (filter === 'Budget') {
        displayList = [...displayList].sort((a, b) => a.price - b.price);
      } else if (filter === 'Open Now') {
        displayList = displayList.filter(shop => shop.is_open);
      } else if (filter === 'Verified') {
        displayList = displayList.filter(shop => shop.verified);
      } else if (filter === 'Men') {
        displayList = displayList.filter(shop => shop.gender === 'Men' || shop.gender === 'Unisex');
      } else if (filter === 'Women') {
        displayList = displayList.filter(shop => shop.gender === 'Women' || shop.gender === 'Unisex');
      } else if (filter === 'Unisex') {
        displayList = displayList.filter(shop => shop.gender === 'Unisex');
      } else if (filter === 'Instant Booking') {
        displayList = displayList.filter(shop => shop.instantBooking);
      }
    });
  }

  return (
    <section className="py-16 sm:py-24 bg-white">
      <AnimatePresence>
        {toastMessage && (
          <motion.div 
            initial={{ opacity: 0, y: 50, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: 50, x: '-50%' }}
            className="fixed bottom-6 left-1/2 z-[100] bg-slate-900 text-white px-6 py-3 rounded-xl shadow-2xl font-medium text-sm flex items-center gap-2"
          >
            <ShieldCheck className="w-4 h-4 text-green-400" />
            {toastMessage}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h2 className="text-3xl font-extrabold text-slate-900 font-outfit tracking-tight">Top Rated Beauty Businesses</h2>
            <p className="mt-2 text-slate-600 text-lg">Verified beauty businesses trusted by customers near you.</p>
          </div>
          <button className="text-blue-600 font-semibold hover:text-blue-700 transition-colors flex items-center gap-1 group">
            View all <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="animate-pulse flex flex-col gap-4">
                <div className="w-full aspect-[4/3] bg-slate-200 rounded-2xl"></div>
                <div className="h-6 bg-slate-200 rounded w-3/4"></div>
                <div className="h-4 bg-slate-200 rounded w-1/2"></div>
                <div className="h-4 bg-slate-200 rounded w-full"></div>
              </div>
            ))}
          </div>
        ) : displayList.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {displayList.map((shop) => (
              <div key={shop.id} className="group bg-white rounded-2xl overflow-hidden border border-slate-200 hover:shadow-xl transition-all duration-300 flex flex-col">
                <div className="relative h-48 w-full overflow-hidden bg-slate-100">
                  <img src={shop.cover_image} alt={shop.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  
                  <div className="absolute top-3 left-3 bg-blue-500 text-white text-[11px] font-medium px-2.5 py-1 rounded-md flex items-center gap-1 shadow-sm">
                    <Check className="w-3.5 h-3.5" /> Verified
                  </div>
                  
                  <button className="absolute top-3 right-3 bg-white w-8 h-8 rounded-full flex items-center justify-center text-slate-600 shadow-sm hover:text-red-500 transition-colors">
                    <Heart className="w-4 h-4" />
                  </button>
                  
                  <div className={`absolute bottom-3 left-3 bg-white/95 backdrop-blur-sm px-3 py-1.5 rounded-full text-[11px] font-bold shadow-sm ${shop.availColor}`}>
                    {shop.availability}
                  </div>
                </div>
                
                <div className="p-4 flex flex-col flex-grow">
                  <div className="flex justify-between items-start mb-1.5 gap-2">
                    <h3 className="font-bold text-slate-900 text-base leading-tight truncate">{shop.name}</h3>
                    <div className="flex items-center gap-1 bg-emerald-50 text-emerald-700 px-1.5 py-0.5 rounded text-xs font-bold flex-shrink-0">
                      <Star className="w-3 h-3 fill-emerald-700" /> {shop.avg_rating}
                      <span className="text-emerald-600/70 font-normal">({shop.reviews_count})</span>
                    </div>
                  </div>
                  
                  <p className="text-sm text-slate-500 mb-3">{shop.category}</p>
                  
                  <div className="flex items-center gap-4 text-xs text-slate-500 font-medium mb-4">
                    <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" /> {shop.city}</span>
                    <span className="flex items-center gap-1"><Footprints className="w-3.5 h-3.5" /> {shop.distance}</span>
                  </div>
                  
                  <div className="h-px w-full bg-slate-100 mb-3"></div>
                  
                  <div className="flex items-center justify-between mt-auto gap-2">
                    <div className="flex-1">
                      <p className="text-[10px] text-slate-500 font-medium mb-0.5">Starting at</p>
                      <p className="text-slate-900 font-bold text-base leading-tight">₹{shop.price} <span className="text-[10px] text-slate-500 font-normal">onwards</span></p>
                    </div>
                    <div className="flex gap-2">
                      <button 
                        onClick={() => handleAction('View Details')}
                        className="px-3 py-2 bg-blue-50 hover:bg-blue-100 text-blue-600 rounded-xl text-sm font-semibold transition-colors"
                      >
                        Details
                      </button>
                      <button 
                        onClick={() => handleAction('Book Appointment')}
                        className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-sm font-semibold shadow-sm transition-colors"
                      >
                        Book
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-16 px-4 text-center bg-slate-50 rounded-2xl border border-slate-100">
            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mb-4 shadow-sm border border-slate-100">
              <Star className="w-8 h-8 text-slate-300" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">No businesses found</h3>
            <p className="text-slate-500 max-w-md mx-auto">
              We couldn't find any businesses matching your selected filters. Try adjusting your filter criteria to see more results.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
