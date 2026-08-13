import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Ticket, 
  Sparkles, 
  Clock, 
  Calendar, 
  Gift, 
  Users, 
  Store, 
  ChevronRight, 
  Info,
  Lock,
  ArrowRight
} from 'lucide-react';
import { supabase } from '../lib/supabase';

interface OfferCard {
  id: string;
  title: string;
  category: string;
  businessName: string;
  validityText: string;
  badge: 'Limited' | 'Festival' | 'Member';
  type: 'Flash' | 'Festival' | 'Membership' | 'Referral' | 'First Booking' | 'Partner Salon';
  description: string;
}

// 6 default premium types specified in instructions
const mockOfferTemplates: OfferCard[] = [
  {
    id: 'off-1',
    title: 'Flash Rush Special',
    category: 'Haircuts & Styling',
    businessName: 'Flash Offers',
    validityText: 'Validity: Active during off-peak hours',
    badge: 'Limited',
    type: 'Flash',
    description: 'Special off-peak privileges from premium salons.'
  },
  {
    id: 'off-2',
    title: 'Festive Season Glow',
    category: 'Facials & Skincare',
    businessName: 'Festival Deals',
    validityText: 'Validity: Valid during festive weeks',
    badge: 'Festival',
    type: 'Festival',
    description: 'Curated wellness packages to light up your celebrations.'
  },
  {
    id: 'off-3',
    title: 'Elite Club Privilege',
    category: 'All Premium Services',
    businessName: 'Membership Offers',
    validityText: 'Validity: Exclusive to active members',
    badge: 'Member',
    type: 'Membership',
    description: 'Tiered loyalty rewards and exclusive priority booking privileges.'
  },
  {
    id: 'off-4',
    title: 'Invite Friends Reward',
    category: 'Nexora Network',
    businessName: 'Referral Offers',
    validityText: 'Validity: Active after friend\'s first visit',
    badge: 'Member',
    type: 'Referral',
    description: 'Share the luxury. Both you and your friend unlock network benefits.'
  },
  {
    id: 'off-5',
    title: 'First Appointment Welcome',
    category: 'Any Salon or Spa',
    businessName: 'First Booking Offers',
    validityText: 'Validity: For new registered profiles',
    badge: 'Limited',
    type: 'First Booking',
    description: 'Welcome privilege on your very first appointment with verified partners.'
  },
  {
    id: 'off-6',
    title: 'Brand Showcase Privilege',
    category: 'Co-sponsored Services',
    businessName: 'Partner Salon Offers',
    validityText: 'Validity: At verified distributor salons',
    badge: 'Limited',
    type: 'Partner Salon',
    description: 'Privileges on premium styling treatments using partnered brands.'
  }
];

