import { useState, useRef, useEffect } from 'react';
import { ShieldCheck, ChevronLeft, ChevronRight, ExternalLink, Sparkles } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';

// If backend is missing, we show these premium "Coming Soon" cards
const comingSoonCards = [
  {
    id: 'cs-1',
    name: 'Premium Hair Care',
    description: 'We are partnering with top-tier hair care brands to bring you exclusive products and professional tools.',
    logoUrl: 'https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&q=80&w=200&h=200',
    bannerUrl: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80&w=800&h=400',
    isComingSoon: true
  },
  {
    id: 'cs-2',
    name: 'Luxury Skincare',
    description: 'Discover dermatologically tested, professional-grade skincare partners joining Nexora soon.',
    logoUrl: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&q=80&w=200&h=200',
    bannerUrl: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&q=80&w=800&h=400',
    isComingSoon: true
  },
  {
    id: 'cs-3',
    name: 'Professional Styling',
    description: 'Industry-leading styling tools and equipment brands are coming to the Nexora ecosystem.',
    logoUrl: 'https://images.unsplash.com/photo-1599305090598-fe179d501227?auto=format&fit=crop&q=80&w=200&h=200',
    bannerUrl: 'https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?auto=format&fit=crop&q=80&w=800&h=400',
    isComingSoon: true
  },
  {
    id: 'cs-4',
    name: 'Spa & Wellness',
    description: 'Elevate your wellness experience with our upcoming premium spa and essential oils partners.',
    logoUrl: 'https://images.unsplash.com/photo-1512496015851-a1c814b72648?auto=format&fit=crop&q=80&w=200&h=200',
    bannerUrl: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=800&h=400',
    isComingSoon: true
  }
];

