import { ReactNode } from 'react';
import { Compass, Scissors, Calendar, Gift, User, Heart, Bell, Globe, ArrowLeft, ArrowRight, ShieldCheck, Tag, Info, Landmark } from 'lucide-react';
import { Link } from 'react-router-dom';

// Universal beautiful layout card wrapper for consistent rendering
function PlaceholderCard({ 
  title, 
  subtitle, 
  description, 
  icon: Icon, 
  badge, 
  color = 'blue',
  children 
}: { 
  title: string; 
  subtitle: string; 
  description: string; 
  icon: any; 
  badge?: string; 
  color?: 'blue' | 'indigo' | 'emerald' | 'amber' | 'rose';
  children?: ReactNode;
}) {
  const colorMap = {
    blue: { bg: 'bg-blue-50', text: 'text-blue-600', border: 'border-blue-100', accent: 'bg-blue-600' },
    indigo: { bg: 'bg-indigo-50', text: 'text-indigo-600', border: 'border-indigo-100', accent: 'bg-indigo-600' },
    emerald: { bg: 'bg-emerald-50', text: 'text-emerald-600', border: 'border-emerald-100', accent: 'bg-emerald-600' },
    amber: { bg: 'bg-amber-50', text: 'text-amber-600', border: 'border-amber-100', accent: 'bg-amber-600' },
    rose: { bg: 'bg-rose-50', text: 'text-rose-600', border: 'border-rose-100', accent: 'bg-rose-600' },
  };

  const style = colorMap[color];

  return (
    <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 max-w-2xl mx-auto shadow-xs text-left relative overflow-hidden">
      {/* Corner Accent Circle */}
      <div className={`absolute top-0 right-0 w-32 h-32 ${style.bg} rounded-full blur-2xl -mr-10 -mt-10 pointer-events-none`} />

      <div className="flex flex-col sm:flex-row items-start gap-5 relative z-10">
        <div className={`p-4 ${style.bg} border ${style.border} rounded-2xl text-blue-600 flex-shrink-0`}>
          <Icon className={`w-8 h-8 ${style.text}`} />
        </div>
        
        <div className="flex-grow">
          <div className="flex flex-wrap items-center gap-2 mb-1.5">
            <span className={`text-[10px] font-black uppercase tracking-widest ${style.text}`}>{subtitle}</span>
            {badge && (
              <span className="px-2 py-0.5 bg-slate-100 text-slate-600 border border-slate-200 text-[9px] font-bold rounded-full">
                {badge}
              </span>
            )}
          </div>
          
          <h2 className="text-xl font-extrabold text-slate-900 tracking-tight font-outfit mb-2">{title}</h2>
          <p className="text-xs text-slate-500 font-semibold leading-relaxed mb-6">{description}</p>
          
          {children}
        </div>
      </div>
    </div>
  );
}

// 1. PUBLIC ROUTE PLACEHOLDERS
export function PublicSearchPlaceholder() {
  return (
    <div className="py-16 px-4">
      <PlaceholderCard
        title="Nexora Global Search Hub"
        subtitle="Public Discovery"
        description="Search active beauty services, spa procedures, and certified salon owners around your area with integrated price comparisons."
        icon={Compass}
        badge="Active"
        color="blue"
      >
        <div className="bg-slate-50 border border-slate-200 p-4 rounded-2xl flex flex-col gap-3">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-700">
            <Info className="w-4 h-4 text-blue-600" />
            <span>Search parameters loaded from Location Context.</span>
          </div>
          <div className="text-[11px] text-slate-500 font-semibold leading-relaxed">
            Search listings are automatically filtered to show verified salons. Try selecting a different location in the header above!
          </div>
          <Link to="/" className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 hover:text-blue-700">
            Return to Homepage <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </PlaceholderCard>
    </div>
  );
}

