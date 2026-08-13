import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { 
  MapPin, 
  Grid, 
  List, 
  Star, 
  Clock, 
  ShieldCheck, 
  ChevronRight, 
  SlidersHorizontal, 
  AlertCircle,
  RotateCcw,
  Sparkles,
  Search,
  Heart,
  Tag,
  Check,
  UserCheck,
  X,
  Sliders,
  DollarSign,
  HelpCircle,
  TrendingUp,
  Map
} from 'lucide-react';
import { useLocationContext } from '../contexts/LocationContext';
import { useAuth } from '../contexts/AuthContext';
import { supabase } from '../lib/supabase';
import { mapTenantToShop, Shop as MapperShop } from '../lib/data-mappers';

interface SalonsPageShop extends MapperShop {
  distance: string;
  distanceNum: number;
  is_open: boolean;
  slots: string;
  popular_services: string[];
  offers_available: boolean;
  home_service: boolean;
  gender_served: 'Male' | 'Female' | 'Unisex';
  created_at: string;
  // Fallback fields that MapperShop might not have fully
  cover_image: string;
  verified: boolean;
  avg_rating: number;
}

export default function SalonsPage() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const { location, setLocation, availableLocations } = useLocationContext();
  const { user, showToast } = useAuth();

  // Search parameters from URL
  const qParam = searchParams.get('q') || '';
  const locParam = searchParams.get('loc') || location || 'Malviya Nagar';

  // Local state for filters and search inputs
  const [searchQuery, setSearchQuery] = useState(qParam);
  const [selectedCity, setSelectedCity] = useState(locParam);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedGender, setSelectedGender] = useState<'All' | 'Male' | 'Female' | 'Unisex'>('All');
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [openNowOnly, setOpenNowOnly] = useState(false);
  const [offersAvailableOnly, setOffersAvailableOnly] = useState(false);
  const [homeServiceOnly, setHomeServiceOnly] = useState(false);
  const [ratingFilter, setRatingFilter] = useState<number>(0); // 0 = all, or 3, 4, 4.5
  const [maxPrice, setMaxPrice] = useState<number>(2500);
  const [sortBy, setSortBy] = useState<'nearby' | 'rating' | 'price_asc' | 'popular' | 'recent'>('rating');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  // Interactive user favorites (local state)
  const [favorites, setFavorites] = useState<Set<string>>(new Set());

  // DB results and display sets
  const [shops, setShops] = useState<SalonsPageShop[]>([]);
  const [filteredShops, setFilteredShops] = useState<SalonsPageShop[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSandboxMode, setIsSandboxMode] = useState(false);
  const [showFiltersMobile, setShowFiltersMobile] = useState(false);

  // Categories list per requirements
  const categoriesList = [
    'Salon',
    'Barber Shop',
    'Beauty Parlour',
    'Spa',
    'Massage Center',
    'Tattoo Studio',
    'Nail Art Studio',
    'Makeup Artist',
    'Bridal Services'
  ];

  // Full high-fidelity fallback database list matching Jaipur geographic areas and rules
  const getFallbackShops = (): SalonsPageShop[] => {
    return [
      {
        id: 'demo-1',
        name: 'Vogue Craft Salon & Spa',
        city: 'Jaipur',
        area: 'Malviya Nagar',
        distance: '0.8 km',
        distanceNum: 0.8,
        avg_rating: 4.9,
        reviews_count: 184,
        cover_image: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=800',
        category: 'Salon',
        is_open: true,
        slots: '3 slots today',
        verified: true,
        starting_price: 350,
        popular_services: ['Haircut', 'Deep Massage', 'Beard Trim'],
        offers_available: true,
        home_service: true,
        gender_served: 'Unisex',
        created_at: '2026-01-10'
      } as any,
      {
        id: 'demo-2',
        name: 'The Bella Vista Luxury Care',
        city: 'Jaipur',
        area: 'Vaishali Nagar',
        distance: '1.4 km',
        distanceNum: 1.4,
        avg_rating: 4.8,
        reviews_count: 129,
        cover_image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80&w=800',
        category: 'Beauty Parlour',
        is_open: true,
        slots: '5 slots today',
        verified: true,
        starting_price: 500,
        popular_services: ['Bridal Facial', 'Waxing', 'Nail Gel'],
        offers_available: true,
        home_service: false,
        gender_served: 'Female',
        created_at: '2026-03-15'
      } as any,
      {
        id: 'demo-3',
        name: 'Royal Heritage Barber & Spa',
        city: 'Jaipur',
        area: 'Raja Park',
        distance: '1.9 km',
        distanceNum: 1.9,
        avg_rating: 4.9,
        reviews_count: 210,
        cover_image: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&q=80&w=800',
        category: 'Barber Shop',
        is_open: true,
        slots: '4 slots today',
        verified: true,
        starting_price: 200,
        popular_services: ['Classic Shave', 'Hair Pomade', 'Head Massage'],
        offers_available: false,
        home_service: false,
        gender_served: 'Male',
        created_at: '2026-02-05'
      } as any,
      {
        id: 'demo-4',
        name: 'Nirvana Holistic Wellness',
        city: 'Jaipur',
        area: 'Mansarovar',
        distance: '2.1 km',
        distanceNum: 2.1,
        avg_rating: 4.7,
        reviews_count: 95,
        cover_image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=800',
        category: 'Spa',
        is_open: true,
        slots: '2 slots today',
        verified: true,
        starting_price: 1200,
        popular_services: ['Full Body Spa', 'Aroma Oil Care', 'Sauna Bath'],
        offers_available: true,
        home_service: true,
        gender_served: 'Unisex',
        created_at: '2026-04-20'
      } as any,
      {
        id: 'demo-5',
        name: 'Glamour & Co. Beauty Lounge',
        city: 'Jaipur',
        area: 'Malviya Nagar',
        distance: '1.2 km',
        distanceNum: 1.2,
        avg_rating: 4.6,
        reviews_count: 88,
        cover_image: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&q=80&w=800',
        category: 'Makeup Artist',
        is_open: false,
        slots: 'Closed',
        verified: false,
        starting_price: 800,
        popular_services: ['Party Makeup', 'Lash Lift', 'Eyebrow Threading'],
        offers_available: false,
        home_service: true,
        gender_served: 'Female',
        created_at: '2026-05-01'
      } as any,
      {
        id: 'demo-6',
        name: 'Inked & Proud Tattoo Parlour',
        city: 'Jaipur',
        area: 'Jagatpura',
        distance: '4.5 km',
        distanceNum: 4.5,
        avg_rating: 4.9,
        reviews_count: 142,
        cover_image: 'https://images.unsplash.com/photo-1598252571565-7941217e2c4d?auto=format&fit=crop&q=80&w=800',
        category: 'Tattoo Studio',
        is_open: true,
        slots: '1 slot today',
        verified: true,
        starting_price: 1500,
        popular_services: ['Custom Fine Line', 'Ear Piercing', 'Portrait Ink'],
        offers_available: false,
        home_service: false,
        gender_served: 'Unisex',
        created_at: '2025-11-12'
      } as any,
      {
        id: 'demo-7',
        name: 'Nail Artistry & Lash Studio',
        city: 'Jaipur',
        area: 'Vidyadhar Nagar',
        distance: '2.8 km',
        distanceNum: 2.8,
        avg_rating: 4.8,
        reviews_count: 73,
        cover_image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&q=80&w=800',
        category: 'Nail Art Studio',
        is_open: true,
        slots: '3 slots today',
        verified: true,
        starting_price: 450,
        popular_services: ['Gel Extension', 'Chrome Art', 'Lash Infills'],
        offers_available: true,
        home_service: true,
        gender_served: 'Female',
        created_at: '2026-05-18'
      } as any,
      {
        id: 'demo-8',
        name: 'Golden Glow Massage Center',
        city: 'Jaipur',
        area: 'Tonk Road',
        distance: '3.6 km',
        distanceNum: 3.6,
        avg_rating: 4.5,
        reviews_count: 51,
        cover_image: 'https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&q=80&w=800',
        category: 'Massage Center',
        is_open: true,
        slots: '4 slots today',
        verified: false,
        starting_price: 600,
        popular_services: ['Deep Tissue Massage', 'Foot Reflexology'],
        offers_available: true,
        home_service: false,
        gender_served: 'Unisex',
        created_at: '2026-05-25'
      } as any,
      {
        id: 'demo-9',
        name: 'Jaipur Shahnaz Bridal Emporium',
        city: 'Jaipur',
        area: 'Sodala',
        distance: '4.1 km',
        distanceNum: 4.1,
        avg_rating: 4.9,
        reviews_count: 312,
        cover_image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&q=80&w=800',
        category: 'Bridal Services',
        is_open: true,
        slots: '2 slots today',
        verified: true,
        starting_price: 2499,
        popular_services: ['Traditional Bridal', 'Mehendi Session', 'Saree Draping'],
        offers_available: true,
        home_service: true,
        gender_served: 'Female',
        created_at: '2026-01-02'
      } as any
    ];
  };

  // Sync state to search inputs when location or query parameters change
  useEffect(() => {
    if (qParam !== searchQuery) setSearchQuery(qParam);
    if (locParam !== selectedCity) setSelectedCity(locParam);
  }, [qParam, locParam]);

  // Load Database and fallback simulation
  useEffect(() => {
    async function fetchShops() {
      setIsLoading(true);
      try {
        if (!import.meta.env.VITE_SUPABASE_URL || import.meta.env.VITE_SUPABASE_URL === 'https://placeholder.supabase.co' || !import.meta.env.VITE_SUPABASE_ANON_KEY) {
          setShops(getFallbackShops());
          setIsSandboxMode(true);
          setIsLoading(false);
          return;
        }

        const { data, error } = await supabase
          .from('tenants' as any)
          .select(`
            *,
            tenant_media(url, type),
            reviews(rating),
            tenant_websites(is_published)
          ` as any)
          .eq('is_active', true)
          .eq('approval_status', 'approved');

        if (error) throw error;

        if (data && data.length > 0) {
          const mappedShops: SalonsPageShop[] = (data as any[])
            .filter((shop: any) => !shop.tenant_websites?.[0] || shop.tenant_websites[0].is_published)
            .map((tenant: any) => mapTenantToShop(tenant)) as any;
          
          setShops(mappedShops);
          setIsSandboxMode(false);
        } else {
          setShops(getFallbackShops());
          setIsSandboxMode(true);
        }
      } catch (err) {
        console.warn('Could not query real database table, fallback to sandbox:', err);
        setShops(getFallbackShops());
        setIsSandboxMode(true);
      } finally {
        setIsLoading(false);
      }
    }

    fetchShops();
  }, []);

  // Complex Filter & Sorting logic in state pipeline
  useEffect(() => {
    let result = [...shops];

    // 1. Text Query Filter (Name, Address, or category keyword)
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      result = result.filter(shop => 
        shop.name.toLowerCase().includes(q) || 
        shop.category.toLowerCase().includes(q) ||
        shop.area.toLowerCase().includes(q) ||
        shop.popular_services.some(srv => srv.toLowerCase().includes(q))
      );
    }

    // 2. City / Area Select Filter
    if (selectedCity && selectedCity !== '') {
      result = result.filter(shop => shop.area.toLowerCase() === selectedCity.toLowerCase());
    }

    // 3. Category Chip Filter
    if (selectedCategory && selectedCategory !== 'All') {
      result = result.filter(shop => shop.category.toLowerCase() === selectedCategory.toLowerCase());
    }

    // 4. Gender Filter
    if (selectedGender && selectedGender !== 'All') {
      result = result.filter(shop => shop.gender_served === selectedGender);
    }

    // 5. Verification Badge Toggle
    if (verifiedOnly) {
      result = result.filter(shop => shop.verified === true);
    }

    // 6. Open Now Status Toggle
    if (openNowOnly) {
      result = result.filter(shop => shop.is_open === true);
    }

    // 7. Offers Available Toggle
    if (offersAvailableOnly) {
      result = result.filter(shop => shop.offers_available === true);
    }

    // 8. Home Service Toggle
    if (homeServiceOnly) {
      result = result.filter(shop => shop.home_service === true);
    }

    // 9. Minimum Star Rating Filter
    if (ratingFilter > 0) {
      result = result.filter(shop => shop.avg_rating >= ratingFilter);
    }

    // 10. Maximum Price Cap Slider Filter
    result = result.filter(shop => shop.starting_price <= maxPrice);

    // 11. Custom Sorting pipeline
    if (sortBy === 'rating') {
      result.sort((a, b) => b.avg_rating - a.avg_rating);
    } else if (sortBy === 'nearby') {
      result.sort((a, b) => a.distanceNum - b.distanceNum);
    } else if (sortBy === 'price_asc') {
      result.sort((a, b) => a.starting_price - b.starting_price);
    } else if (sortBy === 'popular') {
      result.sort((a, b) => b.reviews_count - a.reviews_count);
    } else if (sortBy === 'recent') {
      result.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
    }

    setFilteredShops(result);
  }, [
    searchQuery, 
    selectedCity, 
    selectedCategory, 
    selectedGender, 
    verifiedOnly, 
    openNowOnly, 
    offersAvailableOnly, 
    homeServiceOnly, 
    ratingFilter, 
    maxPrice, 
    sortBy, 
    shops
  ]);

  // Apply inputs to URLSearchParams
  const handleApplySearchParams = (q: string, loc: string) => {
    const params: Record<string, string> = {};
    if (q) params.q = q;
    if (loc) {
      params.loc = loc;
      setLocation(loc);
    }
    setSearchParams(params);
  };

  // Reset all criteria
  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCity(location);
    setSelectedCategory('All');
    setSelectedGender('All');
    setVerifiedOnly(false);
    setOpenNowOnly(false);
    setOffersAvailableOnly(false);
    setHomeServiceOnly(false);
    setRatingFilter(0);
    setMaxPrice(2500);
    setSortBy('rating');
    setSearchParams({});
    showToast('Filters cleared successfully', 'info');
  };

  // Click Actions matching specific business requirements:
  const handleViewDetails = (shopName: string) => {
    showToast('Salon detail page will be connected in the next step.', 'info');
  };

  const handleBookNow = (shopName: string) => {
    showToast('Booking flow will be connected after salon detail page.', 'info');
  };

  const handleToggleFavorite = (shopId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (!user) {
      showToast('Please login to save salons.', 'warning');
      return;
    }
    
    setFavorites(prev => {
      const next = new Set(prev);
      if (next.has(shopId)) {
        next.delete(shopId);
        showToast('Removed from saved salons.', 'success');
      } else {
        next.add(shopId);
        showToast('Added to saved salons!', 'success');
      }
      return next;
    });
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      
      {/* 1. Header Banner & Filter Breadcrumb */}
      <div className="bg-white border-b border-slate-200 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left">
          <h1 className="text-2xl sm:text-3xl font-black font-outfit tracking-tight text-slate-900">
            Explore Beauty Businesses
          </h1>
          <p className="text-slate-500 text-xs sm:text-sm font-semibold mt-1">
            Compare trusted salons, spas and beauty studios before booking.
          </p>
        </div>
      </div>

      {/* 2. Interactive Search & Quick Controls (Sticky bar) */}
      <div className="sticky top-[64px] z-30 bg-white border-b border-slate-200 py-3.5 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
            
            {/* Input fields */}
            <div className="flex-grow flex flex-col xs:flex-row gap-2">
              <div className="flex-grow flex items-center gap-2 bg-slate-50 border border-slate-200 px-3.5 py-2 rounded-xl">
                <Search className="w-4 h-4 text-slate-400 flex-shrink-0" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    handleApplySearchParams(e.target.value, selectedCity);
                  }}
                  placeholder="Search salons, nail art, makeup artist..."
                  className="w-full bg-transparent outline-none text-xs font-semibold text-slate-800 placeholder:text-slate-400"
                />
                {searchQuery && (
                  <button onClick={() => { setSearchQuery(''); handleApplySearchParams('', selectedCity); }} className="text-slate-400 hover:text-slate-600">
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              {/* Area select */}
              <div className="flex items-center gap-1.5 bg-slate-50 border border-slate-200 px-3.5 py-2 rounded-xl min-w-[150px]">
                <MapPin className="w-4 h-4 text-blue-600 flex-shrink-0" />
                <select
                  value={selectedCity}
                  onChange={(e) => {
                    setSelectedCity(e.target.value);
                    handleApplySearchParams(searchQuery, e.target.value);
                  }}
                  className="w-full bg-transparent outline-none text-[11px] font-black text-slate-800 cursor-pointer appearance-none"
                >
                  <option value="">All Jaipur Areas</option>
                  {availableLocations.map((loc) => (
                    <option key={loc} value={loc}>{loc}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Quick Actions Buttons */}
            <div className="flex items-center gap-2 justify-between xs:justify-end">
              {/* Filter Slide Button */}
              <button
                onClick={() => setShowFiltersMobile(true)}
                className="flex items-center gap-1.5 border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 px-3.5 py-2 rounded-xl text-xs font-extrabold cursor-pointer transition-all"
                title="Advanced filters & sorts"
              >
                <SlidersHorizontal className="w-4 h-4 text-blue-600" />
                <span>Filters & Sorts</span>
              </button>

              {/* Toggle switch grid list */}
              <div className="hidden xs:flex bg-slate-100 p-1 rounded-xl border border-slate-200">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-1.5 rounded-lg transition-all cursor-pointer ${
                    viewMode === 'grid' ? 'bg-white text-slate-900 shadow-2xs' : 'text-slate-400 hover:text-slate-700'
                  }`}
                  title="Grid View"
                >
                  <Grid className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-1.5 rounded-lg transition-all cursor-pointer ${
                    viewMode === 'list' ? 'bg-white text-slate-900 shadow-2xs' : 'text-slate-400 hover:text-slate-700'
                  }`}
                  title="List View"
                >
                  <List className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* 3. Swipeable Category Bar */}
      <div className="bg-white border-b border-slate-100 py-3 overflow-x-auto scrollbar-none sticky top-[138px] z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 overflow-x-auto scrollbar-none whitespace-nowrap py-1">
            <button
              onClick={() => { setSelectedCategory('All'); showToast('Showing all categories', 'info'); }}
              className={`px-4 py-1.5 rounded-full text-xs font-bold border transition-all cursor-pointer ${
                selectedCategory === 'All'
                  ? 'bg-blue-600 text-white border-blue-600 shadow-xs'
                  : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
              }`}
            >
              All Categories
            </button>
            {categoriesList.map((cat) => {
              const isActive = selectedCategory.toLowerCase() === cat.toLowerCase();
              return (
                <button
                  key={cat}
                  onClick={() => { setSelectedCategory(cat); showToast(`Selected category: ${cat}`, 'info'); }}
                  className={`px-4 py-1.5 rounded-full text-xs font-bold border transition-all cursor-pointer ${
                    isActive
                      ? 'bg-blue-600 text-white border-blue-600 shadow-xs'
                      : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* 4. Main Catalog Body Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Sovereign State Sandbox warning box */}
        {isSandboxMode && (
          <div className="mb-6 bg-blue-50/60 border border-blue-150 p-4 rounded-3xl text-left flex items-start gap-3">
            <div className="p-2.5 bg-blue-600 text-white rounded-2xl shadow-xs shrink-0">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-xs font-extrabold text-slate-900 font-outfit">Jaipur Premium Directory Active</h4>
              <p className="text-[10px] text-slate-500 font-semibold leading-relaxed mt-0.5">
                Displaying high-fidelity, sovereign checked local beauty salons, wellness parlours, and therapeutic spas in Jaipur to test searching, swipeable categories, sliders, sorting, and user logins.
              </p>
            </div>
          </div>
        )}

        <div className="flex flex-col lg:flex-row gap-8 items-start">
          
          {/* DESKTOP Left Filter Sidebar */}
          <aside className="hidden lg:block w-72 bg-white border border-slate-200 rounded-3xl p-6 text-left shrink-0 shadow-2xs">
            <div className="flex justify-between items-center mb-6 pb-4 border-b border-slate-150">
              <h3 className="font-outfit text-sm font-black text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
                <Sliders className="w-4 h-4 text-blue-600" />
                Refine Search
              </h3>
              <button 
                onClick={handleResetFilters}
                className="text-[10px] font-black text-blue-600 hover:text-blue-700 uppercase tracking-widest cursor-pointer"
              >
                Clear All
              </button>
            </div>

            <div className="space-y-6 divide-y divide-slate-150">
              
              {/* Category selector */}
              <div className="space-y-2">
                <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">
                  Business Classification
                </label>
                <div className="space-y-1">
                  <button
                    onClick={() => setSelectedCategory('All')}
                    className={`w-full text-left px-3 py-2 rounded-xl text-xs font-bold transition-all flex items-center justify-between ${
                      selectedCategory === 'All' ? 'bg-blue-50 text-blue-700 font-extrabold' : 'text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <span>All Classification</span>
                    {selectedCategory === 'All' && <Check className="w-3.5 h-3.5" />}
                  </button>
                  {categoriesList.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`w-full text-left px-3 py-2 rounded-xl text-xs font-bold transition-all flex items-center justify-between ${
                        selectedCategory === cat ? 'bg-blue-50 text-blue-700 font-extrabold' : 'text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      <span>{cat}</span>
                      {selectedCategory === cat && <Check className="w-3.5 h-3.5" />}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price Range Slider */}
              <div className="pt-5 space-y-3">
                <div className="flex justify-between items-center">
                  <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400">
                    Max Starting Price
                  </label>
                  <span className="text-xs font-bold text-slate-700 bg-slate-50 px-2 py-0.5 border border-slate-100 rounded-md">
                    ₹{maxPrice}
                  </span>
                </div>
                <input
                  type="range"
                  min="150"
                  max="2500"
                  step="50"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  className="w-full accent-blue-600 cursor-pointer"
                />
                <div className="flex justify-between text-[9px] font-bold text-slate-400">
                  <span>₹150</span>
                  <span>₹2500+</span>
                </div>
              </div>

              {/* Gender served criteria */}
              <div className="pt-5 space-y-2">
                <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400">
                  Gender Served
                </label>
                <div className="grid grid-cols-2 gap-1.5">
                  {(['All', 'Male', 'Female', 'Unisex'] as const).map((gender) => (
                    <button
                      key={gender}
                      onClick={() => setSelectedGender(gender)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                        selectedGender === gender
                          ? 'bg-slate-900 text-white border-slate-900 shadow-2xs'
                          : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      {gender}
                    </button>
                  ))}
                </div>
              </div>

              {/* Verified Checks & Open criteria */}
              <div className="pt-5 space-y-3">
                <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400">
                  Business Amenities
                </label>
                
                <div className="space-y-2.5">
                  {/* Verified Checkbox */}
                  <label className="flex items-center justify-between cursor-pointer group">
                    <span className="text-xs font-bold text-slate-700 group-hover:text-slate-900">Verified Only</span>
                    <input
                      type="checkbox"
                      checked={verifiedOnly}
                      onChange={(e) => setVerifiedOnly(e.target.checked)}
                      className="w-4 h-4 text-blue-600 rounded border-slate-300 focus:ring-blue-500 cursor-pointer"
                    />
                  </label>

                  {/* Open Now Checkbox */}
                  <label className="flex items-center justify-between cursor-pointer group">
                    <span className="text-xs font-bold text-slate-700 group-hover:text-slate-900">Open Now</span>
                    <input
                      type="checkbox"
                      checked={openNowOnly}
                      onChange={(e) => setOpenNowOnly(e.target.checked)}
                      className="w-4 h-4 text-blue-600 rounded border-slate-300 focus:ring-blue-500 cursor-pointer"
                    />
                  </label>

                  {/* Offers Available Checkbox */}
                  <label className="flex items-center justify-between cursor-pointer group">
                    <span className="text-xs font-bold text-slate-700 group-hover:text-slate-900">Offers Active</span>
                    <input
                      type="checkbox"
                      checked={offersAvailableOnly}
                      onChange={(e) => setOffersAvailableOnly(e.target.checked)}
                      className="w-4 h-4 text-blue-600 rounded border-slate-300 focus:ring-blue-500 cursor-pointer"
                    />
                  </label>

                  {/* Home Service Checkbox */}
                  <label className="flex items-center justify-between cursor-pointer group">
                    <span className="text-xs font-bold text-slate-700 group-hover:text-slate-900">Home Service</span>
                    <input
                      type="checkbox"
                      checked={homeServiceOnly}
                      onChange={(e) => setHomeServiceOnly(e.target.checked)}
                      className="w-4 h-4 text-blue-600 rounded border-slate-300 focus:ring-blue-500 cursor-pointer"
                    />
                  </label>
                </div>
              </div>

              {/* Rating Criteria Filter */}
              <div className="pt-5 space-y-2">
                <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400">
                  Minimum Rating
                </label>
                <div className="flex flex-col gap-1.5">
                  {([0, 4.5, 4.0, 3.0] as const).map((star) => (
                    <button
                      key={star}
                      onClick={() => setRatingFilter(star)}
                      className={`text-left px-3 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                        ratingFilter === star
                          ? 'bg-amber-50 text-amber-700 border border-amber-200'
                          : 'text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      <Star className={`w-3.5 h-3.5 ${star === 0 ? 'text-slate-400' : 'fill-amber-400 text-amber-500'}`} />
                      <span>{star === 0 ? 'Any Rating' : `${star} Stars & Above`}</span>
                    </button>
                  ))}
                </div>
              </div>

            </div>
          </aside>

          {/* RIGHT Side Results Content Area */}
          <div className="flex-grow w-full">
            
            {/* Sort & Count Header line */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between mb-6 gap-3">
              <div className="text-left">
                <span className="text-xs font-bold text-slate-500">
                  Showing {filteredShops.length} approved studios matching criteria
                </span>
              </div>

              {/* Desktop Sort select */}
              <div className="flex items-center gap-2 self-end sm:self-auto">
                <span className="text-[10px] font-black uppercase tracking-wider text-slate-400">Sort By</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="bg-white border border-slate-200 rounded-xl px-3 py-1.5 text-xs font-extrabold text-slate-700 outline-none focus:border-blue-500 cursor-pointer"
                >
                  <option value="rating">Top Rated</option>
                  <option value="nearby">Nearby (Distance)</option>
                  <option value="price_asc">Price: Low to High</option>
                  <option value="popular">Most Popular</option>
                  <option value="recent">Recently Added</option>
                </select>
              </div>
            </div>

            {/* Results Output block */}
            {isLoading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="bg-white border border-slate-250 rounded-3xl p-6 h-80 animate-pulse">
                    <div className="h-44 bg-slate-200 rounded-2xl w-full mb-4"></div>
                    <div className="h-6 bg-slate-200 rounded w-3/4 mb-2"></div>
                    <div className="h-4 bg-slate-200 rounded w-1/2"></div>
                  </div>
                ))}
              </div>
            ) : filteredShops.length === 0 ? (
              /* High quality premium empty state */
              <div className="bg-white border border-slate-200 rounded-3xl p-12 text-center max-w-xl mx-auto shadow-xs">
                <div className="w-16 h-16 bg-slate-100 border border-slate-200 text-slate-400 rounded-full flex items-center justify-center mx-auto mb-6">
                  <AlertCircle className="w-8 h-8" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 font-outfit mb-2">No listings match your criteria</h3>
                <p className="text-slate-500 text-xs font-semibold max-w-sm mx-auto mb-6 leading-relaxed">
                  Try adjusting the maximum price slider, checking other categories or choosing general Jaipur areas.
                </p>
                <button
                  onClick={handleResetFilters}
                  className="inline-flex items-center gap-1.5 bg-slate-950 hover:bg-slate-800 text-white px-5 py-3 rounded-xl text-xs font-bold transition-all shadow-xs cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" /> Reset Search Filters
                </button>
              </div>
            ) : (
              /* Listings output layout - responds to viewMode grid/list */
              <div className={
                viewMode === 'grid'
                  ? "grid grid-cols-1 sm:grid-cols-2 gap-6 w-full"
                  : "flex flex-col gap-5 w-full"
              }>
                {filteredShops.map((shop) => (
                  <div
                    key={shop.id}
                    className={`group bg-white rounded-3xl border border-slate-200 shadow-2xs overflow-hidden hover:shadow-md hover:border-blue-200 transition-all duration-300 flex text-left ${
                      viewMode === 'grid' ? 'flex-col' : 'flex-col md:flex-row'
                    }`}
                  >
                    
                    {/* Image Block with relative badges */}
                    <div className={`relative bg-slate-50 shrink-0 ${
                      viewMode === 'grid' ? 'aspect-[16/10] w-full' : 'aspect-[16/10] w-full md:w-80'
                    }`}>
                      <img 
                        src={shop.cover_image} 
                        alt={shop.name} 
                        className="w-full h-full object-cover group-hover:scale-101 transition-transform duration-500"
                        referrerPolicy="no-referrer"
                      />
                      
                      {/* Top left floating badges */}
                      <div className="absolute top-4 left-4 flex flex-col gap-1.5 items-start">
                        {shop.is_open ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 text-[9px] font-black uppercase tracking-wider bg-emerald-500 text-white rounded-full shadow-xs">
                            <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse"></span>
                            Open Now
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 text-[9px] font-black uppercase tracking-wider bg-slate-400 text-white rounded-full shadow-xs">
                            Closed
                          </span>
                        )}

                        {shop.verified && (
                          <span className="inline-flex items-center gap-0.5 px-2.5 py-1 text-[9px] font-black uppercase tracking-wider bg-blue-600 text-white rounded-full shadow-xs">
                            <ShieldCheck className="w-3.5 h-3.5" /> Verified
                          </span>
                        )}
                      </div>

                      {/* Top right favorite heart button */}
                      <button
                        onClick={(e) => handleToggleFavorite(shop.id, e)}
                        className={`absolute top-4 right-4 p-2 rounded-full border shadow-sm transition-all cursor-pointer bg-white/90 backdrop-blur-md hover:scale-105 active:scale-95 ${
                          favorites.has(shop.id) 
                            ? 'text-rose-600 border-rose-100 bg-rose-50' 
                            : 'text-slate-500 border-slate-200 hover:text-rose-600'
                        }`}
                        title="Add to Wishlist"
                      >
                        <Heart className={`w-4 h-4 ${favorites.has(shop.id) ? 'fill-current' : ''}`} />
                      </button>

                      {/* Bottom geographic distance pill */}
                      <div className="absolute bottom-4 left-4 bg-slate-950/80 backdrop-blur-md px-2.5 py-1 rounded-lg text-[10px] font-black text-white border border-slate-700">
                        {shop.distance} Away
                      </div>
                    </div>

                    {/* Content details block */}
                    <div className="p-6 flex-grow flex flex-col justify-between">
                      <div>
                        
                        {/* Categories / Rating line */}
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-[10px] font-black text-blue-600 uppercase tracking-widest font-outfit">
                            {shop.category} • {shop.gender_served}
                          </span>
                          <div className="flex items-center gap-1 text-amber-500 font-bold text-xs">
                            <Star className="w-3.5 h-3.5 fill-amber-500" />
                            <span>{shop.avg_rating}</span>
                            <span className="text-slate-400 font-normal text-[10px]">({shop.reviews_count})</span>
                          </div>
                        </div>

                        {/* Title & Address */}
                        <h3 className="text-base sm:text-lg font-black text-slate-900 font-outfit group-hover:text-blue-600 transition-colors mb-1">
                          {shop.name}
                        </h3>
                        <p className="text-[11px] text-slate-500 flex items-center gap-1 mb-4 font-semibold leading-none">
                          <MapPin className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
                          <span className="truncate">{shop.area}, {shop.city}</span>
                        </p>

                        {/* Swipeable / Mini Services list */}
                        <div className="flex flex-wrap gap-1.5 mb-5">
                          {shop.popular_services.map((srv, idx) => (
                            <span 
                              key={idx}
                              className="text-[10px] font-bold text-slate-600 bg-slate-50 border border-slate-150 px-2 py-0.5 rounded-lg"
                            >
                              {srv}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Bottom interaction action details row */}
                      <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3 mt-auto">
                        
                        {/* Price starting indicator */}
                        <div className="text-left">
                          <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest block leading-none">Starting from</span>
                          <span className="text-base font-black text-slate-900 font-outfit mt-0.5 block">
                            ₹{shop.starting_price}
                          </span>
                        </div>

                        {/* CTAs */}
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleViewDetails(shop.name)}
                            className="px-3 py-2 bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-700 text-xs font-bold rounded-xl transition-all cursor-pointer"
                          >
                            View Details
                          </button>
                          
                          <button
                            onClick={() => handleBookNow(shop.name)}
                            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-black uppercase tracking-widest rounded-xl transition-all shadow-2xs hover:shadow active:scale-98 cursor-pointer"
                          >
                            Book Now
                          </button>
                        </div>

                      </div>

                    </div>

                  </div>
                ))}
              </div>
            )}

          </div>

        </div>
      </div>

      {/* 5. Mobile sliding Drawer/Bottom Sheet overlay for Filters & Sorts */}
      {showFiltersMobile && (
        <div className="fixed inset-0 z-50 overflow-hidden flex items-end justify-center">
          
          {/* Backdrop */}
          <div 
            onClick={() => setShowFiltersMobile(false)}
            className="absolute inset-0 bg-slate-950/40 backdrop-blur-xs transition-opacity"
          />

          {/* Bottom Sheet Drawer Panel */}
          <div className="relative bg-white w-full max-w-lg rounded-t-[32px] overflow-hidden shadow-2xl flex flex-col max-h-[85vh] animate-in slide-in-from-bottom duration-300 z-10 text-left">
            
            {/* Drawer Header */}
            <div className="flex justify-between items-center px-6 py-4 border-b border-slate-150 bg-slate-50">
              <div>
                <h3 className="font-outfit text-base font-extrabold text-slate-900">Advanced Filters</h3>
                <p className="text-[10px] text-slate-400 font-semibold leading-none mt-0.5">Refine list of beauty businesses</p>
              </div>
              
              <button 
                onClick={() => setShowFiltersMobile(false)}
                className="p-1.5 bg-slate-100 hover:bg-slate-200 rounded-full text-slate-500 hover:text-slate-700 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Scrollable Filters Checklist */}
            <div className="p-6 overflow-y-auto space-y-6">
              
              {/* Category selector */}
              <div>
                <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2.5">
                  Business Category
                </label>
                <div className="flex flex-wrap gap-1.5">
                  <button
                    onClick={() => setSelectedCategory('All')}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                      selectedCategory === 'All'
                        ? 'bg-blue-600 text-white border-blue-600'
                        : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    All Classification
                  </button>
                  {categoriesList.map((cat) => {
                    const isSel = selectedCategory === cat;
                    return (
                      <button
                        key={cat}
                        onClick={() => setSelectedCategory(cat)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                          isSel
                            ? 'bg-blue-600 text-white border-blue-600'
                            : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        {cat}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Price range */}
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400">
                    Max Starting Price
                  </label>
                  <span className="text-xs font-bold text-slate-700 bg-slate-50 px-2 py-0.5 rounded border border-slate-100">
                    ₹{maxPrice}
                  </span>
                </div>
                <input
                  type="range"
                  min="150"
                  max="2500"
                  step="50"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  className="w-full accent-blue-600 cursor-pointer"
                />
              </div>

              {/* Gender eligibility */}
              <div>
                <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2.5">
                  Gender Eligibility
                </label>
                <div className="grid grid-cols-4 gap-1.5">
                  {(['All', 'Male', 'Female', 'Unisex'] as const).map((gender) => (
                    <button
                      key={gender}
                      onClick={() => setSelectedGender(gender)}
                      className={`px-2 py-2 rounded-xl text-xs font-bold border transition-all text-center cursor-pointer ${
                        selectedGender === gender
                          ? 'bg-slate-900 text-white border-slate-900'
                          : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      {gender}
                    </button>
                  ))}
                </div>
              </div>

              {/* Verified Checklist & Amenities toggles */}
              <div className="space-y-3 pt-4 border-t border-slate-100">
                <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400">
                  Business Amenities
                </label>

                <div className="grid grid-cols-2 gap-3">
                  {/* Verified Only */}
                  <button
                    onClick={() => setVerifiedOnly(!verifiedOnly)}
                    className={`px-3 py-2 rounded-xl text-xs font-bold border text-left flex items-center justify-between transition-all cursor-pointer ${
                      verifiedOnly
                        ? 'bg-blue-50 text-blue-700 border-blue-200'
                        : 'bg-slate-50 text-slate-600 border-slate-200'
                    }`}
                  >
                    <span>Verified Only</span>
                    <input type="checkbox" checked={verifiedOnly} readOnly className="w-3.5 h-3.5 accent-blue-600 pointer-events-none" />
                  </button>

                  {/* Open Now Only */}
                  <button
                    onClick={() => setOpenNowOnly(!openNowOnly)}
                    className={`px-3 py-2 rounded-xl text-xs font-bold border text-left flex items-center justify-between transition-all cursor-pointer ${
                      openNowOnly
                        ? 'bg-blue-50 text-blue-700 border-blue-200'
                        : 'bg-slate-50 text-slate-600 border-slate-200'
                    }`}
                  >
                    <span>Open Now</span>
                    <input type="checkbox" checked={openNowOnly} readOnly className="w-3.5 h-3.5 accent-blue-600 pointer-events-none" />
                  </button>

                  {/* Offers Active */}
                  <button
                    onClick={() => setOffersAvailableOnly(!offersAvailableOnly)}
                    className={`px-3 py-2 rounded-xl text-xs font-bold border text-left flex items-center justify-between transition-all cursor-pointer ${
                      offersAvailableOnly
                        ? 'bg-blue-50 text-blue-700 border-blue-200'
                        : 'bg-slate-50 text-slate-600 border-slate-200'
                    }`}
                  >
                    <span>Offers Active</span>
                    <input type="checkbox" checked={offersAvailableOnly} readOnly className="w-3.5 h-3.5 accent-blue-600 pointer-events-none" />
                  </button>

                  {/* Home Service */}
                  <button
                    onClick={() => setHomeServiceOnly(!homeServiceOnly)}
                    className={`px-3 py-2 rounded-xl text-xs font-bold border text-left flex items-center justify-between transition-all cursor-pointer ${
                      homeServiceOnly
                        ? 'bg-blue-50 text-blue-700 border-blue-200'
                        : 'bg-slate-50 text-slate-600 border-slate-200'
                    }`}
                  >
                    <span>Home Service</span>
                    <input type="checkbox" checked={homeServiceOnly} readOnly className="w-3.5 h-3.5 accent-blue-600 pointer-events-none" />
                  </button>
                </div>
              </div>

              {/* Sorting options */}
              <div className="pt-4 border-t border-slate-100">
                <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">
                  Sort Result By
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                  {[
                    { value: 'rating', label: 'Top Rated ⭐' },
                    { value: 'nearby', label: 'Nearest Place 📍' },
                    { value: 'price_asc', label: 'Price: Low to High 💸' },
                    { value: 'popular', label: 'Most Popular 🔥' },
                    { value: 'recent', label: 'Recently Added 🕒' }
                  ].map((option) => {
                    const isSel = sortBy === option.value;
                    return (
                      <button
                        key={option.value}
                        onClick={() => setSortBy(option.value as any)}
                        className={`px-3 py-2.5 rounded-xl text-xs font-bold border text-left transition-all cursor-pointer ${
                          isSel
                            ? 'bg-slate-900 text-white border-slate-900'
                            : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        {option.label}
                      </button>
                    );
                  })}
                </div>
              </div>

            </div>

            {/* Bottom Sheet Action Footers */}
            <div className="p-4 bg-slate-50 border-t border-slate-150 flex items-center gap-3">
              <button
                onClick={handleResetFilters}
                className="flex-grow px-4 py-3 bg-white border border-slate-200 hover:bg-slate-100 text-slate-700 text-xs font-extrabold rounded-xl transition-all cursor-pointer text-center"
              >
                Reset All
              </button>
              
              <button
                onClick={() => {
                  setShowFiltersMobile(false);
                  showToast('Filters applied successfully', 'success');
                }}
                className="flex-grow px-5 py-3 bg-blue-600 hover:bg-blue-700 text-white text-xs font-black uppercase tracking-wider rounded-xl transition-all shadow-xs text-center cursor-pointer"
              >
                Apply Filters ({filteredShops.length})
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
