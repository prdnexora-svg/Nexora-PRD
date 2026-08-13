import { useState } from 'react';
import { 
  Star, 
  Quote, 
  CheckCircle, 
  ArrowRight, 
  Sparkles, 
  MessageCircle, 
  HelpCircle,
  Scissors,
  Users,
  Image as ImageIcon
} from 'lucide-react';

interface Testimonial {
  id: string;
  author: string;
  role: 'Customer' | 'Salon Owner';
  outletName?: string;
  rating?: number;
  text: string;
  avatarPlaceholder: string;
}

const reviews: Testimonial[] = [
  {
    id: 't-1',
    author: 'Preeti Sharma',
    role: 'Customer',
    rating: 5,
    text: 'Nexora is an absolute game changer in Jaipur. Being able to compare haircuts and glow facials prices dynamically before heading out saved me time. The no-wait guarantee actually works!',
    avatarPlaceholder: 'PS'
  },
  {
    id: 't-2',
    author: 'Vikram Rathore',
    role: 'Salon Owner',
    outletName: 'Vogue Craft Salon',
    text: 'As a beauty business owner, creating a free white-label website on Nexora took just 5 minutes. We are getting bookings effortlessly, and my regular clients love the 15% QR reward benefits.',
    avatarPlaceholder: 'VR'
  },
  {
    id: 't-3',
    author: 'Anjali Gupta',
    role: 'Customer',
    rating: 5,
    text: 'I booked a bridal makeover package from C-Scheme. The price comparison was fully transparent with no hidden charges, and the reviews were real and verified. Brilliant service!',
    avatarPlaceholder: 'AG'
  },
  {
    id: 't-4',
    author: 'Rajesh Sen',
    role: 'Salon Owner',
    outletName: 'The Hair Lab Studio',
    text: 'Transitioning our ledger over to Nexora has protected us from fake reviews and automated bot bookings. Transparent, reliable, and 100% free with no monthly subscription charges.',
    avatarPlaceholder: 'RS'
  }
];