export function SalonsListPlaceholder() {
  return (
    <div className="py-16 px-4">
      <PlaceholderCard
        title="Verified Salons & Spas Directory"
        subtitle="Verified Listings"
        description="Browse through the official Nexora-registered beauty parlors, hair styling studios, and wellness centers."
        icon={Scissors}
        badge="Sovereign"
        color="blue"
      >
        <div className="flex flex-col gap-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-bold text-slate-700">
            <div className="p-3.5 bg-slate-50 border border-slate-150 rounded-xl">
              📍 Malviya Nagar, Jaipur
              <p className="text-[10px] text-slate-400 font-medium mt-0.5">3 active partners</p>
            </div>
            <div className="p-3.5 bg-slate-50 border border-slate-150 rounded-xl">
              📍 Vaishali Nagar, Jaipur
              <p className="text-[10px] text-slate-400 font-medium mt-0.5">Live onboarding</p>
            </div>
          </div>
          <Link to="/" className="text-xs font-bold text-blue-600 hover:text-blue-700">
            ← Explore Salon Spotlights
          </Link>
        </div>
      </PlaceholderCard>
    </div>
  );
}

export function SingleSalonPlaceholder() {
  return (
    <div className="py-16 px-4">
      <PlaceholderCard
        title="White-label Salon Website Preview"
        subtitle="White-label Domain"
        description="Nexora custom white-label websites are 100% free with no monthly subscription fees. This page renders the owner's custom design."
        icon={Globe}
        badge="0% Monthly Fee"
        color="blue"
      >
        <div className="bg-slate-50 border border-slate-200 p-4 rounded-2xl text-xs font-bold text-slate-600 leading-relaxed">
          <p className="text-slate-900 font-extrabold mb-1">Nexora Sovereign Booking Policy:</p>
          Each salon website includes direct service configurations, real-time slots availability, and direct customer cashback ledgers.
          <div className="mt-3">
            <Link to="/" className="text-blue-600 hover:text-blue-700">
              ← Return to public Operating System
            </Link>
          </div>
        </div>
      </PlaceholderCard>
    </div>
  );
}

// 2. CUSTOMER ROUTE PLACEHOLDERS
export function CustomerHomePlaceholder() {
  return (
    <PlaceholderCard
      title="My Customer App Workspace"
      subtitle="Private Portal"
      description="Welcome back, Ananya! Explore nearby premium services, apply your cashback vouchers, and trace your live ledger booking histories."
      icon={Compass}
      badge="Verified Customer"
      color="blue"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="p-4 bg-emerald-500/5 border border-emerald-500/10 rounded-2xl text-left">
          <p className="text-[10px] font-black uppercase text-emerald-600 tracking-wider">My Cashback Wallet</p>
          <p className="text-lg font-black text-emerald-700 mt-1">₹450.00</p>
          <span className="text-[9px] text-slate-400 font-semibold">100% safe verified ledger</span>
        </div>
        <div className="p-4 bg-blue-50 border border-blue-100 rounded-2xl text-left">
          <p className="text-[10px] font-black uppercase text-blue-600 tracking-wider">Active Bookings</p>
          <p className="text-lg font-black text-blue-700 mt-1">0 Pending</p>
          <span className="text-[9px] text-slate-400 font-semibold">Schedule a service below</span>
        </div>
      </div>
    </PlaceholderCard>
  );
}

export function CustomerBookingsPlaceholder() {
  return (
    <PlaceholderCard
      title="My Verified Ledger Appointments"
      subtitle="Sovereign Bookings"
      description="View your active and previous beauty appointments. All bookings are protected by double-entry ledger audits to prevent fake statuses."
      icon={Calendar}
      badge="Audit Protected"
      color="blue"
    >
      <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 text-center">
        <p className="text-xs font-bold text-slate-700 mb-1">No active appointments found</p>
        <p className="text-[11px] text-slate-400 font-semibold max-w-xs mx-auto mb-4">
          Book your first appointment at Vogue Craft Salon & Spa or Bella Vista Luxury Care to activate ledger rewards.
        </p>
        <Link to="/" className="inline-flex items-center gap-1.5 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl text-xs font-bold transition-all shadow-2xs">
          Explore Salons Now <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </PlaceholderCard>
  );
}

