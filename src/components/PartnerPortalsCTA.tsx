import { useState } from 'react';
import { 
  Store, 
  Globe, 
  Calendar, 
  Users, 
  Layers, 
  Star, 
  CheckCircle, 
  ArrowRight, 
  Sparkles, 
  Coins, 
  ShieldCheck, 
  Briefcase, 
  TrendingUp, 
  Building, 
  ShoppingBag, 
  MapPin,
  Flame
} from 'lucide-react';

export default function PartnerPortalsCTA() {
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showNotification = (message: string) => {
    setToastMessage(message);
    setTimeout(() => setToastMessage(null), 3500);
  };

  return (
    <div className="space-y-0">
      {/* Toast Alert */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-[100] bg-slate-900 text-white px-6 py-3 rounded-xl shadow-2xl font-medium text-sm flex items-center gap-2 animate-bounce">
          <Sparkles className="w-4 h-4 text-blue-400" />
          {toastMessage}
        </div>
      )}

      {/* SECTION 16 — SHOP OWNER CTA */}
      <section className="py-16 sm:py-24 bg-white border-b border-slate-200" id="shop-owner-cta">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-slate-50 border border-slate-200 rounded-[32px] p-8 sm:p-12 lg:p-16 relative overflow-hidden flex flex-col lg:flex-row items-center gap-12">
            <div className="absolute top-0 right-0 w-80 h-80 bg-blue-50 rounded-full blur-3xl -z-10 opacity-70"></div>
            
            {/* Left Column: Copy & Details */}
            <div className="w-full lg:w-1/2 space-y-6">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-xs font-semibold text-blue-700 shadow-xs">
                <Store className="w-3.5 h-3.5" />
                For Beauty Business Owners
              </div>
              
              <h2 className="text-3xl sm:text-5xl font-black text-slate-900 font-outfit tracking-tight leading-none">
                100% Free Apne Naam Ki Website
              </h2>
              
              <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
                Nexora SalonOS helps salons, beauty parlours, spas, tattoo studios, massage centers and nail art studios create digital presence, get bookings and grow customers. No hidden monthly fees.
              </p>

              {/* Bullet Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                {[
                  { title: 'Free white-label website', desc: 'Custom domain and branding' },
                  { title: 'Online booking calendar', desc: 'Secure live slots automatically' },
                  { title: 'Customer management', desc: 'Verified customer logs' },
                  { title: 'Service catalog listing', desc: 'Dynamic price comparison list' },
                  { title: 'Authentic reviews', desc: 'Filter bots via secure ledger' },
                  { title: 'Growth marketing tools', desc: 'Premium banners & visibility' },
                  { title: 'QR ecosystem', desc: 'Direct secure payout checkouts', badge: 'Coming Soon' }
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2.5">
                    <div className="w-5 h-5 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 mt-0.5 flex-shrink-0 shadow-xs">
                      <CheckCircle className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <span className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                        {item.title}
                        {item.badge && (
                          <span className="px-1.5 py-0.5 text-[8px] bg-slate-200 text-slate-700 rounded-md uppercase font-black tracking-wider">
                            {item.badge}
                          </span>
                        )}
                      </span>
                      <p className="text-[10px] text-slate-500 font-semibold mt-0.5">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Action */}
              <div className="pt-6 flex flex-col sm:flex-row gap-4">
                <button 
                  onClick={() => showNotification("Redirecting to SalonOS Owner Onboarding...")}
                  className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-black text-xs uppercase tracking-wider px-6 py-4 rounded-2xl shadow-sm transition-all hover:shadow-lg hover:scale-[1.01]"
                >
                  For Shop Owners <ArrowRight className="w-4 h-4" />
                </button>
                <div className="flex items-center gap-2 text-slate-500 font-semibold text-xs py-2">
                  <span className="w-2 h-2 bg-emerald-500 rounded-full animate-ping"></span>
                  Active Daily Onboarding
                </div>
              </div>
            </div>

            {/* Right Column: Premium Mockup Window ("Apne Naam Ki Website") */}
            <div className="w-full lg:w-1/2 flex items-center justify-center">
              <div className="w-full max-w-md bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden transform hover:-translate-y-1 transition-transform duration-500">
                {/* Browser bar */}
                <div className="bg-slate-50 px-4 py-3 border-b border-slate-200 flex items-center gap-2">
                  <div className="flex gap-1.5">
                    <span className="w-2.5 h-2.5 bg-slate-300 rounded-full"></span>
                    <span className="w-2.5 h-2.5 bg-slate-300 rounded-full"></span>
                    <span className="w-2.5 h-2.5 bg-slate-300 rounded-full"></span>
                  </div>
                  <div className="bg-white border border-slate-200/80 rounded-lg px-3 py-1 text-[10px] font-mono text-slate-400 flex items-center gap-1.5 flex-grow max-w-xs mx-auto">
                    <Globe className="w-3 h-3 text-slate-300" />
                    voguecraft.nexora.in
                  </div>
                </div>

                {/* Simulated Owner Website */}
                <div className="p-6 space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-lg bg-blue-600 text-white flex items-center justify-center font-black text-xs">V</div>
                      <span className="text-xs font-black font-outfit text-slate-900">Vogue Craft Salon</span>
                    </div>
                    <span className="text-[10px] bg-emerald-50 text-emerald-700 border border-emerald-100 px-2 py-0.5 rounded-full font-bold">
                      Online Now
                    </span>
                  </div>

                  <div className="space-y-1">
                    <span className="text-[9px] font-bold text-blue-600 uppercase tracking-widest block">Malviya Nagar, Jaipur</span>
                    <h4 className="text-sm font-black text-slate-800 font-outfit leading-tight">Premium Hair Styling & Glow Therapy</h4>
                  </div>

                  {/* Pricing listing cards mockup */}
                  <div className="space-y-2">
                    <div className="flex justify-between items-center bg-slate-50 border border-slate-100 p-3 rounded-xl text-xs font-bold text-slate-700">
                      <span>Classic Haircut & Wash</span>
                      <span className="text-slate-950 font-black">₹199</span>
                    </div>
                    <div className="flex justify-between items-center bg-slate-50 border border-slate-100 p-3 rounded-xl text-xs font-bold text-slate-700">
                      <span>Organic Glow HydraFacial</span>
                      <span className="text-slate-950 font-black">₹499</span>
                    </div>
                  </div>

                  {/* CTA button inside website */}
                  <div className="pt-2">
                    <div className="w-full py-2.5 bg-slate-900 text-white rounded-xl text-[10px] font-black text-center uppercase tracking-wider shadow-sm">
                      Select Custom Stylist & Book Slot
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 17 — GROWTH PARTNER CTA */}
      <section className="py-16 sm:py-24 bg-slate-50 border-b border-slate-200" id="growth-partner-cta">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white border border-slate-200 rounded-[32px] p-8 sm:p-12 lg:p-16 relative overflow-hidden flex flex-col lg:flex-row-reverse items-center gap-12">
            <div className="absolute top-0 left-0 w-80 h-80 bg-purple-50 rounded-full blur-3xl -z-10 opacity-70"></div>
            
            {/* Left Column: Copy & Rules */}
            <div className="w-full lg:w-1/2 space-y-6">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-50 border border-purple-100 text-xs font-semibold text-purple-700 shadow-xs">
                <Users className="w-3.5 h-3.5" />
                Nexora Growth Partner Program
              </div>
              
              <h2 className="text-3xl sm:text-5xl font-black text-slate-900 font-outfit tracking-tight leading-none">
                Salary Nahi. Growth Share.
              </h2>
              
              <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
                Beauty industry me apna network use karo, salons onboard karo aur Nexora ke saath long-term growth banao. No Collection = No Commission. Transparent ledger tracking.
              </p>

              {/* Commission Structure Cards */}
              <div className="space-y-3 pt-2">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-2">Commission Schedule (Sovereign Platform Revenue)</span>
                <div className="grid grid-cols-3 gap-3">
                  <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 text-center">
                    <span className="text-2xl font-black text-purple-700 font-outfit">10%</span>
                    <span className="text-[10px] font-bold text-slate-500 block mt-1">Months 1–6</span>
                  </div>
                  <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 text-center">
                    <span className="text-2xl font-black text-slate-800 font-outfit">5%</span>
                    <span className="text-[10px] font-bold text-slate-500 block mt-1">Months 7–12</span>
                  </div>
                  <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 text-center">
                    <span className="text-2xl font-black text-slate-800 font-outfit">2%</span>
                    <span className="text-[10px] font-bold text-slate-500 block mt-1">Month 13+</span>
                  </div>
                </div>
              </div>

              {/* Benefits Checklist */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                {[
                  { title: 'Free Joining', desc: 'No complex application deposits' },
                  { title: 'No Investment Required', desc: 'Onboard partners organically' },
                  { title: 'Weekly Direct Payout', desc: 'Verified payouts every Friday' },
                  { title: 'District Recognition Badge', desc: 'Lead local beauty networks' },
                  { title: 'Transparent Ledger Dashboard', desc: 'Real-time booking and checkout audits', badge: 'Coming Soon' }
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2.5">
                    <div className="w-5 h-5 rounded-full bg-purple-100 flex items-center justify-center text-purple-600 mt-0.5 flex-shrink-0 shadow-xs">
                      <CheckCircle className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <span className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                        {item.title}
                        {item.badge && (
                          <span className="px-1.5 py-0.5 text-[8px] bg-slate-200 text-slate-700 rounded-md uppercase font-black tracking-wider">
                            {item.badge}
                          </span>
                        )}
                      </span>
                      <p className="text-[10px] text-slate-500 font-semibold mt-0.5">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Action */}
              <div className="pt-6">
                <button 
                  onClick={() => showNotification("Opening Growth Partner application process...")}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-black text-xs uppercase tracking-wider px-6 py-4 rounded-2xl shadow-sm transition-all hover:shadow-lg hover:scale-[1.01]"
                >
                  Apply as Growth Partner <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Right Column: Creative Visual Widget */}
            <div className="w-full lg:w-1/2 flex items-center justify-center">
              <div className="w-full max-w-sm bg-slate-50 border border-slate-200 rounded-3xl p-6 sm:p-8 space-y-6">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-purple-100 text-purple-700 rounded-2xl flex items-center justify-center shadow-sm">
                    <Coins className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-extrabold text-base text-slate-900 font-outfit">Sovereign Revenue Share</h4>
                    <p className="text-xs text-slate-500 font-semibold">Trackable partner commissions</p>
                  </div>
                </div>

                <div className="space-y-3 bg-white border border-slate-200/80 p-4 rounded-2xl">
                  <div className="flex justify-between text-xs font-bold text-slate-600">
                    <span>Onboarded Salons</span>
                    <span className="text-slate-900">12 Studios</span>
                  </div>
                  <div className="flex justify-between text-xs font-bold text-slate-600">
                    <span>Weekly Network Volume</span>
                    <span className="text-slate-900">₹42,500</span>
                  </div>
                  <div className="h-px bg-slate-100 my-2"></div>
                  <div className="flex justify-between text-sm font-black text-purple-700">
                    <span>Your Share</span>
                    <span>₹4,250</span>
                  </div>
                </div>

                <div className="bg-purple-50 border border-purple-100 rounded-xl p-3.5 flex gap-2">
                  <ShieldCheck className="w-4 h-4 text-purple-600 flex-shrink-0 mt-0.5" />
                  <p className="text-[10px] text-purple-900 font-semibold leading-normal">
                    Commissions are based entirely on Nexora platform commission revenue collected from successfully checked out bookings. Not structured as an MLM or direct sales franchise.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 18 — DISTRIBUTOR & BRAND CTA */}
      <section className="py-16 sm:py-24 bg-white" id="distributor-brand-cta">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-slate-50 border border-slate-200 rounded-[32px] p-8 sm:p-12 lg:p-16 relative overflow-hidden flex flex-col lg:flex-row items-center gap-12">
            <div className="absolute top-0 right-0 w-80 h-80 bg-blue-50 rounded-full blur-3xl -z-10 opacity-70"></div>
            
            {/* Left Column: Copy */}
            <div className="w-full lg:w-1/2 space-y-6">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-xs font-semibold text-blue-700 shadow-xs">
                <Building className="w-3.5 h-3.5" />
                Distributor & Brand Portal
              </div>
              
              <h2 className="text-3xl sm:text-5xl font-black text-slate-900 font-outfit tracking-tight leading-none">
                Unlock Direct Wholesale Salon Channels
              </h2>
              
              <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
                Beauty brands, distributors and suppliers can showcase products, generate high-intent salon leads and get sponsored visibility inside Nexora SalonOS.
              </p>

              {/* Bullet Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                {[
                  { title: 'Brand profile page', desc: 'Elevate manufacturer identity' },
                  { title: 'Product showcase catalog', desc: 'Display wholesale rates to owners' },
                  { title: 'Lead opportunities tracker', desc: 'Acquire orders from premium salons' },
                  { title: 'Sponsored visibility channels', desc: 'Promote products inside user feeds' },
                  { title: 'Distributor directory listing', desc: 'Sovereign list matching' }
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2.5">
                    <div className="w-5 h-5 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 mt-0.5 flex-shrink-0 shadow-xs">
                      <CheckCircle className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <span className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                        {item.title}
                      </span>
                      <p className="text-[10px] text-slate-500 font-semibold mt-0.5">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Action */}
              <div className="pt-6">
                <button 
                  onClick={() => showNotification("Opening distributor network onboarding portal...")}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-black text-xs uppercase tracking-wider px-6 py-4 rounded-2xl shadow-sm transition-all hover:shadow-lg hover:scale-[1.01]"
                >
                  Explore Brand Portal <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Right Column: Showcase Card Mockup */}
            <div className="w-full lg:w-1/2 flex items-center justify-center">
              <div className="w-full max-w-sm bg-white border border-slate-200 rounded-3xl p-6 shadow-md relative overflow-hidden">
                <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-100">
                  <div className="flex items-center gap-2">
                    <ShoppingBag className="w-5 h-5 text-blue-600" />
                    <span className="text-xs font-black font-outfit text-slate-900">Wholesale Supplies</span>
                  </div>
                  <span className="text-[9px] bg-blue-50 text-blue-700 border border-blue-100 px-2 py-0.5 rounded-full font-bold">
                    Official Brand Partner
                  </span>
                </div>

                <div className="space-y-4">
                  {/* Brand Item Mockup */}
                  <div className="flex items-center gap-3 bg-slate-50 p-3 rounded-2xl border border-slate-100">
                    <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center text-blue-600 font-black text-xs font-outfit">L'O</div>
                    <div className="flex-grow">
                      <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block">L'Oréal Professionnel</span>
                      <h4 className="text-xs font-black text-slate-800 font-outfit">Smartbond Repair Pack</h4>
                    </div>
                    <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-md">
                      20% off
                    </span>
                  </div>

                  <div className="flex items-center gap-3 bg-slate-50 p-3 rounded-2xl border border-slate-100">
                    <div className="w-12 h-12 rounded-xl bg-purple-100 flex items-center justify-center text-purple-600 font-black text-xs font-outfit">S</div>
                    <div className="flex-grow">
                      <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block">Schwarzkopf Professional</span>
                      <h4 className="text-xs font-black text-slate-800 font-outfit">Igora Royal Color Tub</h4>
                    </div>
                    <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-md">
                      Wholesale
                    </span>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 text-center">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">
                    Connecting 400+ Verified Salons in Jaipur
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
