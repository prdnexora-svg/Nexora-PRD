import { Link, NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Scissors, CalendarCheck, Globe, LogOut, ArrowLeft, Sparkles, ShieldCheck, Landmark } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

export default function OwnerSidebar() {
  const navigate = useNavigate();
  const { user, logout, showToast } = useAuth();

  const handleLogout = async () => {
    await logout();
    showToast('Logged out from Shop Owner Portal', 'info');
    navigate('/register');
  };

  const menuItems = [
    { to: '/dashboard', label: 'Overview', icon: LayoutDashboard },
    { to: '/dashboard/services', label: 'Manage Services', icon: Scissors },
    { to: '/dashboard/bookings', label: 'Bookings & Ledger', icon: CalendarCheck },
    { to: '/dashboard/website', label: 'White-label Website', icon: Globe },
  ];

  return (
    <aside className="w-80 bg-white border-r border-slate-200 h-screen flex flex-col justify-between sticky top-0">
      
      {/* Top Brand & Business info */}
      <div className="p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-9 h-9 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-bold text-lg tracking-tighter">
            N
          </div>
          <div className="flex flex-col items-start text-left">
            <span className="font-outfit text-base font-extrabold text-slate-900 tracking-tight">Nexora SalonOS</span>
            <span className="text-[9px] font-black uppercase tracking-widest text-indigo-600 leading-none mt-0.5">Owner Terminal</span>
          </div>
        </div>

        {/* Selected shop card */}
        <div className="bg-indigo-50/50 border border-indigo-100 p-4 rounded-2xl mb-6 text-left">
          <div className="flex items-center gap-2 mb-1">
            <span className="inline-flex w-2 h-2 bg-emerald-500 rounded-full animate-ping"></span>
            <span className="text-[9px] font-bold text-indigo-700 uppercase tracking-wider">Live Shop Website</span>
          </div>
          <h4 className="text-xs font-extrabold text-slate-900 font-outfit">Vogue Craft Salon & Spa</h4>
          <p className="text-[10px] text-slate-500 font-semibold leading-relaxed mt-0.5">URL: voguecraft.nexora.com</p>
        </div>

        {/* Ledger Payout Checkbox Info */}
        <div className="bg-slate-50 border border-slate-200 p-3.5 rounded-2xl flex flex-col gap-2.5 text-left mb-6">
          <div className="flex items-center gap-2">
            <Landmark className="w-4 h-4 text-slate-600" />
            <span className="text-[10px] font-black text-slate-700 uppercase tracking-wider">Owner Ledger Rules</span>
          </div>
          <div className="flex flex-col gap-1.5 text-[10px] text-slate-500 font-semibold leading-relaxed">
            <div className="flex items-center gap-1.5">
              <span className="w-1 h-1 bg-indigo-600 rounded-full"></span>
              <span>10% platform successful booking fee.</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-1 h-1 bg-indigo-600 rounded-full"></span>
              <span className="text-slate-800 font-bold">Daily payout at 10:00 PM</span>
            </div>
          </div>
        </div>

        {/* Navigation links */}
        <nav className="flex flex-col gap-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.label}
                to={item.to}
                end
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold transition-all text-left ${
                    isActive
                      ? 'bg-indigo-600 text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`
                }
              >
                <Icon className="w-4 h-4 flex-shrink-0" />
                <span className="font-outfit uppercase tracking-wider">{item.label}</span>
              </NavLink>
            );
          })}
        </nav>
      </div>

      {/* Bottom Profile and Controls */}
      <div className="p-6 border-t border-slate-100 bg-slate-50/50">
        <div className="flex items-center gap-3 mb-4">
          <img 
            src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=120" 
            alt="owner profile" 
            className="w-10 h-10 rounded-full object-cover border border-indigo-200"
          />
          <div className="text-left">
            <p className="text-xs font-extrabold text-slate-900 font-outfit">Vikram Mehta</p>
            <p className="text-[10px] text-slate-500 font-semibold truncate max-w-[150px]">vikram@voguecraft.com</p>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <Link 
            to="/"
            className="flex items-center justify-center gap-2 bg-white hover:bg-slate-100 text-slate-700 w-full py-2.5 rounded-xl text-[10px] font-extrabold uppercase tracking-wider transition-all border border-slate-200"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Return Public OS
          </Link>
          <button 
            onClick={handleLogout}
            className="flex items-center justify-center gap-2 bg-indigo-50 hover:bg-rose-50 text-indigo-700 hover:text-rose-600 w-full py-2.5 rounded-xl text-[10px] font-extrabold uppercase tracking-wider transition-all"
          >
            <LogOut className="w-3.5 h-3.5" /> Logout
          </button>
        </div>
      </div>

    </aside>
  );
}
