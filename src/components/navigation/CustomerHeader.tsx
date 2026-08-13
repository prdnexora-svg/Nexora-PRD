import { useState, useRef, useEffect, ReactNode } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { 
  MapPin, 
  ChevronDown, 
  Bell, 
  Heart, 
  Gift, 
  LogOut, 
  Compass, 
  Sparkles, 
  User, 
  Calendar, 
  ShieldAlert,
  Menu,
  X
} from 'lucide-react';
import { useLocationContext } from '../../contexts/LocationContext';
import { useAuth } from '../../contexts/AuthContext';

export default function CustomerHeader() {
  const navigate = useNavigate();
  const locationPath = useLocation();
  const [isLocationDropdownOpen, setIsLocationDropdownOpen] = useState(false);
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);

  const { location, setLocation, availableLocations } = useLocationContext();
  const { user, logout, showToast } = useAuth();

  const locationRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);
  const notificationRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      const target = event.target as Node;
      if (locationRef.current && !locationRef.current.contains(target)) {
        setIsLocationDropdownOpen(false);
      }
      if (profileRef.current && !profileRef.current.contains(target)) {
        setIsProfileDropdownOpen(false);
      }
      if (notificationRef.current && !notificationRef.current.contains(target)) {
        setIsNotificationOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const notifications = [
    { id: '1', title: '15% Reward Activated!', desc: 'Use Nexora QR at Vogue Craft Salon to save instantly.', time: '2h ago' },
    { id: '2', title: 'Ledger Verification Success', desc: 'Your appointment payout of ₹1,200 is settled.', time: '1d ago' }
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-white border-b border-slate-200 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          
          {/* Left Side: Brand Logo & Location */}
          <div className="flex items-center gap-4 sm:gap-6">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-extrabold text-lg tracking-tighter">
                N
              </div>
              <div className="flex flex-col items-start leading-none">
                <span className="font-outfit text-sm font-bold tracking-tight text-slate-900">Nexora App</span>
                <span className="text-[9px] font-black uppercase tracking-widest text-blue-600 mt-0.5">Customer Portal</span>
              </div>
            </Link>

            {/* Vertical Divider */}
            <div className="hidden sm:block h-6 w-[1px] bg-slate-200"></div>

            {/* Location selector */}
            <div className="relative" ref={locationRef}>
              <button 
                onClick={() => setIsLocationDropdownOpen(!isLocationDropdownOpen)}
                className="flex items-center gap-1.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 px-3 py-1.5 rounded-full transition-all cursor-pointer"
                id="customer-header-location-btn"
              >
                <MapPin className="w-3.5 h-3.5 text-blue-600" />
                <span className="text-xs font-semibold text-slate-700">{location}</span>
                <ChevronDown className="w-3 h-3 text-slate-400" />
              </button>

              {isLocationDropdownOpen && (
                <div className="absolute top-full left-0 mt-2 w-56 bg-white border border-slate-200 rounded-xl shadow-lg z-50 overflow-hidden text-slate-800">
                  <div className="p-3 bg-slate-50 border-b border-slate-100">
                    <p className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Select Location</p>
                  </div>
                  <div className="p-1 max-h-60 overflow-y-auto">
                    {availableLocations.map((loc) => (
                      <button
                        key={loc}
                        onClick={() => {
                          setLocation(loc);
                          setIsLocationDropdownOpen(false);
                          showToast(`Location set to ${loc}`, 'success');
                        }}
                        className={`w-full text-left px-3 py-2 rounded-lg text-xs font-semibold transition-colors ${
                          location === loc 
                            ? 'bg-blue-600 text-white' 
                            : 'text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        {loc}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Center Navigation Bar (Desktop) */}
          <nav className="hidden md:flex items-center gap-6">
            <Link 
              to="/" 
              className={`text-xs font-bold uppercase tracking-wider transition-colors ${
                locationPath.pathname === '/' ? 'text-blue-600' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Public Hub
            </Link>
            <Link 
              to="/app/customer" 
              className={`text-xs font-bold uppercase tracking-wider transition-colors flex items-center gap-1 ${
                locationPath.pathname === '/app/customer' ? 'text-blue-600' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Compass className="w-3.5 h-3.5" /> Explore
            </Link>
            <Link 
              to="/bookings" 
              className={`text-xs font-bold uppercase tracking-wider transition-colors flex items-center gap-1 ${
                locationPath.pathname === '/bookings' ? 'text-blue-600' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Calendar className="w-3.5 h-3.5" /> Bookings
            </Link>
            <Link 
              to="/rewards" 
              className={`text-xs font-bold uppercase tracking-wider transition-colors flex items-center gap-1 ${
                locationPath.pathname === '/rewards' ? 'text-emerald-600' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Gift className="w-3.5 h-3.5" /> Wallet & Rewards
            </Link>
          </nav>

          {/* Right Side: Private Customer Tools */}
          <div className="flex items-center gap-2 sm:gap-3">
            
            {/* 1. Rewards Wallet Balance pill (Desktop & Tablet) */}
            <Link 
              to="/rewards" 
              className="hidden sm:flex items-center gap-1.5 bg-emerald-50 border border-emerald-100 hover:bg-emerald-100/55 px-3 py-1.5 rounded-full transition-all"
              id="customer-header-rewards-pill"
            >
              <Gift className="w-3.5 h-3.5 text-emerald-600" />
              <div className="text-left leading-none">
                <span className="text-[8px] font-black text-emerald-600 uppercase tracking-widest block">Wallet</span>
                <span className="text-xs font-black text-emerald-700">₹450.00</span>
              </div>
            </Link>

            {/* 2. Wishlist Icon */}
            <Link 
              to="/wishlist"
              className={`p-2 rounded-full border transition-all ${
                locationPath.pathname === '/wishlist' 
                  ? 'text-rose-600 bg-rose-50 border-rose-150' 
                  : 'text-slate-600 hover:text-rose-600 hover:bg-rose-50 border-slate-200'
              }`}
              id="customer-header-wishlist-btn"
              title="My Wishlist"
            >
              <Heart className="w-4 h-4" />
            </Link>

            {/* 3. Notifications Bell */}
            <div className="relative" ref={notificationRef}>
              <button 
                onClick={() => setIsNotificationOpen(!isNotificationOpen)}
                className={`p-2 rounded-full border transition-all cursor-pointer relative ${
                  isNotificationOpen 
                    ? 'text-blue-600 bg-blue-50 border-blue-200' 
                    : 'text-slate-600 hover:text-blue-600 hover:bg-blue-50 border-slate-200'
                }`}
                id="customer-header-notifications-btn"
                title="Notifications"
              >
                <Bell className="w-4 h-4" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-blue-600 rounded-full animate-ping"></span>
                <span className="absolute top-1 right-1 w-2 h-2 bg-blue-600 rounded-full"></span>
              </button>

              {isNotificationOpen && (
                <div className="absolute right-0 top-full mt-2 w-72 bg-white border border-slate-200 rounded-xl shadow-lg z-50 overflow-hidden text-slate-800">
                  <div className="p-3 bg-slate-50 border-b border-slate-100 flex justify-between items-center">
                    <span className="text-xs font-extrabold uppercase text-slate-700">Real-time Ingress</span>
                    <span className="px-2 py-0.5 bg-blue-100 text-blue-700 text-[8px] font-bold rounded-full">Live Ledger</span>
                  </div>
                  <div className="divide-y divide-slate-100">
                    {notifications.map((n) => (
                      <div key={n.id} className="p-3 hover:bg-slate-50 transition-colors text-left">
                        <p className="text-xs font-bold text-slate-900">{n.title}</p>
                        <p className="text-[10px] text-slate-500 mt-0.5 leading-relaxed font-medium">{n.desc}</p>
                        <span className="text-[9px] text-slate-400 font-bold block mt-1">{n.time}</span>
                      </div>
                    ))}
                  </div>
                  <div className="p-2 bg-slate-50 border-t border-slate-100 text-center">
                    <Link 
                      to="/notifications" 
                      onClick={() => setIsNotificationOpen(false)}
                      className="text-[10px] font-bold text-blue-600 hover:text-blue-700 block py-1"
                    >
                      View All Notifications
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* 4. Profile Dropdown / Avatar (Desktop) & Menu Icon (Mobile) */}
            <div className="relative" ref={profileRef}>
              <button 
                onClick={() => setIsProfileDropdownOpen(!isProfileDropdownOpen)}
                className="flex items-center gap-1 bg-slate-50 hover:bg-slate-100 p-1 sm:p-1.5 rounded-full border border-slate-200 transition-all cursor-pointer"
                id="customer-header-profile-btn"
              >
                <div className="hidden sm:block">
                  <img 
                    src={user?.avatar_url || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=120'} 
                    alt="profile" 
                    className="w-6 h-6 rounded-full object-cover border border-slate-200" 
                  />
                </div>
                <div className="sm:hidden p-1 text-slate-700">
                  <Menu className="w-5 h-5" />
                </div>
                <ChevronDown className="w-3.5 h-3.5 text-slate-500 mr-0.5 hidden sm:block" />
              </button>

              {isProfileDropdownOpen && (
                <div className="absolute right-0 top-full mt-2 w-52 bg-white border border-slate-200 rounded-xl shadow-lg z-50 overflow-hidden text-slate-700">
                  <div className="p-3 bg-slate-50 border-b border-slate-100 text-left">
                    <p className="text-[9px] font-black text-blue-600 uppercase tracking-widest leading-none">{user?.full_name || 'Nexora User'}</p>
                    <p className="text-xs font-bold text-slate-800 mt-1 truncate">{user?.email}</p>
                    
                    <div className="mt-2.5 pt-2.5 border-t border-slate-200/60 space-y-1.5">
                      <div className="flex justify-between items-center">
                        <span className="text-[8px] font-black text-slate-400 uppercase tracking-tight">Nexora ID</span>
                        <span className="text-[10px] font-black text-slate-900 font-mono">{user?.nexora_id || 'NX-PENDING'}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-[8px] font-black text-slate-400 uppercase tracking-tight">Ref Code</span>
                        <span className="text-[10px] font-black text-blue-600">{user?.referral_code || 'NX-REF-PENDING'}</span>
                      </div>
                    </div>
                  </div>
                  <div className="p-1 flex flex-col gap-0.5">
                    <Link 
                      to="/profile" 
                      onClick={() => setIsProfileDropdownOpen(false)}
                      className="w-full text-left px-3 py-2 rounded-lg hover:bg-slate-50 text-xs font-semibold text-slate-700 block"
                    >
                      My Nexora Dashboard
                    </Link>
                    <Link 
                      to="/account-settings" 
                      onClick={() => setIsProfileDropdownOpen(false)}
                      className="w-full text-left px-3 py-2 rounded-lg hover:bg-slate-50 text-xs font-semibold text-slate-700 block"
                    >
                      Account Settings
                    </Link>
                    <div className="h-[1px] bg-slate-100 my-1"></div>
                    <button 
                      onClick={async () => { 
                        await logout(); 
                        setIsProfileDropdownOpen(false); 
                        navigate('/register'); 
                      }}
                      className="w-full text-left px-3 py-2 rounded-lg hover:bg-rose-50 hover:text-rose-700 text-rose-600 text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
                    >
                      <LogOut className="w-3.5 h-3.5" /> Logout
                    </button>
                  </div>
                </div>
              )}
            </div>

          </div>

        </div>
      </div>
    </header>
  );
}
