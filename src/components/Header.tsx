import { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, MapPin, Bell, Menu, User, Heart, Gift, Tag, Star, Grid, LogIn, Store, ChevronDown, LogOut, Settings, LayoutDashboard, Copy, Share2 } from 'lucide-react';
import { useLocationContext } from '../contexts/LocationContext';
import { useAuth } from '../contexts/AuthContext';

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLocationDropdownOpen, setIsLocationDropdownOpen] = useState(false);
  const [isAccountDropdownOpen, setIsAccountDropdownOpen] = useState(false);
  const { location, setLocation, availableLocations } = useLocationContext();
  const { user, signOut, loading } = useAuth();
  const navigate = useNavigate();
  const locationRef = useRef<HTMLDivElement>(null);
  const accountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (locationRef.current && !locationRef.current.contains(event.target as Node)) {
        setIsLocationDropdownOpen(false);
      }
      if (accountRef.current && !accountRef.current.contains(event.target as Node)) {
        setIsAccountDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = async () => {
    await signOut();
    navigate('/');
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-md border-b border-slate-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo & Location */}
          <div className="flex items-center gap-6 flex-shrink-0">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white font-bold text-xl tracking-tighter">
                N
              </div>
              <span className="font-outfit text-2xl font-bold text-slate-900 tracking-tight">
                Nexora<span className="text-blue-600">.</span>
              </span>
            </Link>

            {/* Desktop Location Dropdown */}
            <div className="hidden lg:block relative" ref={locationRef}>
              <button 
                onClick={() => setIsLocationDropdownOpen(!isLocationDropdownOpen)}
                className="flex items-center gap-2 bg-slate-50 hover:bg-slate-100 border border-slate-200 px-4 py-2 rounded-full transition-colors"
              >
                <MapPin className="w-4 h-4 text-blue-600" />
                <span className="text-sm font-bold text-slate-700">{location}</span>
                <ChevronDown className={`w-3.5 h-3.5 text-slate-400 transition-transform ${isLocationDropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              {isLocationDropdownOpen && (
                <div className="absolute top-full left-0 mt-2 w-56 bg-white border border-slate-100 rounded-2xl shadow-xl z-50 overflow-hidden ring-1 ring-black/5">
                  <div className="p-3 bg-slate-50 border-b border-slate-100">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Select Area</p>
                  </div>
                  <div className="max-h-60 overflow-y-auto p-1.5">
                    {availableLocations.map((loc) => (
                      <button
                        key={loc}
                        onClick={() => {
                          setLocation(loc);
                          setIsLocationDropdownOpen(false);
                        }}
                        className={`w-full text-left px-3 py-2 rounded-xl text-sm font-bold transition-colors ${
                          location === loc ? 'text-blue-600 bg-blue-50' : 'text-slate-600 hover:bg-slate-50'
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

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            <Link to="/" className="text-sm font-bold text-slate-900">Home</Link>
            <Link to="/categories" className="text-sm font-bold text-slate-600 hover:text-blue-600 transition-colors">Categories</Link>
            <Link to="/top-rated" className="text-sm font-bold text-slate-600 hover:text-blue-600 transition-colors">Top Rated</Link>
            <Link to="/offers" className="text-sm font-bold text-slate-600 hover:text-blue-600 transition-colors">Offers</Link>
            <Link to="/dashboard" className="text-sm font-bold text-slate-600 hover:text-blue-600 transition-colors">For Shop Owners</Link>
          </nav>

          {/* Desktop Right Actions */}
          <div className="hidden lg:flex items-center gap-4">
            <button className="p-2 text-slate-600 hover:text-blue-600 hover:bg-slate-50 rounded-full transition-colors relative">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
            </button>
            
            <div className="h-6 w-px bg-slate-200 mx-1"></div>
            
            {!user ? (
              <div className="flex items-center gap-3">
                <Link to="/login" className="text-sm font-bold text-slate-600 hover:text-blue-600 transition-colors">Login</Link>
                <Link 
                  to="/register"
                  className="bg-slate-900 hover:bg-slate-800 text-white px-6 py-2.5 rounded-full text-sm font-bold transition-all shadow-md shadow-slate-200"
                >
                  Register
                </Link>
              </div>
            ) : (
              <div className="relative" ref={accountRef}>
                <button 
                  onClick={() => setIsAccountDropdownOpen(!isAccountDropdownOpen)}
                  className="flex items-center gap-3 p-1 pr-4 bg-white border border-slate-200 rounded-full hover:border-slate-300 hover:bg-slate-50 transition-all shadow-sm"
                >
                  <div className="w-9 h-9 rounded-full bg-blue-600 flex items-center justify-center text-white text-sm font-bold overflow-hidden border-2 border-white shadow-sm shrink-0">
                    {user.avatar_url ? (
                      <img src={user.avatar_url} alt={user.full_name} className="w-full h-full object-cover" />
                    ) : (
                      user.full_name?.charAt(0).toUpperCase() || 'U'
                    )}
                  </div>
                  <span className="text-sm font-bold text-slate-900 leading-tight truncate max-w-[150px]">{user.full_name}</span>
                  <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${isAccountDropdownOpen ? 'rotate-180' : ''}`} />
                </button>

                {isAccountDropdownOpen && (
                  <div className="absolute top-full right-0 mt-3 w-72 bg-white border border-slate-100 rounded-2xl shadow-2xl z-50 overflow-hidden ring-1 ring-black/5 animate-in fade-in slide-in-from-top-2 duration-200">
                    <div className="p-5 bg-slate-50/50 border-b border-slate-100">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-blue-600 flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-blue-100 overflow-hidden">
                          {user.avatar_url ? (
                            <img src={user.avatar_url} alt={user.full_name} className="w-full h-full object-cover" />
                          ) : (
                            user.full_name?.charAt(0).toUpperCase()
                          )}
                        </div>
                        <div className="flex flex-col min-w-0">
                          <p className="text-[10px] font-black text-blue-600 uppercase tracking-widest leading-none mb-1">Customer Account</p>
                          <p className="text-base font-black text-slate-900 truncate">{user.full_name}</p>
                          <p className="text-xs font-medium text-slate-500 truncate">{user.email}</p>
                        </div>
                      </div>
                      
                      <div className="mt-4 pt-4 border-t border-slate-200/50 space-y-3">
                        <div className="flex justify-between items-center bg-white p-2.5 rounded-xl border border-slate-100">
                          <span className="text-[10px] font-black text-slate-400 uppercase tracking-tight">Nexora ID</span>
                          <span className="text-[10px] font-black text-slate-900 font-mono tracking-wider">{user.nexora_id || 'NX-PENDING'}</span>
                        </div>
                        <div className="flex justify-between items-center bg-white p-2.5 rounded-xl border border-slate-100">
                          <span className="text-[10px] font-black text-slate-400 uppercase tracking-tight">Referral Code</span>
                          <div className="flex items-center gap-1.5">
                            <span className="text-[10px] font-black text-blue-600 uppercase tracking-widest">{user.referral_code || 'PENDING'}</span>
                            <button 
                              onClick={() => {
                                navigator.clipboard.writeText(user.referral_code || '');
                                // No easy way to trigger toast from here without passing it down, 
                                // but we'll assume it's handled or just standard behavior
                              }}
                              className="p-1 hover:bg-slate-50 rounded text-slate-400 hover:text-blue-600 transition-colors"
                            >
                              <Copy className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="p-2 flex flex-col gap-1">
                      <Link 
                        to="/profile" 
                        onClick={() => setIsAccountDropdownOpen(false)}
                        className="flex items-center gap-3 px-4 py-3 text-sm font-bold text-slate-700 hover:bg-slate-50 rounded-xl transition-colors group"
                      >
                        <LayoutDashboard className="w-4 h-4 text-slate-400 group-hover:text-blue-500 transition-colors" />
                        My Nexora Dashboard
                      </Link>
                      <Link 
                        to="/account-settings" 
                        onClick={() => setIsAccountDropdownOpen(false)}
                        className="flex items-center gap-3 px-4 py-3 text-sm font-bold text-slate-700 hover:bg-slate-50 rounded-xl transition-colors group"
                      >
                        <Settings className="w-4 h-4 text-slate-400 group-hover:text-blue-500 transition-colors" />
                        Account Settings
                      </Link>
                      <div className="my-1 border-t border-slate-100"></div>
                      <button 
                        onClick={handleLogout}
                        className="flex items-center gap-3 px-4 py-3 text-sm font-bold text-red-600 hover:bg-red-50 rounded-xl transition-colors w-full text-left group"
                      >
                        <LogOut className="w-4 h-4 text-red-400 group-hover:text-red-600 transition-colors" />
                        Logout
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Mobile Header Elements */}
          <div className="flex lg:hidden items-center gap-2">
            <button className="p-2 text-slate-600 hover:bg-slate-50 rounded-full transition-colors">
              <Heart className="w-5 h-5" />
            </button>
            <button className="p-2 text-slate-600 hover:bg-slate-50 rounded-full transition-colors relative">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
            </button>
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-slate-900 bg-slate-50 rounded-xl ml-1"
            >
              {isMobileMenuOpen ? <LogIn className="w-6 h-6 rotate-90" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Location Bar (Visible only on mobile) */}
      <div className="lg:hidden border-t border-slate-100 bg-white px-4 py-2.5 flex items-center justify-between">
        <button 
          onClick={() => setIsLocationDropdownOpen(!isLocationDropdownOpen)}
          className="flex items-center gap-2 text-slate-700 bg-slate-50 px-3 py-1.5 rounded-full border border-slate-200"
        >
          <MapPin className="w-3.5 h-3.5 text-blue-600" />
          <span className="text-xs font-bold truncate max-w-[150px]">{location}</span>
          <ChevronDown className={`w-3 h-3 text-slate-400 transition-transform ${isLocationDropdownOpen ? 'rotate-180' : ''}`} />
        </button>
        <Link to="/search" className="text-blue-600 bg-blue-50 p-1.5 rounded-lg">
          <Search className="w-4.5 h-4.5" />
        </Link>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-white border-b border-slate-200 shadow-2xl py-6 px-4 flex flex-col gap-5 z-50 animate-in slide-in-from-top-2 duration-200">
           <div className="flex flex-col gap-4">
             <Link to="/" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-black text-slate-900">Home</Link>
             <Link to="/categories" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-black text-slate-600">Categories</Link>
             <Link to="/top-rated" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-black text-slate-600">Top Rated</Link>
             <Link to="/offers" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-black text-slate-600">Offers</Link>
           </div>
           
           {!user ? (
             <div className="grid grid-cols-2 gap-3 pt-4 border-t border-slate-100">
               <Link to="/login" onClick={() => setIsMobileMenuOpen(false)} className="flex items-center justify-center bg-slate-50 text-slate-900 py-3.5 rounded-2xl font-black uppercase text-[10px] tracking-widest border border-slate-200">
                 Login
               </Link>
               <Link to="/register" onClick={() => setIsMobileMenuOpen(false)} className="flex items-center justify-center bg-slate-900 text-white py-3.5 rounded-2xl font-black uppercase text-[10px] tracking-widest shadow-lg shadow-slate-200">
                 Register
               </Link>
             </div>
           ) : (
             <div className="pt-4 border-t border-slate-100">
               <div className="flex items-center gap-4 mb-5 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                 <div className="w-12 h-12 rounded-2xl bg-blue-600 flex items-center justify-center text-white font-bold text-xl shadow-md border-2 border-white">
                    {user.avatar_url ? (
                      <img src={user.avatar_url} alt={user.full_name} className="w-full h-full object-cover" />
                    ) : (
                      user.full_name?.charAt(0).toUpperCase() || 'U'
                    )}
                 </div>
                 <div className="min-w-0">
                    <p className="text-[10px] font-black text-blue-600 uppercase tracking-widest mb-1">Signed in as</p>
                    <p className="text-base font-black text-slate-900 truncate leading-none">{user.full_name}</p>
                    <p className="text-xs font-medium text-slate-500 truncate mt-1">{user.email}</p>
                 </div>
               </div>
               <div className="grid grid-cols-2 gap-3">
                 <Link to="/profile" onClick={() => setIsMobileMenuOpen(false)} className="flex items-center justify-center gap-2 bg-white border border-slate-200 text-slate-700 py-3 rounded-xl font-bold">
                   <LayoutDashboard className="w-4 h-4" /> Dashboard
                 </Link>
                 <Link to="/account-settings" onClick={() => setIsMobileMenuOpen(false)} className="flex items-center justify-center gap-2 bg-white border border-slate-200 text-slate-700 py-3 rounded-xl font-bold">
                   <Settings className="w-4 h-4" /> Settings
                 </Link>
               </div>
               <button onClick={handleLogout} className="w-full mt-3 py-3.5 text-red-600 font-black uppercase text-[10px] tracking-widest bg-red-50 rounded-xl border border-red-100">Sign Out</button>
             </div>
           )}

           <Link to="/dashboard" onClick={() => setIsMobileMenuOpen(false)} className="flex items-center justify-center gap-2 bg-blue-600 text-white py-4 rounded-2xl font-black uppercase text-[10px] tracking-widest mt-2 shadow-lg shadow-blue-100">
             <Store className="w-5 h-5" /> For Shop Owners
           </Link>
        </div>
      )}
    </header>
  );
}
