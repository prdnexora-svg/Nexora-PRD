import { useState } from 'react';
import { 
  Sparkles, 
  ArrowRight, 
  Search, 
  MapPin, 
  Store,
  Compass
} from 'lucide-react';

export default function FinalCTA() {
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const handleAction = (btnType: string) => {
    setToastMessage(`Processing your action: "${btnType}"...`);
    setTimeout(() => setToastMessage(null), 3000);
    
    // Smooth scroll down to relevant sections if appropriate
    if (btnType === 'Find Salons') {
      document.getElementById('nearby-services')?.scrollIntoView({ behavior: 'smooth' });
    } else if (btnType === 'Explore Nearby') {
      document.getElementById('price-comparison')?.scrollIntoView({ behavior: 'smooth' });
    } else if (btnType === 'Become Shop Owner') {
      document.getElementById('shop-owner-cta')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="py-20 sm:py-28 bg-white border-b border-slate-200 relative overflow-hidden" id="final-cta">
      {/* Toast Alert */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-[100] bg-slate-900 text-white px-6 py-3 rounded-xl shadow-2xl font-medium text-sm flex items-center gap-2 animate-bounce">
          <Compass className="w-4 h-4 text-blue-400 animate-spin" />
          {toastMessage}
        </div>
      )}

      {/* Decorative gradient accents */}
      <div className="absolute inset-0 bg-radial-gradient(circle at center, rgba(37, 99, 235, 0.03), transparent 70%)"></div>
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-10">
        
        {/* Text Area */}
        <div className="space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-blue-50 border border-blue-100 text-xs font-semibold text-blue-700 shadow-xs mx-auto">
            <Sparkles className="w-3.5 h-3.5" />
            Get Started Today
          </div>
          <h2 className="text-4xl sm:text-6xl font-black text-slate-900 font-outfit tracking-tight leading-none">
            Ready to Upgrade Your Beauty Experience?
          </h2>
          <p className="text-slate-600 text-base sm:text-lg max-w-2xl mx-auto font-sans leading-relaxed">
            Find verified beauty partners near you, check real menu prices on the secure ledger, and unlock 15% QR reward points on every checkout.
          </p>
        </div>

        {/* Buttons Section */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-xl mx-auto">
          
          {/* Find Salons */}
          <button
            onClick={() => handleAction('Find Salons')}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-black text-xs uppercase tracking-wider px-6 py-4 rounded-2xl shadow-md transition-all hover:shadow-lg hover:scale-[1.01]"
          >
            <Search className="w-4 h-4" />
            Find Salons
          </button>

          {/* Explore Nearby */}
          <button
            onClick={() => handleAction('Explore Nearby')}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-800 font-black text-xs uppercase tracking-wider px-6 py-4 rounded-2xl shadow-xs transition-all hover:scale-[1.01]"
          >
            <MapPin className="w-4 h-4" />
            Explore Nearby
          </button>

          {/* Become Shop Owner */}
          <button
            onClick={() => handleAction('Become Shop Owner')}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-black text-xs uppercase tracking-wider px-6 py-4 rounded-2xl shadow-md transition-all hover:scale-[1.01]"
          >
            <Store className="w-4 h-4" />
            Become Shop Owner
          </button>

        </div>

        {/* Sub-note */}
        <p className="text-[11px] text-slate-400 font-bold tracking-wide uppercase">
          No sign-up fee required for local beauty stores.
        </p>

      </div>
    </section>
  );
}