export default function ReviewsTestimonials() {
  const [activeFilter, setActiveFilter] = useState<'all' | 'customer' | 'owner'>('all');

  const filteredReviews = reviews.filter(item => {
    if (activeFilter === 'customer') return item.role === 'Customer';
    if (activeFilter === 'owner') return item.role === 'Salon Owner';
    return true;
  });

  return (
    <section className="py-16 sm:py-24 bg-white border-b border-slate-200" id="reviews-testimonials">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="text-center sm:text-left">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-xs font-semibold text-blue-700 mb-4 shadow-sm">
              <MessageCircle className="w-3.5 h-3.5" />
              Real Verified Experiences
            </div>
            <h2 className="text-3xl sm:text-5xl font-black text-slate-900 font-outfit tracking-tight leading-none">
              Trusted by Customers & Salons
            </h2>
            <p className="mt-4 text-slate-600 text-lg max-w-2xl">
              Real feedback from verified beauty clients and partner store operators across Jaipur.
            </p>
          </div>

          {/* Filters controls */}
          <div className="flex bg-slate-100 p-1 rounded-xl items-center border border-slate-200 self-center sm:self-start">
            <button
              onClick={() => setActiveFilter('all')}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                activeFilter === 'all' 
                  ? 'bg-white text-slate-900 shadow-sm' 
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              All Feedback
            </button>
            <button
              onClick={() => setActiveFilter('customer')}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                activeFilter === 'customer' 
                  ? 'bg-white text-slate-900 shadow-sm' 
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Customers
            </button>
            <button
              onClick={() => setActiveFilter('owner')}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                activeFilter === 'owner' 
                  ? 'bg-white text-slate-900 shadow-sm' 
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Shop Owners
            </button>
          </div>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Testimonial Cards List (Left/Center col) */}
          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredReviews.map((item) => (
              <div 
                key={item.id}
                className="bg-slate-50 border border-slate-200 hover:border-slate-300 rounded-3xl p-6 shadow-xs flex flex-col justify-between transition-all group relative overflow-hidden"
              >
                {/* Decorative Quote Icon on background */}
                <Quote className="absolute top-4 right-4 w-12 h-12 text-slate-200/50 -z-0" />

                <div className="relative z-10">
                  {/* Rating Stars if customer */}
                  {item.role === 'Customer' ? (
                    <div className="flex gap-1 mb-4 text-amber-500">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star key={s} className="w-4 h-4 fill-current" />
                      ))}
                    </div>
                  ) : (
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-1 text-[10px] font-bold bg-blue-50 text-blue-700 border border-blue-100 rounded-md mb-4 uppercase">
                      <Scissors className="w-3 h-3" />
                      {item.outletName || 'Partner Merchant'}
                    </div>
                  )}

                  <p className="text-xs sm:text-sm text-slate-600 font-medium leading-relaxed mb-6 italic">
                    "{item.text}"
                  </p>
                </div>

                {/* Author profile row */}
                <div className="flex items-center gap-3 pt-4 border-t border-slate-200/50 mt-auto relative z-10">
                  <div className="w-10 h-10 rounded-full bg-slate-900 text-white flex items-center justify-center font-black font-outfit text-xs">
                    {item.avatarPlaceholder}
                  </div>
                  <div>
                    <h4 className="font-extrabold text-sm text-slate-900 font-outfit">
                      {item.author}
                    </h4>
                    <span className="text-[10px] font-bold text-slate-400 block uppercase">
                      Verified {item.role}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Right Column: High-fidelity Before/After & Verified Reviews Placeholder */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Before / After Showcase Layout */}
            <div className="bg-slate-50 border border-slate-200 rounded-3xl p-6 shadow-xs space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-xs font-black font-outfit text-slate-900 flex items-center gap-1.5">
                  <ImageIcon className="w-4 h-4 text-blue-600" />
                  Styling Gallery
                </span>
                <span className="text-[9px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-100 px-2 py-0.5 rounded-full uppercase">
                  Before/After
                </span>
              </div>

              {/* Grid showcasing beautiful premium Unsplash hair styling placeholders */}
              <div className="grid grid-cols-2 gap-3">
                <div className="relative rounded-2xl overflow-hidden aspect-square bg-slate-100 group/img">
                  <img 
                    src="https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80&w=400" 
                    alt="Hair service preparation" 
                    className="w-full h-full object-cover group-hover/img:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-slate-900/40 flex items-end p-2.5">
                    <span className="text-[10px] font-black text-white uppercase tracking-wider bg-slate-950/80 px-2 py-0.5 rounded">Before</span>
                  </div>
                </div>

                <div className="relative rounded-2xl overflow-hidden aspect-square bg-slate-100 group/img">
                  <img 
                    src="https://images.unsplash.com/photo-1605497746444-ac9dbd3974a7?auto=format&fit=crop&q=80&w=400" 
                    alt="Hair service finished" 
                    className="w-full h-full object-cover group-hover/img:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-slate-900/40 flex items-end p-2.5">
                    <span className="text-[10px] font-black text-white uppercase tracking-wider bg-blue-600 px-2 py-0.5 rounded">After Visit</span>
                  </div>
                </div>
              </div>

              <p className="text-[10px] text-slate-400 font-semibold text-center leading-normal">
                Image logs uploaded securely by clients to verify receipt-based reviews in Malviya Nagar.
              </p>
            </div>

            {/* Verified Trust Seal Placeholder */}
            <div className="bg-gradient-to-br from-blue-50/50 via-white to-blue-50/20 border border-blue-100 rounded-3xl p-6 text-center space-y-4">
              <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto shadow-sm">
                <CheckCircle className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-extrabold text-sm text-slate-900 font-outfit">Sovereign Reputation Audits</h4>
                <p className="text-[11px] text-slate-500 mt-1 leading-normal font-medium">
                  We verify every single review using physical coordinates, secure ledger bookings, and credit card checkouts. 0% artificial inflation guaranteed.
                </p>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
