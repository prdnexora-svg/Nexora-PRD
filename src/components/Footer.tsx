import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Instagram, 
  Facebook, 
  Youtube, 
  MessageSquare, 
  ShieldCheck, 
  Compass,
  ArrowUpRight
} from 'lucide-react';

export default function Footer() {
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const handleSocialClick = (platform: string) => {
    showToast(`Connecting to Nexora SalonOS official ${platform} handle.`);
  };

  const handleLinkClick = (name: string) => {
    showToast(`Navigating to ${name} portal. Sovereign ledger rules apply.`);
  };

  return (
    <footer className="bg-slate-50 border-t border-slate-200 pt-16 pb-8 relative" id="footer">
      {/* Toast Alert */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div 
            initial={{ opacity: 0, y: 50, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: 50, x: '-50%' }}
            className="fixed bottom-6 left-1/2 z-[100] bg-slate-900 text-white px-6 py-3 rounded-xl shadow-2xl font-medium text-sm flex items-center gap-2 max-w-md text-center"
          >
            <ShieldCheck className="w-4 h-4 text-blue-400 animate-pulse flex-shrink-0" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Links Columns */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pb-12 border-b border-slate-200">
          
          {/* Column 1: Nexora SalonOS info */}
          <div className="space-y-4 col-span-2 md:col-span-1">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-blue-600 text-white flex items-center justify-center font-black font-outfit text-sm shadow-sm">
                N
              </div>
              <span className="text-lg font-black font-outfit tracking-tight text-slate-900">
                Nexora SalonOS
              </span>
            </div>
            <p className="text-xs text-slate-500 font-medium leading-relaxed">
              India's premium, ledger-backed beauty industry operating system. Empowering clients with direct price comparisons and 15% QR reward points, and providing salons with 100% free white-label websites.
            </p>
            
            {/* Quick trust tag */}
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 text-[10px] font-bold bg-white border border-slate-200 rounded-md text-slate-700 shadow-2xs">
              <ShieldCheck className="w-3.5 h-3.5 text-blue-600" />
              100% Secure Ledger
            </div>
          </div>

          {/* Column 2: For Customers */}
          <div>
            <h4 className="text-[11px] font-black tracking-widest text-slate-400 uppercase mb-4">
              For Customers
            </h4>
            <ul className="space-y-2.5 text-xs font-semibold text-slate-600">
              {[
                { name: 'Search Salons', id: 'nearby-services' },
                { name: 'Top Rated', id: 'top-rated' },
                { name: 'Offers & Discounts', id: 'offers-discounts' },
                { name: 'Beauty Club', id: 'beauty-club' }
              ].map((link, idx) => (
                <li key={idx}>
                  <a 
                    href={`#${link.id}`} 
                    className="hover:text-blue-600 transition-colors flex items-center gap-0.5"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: For Business */}
          <div>
            <h4 className="text-[11px] font-black tracking-widest text-slate-400 uppercase mb-4">
              For Business
            </h4>
            <ul className="space-y-2.5 text-xs font-semibold text-slate-600">
              {[
                { name: 'For Shop Owners', id: 'shop-owner-cta' },
                { name: 'Growth Partner Program', id: 'growth-partner-cta' },
                { name: 'Distributor & Brand Portal', id: 'distributor-brand-cta' },
                { name: 'Sponsored Brands Directory', id: 'sponsored-brands' }
              ].map((link, idx) => (
                <li key={idx}>
                  <a 
                    href={`#${link.id}`} 
                    className="hover:text-blue-600 transition-colors flex items-center gap-0.5"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Legal & Contact */}
          <div>
            <h4 className="text-[11px] font-black tracking-widest text-slate-400 uppercase mb-4">
              Support & Legal
            </h4>
            <ul className="space-y-2.5 text-xs font-semibold text-slate-600">
              {[
                { name: 'About Nexora', action: () => showToast('Nexora is India\'s custom-built SaaS solution for the beauty ecosystem.') },
                { name: 'Contact Support', action: () => showToast('Contact us at: support@nexora.in') },
                { name: 'Help Center', action: () => showToast('Opening Help Center. Common questions about payouts, QR settings, and bookings.') },
                { name: 'Privacy Policy', action: () => showToast('Opening Privacy Policy (Placeholder). Safe ledger data guarantees.') },
                { name: 'Terms & Conditions', action: () => showToast('Opening Terms & Conditions (Placeholder).') },
                { name: 'Refund Policy', action: () => showToast('Opening Refund Policy (Placeholder).') }
              ].map((link, idx) => (
                <li key={idx}>
                  <button 
                    onClick={link.action}
                    className="hover:text-blue-600 text-left transition-colors flex items-center gap-0.5"
                  >
                    {link.name}
                    <ArrowUpRight className="w-3 h-3 opacity-60" />
                  </button>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Bottom Social Media and Copyright row */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          
          {/* Social media handles list */}
          <div className="flex items-center gap-3">
            {[
              { icon: Instagram, name: 'Instagram' },
              { icon: Facebook, name: 'Facebook' },
              { icon: Youtube, name: 'YouTube' },
              { icon: MessageSquare, name: 'WhatsApp' }
            ].map((social, idx) => {
              const SocialIcon = social.icon;
              return (
                <button
                  key={idx}
                  onClick={() => handleSocialClick(social.name)}
                  className="w-9 h-9 rounded-xl bg-white border border-slate-200 hover:border-slate-300 text-slate-600 hover:text-slate-900 flex items-center justify-center transition-all shadow-2xs"
                  title={social.name}
                >
                  <SocialIcon className="w-4 h-4" />
                </button>
              );
            })}
          </div>

          {/* Footer Line & Copyright */}
          <div className="text-center sm:text-right text-xs font-bold text-slate-500 font-outfit">
            <span>Nexora SalonOS — India’s Beauty Industry Operating System.</span>
            <span className="text-[10px] text-slate-400 block mt-1 font-sans">
              &copy; {new Date().getFullYear()} Nexora Technologies Private Limited. All rights reserved.
            </span>
          </div>

        </div>

      </div>
    </footer>
  );
}