export default function OffersAndDiscounts() {
  const [realOffers, setRealOffers] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    async function fetchOffers() {
      try {
        if (!import.meta.env.VITE_SUPABASE_URL || import.meta.env.VITE_SUPABASE_URL === 'https://placeholder.supabase.co' || !import.meta.env.VITE_SUPABASE_ANON_KEY) {
          setIsLoading(false);
          return;
        }

        // Attempting to query an offers table in Supabase
        const { data, error } = await supabase
          .from('offers' as any)
          .select('*')
          .eq('status', 'active');

        if (!error && data && data.length > 0) {
          setRealOffers(data);
        }
      } catch (err) {
        console.warn('Real offers table is missing or not configured. Falling back to coming soon state.', err);
      } finally {
        setIsLoading(false);
      }
    }

    fetchOffers();
  }, []);

  const handleViewOffer = (offerTitle: string) => {
    setToastMessage(`"${offerTitle}" will be active when verified businesses post them!`);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const hasRealOffers = realOffers.length > 0;

  return (
    <section className="py-16 sm:py-24 bg-slate-50 border-b border-slate-200 relative overflow-hidden" id="exclusive-offers">
      {/* Toast Alert */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div 
            initial={{ opacity: 0, y: 50, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: 50, x: '-50%' }}
            className="fixed bottom-6 left-1/2 z-[100] bg-slate-900 text-white px-6 py-3 rounded-xl shadow-2xl font-medium text-sm flex items-center gap-2"
          >
            <Sparkles className="w-4 h-4 text-blue-400 animate-pulse" />
            {toastMessage}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="mb-12 text-center sm:text-left">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-xs font-semibold text-blue-700 mb-4 shadow-sm">
            <Ticket className="w-3.5 h-3.5" />
            Exclusive Deals
          </div>
          <h2 className="text-3xl font-extrabold text-slate-900 font-outfit tracking-tight sm:text-4xl">
            Exclusive Offers & Beauty Deals
          </h2>
          <p className="mt-2 text-slate-600 text-lg max-w-2xl">
            Find special offers from verified beauty businesses.
          </p>
        </div>

        {/* Real Offers vs. Coming Soon State */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm animate-pulse h-56">
                <div className="h-6 bg-slate-200 rounded w-1/4 mb-4"></div>
                <div className="h-8 bg-slate-200 rounded w-3/4 mb-3"></div>
                <div className="h-4 bg-slate-200 rounded w-1/2 mb-6"></div>
                <div className="h-10 bg-slate-100 rounded-xl w-full mt-auto"></div>
              </div>
            ))}
          </div>
        ) : hasRealOffers ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {realOffers.map((offer) => (
              <div 
                key={offer.id}
                className="group flex flex-col justify-between p-6 bg-white rounded-3xl shadow-sm border border-slate-200 hover:shadow-xl hover:border-blue-300 transition-all duration-300 relative overflow-hidden"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-bold text-slate-500 uppercase tracking-wide">{offer.business_name}</span>
                    <span className="px-2.5 py-1 text-[10px] font-bold bg-blue-50 text-blue-700 rounded-full border border-blue-100">
                      {offer.badge || 'Limited'}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2 font-outfit group-hover:text-blue-700 transition-colors">
                    {offer.title}
                  </h3>
                  <p className="text-sm text-slate-500 mb-4">{offer.description}</p>
                </div>
                <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-400 flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    {offer.validity_text || 'Valid soon'}
                  </span>
                  <button 
                    onClick={() => handleViewOffer(offer.title)}
                    className="text-sm font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1 transition-colors"
                  >
                    View Offer <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-8">
            {/* Elegant Banner Stating "Verified offers will appear here soon." */}
            <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-full blur-2xl -z-10 opacity-60"></div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-blue-100 flex items-center justify-center text-blue-600 shadow-sm flex-shrink-0">
                  <Info className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900 font-outfit">Verified offers will appear here soon.</h3>
                  <p className="text-sm text-slate-500">We are onboarding premium local partners. Verified, live discounts without fake pricing claims will list here shortly.</p>
                </div>
              </div>
              <div className="flex-shrink-0 w-full md:w-auto">
                <a 
                  href="#how-it-works"
                  className="w-full md:w-auto inline-flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 text-white px-5 py-3 rounded-2xl text-sm font-semibold transition-all shadow-sm"
                >
                  Learn About Rewards <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Premium Preview of Supported Card Types */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 opacity-75">
              {mockOfferTemplates.map((offer) => {
                const isFlash = offer.type === 'Flash';
                const isFestival = offer.type === 'Festival';
                const isMember = offer.type === 'Membership';
                
                return (
                  <div 
                    key={offer.id}
                    className="flex flex-col justify-between p-6 bg-white rounded-3xl shadow-sm border border-slate-200/80 hover:border-slate-300 transition-all duration-300 relative overflow-hidden"
                  >
                    {/* Top Corner Lock Overlay */}
                    <div className="absolute top-0 right-0 w-12 h-12 flex items-center justify-center text-slate-300 bg-slate-50 border-b border-l border-slate-100 rounded-bl-2xl">
                      <Lock className="w-3.5 h-3.5" />
                    </div>

                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider bg-slate-100 px-2 py-0.5 rounded-md">
                          {offer.businessName}
                        </span>
                        <span className={`px-2.5 py-1 text-[10px] font-bold rounded-full border ${
                          offer.badge === 'Festival' 
                            ? 'bg-purple-50 text-purple-700 border-purple-100'
                            : offer.badge === 'Member'
                            ? 'bg-amber-50 text-amber-700 border-amber-100'
                            : 'bg-blue-50 text-blue-700 border-blue-100'
                        }`}>
                          {offer.badge}
                        </span>
                      </div>

                      <h3 className="text-base font-bold text-slate-800 mb-2 font-outfit">
                        {offer.title}
                      </h3>
                      <p className="text-xs text-slate-500 mb-4 leading-relaxed">
                        {offer.description}
                      </p>
                    </div>

                    <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between">
                      <span className="text-[11px] font-medium text-slate-400 flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-slate-300" />
                        {offer.validityText}
                      </span>
                      <button 
                        onClick={() => handleViewOffer(offer.title)}
                        className="text-xs font-bold text-slate-400 hover:text-blue-600 flex items-center gap-1 transition-colors"
                      >
                        View Offer <ChevronRight className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