export function CustomerRewardsPlaceholder() {
  return (
    <PlaceholderCard
      title="Rewards & Cashback Wallet Ledgers"
      subtitle="15% QR benefits"
      description="Every successful transaction made using the official Nexora QR generates up to 15% reward benefit value as configured by the shop owner."
      icon={Gift}
      badge="Rewards Ledger"
      color="emerald"
    >
      <div className="bg-slate-50 border border-slate-200 p-4 rounded-2xl text-left">
        <h4 className="text-xs font-extrabold text-slate-900 mb-2">QR Platform Rules:</h4>
        <ul className="space-y-1.5 text-[10px] text-slate-500 font-semibold">
          <li>• Nexora charges 10% per successful booking to power your free white-label app.</li>
          <li>• Only official Nexora QR payments are accepted; personal QR codes are disabled.</li>
          <li>• Rewards are added instantly upon ledger check out confirmation.</li>
        </ul>
      </div>
    </PlaceholderCard>
  );
}

export function CustomerWishlistPlaceholder() {
  return (
    <PlaceholderCard
      title="My Saved Beauty & Wellness Spaces"
      subtitle="Wishlist"
      description="Keep track of your favorite premium spas, luxury hair styling bars, and local facial clinics for easy recurring booking access."
      icon={Heart}
      badge="Saved Studios"
      color="rose"
    >
      <div className="border border-dashed border-slate-200 rounded-2xl p-6 text-center text-slate-400">
        <p className="text-xs font-bold">Your wishlist is currently empty</p>
        <p className="text-[10px] mt-0.5">Click the heart button on verified salon cards to add them here.</p>
      </div>
    </PlaceholderCard>
  );
}

export function CustomerNotificationsPlaceholder() {
  return (
    <PlaceholderCard
      title="Sovereign Push Notifications"
      subtitle="Real-time Ingress"
      description="Receive direct, un-faked event updates regarding your booking confirmations, active cashbacks, and daily payout checks."
      icon={Bell}
      badge="Live Ingress"
      color="blue"
    >
      <div className="space-y-2">
        <div className="p-3 bg-blue-50 border border-blue-100/50 rounded-xl">
          <p className="text-xs font-bold text-slate-800">🎉 15% Reward Activated!</p>
          <p className="text-[10px] text-slate-500 mt-0.5">Use Nexora QR at Vogue Craft Salon to save instantly.</p>
        </div>
        <div className="p-3 bg-slate-50 border border-slate-150 rounded-xl">
          <p className="text-xs font-bold text-slate-800">✅ Ledger Verification Success</p>
          <p className="text-[10px] text-slate-500 mt-0.5">Your appointment payout is settled.</p>
        </div>
      </div>
    </PlaceholderCard>
  );
}

export function CustomerProfilePlaceholder() {
  return (
    <PlaceholderCard
      title="Customer Account Profile Settings"
      subtitle="Client Settings"
      description="Manage your profile information, view active reservation tokens, and configure secure authentication credentials."
      icon={User}
      badge="Ananya Sharma"
      color="blue"
    >
      <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl text-xs font-bold text-slate-600">
        <p className="text-slate-950 font-extrabold mb-1">Verification Status:</p>
        Email verified & phone mapped securely.
      </div>
    </PlaceholderCard>
  );
}

