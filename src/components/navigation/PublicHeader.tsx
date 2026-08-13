import { useState, useRef, useEffect } from 'react';
import { Link, useNavigate, useLocation, useSearchParams } from 'react-router-dom';
import { MapPin, ChevronDown, User, Store, LogOut, ShieldCheck, Grid, Star, Tag, Compass, Sparkles } from 'lucide-react';
import { useLocationContext } from '../../contexts/LocationContext';
import { useAuth, UserRole } from '../../contexts/AuthContext';

export default function PublicHeader() {
  const navigate = useNavigate();
  const routerLocation = useLocation();
  const [searchParams] = useSearchParams();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLocationDropdownOpen, setIsLocationDropdownOpen] = useState(false);
  const [isOwnerDropdownOpen, setIsOwnerDropdownOpen] = useState(false);
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);

  const { location, setLocation, availableLocations } = useLocationContext();
  const { user, role, logout, setLoginModalOpen, showToast } = useAuth();

  const locationRef = useRef<HTMLDivElement>(null);
  const ownerRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      const target = event.target as Node;
      if (locationRef.current && !locationRef.current.contains(target)) {
        setIsLocationDropdownOpen(false);
      }
      if (ownerRef.current && !ownerRef.current.contains(target)) {
        setIsOwnerDropdownOpen(false);
      }
      if (profileRef.current && !profileRef.current.contains(target)) {
        setIsProfileDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleOwnerAction = (action: string) => {
    setIsOwnerDropdownOpen(false);
    setIsMobileMenuOpen(false);
    
    if (action === 'login') {
      showToast('Shop owner login will be connected later.', 'info');
    } else {
      showToast(`${action} portal will be connected in the next step.`, 'info');
    }
  };

  const handleCustomerOnlyClick = (path: string) => {
    if (role !== 'customer') {
      showToast('Please login to access your customer account.', 'error');
      setLoginModalOpen(true);
    } else {
      navigate(path);
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Logo & Location Selector */}
          <div className="flex items-center gap-6 flex-shrink-0">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white font-bold text-xl tracking-tighter shadow-sm hover:scale-105 transition-transform">
                N
              </div>
              <span className="font-outfit text-2xl font-bold text-slate-900 tracking-tight">
                Nexora<span className="text-blue-600">.</span>
              </span>
            </Link>

            {/* Location selector */}
            <div className="relative" ref={locationRef}>
              <button 
                onClick={() => setIsLocationDropdownOpen(!isLocationDropdownOpen)}
                className="flex items-center gap-2 bg-slate-50 hover:bg-slate-100 border border-slate-200 px-3.5 py-1.5 rounded-full transition-colors shadow-2xs"
              >
                <div className="w-6 h-6 bg-blue-50 rounded-full flex items-center justify-center">
                  <MapPin className="w-3.5 h-3.5 text-blue-600" />
                </div>
                <div className="flex flex-col items-start text-left">
                  <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider leading-none mb-0.5">Location</span>
                  <span className="text-xs font-bold text-slate-800 leading-tight">{location}</span>
                </div>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400 ml-0.5" />
              </button>

              {isLocationDropdownOpen && (
                <div className="absolute top-full left-0 mt-2 w-56 bg-white border border-slate-200 rounded-2xl shadow-xl z-50 overflow-hidden">
                  <div className="p-3 bg-slate-50 border-b border-slate-100">
                    <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Select Location</p>
                  </div>
                  <div className="p-1 max-h-60 overflow-y-auto">
                    {availableLocations.map((loc) => (
                      <button
                        key={loc}
                        onClick={() => {
                          setLocation(loc);
                          setIsLocationDropdownOpen(false);
                          showToast(`Location set to ${loc}`, 'success');
                          if (routerLocation.pathname === '/salons' || routerLocation.pathname === '/search') {
                            const params = new URLSearchParams(searchParams);
                            params.set('loc', loc);
                            navigate(`${routerLocation.pathname}?${params.toString()}`);
                          }
                        }}
                        className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-bold transition-colors ${
                          location === loc 
                            ? 'bg-blue-50 text-blue-700' 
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

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6">
            <Link to="/" className="text-xs font-extrabold uppercase tracking-wider text-slate-900 hover:text-blue-600 transition-colors">Home</Link>
            <button 
              onClick={() => showToast('Categories available inside service exploration.', 'info')}
              className="text-xs font-extrabold uppercase tracking-wider text-slate-600 hover:text-blue-600 transition-colors flex items-center gap-1.5"
            >
              <Grid className="w-4 h-4" /> Categories
            </button>
            <button 
              onClick={() => showToast('Scroll down to Top Rated Businesses section.', 'info')}
              className="text-xs font-extrabold uppercase tracking-wider text-slate-600 hover:text-blue-600 transition-colors flex items-center gap-1.5"
            >
              <Star className="w-4 h-4 text-amber-500 fill-amber-500" /> Top Rated
            </button>
            <button 
              onClick={() => showToast('Scroll down to check live verified Offers.', 'info')}
              className="text-xs font-extrabold uppercase tracking-wider text-slate-600 hover:text-blue-600 transition-colors flex items-center gap-1.5"
            >
              <Tag className="w-4 h-4 text-emerald-500" /> Offers
            </button>

            {/* "For Shop Owners" Dropdown */}
            <div className="relative" ref={ownerRef}>
              <button 
                onClick={() => setIsOwnerDropdownOpen(!isOwnerDropdownOpen)}
                className="text-xs font-extrabold uppercase tracking-wider text-blue-600 hover:text-blue-700 transition-colors flex items-center gap-1"
              >
                For Shop Owners <ChevronDown className="w-3.5 h-3.5" />
              </button>

              {isOwnerDropdownOpen && (
                <div className="absolute right-0 top-full mt-2 w-64 bg-white border border-slate-200 rounded-2xl shadow-xl z-50 overflow-hidden">
                  <div className="p-3 bg-slate-50 border-b border-slate-100">
                    <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Business Partnerships</p>
                  </div>
                  <div className="p-1.5 flex flex-col gap-0.5">
                    <button
                      onClick={() => handleOwnerAction('login')}
                      className="w-full text-left px-3.5 py-2.5 rounded-xl hover:bg-slate-50 text-xs font-bold text-slate-800 flex items-center gap-2"
                    >
                      <Store className="w-4 h-4 text-indigo-600" />
                      Shop Owner Login
                    </button>
                    <button
                      onClick={() => handleOwnerAction('Create Free Website')}
                      className="w-full text-left px-3.5 py-2.5 rounded-xl hover:bg-slate-50 text-xs font-bold text-slate-800 flex items-center gap-2"
                    >
                      <Compass className="w-4 h-4 text-blue-600" />
                      Create Free Website (0% Fee)
                    </button>
                    <button
                      onClick={() => handleOwnerAction('Growth Partner')}
                      className="w-full text-left px-3.5 py-2.5 rounded-xl hover:bg-slate-50 text-xs font-bold text-slate-800 flex items-center gap-2"
                    >
                      <Sparkles className="w-4 h-4 text-emerald-600" />
                      Growth Partner Hub (Commission)
                    </button>
                    <button
                      onClick={() => handleOwnerAction('Brand Portal')}
                      className="w-full text-left px-3.5 py-2.5 rounded-xl hover:bg-slate-50 text-xs font-bold text-slate-800 flex items-center gap-2"
                    >
                      <ShieldCheck className="w-4 h-4 text-amber-600" />
                      Distributor & Brand Portal
                    </button>
                  </div>
                </div>
              )}
            </div>
          </nav>

          {/* Desktop Right Actions (Context-sensitive based on role/auth) */}
          <div className="hidden lg:flex items-center gap-3">
            {role === 'guest' ? (
              <button 
                onClick={() => setLoginModalOpen(true)}
                className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-full text-xs font-extrabold uppercase tracking-wider transition-all shadow-xs"
              >
                <User className="w-4 h-4" /> Login / Register
              </button>
            ) : role === 'customer' ? (
              /* Simple customer account menu inside public header */
              <div className="relative" ref={profileRef}>
                <button 
                  onClick={() => setIsProfileDropdownOpen(!isProfileDropdownOpen)}
                  className="flex items-center gap-2 bg-slate-100 hover:bg-slate-200 px-4 py-2 rounded-full transition-all"
                >
                  <img 
                    src={user?.avatar_url || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=120'} 
                    alt="profile" 
                    className="w-6 h-6 rounded-full object-cover border border-slate-300" 
                  />
                  <span className="text-xs font-bold text-slate-800">{user?.full_name}</span>
                  <ChevronDown className="w-3.5 h-3.5 text-slate-500" />
                </button>

                {isProfileDropdownOpen && (
                  <div className="absolute right-0 top-full mt-2 w-52 bg-white border border-slate-200 rounded-2xl shadow-xl z-50 overflow-hidden">
                    <div className="p-3 bg-blue-50 border-b border-blue-100/50">
                      <p className="text-[9px] font-black text-blue-600 uppercase tracking-widest leading-none">Customer Account</p>
                      <p className="text-xs font-bold text-slate-800 mt-1 truncate">{user?.email}</p>
                    </div>
                    <div className="p-1 flex flex-col gap-0.5">
                      <Link 
                        to="/profile" 
                        onClick={() => setIsProfileDropdownOpen(false)}
                        className="w-full text-left px-3.5 py-2.5 rounded-xl hover:bg-slate-50 text-xs font-bold text-slate-700 block"
                      >
                        My Nexora Dashboard
                      </Link>
                      <Link 
                        to="/account-settings" 
                        onClick={() => setIsProfileDropdownOpen(false)}
                        className="w-full text-left px-3.5 py-2.5 rounded-xl hover:bg-slate-50 text-xs font-bold text-slate-700 block"
                      >
                        Account Settings
                      </Link>
                      <button 
                        onClick={async () => { await logout(); setIsProfileDropdownOpen(false); navigate('/register'); }}
                        className="w-full text-left px-3.5 py-2.5 rounded-xl hover:bg-rose-50 text-rose-600 text-xs font-bold flex items-center gap-2"
                      >
                        <LogOut className="w-4 h-4" /> Logout
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              /* Other logged-in roles (shop_owner, partner, distributor, super_admin) */
              <div className="flex items-center gap-2">
                <Link 
                  to={role === 'shop_owner' ? '/dashboard' : '/'}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2.5 rounded-full text-xs font-extrabold uppercase tracking-wider transition-all shadow-xs"
                >
                  {role === 'shop_owner' ? 'Business Dashboard' : `${role.replace('_', ' ')} Panel`}
                </Link>
                <button 
                  onClick={async () => { await logout(); navigate('/register'); }}
                  className="p-2.5 text-slate-500 hover:text-rose-600 bg-slate-50 hover:bg-rose-50 rounded-full transition-colors border border-slate-200"
                  title="Logout"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>

          {/* Mobile Hamburguer / Actions */}
          <div className="flex lg:hidden items-center gap-2">
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2.5 text-slate-800 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-full transition-colors"
            >
              <span className="sr-only">Toggle Menu</span>
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d={isMobileMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
              </svg>
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {isMobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-white border-b border-slate-200 shadow-xl py-6 px-5 flex flex-col gap-4 animate-in fade-in slide-in-from-top-2 duration-200 z-50">
          {/* Mobile Location Selector */}
          <div className="flex flex-col gap-1.5 pb-3 border-b border-slate-100 text-left">
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none">Your Location</span>
            <div className="flex items-center gap-2 mt-1">
              <div className="w-8 h-8 bg-blue-50 rounded-lg flex items-center justify-center flex-shrink-0">
                <MapPin className="w-4 h-4 text-blue-600" />
              </div>
              <select
                value={location}
                onChange={(e) => {
                  const loc = e.target.value;
                  setLocation(loc);
                  showToast(`Location set to ${loc}`, 'success');
                  if (routerLocation.pathname === '/salons' || routerLocation.pathname === '/search') {
                    const params = new URLSearchParams(searchParams);
                    params.set('loc', loc);
                    navigate(`${routerLocation.pathname}?${params.toString()}`);
                  }
                }}
                className="bg-slate-50 border border-slate-200 rounded-xl px-2.5 py-1.5 text-xs font-bold text-slate-800 outline-none focus:border-blue-500 flex-grow"
              >
                {availableLocations.map((loc) => (
                  <option key={loc} value={loc}>{loc}</option>
                ))}
              </select>
            </div>
          </div>

          <Link to="/" onClick={() => setIsMobileMenuOpen(false)} className="text-sm font-extrabold text-slate-900 uppercase tracking-wider">Home</Link>
          <button 
            onClick={() => { setIsMobileMenuOpen(false); showToast('Categories can be explored in the listings grid.', 'info'); }}
            className="text-sm font-extrabold text-slate-600 hover:text-blue-600 transition-colors flex items-center gap-2 text-left uppercase tracking-wider"
          >
            <Grid className="w-4.5 h-4.5" /> Categories
          </button>
          <button 
            onClick={() => { setIsMobileMenuOpen(false); showToast('Scroll down to Top Rated salons.', 'info'); }}
            className="text-sm font-extrabold text-slate-600 hover:text-blue-600 transition-colors flex items-center gap-2 text-left uppercase tracking-wider"
          >
            <Star className="w-4.5 h-4.5 text-amber-500 fill-amber-500" /> Top Rated
          </button>
          <button 
            onClick={() => { setIsMobileMenuOpen(false); showToast('Check Offers & discounts carousel below.', 'info'); }}
            className="text-sm font-extrabold text-slate-600 hover:text-blue-600 transition-colors flex items-center gap-2 text-left uppercase tracking-wider"
          >
            <Tag className="w-4.5 h-4.5 text-emerald-500" /> Offers
          </button>

          <div className="h-px bg-slate-100 my-2"></div>

          {/* Business Partnerships Links */}
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none">For Shop Owners</p>
          <button
            onClick={() => handleOwnerAction('login')}
            className="text-xs font-bold text-indigo-600 flex items-center gap-2.5 py-1 text-left"
          >
            <Store className="w-4 h-4" /> Shop Owner Login
          </button>
          <button
            onClick={() => handleOwnerAction('Create Free Website')}
            className="text-xs font-bold text-slate-700 flex items-center gap-2.5 py-1 text-left"
          >
            <Compass className="w-4 h-4" /> Create Free Website (0% Fee)
          </button>
          <button
            onClick={() => handleOwnerAction('Growth Partner')}
            className="text-xs font-bold text-emerald-600 flex items-center gap-2.5 py-1 text-left"
          >
            <Sparkles className="w-4 h-4" /> Growth Partner Hub
          </button>

          <div className="h-px bg-slate-100 my-2"></div>

          {/* User Auth Footer for Mobile */}
          {role === 'guest' ? (
            <button 
              onClick={() => { setIsMobileMenuOpen(false); setLoginModalOpen(true); }}
              className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white w-full py-3.5 rounded-2xl text-xs font-bold uppercase tracking-wider transition-all shadow-sm"
            >
              <User className="w-4 h-4" /> Login / Register
            </button>
          ) : (
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-3 p-3 bg-slate-50 border border-slate-100 rounded-xl">
                <img 
                  src={user?.avatar_url || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=120'} 
                  alt="avatar" 
                  className="w-10 h-10 rounded-full object-cover" 
                />
                <div className="text-left">
                  <p className="text-xs font-extrabold text-slate-900 leading-tight font-outfit">{user?.full_name}</p>
                  <p className="text-[10px] text-slate-500 font-semibold">{user?.email}</p>
                </div>
              </div>
              
              {role === 'customer' && (
                <div className="flex flex-col gap-2 mt-1">
                  <Link 
                    to="/profile" 
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="text-center py-2.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl text-[11px] font-bold text-slate-800"
                  >
                    My Nexora Dashboard
                  </Link>
                  <Link 
                    to="/account-settings" 
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="text-center py-2.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl text-[11px] font-bold text-slate-800"
                  >
                    Account Settings
                  </Link>
                </div>
              )}

              <button 
                onClick={async () => { await logout(); setIsMobileMenuOpen(false); navigate('/register'); }}
                className="flex items-center justify-center gap-2 bg-rose-50 hover:bg-rose-100 text-rose-600 w-full py-3 rounded-2xl text-xs font-bold uppercase tracking-wider transition-all border border-rose-100 mt-2"
              >
                <LogOut className="w-4 h-4" strokeWidth={2.5} /> Logout Account
              </button>
            </div>
          )}
        </div>
      )}
    </header>
  );
}
