import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  Home, 
  Search, 
  Calendar, 
  Gift, 
  User,
  X,
  ShieldCheck,
  Coins
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { motion } from 'motion/react';

export default function MobileBottomNav() {
  const location = useLocation();
  const { user } = useAuth();
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const navItems = [
    { icon: Home, label: 'Home', path: '/' },
    { icon: Search, label: 'Search', path: '/search' },
    { icon: Calendar, label: 'Bookings', path: '/bookings', isPrimary: true },
    { icon: Gift, label: 'Rewards', path: '/rewards' },
    { icon: User, label: 'Profile', path: '/profile' }
  ];

  return (
    <>
      {/* Toast Alert */}
      {toastMessage && (
        <div className="fixed bottom-20 left-4 right-4 z-50 bg-slate-900 text-white px-4 py-3 rounded-xl shadow-xl font-bold text-xs flex items-center justify-between gap-2 animate-fade-in border border-slate-800">
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></span>
            {toastMessage}
          </span>
          <button onClick={() => setToastMessage(null)} className="p-1 rounded-full hover:bg-slate-800 text-slate-400">
            <X className="w-3 h-3" />
          </button>
        </div>
      )}

      {/* Sticky Bottom Navigation Bar */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-slate-200 shadow-[0_-4px_24px_rgba(15,23,42,0.06)] px-2 py-2 flex justify-between items-center pb-safe-bottom h-16">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          const Icon = item.icon;

          if (item.isPrimary) {
            return (
              <Link
                key={item.path}
                to={item.path}
                className="flex flex-col items-center justify-center flex-1 relative -top-3"
              >
                <div className={`w-12 h-12 rounded-full flex items-center justify-center shadow-lg transform active:scale-95 transition-all border-4 border-white ${isActive ? 'bg-blue-600 text-white shadow-blue-200' : 'bg-slate-900 text-white shadow-slate-200'}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <span className={`text-[9px] font-black uppercase tracking-tighter mt-1 ${isActive ? 'text-blue-600' : 'text-slate-500'}`}>
                  {item.label}
                </span>
              </Link>
            );
          }

          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex flex-col items-center justify-center flex-1 transition-all duration-300 ${isActive ? 'text-blue-600' : 'text-slate-500'}`}
            >
              <div className="relative">
                {item.label === 'Profile' && user ? (
                  <div className={`w-6 h-6 rounded-full overflow-hidden border-2 transition-all ${isActive ? 'border-blue-600' : 'border-transparent'}`}>
                    {user.avatar_url ? (
                      <img src={user.avatar_url} alt="Profile" className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full bg-blue-600 flex items-center justify-center text-[10px] font-black text-white">
                        {user.full_name?.charAt(0).toUpperCase()}
                      </div>
                    )}
                  </div>
                ) : (
                  <Icon className={`w-5 h-5 ${isActive ? 'stroke-[2.5]' : 'stroke-[1.8]'}`} />
                )}
                
                {isActive && (
                  <motion.div
                    layoutId="active-dot"
                    className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-1 h-1 bg-blue-600 rounded-full"
                  />
                )}
              </div>
              <span className={`text-[9px] font-black uppercase tracking-tighter mt-1`}>
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </>
  );
}
