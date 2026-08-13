import { NavLink } from 'react-router-dom';
import { Home, Search, Calendar, Gift, User } from 'lucide-react';

export default function CustomerBottomNav() {
  const navItems = [
    { to: '/', label: 'Home', icon: Home },
    { to: '/app/customer', label: 'Search', icon: Search },
    { to: '/bookings', label: 'Bookings', icon: Calendar },
    { to: '/rewards', label: 'Rewards', icon: Gift },
    { to: '/profile', label: 'Profile', icon: User },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-t border-slate-200 px-2 py-2 shadow-lg md:hidden">
      <nav className="flex justify-around items-center max-w-md mx-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.label}
              to={item.to}
              className={({ isActive }) =>
                `flex flex-col items-center gap-1 py-1 px-3 rounded-2xl transition-all ${
                  isActive
                    ? 'text-blue-600 bg-blue-50/50'
                    : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50'
                }`
              }
            >
              <Icon className="w-5 h-5" strokeWidth={2.25} />
              <span className="text-[9px] font-bold tracking-tight font-outfit uppercase">{item.label}</span>
            </NavLink>
          );
        })}
      </nav>
    </div>
  );
}
