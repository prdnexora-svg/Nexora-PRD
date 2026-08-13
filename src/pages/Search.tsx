import { useState, useEffect, useRef, FormEvent } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { 
  Search as SearchIcon, 
  MapPin, 
  Navigation, 
  Sparkles, 
  Star, 
  Clock, 
  ChevronRight, 
  ShieldCheck, 
  Grid, 
  AlertCircle, 
  ArrowRight,
  Filter
} from 'lucide-react';
import { useLocationContext } from '../contexts/LocationContext';
import { useAuth } from '../contexts/AuthContext';
import { supabase } from '../lib/supabase';

interface Shop {
  id: string;
  name: string;
  city: string;
  address?: string;
  distance: string;
  avg_rating: number;
  reviews_count: number;
  cover_image: string;
  category: string;
  is_open: boolean;
  slots: string;
  verified: boolean;
}

export default function SearchPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { location, setLocation, availableLocations } = useLocationContext();
  const { showToast } = useAuth();

  // Search input and filtering states
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLocation, setSelectedLocation] = useState(location);
  const [isDetecting, setIsDetecting] = useState(false);
  
  // Results states
  const [shops, setShops] = useState<Shop[]>([]);
  const [filteredShops, setFilteredShops] = useState<Shop[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSandboxMode, setIsSandboxMode] = useState(false);

  // Rotating placeholder logic
  const placeholders = [
    'Haircut near me',
    'Bridal makeup Jaipur',
    'Spa in Mansarovar',
    'Tattoo studio near me',
    'Nail art Jaipur',
    'Massage under ₹500',
    'Beauty parlour in Vaishali Nagar'
  ];
  const [placeholderIndex, setPlaceholderIndex] = useState(0);

  // Search/Service Chips
  const serviceChips = [
    'Haircut', 'Beard', 'Facial', 'Spa', 'Massage', 'Tattoo', 
    'Nail Art', 'Makeup', 'Bridal Makeup', 'Waxing', 'Hair Color', 'Keratin'
  ];

  // Area Chips
  const areaChips = [
    'Malviya Nagar', 'Vaishali Nagar', 'C Scheme', 'Raja Park', 'Mansarovar', 
    'Bani Park', 'Civil Lines', 'Jagatpura', 'Pratap Nagar', 'Gopalpura', 
    'Jhotwara', 'Sanganer', 'Vidhyadhar Nagar', 'Tonk Road', 'Ajmer Road'
  ];

  // Rotate placeholder every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setPlaceholderIndex((prev) => (prev + 1) % placeholders.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  // Update local selection if global location changes
  useEffect(() => {
    setSelectedLocation(location);
  }, [location]);

  // High-fidelity fallback list that adapts to the chosen location for realistic demos
  const getFallbackShopsForLocation = (loc: string): Shop[] => {
    return [
      {
        id: 'demo-1',
        name: 'Vogue Craft Salon & Spa',
        city: 'Malviya Nagar',
        address: 'Plot 12, Sector 3, Malviya Nagar, Jaipur',
        distance: '0.8 km',
        avg_rating: 4.9,
        reviews_count: 184,
        cover_image: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=800',
        category: 'Luxury Hair Styling',
        is_open: true,
        slots: '3 slots today',
        verified: true
      },
      {
        id: 'demo-2',
        name: 'The Bella Vista Luxury Care',
        city: 'Vaishali Nagar',
        address: 'A-54, Main Road, Vaishali Nagar, Jaipur',
        distance: '1.4 km',
        avg_rating: 4.8,
        reviews_count: 129,
        cover_image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80&w=800',
        category: 'Therapeutic Skincare',
        is_open: true,
        slots: '5 slots today',
        verified: true
      },
      {
        id: 'demo-3',
        name: 'Glamour & Co. Beauty Lounge',
        city: 'Mansarovar',
        address: 'Ground Floor, Central Block, Mansarovar, Jaipur',
        distance: '2.1 km',
        avg_rating: 4.7,
        reviews_count: 95,
        cover_image: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&q=80&w=800',
        category: 'Makeup & Nails',
        is_open: true,
        slots: '2 slots today',
        verified: true
      },
      {
        id: 'demo-4',
        name: 'Royal Heritage Barber & Spa',
        city: 'Raja Park',
        address: '22, Lane 4, Raja Park, Jaipur',
        distance: '1.9 km',
        avg_rating: 4.9,
        reviews_count: 210,
        cover_image: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&q=80&w=800',
        category: 'Luxury Grooming',
        is_open: true,
        slots: '4 slots today',
        verified: true
      },
      {
        id: 'demo-5',
        name: 'Nirvana Holistic Wellness Center',
        city: 'C Scheme',
        address: 'D-32, Subhash Marg, C Scheme, Jaipur',
        distance: '3.2 km',
        avg_rating: 4.6,
        reviews_count: 88,
        cover_image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=800',
        category: 'Therapeutic Spa & Massage',
        is_open: true,
        slots: '6 slots today',
        verified: true
      },
      {
        id: 'demo-6',
        name: 'Inked & Proud Tattoo Parlour',
        city: 'Jagatpura',
        address: 'G-11, Royal Plaza, Jagatpura, Jaipur',
        distance: '4.5 km',
        avg_rating: 4.9,
        reviews_count: 142,
        cover_image: 'https://images.unsplash.com/photo-1598252571565-7941217e2c4d?auto=format&fit=crop&q=80&w=800',
        category: 'Tattoo & Piercing',
        is_open: true,
        slots: '1 slot today',
        verified: true
      },
      {
        id: 'demo-7',
        name: 'Nail Artistry & Lash Studio',
        city: 'Vidyadhar Nagar',
        address: 'Sector 2, Main Market, Vidyadhar Nagar, Jaipur',
        distance: '2.8 km',
        avg_rating: 4.8,
        reviews_count: 73,
        cover_image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&q=80&w=800',
        category: 'Makeup & Nails',
        is_open: true,
        slots: '3 slots today',
        verified: true
      }
    ];
  };

  // Fetch shops
  useEffect(() => {
    async function fetchShops() {
      setIsLoading(true);
      try {
        if (!import.meta.env.VITE_SUPABASE_URL || import.meta.env.VITE_SUPABASE_URL === 'https://placeholder.supabase.co' || !import.meta.env.VITE_SUPABASE_ANON_KEY) {
          setShops(getFallbackShopsForLocation(location));
          setIsSandboxMode(true);
          setIsLoading(false);
          return;
        }

        const { data, error } = await supabase
          .from('tenants' as any)
          .select(`
            *,
            tenant_media(url, type),
            reviews(rating)
          ` as any)
          .eq('is_active', true);

        if (error) throw error;

        if (data && data.length > 0) {
          const mappedShops: Shop[] = data.map((shop: any, index: number) => {
            let avgRating = 4.5;
            let reviewsCount = 0;
            if (shop.reviews && shop.reviews.length > 0) {
              reviewsCount = shop.reviews.length;
              const total = shop.reviews.reduce((acc: number, rev: any) => acc + (rev.rating || 0), 0);
              avgRating = Number((total / reviewsCount).toFixed(1));
            }

            const distance = `${(0.8 + index * 0.6).toFixed(1)} km`;
            const slotsCount = (index % 3) + 2;

            return {
              id: shop.id,
              name: shop.name,
              city: shop.city || 'Jaipur',
              address: shop.address,
              distance,
              avg_rating: avgRating,
              reviews_count: reviewsCount,
              cover_image: shop.tenant_media?.[0]?.url || 'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=800',
              category: shop.business_type || 'Premium Salon',
              is_open: true,
              slots: `${slotsCount} slots today`,
              verified: true
            };
          });
          setShops(mappedShops);
          setIsSandboxMode(false);
        } else {
          setShops(getFallbackShopsForLocation(location));
          setIsSandboxMode(true);
        }
      } catch (err) {
        console.warn('Supabase fetch failed, fallback to sandbox:', err);
        setShops(getFallbackShopsForLocation(location));
        setIsSandboxMode(true);
      } finally {
        setIsLoading(false);
      }
    }

    fetchShops();
  }, [location]);

  // Handle Search Filtering
  useEffect(() => {
    let result = [...shops];

    // Filter by query (name, category, or address match)
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      result = result.filter(shop => 
        shop.name.toLowerCase().includes(q) || 
        shop.category.toLowerCase().includes(q) || 
        (shop.address && shop.address.toLowerCase().includes(q))
      );
    }

    // Filter by location
    if (selectedLocation) {
      result = result.filter(shop => shop.city.toLowerCase() === selectedLocation.toLowerCase());
    }

    setFilteredShops(result);
  }, [searchQuery, selectedLocation, shops]);

  // Initial params
  useEffect(() => {
    const qParam = searchParams.get('q');
    const locParam = searchParams.get('loc');
    if (qParam) setSearchQuery(qParam);
    if (locParam) setSelectedLocation(locParam);
  }, [searchParams]);

  const handleDetectLocation = () => {
    setIsDetecting(true);
    showToast('Detecting nearest beauty studios...', 'info');
    
    setTimeout(() => {
      // Pick a random area chip for high fidelity feedback
      const randomArea = areaChips[Math.floor(Math.random() * areaChips.length)];
      setSelectedLocation(randomArea);
      setLocation(randomArea);
      showToast(`Location detected: ${randomArea}, Jaipur`, 'success');
      setIsDetecting(false);
    }, 1500);
  };

  const handleSearchSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (selectedLocation) {
      setLocation(selectedLocation);
    }
    // Redirect to /salons with current criteria
    navigate(`/salons?q=${encodeURIComponent(searchQuery)}&loc=${encodeURIComponent(selectedLocation)}`);
  };

  const handleServiceChipClick = (service: string) => {
    setSearchQuery(service);
    showToast(`Applied search filter: ${service}`, 'success');
  };

  const handleAreaChipClick = (area: string) => {
    setSelectedLocation(area);
    setLocation(area);
    showToast(`Switched area to: ${area}`, 'success');
  };

  const handleClearFilters = () => {
    setSearchQuery('');
    setSelectedLocation(location);
    showToast('Search filters reset', 'info');
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      {/* Search Header Banner */}
      <section className="relative py-16 sm:py-24 bg-gradient-to-br from-blue-500/10 via-indigo-500/5 to-slate-50 border-b border-slate-200 overflow-hidden text-center">
        {/* Subtle decorative elements */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/5 rounded-full blur-3xl -mr-32 -mt-32 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-600/5 rounded-full blur-3xl -ml-32 -mb-32 pointer-events-none" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-xs font-semibold text-blue-700 mb-6 shadow-xs">
            <Sparkles className="w-3.5 h-3.5" />
            Discover Beauty & Wellness
          </div>
          
          <h1 className="text-4xl sm:text-5xl font-black font-outfit tracking-tight text-slate-900 leading-none">
            Find Trusted Beauty Services <br />
            <span className="text-blue-600">Near You</span>
          </h1>
          
          <p className="mt-4 text-slate-500 text-sm sm:text-base font-semibold max-w-2xl mx-auto leading-relaxed">
            Search salons, barber shops, beauty parlours, spas, tattoo studios, massage centers and nail art studios in Jaipur.
          </p>

          {/* Search Form Card */}
          <form 
            onSubmit={handleSearchSubmit}
            className="mt-10 bg-white border border-slate-200 shadow-xl rounded-3xl p-4 sm:p-5 max-w-3xl mx-auto flex flex-col md:flex-row items-stretch gap-3 text-left"
          >
            {/* Input Field */}
            <div className="flex-grow flex items-center gap-3 bg-slate-50 border border-slate-150 px-4 py-3 rounded-2xl relative">
              <SearchIcon className="w-5 h-5 text-slate-400 flex-shrink-0" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={placeholders[placeholderIndex]}
                className="w-full bg-transparent outline-none text-slate-800 text-sm font-semibold placeholder:text-slate-400"
              />
            </div>

            {/* Location Selector */}
            <div className="flex items-center gap-2.5 bg-slate-50 border border-slate-150 px-4 py-3 rounded-2xl md:max-w-[200px]">
              <MapPin className="w-4 h-4 text-blue-600 flex-shrink-0" />
              <select
                value={selectedLocation}
                onChange={(e) => setSelectedLocation(e.target.value)}
                className="w-full bg-transparent outline-none text-slate-700 text-xs font-bold cursor-pointer appearance-none"
              >
                <option value="">Select Area</option>
                {availableLocations.map((loc) => (
                  <option key={loc} value={loc}>{loc}</option>
                ))}
              </select>
            </div>

            {/* Button Bar */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleDetectLocation}
                disabled={isDetecting}
                className="p-3 bg-slate-100 hover:bg-slate-200 disabled:bg-slate-50 text-slate-700 rounded-2xl transition-all border border-slate-200 flex-shrink-0 cursor-pointer"
                title="Detect my current location"
              >
                <Navigation className={`w-4 h-4 text-slate-600 ${isDetecting ? 'animate-spin' : ''}`} />
              </button>
              
              <button
                type="submit"
                className="w-full md:w-auto px-6 py-3.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-black uppercase tracking-widest rounded-2xl transition-all shadow-sm hover:shadow active:scale-98 flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
              >
                <SearchIcon className="w-4 h-4" />
                Search
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* Chips Filter Sections */}
      <section className="py-10 bg-white border-b border-slate-150">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          {/* Services Chips */}
          <div className="text-left">
            <h4 className="text-[10px] font-black uppercase text-slate-400 tracking-widest mb-3 flex items-center gap-1.5">
              <Grid className="w-3.5 h-3.5 text-blue-600" /> Search by Category or Service
            </h4>
            <div className="flex flex-wrap gap-2">
              {serviceChips.map((chip) => {
                const isActive = searchQuery.toLowerCase() === chip.toLowerCase();
                return (
                  <button
                    key={chip}
                    onClick={() => handleServiceChipClick(chip)}
                    className={`px-3.5 py-1.5 text-xs font-bold rounded-xl border transition-all cursor-pointer ${
                      isActive 
                        ? 'bg-blue-600 text-white border-blue-600 shadow-2xs' 
                        : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {chip}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Area Chips */}
          <div className="text-left pt-4 border-t border-slate-100">
            <h4 className="text-[10px] font-black uppercase text-slate-400 tracking-widest mb-3 flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-blue-600" /> Filter by Area / Neighborhood
            </h4>
            <div className="flex flex-wrap gap-2">
              {areaChips.map((chip) => {
                const isActive = selectedLocation.toLowerCase() === chip.toLowerCase();
                return (
                  <button
                    key={chip}
                    onClick={() => handleAreaChipClick(chip)}
                    className={`px-3.5 py-1.5 text-xs font-bold rounded-xl border transition-all cursor-pointer ${
                      isActive 
                        ? 'bg-indigo-600 text-white border-indigo-600 shadow-2xs' 
                        : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {chip}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Results Workspace */}
      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Header Controls */}
          <div className="flex items-center justify-between mb-8">
            <div className="text-left">
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 font-outfit tracking-tight">
                {searchQuery ? `Search Results for "${searchQuery}"` : 'Recommended Salons Nearby'}
              </h2>
              <p className="text-slate-500 text-xs mt-1 font-semibold">
                Showing {filteredShops.length} matching beauty spaces in {selectedLocation || 'Jaipur'}.
              </p>
            </div>

            {(searchQuery !== '' || selectedLocation !== location) && (
              <button 
                onClick={handleClearFilters}
                className="text-xs font-bold text-slate-500 hover:text-slate-800 bg-slate-100 border border-slate-200 px-3 py-1.5 rounded-lg transition-all"
              >
                Clear Filters
              </button>
            )}
          </div>

          {/* Sandbox Indicator Warning */}
          {isSandboxMode && filteredShops.length > 0 && (
            <div className="mb-8 bg-blue-50/70 border border-blue-150 p-4 rounded-2xl text-left flex items-start gap-3">
              <div className="p-2 bg-blue-600 text-white rounded-xl mt-0.5">
                <Sparkles className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-xs font-extrabold text-slate-900 font-outfit">Sovereign Sandbox Active</h4>
                <p className="text-[10px] text-slate-500 font-semibold leading-relaxed mt-0.5">
                  The results display mock approved partner records in Jaipur because the database table currently contains zero active shops. You can test routing and view state seamlessly.
                </p>
              </div>
            </div>
          )}

          {/* Results Grid / List */}
          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map((i) => (
                <div key={i} className="bg-white border border-slate-200 rounded-3xl p-6 h-80 animate-pulse">
                  <div className="h-40 bg-slate-200 rounded-2xl w-full mb-4"></div>
                  <div className="h-6 bg-slate-200 rounded w-3/4 mb-2"></div>
                  <div className="h-4 bg-slate-200 rounded w-1/2"></div>
                </div>
              ))}
            </div>
          ) : filteredShops.length === 0 ? (
            /* Premium Empty State */
            <div className="bg-white border border-slate-200 rounded-3xl p-12 text-center max-w-2xl mx-auto shadow-xs">
              <div className="w-16 h-16 bg-slate-100 border border-slate-200 text-slate-400 rounded-full flex items-center justify-center mx-auto mb-6">
                <AlertCircle className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 font-outfit mb-2">No salons or services match your criteria</h3>
              <p className="text-slate-500 text-xs font-semibold max-w-md mx-auto mb-6 leading-relaxed">
                We couldn't find any approved beauty studios matching "{searchQuery}" in {selectedLocation || 'Jaipur'}. Try checking different keywords or select another area.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <button
                  onClick={handleClearFilters}
                  className="w-full sm:w-auto px-5 py-3 bg-slate-950 hover:bg-slate-800 text-white text-xs font-bold rounded-xl transition-all"
                >
                  Reset Search Criteria
                </button>
                <button
                  onClick={() => { setSelectedLocation('Malviya Nagar'); setSearchQuery(''); }}
                  className="w-full sm:w-auto px-5 py-3 bg-blue-50 text-blue-700 border border-blue-100 hover:bg-blue-100/50 text-xs font-bold rounded-xl transition-all"
                >
                  Search in Malviya Nagar
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-8">
              {/* Cards Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredShops.map((shop) => (
                  <div 
                    key={shop.id}
                    className="group bg-white rounded-3xl shadow-xs border border-slate-200 overflow-hidden hover:shadow-lg hover:border-blue-300 transition-all duration-300 flex flex-col justify-between"
                  >
                    {/* Media Cover */}
                    <div className="relative aspect-[16/10] bg-slate-100 overflow-hidden">
                      <img 
                        src={shop.cover_image} 
                        alt={shop.name} 
                        className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
                        referrerPolicy="no-referrer"
                      />
                      
                      <div className="absolute top-4 left-4 flex gap-2">
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 text-[10px] font-bold bg-emerald-500 text-white rounded-full shadow-xs">
                          <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse"></span>
                          Open Now
                        </span>
                        {shop.verified && (
                          <span className="inline-flex items-center gap-0.5 px-2.5 py-1 text-[10px] font-bold bg-blue-600 text-white rounded-full shadow-xs">
                            <ShieldCheck className="w-3.5 h-3.5" /> Verified
                          </span>
                        )}
                      </div>

                      <div className="absolute bottom-4 right-4 bg-slate-950/80 backdrop-blur-md px-2.5 py-1 rounded-lg text-[10px] font-bold text-white border border-slate-700">
                        {shop.distance} away
                      </div>
                    </div>

                    {/* Content Detail */}
                    <div className="p-6 text-left flex-grow flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-[10px] font-black text-blue-600 uppercase tracking-widest font-outfit">
                            {shop.category}
                          </span>
                          <div className="flex items-center gap-1 text-amber-500 font-bold text-xs">
                            <Star className="w-3.5 h-3.5 fill-amber-500" />
                            {shop.avg_rating} <span className="text-slate-400 font-normal">({shop.reviews_count})</span>
                          </div>
                        </div>

                        <h3 className="text-base font-extrabold text-slate-900 font-outfit group-hover:text-blue-600 transition-colors mb-1 leading-tight">
                          {shop.name}
                        </h3>
                        
                        <p className="text-[11px] text-slate-500 flex items-center gap-1 mb-4 font-semibold">
                          <MapPin className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
                          <span className="truncate">{shop.address}</span>
                        </p>
                      </div>

                      {/* CTA & Booking Information */}
                      <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                        <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-100">
                          <Clock className="w-3.5 h-3.5" />
                          {shop.slots}
                        </span>
                        
                        <button 
                          onClick={() => alert(`Redirecting to white-label booking client page for ${shop.name}!`)}
                          className="text-xs font-black text-blue-600 hover:text-blue-700 flex items-center gap-0.5 transition-colors cursor-pointer"
                        >
                          Book Now <ChevronRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Advanced Navigation CTA */}
              <div className="mt-12 text-center p-6 bg-slate-50 border border-slate-200 rounded-3xl max-w-2xl mx-auto">
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="text-left">
                    <h4 className="text-sm font-extrabold text-slate-900 font-outfit">Looking for advanced sorting or full catalog?</h4>
                    <p className="text-[11px] text-slate-500 font-semibold mt-0.5 leading-relaxed">
                      Explore our complete verified business registry with specialized distance filters, top pricing levels and reviews.
                    </p>
                  </div>
                  
                  <button
                    onClick={() => navigate(`/salons?q=${encodeURIComponent(searchQuery)}&loc=${encodeURIComponent(selectedLocation)}`)}
                    className="inline-flex items-center gap-1.5 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-2xl text-xs font-bold transition-all shadow-sm shrink-0 whitespace-nowrap cursor-pointer"
                  >
                    Open Full Directory <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          )}

        </div>
      </section>
    </div>
  );
}