export default function SponsoredBrands() {
  const [brands, setBrands] = useState<any[]>(comingSoonCards);
  const [isLoading, setIsLoading] = useState(true);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const { showToast } = useAuth();
  
  useEffect(() => {
    async function fetchBrands() {
      try {
        if (!import.meta.env.VITE_SUPABASE_URL || import.meta.env.VITE_SUPABASE_URL === 'https://placeholder.supabase.co' || !import.meta.env.VITE_SUPABASE_ANON_KEY) {
          setBrands(comingSoonCards);
          setIsLoading(false);
          return;
        }

        const { data, error } = await supabase
          .from('sponsored_brands')
          .select('*')
          .eq('status', 'active')
          .order('display_order', { ascending: true });

        if (error || !data || data.length === 0) {
          setBrands(comingSoonCards);
        } else {
          setBrands(data);
        }
      } catch (err) {
        console.warn('Error fetching brands:', err);
        setBrands(comingSoonCards);
      } finally {
        setIsLoading(false);
      }
    }

    fetchBrands();
  }, []);

  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: -300, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: 300, behavior: 'smooth' });
    }
  };

  return (
    <section className="py-16 sm:py-24 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h2 className="text-3xl font-extrabold text-slate-900 font-outfit tracking-tight">Trusted Beauty Industry Partners</h2>
            <p className="mt-2 text-slate-600 text-lg max-w-2xl">Discover leading beauty and personal care brands trusted by salons, spas and beauty professionals.</p>
          </div>
          <div className="hidden lg:flex items-center gap-2">
            <button 
              onClick={scrollLeft}
              className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-slate-50 hover:text-blue-600 transition-colors shadow-sm"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button 
              onClick={scrollRight}
              className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-slate-50 hover:text-blue-600 transition-colors shadow-sm"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Carousel Container */}
        <div className="-mx-4 sm:mx-0">
          <div 
            ref={scrollContainerRef}
            className="flex overflow-x-auto snap-x snap-mandatory scrollbar-hide pb-8 px-4 sm:px-0 gap-4 sm:gap-6"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {isLoading ? (
               // Skeleton loaders
               [1, 2, 3, 4].map((i) => (
                 <div key={i} className="snap-start flex-none w-[85vw] sm:w-[320px] lg:w-[calc(25%-18px)] group bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-sm min-h-[360px] animate-pulse">
                   <div className="h-32 sm:h-40 bg-slate-200 w-full"></div>
                   <div className="p-5 sm:p-6 pt-0 relative flex-grow flex flex-col">
                     <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-slate-300 border-4 border-white -mt-8 sm:-mt-10 mb-4"></div>
                     <div className="h-6 bg-slate-200 rounded w-3/4 mb-3"></div>
                     <div className="h-4 bg-slate-200 rounded w-full mb-2"></div>
                     <div className="h-4 bg-slate-200 rounded w-5/6 mb-6"></div>
                     <div className="h-10 bg-slate-100 rounded-xl w-full mt-auto"></div>
                   </div>
                 </div>
               ))
            ) : brands.map((brand, i) => (
              <div 
                key={brand.id || i} 
                className="snap-start flex-none w-[85vw] sm:w-[320px] lg:w-[calc(25%-18px)] group bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 relative flex flex-col"
              >
                {/* Sponsored Badge */}
                <div className="absolute top-4 right-4 z-10 bg-white/95 backdrop-blur-md px-2.5 py-1 rounded-full text-[10px] font-bold text-slate-500 uppercase tracking-wider shadow-sm flex items-center gap-1 border border-slate-100">
                  {brand.isComingSoon ? <Sparkles className="w-3 h-3 text-purple-500" /> : <ShieldCheck className="w-3 h-3 text-blue-500" />}
                  {brand.isComingSoon ? 'Coming Soon' : 'Sponsored'}
                </div>

                {/* Banner Image */}
                <div className="h-32 sm:h-40 w-full overflow-hidden bg-slate-100 relative">
                  <div className="absolute inset-0 bg-slate-900/10 z-0 group-hover:bg-transparent transition-colors"></div>
                  <img 
                    src={brand.bannerUrl || brand.banner_url} 
                    alt={`${brand.name} banner`} 
                    className={`w-full h-full object-cover transition-transform duration-700 ${brand.isComingSoon ? 'grayscale-[30%] opacity-80' : 'group-hover:scale-105'}`}
                  />
                  {brand.isComingSoon && (
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent flex items-end p-4">
                       <span className="text-white text-sm font-semibold flex items-center gap-1.5"><Sparkles className="w-4 h-4 text-purple-300" /> Premium Partner</span>
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-5 sm:p-6 pt-0 relative flex-grow flex flex-col">
                  {/* Logo overlapping banner */}
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-white p-1 shadow-md border border-slate-100 -mt-8 sm:-mt-10 mb-4 relative z-10">
                    <div className="w-full h-full bg-slate-50 rounded-xl overflow-hidden flex items-center justify-center">
                      <img src={brand.logoUrl || brand.logo_url} alt={brand.name} className={`w-full h-full object-cover ${brand.isComingSoon ? 'opacity-80' : ''}`} />
                    </div>
                  </div>

                  <h3 className={`font-bold text-lg mb-2 font-outfit ${brand.isComingSoon ? 'text-slate-700' : 'text-slate-900'}`}>{brand.name}</h3>
                  <p className="text-sm text-slate-500 line-clamp-3 mb-6 flex-grow">{brand.description}</p>
                  
                  <button 
                    disabled={brand.isComingSoon}
                    onClick={() => showToast(`Catalog for brand "${brand.name}" will be connected in the Distributor & Brand Portal flow.`, 'info')}
                    className={`w-full py-2.5 px-4 rounded-xl text-sm font-semibold transition-colors flex items-center justify-center gap-2 mt-auto border cursor-pointer
                      ${brand.isComingSoon 
                        ? 'bg-slate-50 text-slate-400 border-slate-100 cursor-not-allowed' 
                        : 'bg-slate-50 hover:bg-blue-50 text-slate-700 hover:text-blue-700 border-slate-200 hover:border-blue-200'
                      }`}
                  >
                    {brand.isComingSoon ? 'Launching Soon' : 'Explore Brand'} {!brand.isComingSoon && <ExternalLink className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