// 3. OWNER ROUTE PLACEHOLDERS
export function OwnerDashboardPlaceholder() {
  return (
    <PlaceholderCard
      title="Shop Owner Analytics Dashboard"
      subtitle="Overview"
      description="Configure and trace your salon's daily ledger earnings, platform commissions, active customer rewards, and daily payout balances."
      icon={Compass}
      badge="Sovereign OS"
      color="indigo"
    >
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="p-4 bg-white border border-slate-200 rounded-2xl text-left">
          <p className="text-[9px] font-black text-slate-400 uppercase tracking-wider">Gross Booking Sales</p>
          <p className="text-base font-black text-slate-800 mt-0.5">₹24,850.00</p>
          <span className="text-[8px] text-slate-400">Total volume this week</span>
        </div>
        <div className="p-4 bg-white border border-slate-200 rounded-2xl text-left">
          <p className="text-[9px] font-black text-indigo-600 uppercase tracking-wider">Platform Fee (10%)</p>
          <p className="text-base font-black text-indigo-700 mt-0.5">₹2,485.00</p>
          <span className="text-[8px] text-slate-400">Nexora charges 10% per transaction</span>
        </div>
        <div className="p-4 bg-white border border-slate-200 rounded-2xl text-left">
          <p className="text-[9px] font-black text-emerald-600 uppercase tracking-wider">Payout Ready</p>
          <p className="text-base font-black text-emerald-700 mt-0.5">₹22,365.00</p>
          <span className="text-[8px] text-slate-400">Sent daily at 10:00 PM</span>
        </div>
      </div>
    </PlaceholderCard>
  );
}

export function OwnerServicesPlaceholder() {
  return (
    <PlaceholderCard
      title="Salon Services Configurator"
      subtitle="Manage Services"
      description="Add or edit your salon's catalog: specify prices, duration, slot capacities, and exclusive 15% client reward campaigns."
      icon={Scissors}
      badge="0% Host Fee"
      color="indigo"
    >
      <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4">
        <h4 className="text-xs font-extrabold text-slate-900 mb-2">My Services Directory</h4>
        <div className="space-y-2">
          <div className="flex justify-between items-center bg-white p-3 border border-slate-150 rounded-xl text-xs font-bold text-slate-700">
            <span>Premium Haircut & Styling</span>
            <span className="text-indigo-600">₹850.00</span>
          </div>
          <div className="flex justify-between items-center bg-white p-3 border border-slate-150 rounded-xl text-xs font-bold text-slate-700">
            <span>HydraFacial Glow Facial</span>
            <span className="text-indigo-600">₹1,500.00</span>
          </div>
        </div>
      </div>
    </PlaceholderCard>
  );
}

export function OwnerBookingsPlaceholder() {
  return (
    <PlaceholderCard
      title="Shop Bookings Ledger & Settlements"
      subtitle="Bookings & Ledger"
      description="Never overwrite or fake a balance. All transaction cash movements are strictly calculated from this historic booking ledger."
      icon={Calendar}
      badge="Ledger-based"
      color="indigo"
    >
      <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl text-xs font-bold text-slate-600 flex flex-col gap-2">
        <p className="text-slate-900 font-extrabold">Next Scheduled Settlement Run:</p>
        <div className="flex items-center gap-2 text-indigo-700 font-extrabold bg-indigo-50 border border-indigo-100 p-3 rounded-lg">
          <Landmark className="w-4 h-4" />
          <span>Today, 10:00 PM (IST) after final audit checks.</span>
        </div>
      </div>
    </PlaceholderCard>
  );
}

export function OwnerWebsitePlaceholder() {
  return (
    <PlaceholderCard
      title="Free White-label Custom Domain"
      subtitle="SaaS Site Builder"
      description="Configure your free salon website. Set up your brand logo, cover banner images, custom sub-domain name, and Google Maps location pins."
      icon={Globe}
      badge="Sovereign Website"
      color="indigo"
    >
      <div className="bg-slate-50 border border-slate-200 p-4 rounded-2xl text-left">
        <h4 className="text-xs font-extrabold text-slate-900 mb-2">White-label Domain Guidelines:</h4>
        <ul className="space-y-1.5 text-[10px] text-slate-500 font-semibold">
          <li>• 100% free with unlimited bandwidth.</li>
          <li>• Custom domain names can be linked at no monthly charge.</li>
          <li>• Nexora QR codes are automatically hardcoded onto client reservation pages.</li>
        </ul>
      </div>
    </PlaceholderCard>
  );
}
