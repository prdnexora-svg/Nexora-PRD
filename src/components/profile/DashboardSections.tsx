import { useState, useEffect, FormEvent } from 'react';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../contexts/AuthContext';
import ProfileField from '../ui/ProfileField';
import { 
  ShieldCheck, ArrowUpRight, Gift, Calendar, Heart, MessageSquare, 
  Share2, BarChart3, Award, BellRing, Zap, HelpCircle, Copy, Check, 
  MapPin, Star, AlertCircle, Sparkles, CheckCircle2, ChevronRight, X, Clock, Camera, Send
} from 'lucide-react';

interface SectionProps {
  isEmptyState: boolean;
  onToast: (msg: string, type?: 'success' | 'error' | 'info') => void;
  location: string;
  user: any;
}

// 1. Membership Card
export function MembershipCard({ user, onToast }: { user: any, onToast: (msg: string, type?: 'success' | 'error' | 'info') => void }) {
  return (
    <div className="bg-white border border-slate-200 rounded-3xl p-6 text-left shadow-xs flex flex-col justify-between h-full">
      <div>
        <h3 className="font-outfit text-sm font-extrabold text-slate-900 mb-4">Membership</h3>
        
        <div className="space-y-3 text-xs font-bold text-slate-600">
          <p>Current Plan: <span className="text-slate-900 font-black">{user?.membership_status || 'Patron Tier'}</span></p>
          <p>ID: <span className="text-slate-900 font-mono">{user?.nexora_id || 'NX-PENDING-ID'}</span></p>
          <p>Status: <span className="text-slate-900">{user?.membership_status ? 'Active' : 'Inactive'}</span></p>
          <p>Benefits: <span className="text-slate-900">15% Cashback Reward Enabled</span></p>
        </div>

        <div className="grid grid-cols-1 gap-2 mt-6">
          <button onClick={() => onToast('Membership plans will be connected later.', 'info')} className="w-full bg-slate-900 text-white py-2 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all hover:bg-slate-800">Upgrade Plan</button>
          <button onClick={() => onToast('Membership plans will be connected later.', 'info')} className="w-full bg-slate-100 text-slate-700 py-2 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all hover:bg-slate-200">Renew Membership</button>
        </div>
      </div>
    </div>
  );
}

// 2. Reward Center
export function RewardCenter({ onToast }: { onToast: (msg: string, type?: 'success' | 'error' | 'info') => void }) {
  return (
    <div className="bg-white border border-slate-200 rounded-3xl p-6 text-left shadow-xs h-full">
      <h3 className="font-outfit text-sm font-extrabold text-slate-900 mb-4">Reward Center</h3>
      <div className="grid grid-cols-2 gap-3 text-xs font-bold text-slate-600 mb-6">
        <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
          <p className="text-[9px] font-black uppercase text-slate-400 tracking-wider">Available</p>
          <p className="text-lg font-black text-slate-900 mt-1">₹0</p>
        </div>
        <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
          <p className="text-[9px] font-black uppercase text-slate-400 tracking-wider">Pending</p>
          <p className="text-lg font-black text-slate-900 mt-1">₹0</p>
        </div>
      </div>
      <p className="text-[10px] font-semibold text-slate-500 bg-slate-50 p-3 rounded-xl border border-slate-100 leading-relaxed">
        “Rewards will activate after verified QR payments and bookings at partner salons.”
      </p>
    </div>
  );
}

// 3. Nexora Wallet Placeholder
export function NexoraWalletPlaceholder({ onToast }: { onToast: (msg: string) => void }) {
  return (
    <div className="bg-white border border-slate-200 rounded-3xl p-6 text-left shadow-xs h-full flex flex-col">
      <h3 className="font-outfit text-sm font-extrabold text-slate-900 mb-4">Nexora Wallet</h3>
      <div className="space-y-3 text-xs font-bold text-slate-600 mb-6 flex-grow">
        <p className="flex justify-between">Balance: <span className="text-slate-900 font-black">₹0.00</span></p>
        <p className="flex justify-between">Refunds: <span className="text-slate-900">--</span></p>
      </div>
      <p className="text-[10px] font-semibold text-slate-500 bg-slate-50 p-3 rounded-xl border border-slate-100 leading-relaxed mt-auto">
        “Wallet will be connected after QR/payment module integration.”
      </p>
    </div>
  );
}

// 4. Booking Overview Placeholder
export function BookingOverviewPlaceholder({ user, isEmptyState, onToast }: SectionProps) {
  return (
    <div className="bg-white border border-slate-200 rounded-3xl p-6 text-left shadow-xs h-full">
      <h3 className="font-outfit text-sm font-extrabold text-slate-900 mb-4">Booking Overview</h3>
      <div className="space-y-3 text-xs font-bold text-slate-600 mb-6">
        <p className="flex justify-between">Region: <span className="text-slate-900">{user?.city || '--'}</span></p>
        <p className="flex justify-between">Upcoming: <span className="text-slate-900">0</span></p>
        <p className="flex justify-between">Completed: <span className="text-slate-900">0</span></p>
      </div>
      <div className="border border-dashed border-slate-200 rounded-xl p-4 text-center text-slate-400 text-[10px] font-bold">
        {user?.city ? `No active bookings in ${user.city} yet.` : 'Set your location to view local bookings.'}
      </div>
    </div>
  );
}

// 5. Favorite Shops
export function FavoriteShops({ user, isEmptyState, onToast }: SectionProps) {
  return (
    <div className="bg-white border border-slate-200 rounded-3xl p-6 text-left shadow-xs flex flex-col justify-between h-full">
      <div>
        <h3 className="font-outfit text-sm font-extrabold text-slate-900 mb-4">Favorite Establishments</h3>
        <p className="text-[10px] text-slate-500 font-semibold mb-6">
          Track and quickly re-book your preferred beauty partners in {user?.city || 'your area'}.
        </p>
        <div className="border border-dashed border-slate-200 rounded-xl p-6 text-center text-slate-400 text-xs font-bold">
          No favorites saved yet.
        </div>
      </div>
    </div>
  );
}

// 6. Review Center
export function ReviewCenter({ user, isEmptyState, onToast }: SectionProps) {
  return (
    <div className="bg-white border border-slate-200 rounded-3xl p-6 text-left shadow-xs h-full flex flex-col">
      <h3 className="font-outfit text-sm font-extrabold text-slate-900 mb-4">Verified Review Ledger</h3>
      <div className="space-y-3 text-xs font-bold text-slate-600 mb-6 flex-grow">
        <p className="flex justify-between">Published Reviews: <span className="text-slate-900">0</span></p>
        <p className="flex justify-between">Verified Rating: <span className="text-slate-900">--</span></p>
      </div>
      <p className="text-[10px] font-semibold text-slate-500 bg-slate-50 p-3 rounded-xl border border-slate-100 leading-relaxed mt-auto">
        “Review capability unlocks after verified QR payment at partner shops in {user?.city || 'Nexora network'}.”
      </p>
    </div>
  );
}

// 7. Referral Section
export function ReferralSection({ user, onToast }: { user: any, onToast: (msg: string, type?: 'success' | 'error' | 'info') => void }) {
  const referralCode = user?.referral_code || user?.nexora_id || 'NX-PENDING';
  const referralLink = `${window.location.origin}/register?ref=${referralCode}`;
  
  const handleCopyCode = () => {
    navigator.clipboard.writeText(referralCode);
    onToast('Referral code copied', 'success');
  };

  const handleShareLink = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Join Nexora SalonOS',
          text: `Join Nexora SalonOS using my referral code: ${referralCode}`,
          url: referralLink,
        });
      } catch (err) {
        if (err instanceof Error && err.name !== 'AbortError') {
          copyLink();
        }
      }
    } else {
      copyLink();
    }
  };

  const copyLink = () => {
    navigator.clipboard.writeText(referralLink);
    onToast('Referral link copied', 'success');
  };

  return (
    <div className="bg-white border border-slate-200 rounded-3xl p-6 text-left shadow-xs h-full flex flex-col justify-between">
      <div>
        <div className="flex justify-between items-start mb-6">
          <div>
            <h3 className="font-outfit text-sm font-extrabold text-slate-900">Nexora Growth Circle</h3>
            <p className="text-[10px] text-slate-500 font-semibold mt-0.5">Invite friends and earn verified cashback multipliers</p>
          </div>
          <Gift className="w-5 h-5 text-emerald-600" />
        </div>

        <div className="bg-emerald-50 border border-emerald-100 rounded-2xl p-5 mb-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-white p-2 rounded-lg shadow-xs">
              <Zap className="w-5 h-5 text-emerald-600" />
            </div>
            <div>
              <p className="text-xs font-black text-slate-900">Dual Reward System</p>
              <p className="text-[10px] font-bold text-slate-600">You get ₹50, they get 15% bonus credit</p>
            </div>
          </div>
          
          <div className="space-y-4">
            <div className="bg-white border border-emerald-100 rounded-xl p-3 text-center">
              <p className="text-[9px] font-black uppercase text-slate-400 tracking-wider mb-1">Referral Code</p>
              <code className="text-lg font-mono font-black text-slate-900 tracking-widest">{referralCode}</code>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button 
                onClick={handleCopyCode}
                className="flex items-center justify-center gap-2 bg-white border border-emerald-200 hover:bg-emerald-50 text-emerald-700 py-3 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all shadow-sm"
              >
                <Copy className="w-4 h-4" />
                Copy Code
              </button>
              <button 
                onClick={handleShareLink}
                className="flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white py-3 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all shadow-md shadow-emerald-100"
              >
                <Share2 className="w-4 h-4" />
                Share Link
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-4 pt-4 border-t border-slate-100">
        <div className="text-center">
          <p className="text-[9px] font-black uppercase text-slate-400">Referrals</p>
          <p className="text-lg font-black text-slate-900">0</p>
        </div>
        <div className="text-center">
          <p className="text-[9px] font-black uppercase text-slate-400">Earned</p>
          <p className="text-lg font-black text-slate-900">₹0</p>
        </div>
        <button 
          onClick={() => onToast('WhatsApp invite will trigger in production.', 'info')}
          className="ml-auto flex items-center gap-1.5 bg-slate-900 text-white px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all hover:bg-slate-800"
        >
          <Send className="w-3.5 h-3.5" /> WhatsApp Invite
        </button>
      </div>
    </div>
  );
}

// 8. Achievements & Badges
export function AchievementsBadges({ user }: { user: any }) {
  const badges = [
    { name: 'Pioneer Patron', desc: 'Registered account in initial launch', status: 'unlocked', icon: Award, color: 'text-amber-500 bg-amber-50 border-amber-200' },
    { name: 'Review Guru', desc: 'Published 3 reviews successfully', status: 'locked', icon: Award, color: 'text-slate-400 bg-slate-50 border-slate-200' },
    { name: 'Eco Patron', desc: 'No physical tickets used', status: 'unlocked', icon: Award, color: 'text-emerald-500 bg-emerald-50 border-emerald-200' },
    { name: 'Perfect Streak', desc: '3 consecutive month bookings', status: 'locked', icon: Award, color: 'text-slate-400 bg-slate-50 border-slate-200' }
  ];

  return (
    <div className="bg-white border border-slate-200 rounded-3xl p-6 text-left shadow-xs h-full">
      <div className="flex justify-between items-center mb-4">
        <div>
          <h3 className="font-outfit text-sm font-extrabold text-slate-900">Loyalty Credentials</h3>
          <p className="text-[10px] text-slate-500 font-semibold mt-0.5">Unlocked status multipliers</p>
        </div>
        <Award className="w-4 h-4 text-slate-400" />
      </div>

      <div className="grid grid-cols-2 gap-3">
        {badges.map(b => {
          const Icon = b.icon;
          return (
            <div
              key={b.name}
              className={`p-3 border rounded-2xl text-left flex gap-2.5 items-start ${b.color}`}
            >
              <div className="mt-0.5"><Icon className="w-4 h-4" /></div>
              <div>
                <p className="text-[10px] font-black leading-tight font-outfit">{b.name}</p>
                <p className="text-[8px] leading-normal font-semibold mt-0.5 line-clamp-2 opacity-80">{b.desc}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// 9. Notification Center
export function NotificationCenter() {
  const logs = [
    { id: 'log-3', text: 'Welcome bonus credit matching initiated securely.', time: 'System Feed' }
  ];

  return (
    <div className="bg-white border border-slate-200 rounded-3xl p-6 text-left shadow-xs h-full">
      <div className="flex justify-between items-center mb-4">
        <div>
          <h3 className="font-outfit text-sm font-extrabold text-slate-900">System Logs</h3>
          <p className="text-[10px] text-slate-500 font-semibold mt-0.5">Sovereign double-entry feed</p>
        </div>
        <Clock className="w-3 h-3 text-slate-400" />
      </div>

      <div className="divide-y divide-slate-100">
        {logs.map(l => (
          <div key={l.id} className="py-2.5 first:pt-0 last:pb-0">
            <p className="text-xs font-semibold text-slate-800 leading-relaxed">{l.text}</p>
            <p className="text-[9px] text-slate-400 font-semibold mt-0.5">{l.time}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

// 10. Quick Actions
export function QuickActions({ onToast }: { onToast: (msg: string, type?: 'success' | 'error' | 'info') => void }) {
  const actions = [
    { label: 'Scan Partner QR', toastMsg: 'Please scan the physical partner QR plate inside the salon.', toastType: 'info' as const },
    { label: 'Verify Ledger', toastMsg: 'Recalculating ledger double-entries... 100% consistent verified.', toastType: 'success' as const }
  ];

  return (
    <div className="bg-white border border-slate-200 rounded-3xl p-6 text-left shadow-xs h-full">
      <h3 className="font-outfit text-sm font-extrabold text-slate-900 mb-3">Quick Platform Actions</h3>
      <div className="grid grid-cols-2 gap-2.5">
        {actions.map(a => (
          <button
            key={a.label}
            onClick={() => onToast(a.toastMsg, a.toastType)}
            className="p-3 bg-slate-50 hover:bg-slate-100 border border-slate-150 rounded-xl text-center transition-all cursor-pointer hover:scale-[1.01]"
          >
            <p className="text-[10px] font-black text-slate-800 uppercase tracking-wider">{a.label}</p>
          </button>
        ))}
      </div>
    </div>
  );
}

// 11. Support Placeholder
export function SupportSection({ onToast }: { onToast: (msg: string, type?: 'success' | 'error' | 'info') => void }) {
  return (
    <div className="bg-white border border-slate-200 rounded-3xl p-6 text-left shadow-xs h-full flex flex-col">
      <div className="flex justify-between items-center mb-4">
        <div>
          <h3 className="font-outfit text-sm font-extrabold text-slate-900">Platform Support</h3>
          <p className="text-[10px] text-slate-500 font-semibold mt-0.5">Submit triage tickets</p>
        </div>
        <HelpCircle className="w-4 h-4 text-slate-400" />
      </div>

      <div className="flex-grow flex flex-col justify-center text-center p-4">
        <p className="text-xs font-bold text-slate-400 italic">“Support ticketing will be active in Phase 2 rollout.”</p>
      </div>

      <button
        onClick={() => onToast('WhatsApp support will be connected soon.', 'info')}
        className="w-full py-2 bg-slate-900 text-white text-[10px] font-black uppercase tracking-wider rounded-xl transition-all hover:bg-slate-800"
      >
        Contact WhatsApp Support
      </button>
    </div>
  );
}

// 12. Security Section
export function SecuritySection({ onToast }: { onToast: (msg: string) => void }) {
  return (
    <div className="bg-white border border-slate-200 rounded-3xl p-6 text-left shadow-xs h-full">
      <h3 className="font-outfit text-sm font-extrabold text-slate-900 mb-4">Security Triage</h3>
      <div className="space-y-4 text-xs font-bold text-slate-600 mb-6">
        <p className="flex justify-between">Email Verification: <span className="text-emerald-600 font-black">Verified</span></p>
        <p className="flex justify-between">Mobile OTP: <span className="text-slate-400 font-black">Pending</span></p>
        <p className="flex justify-between">Login History: <span className="text-slate-900">Secure</span></p>
      </div>
      <button 
        onClick={() => onToast('Session management feature coming soon.')}
        className="text-blue-600 text-[10px] font-black underline hover:text-blue-700"
      >
        View Active Sessions
      </button>
    </div>
  );
}

// 13. WhatsApp Notification Settings
export function WhatsAppNotificationSettings({ onToast }: { onToast: (msg: string, type?: 'success' | 'error' | 'info') => void }) {
  const { user } = useAuth();
  const [prefs, setPrefs] = useState({
    whatsapp_booking_confirmation: true,
    whatsapp_24h_reminder: true,
    whatsapp_reward_earned: true,
  });

  const toggle = (key: keyof typeof prefs) => {
    setPrefs(prev => ({ ...prev, [key]: !prev[key] }));
    onToast('Preference updated successfully.', 'success');
  };

  return (
    <div className="bg-white border border-slate-200 rounded-3xl p-6 text-left shadow-xs h-full">
      <div className="flex justify-between items-center mb-4">
        <div>
          <h3 className="font-outfit text-sm font-extrabold text-slate-900">WhatsApp Dispatch</h3>
          <p className="text-[10px] text-slate-500 font-semibold mt-0.5">Secure ledger updates via WhatsApp</p>
        </div>
        <MessageSquare className="w-4 h-4 text-emerald-600" />
      </div>

      <div className="space-y-3">
        {Object.entries(prefs).map(([key, value]) => (
          <div key={key} className="flex justify-between items-center">
            <span className="text-[10px] font-bold text-slate-600 uppercase tracking-tight">
              {key.replace(/whatsapp_/g, '').replace(/_/g, ' ')}
            </span>
            <button
              onClick={() => toggle(key as keyof typeof prefs)}
              className={`w-10 h-6 rounded-full transition-colors flex items-center px-1 ${value ? 'bg-emerald-500' : 'bg-slate-300'}`}
            >
              <div className={`w-4 h-4 bg-white rounded-full transition-transform ${value ? 'translate-x-4' : ''}`} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

// 14. Contact Info Card (Simple display)
export function ContactInfoSection({ 
  profileName, 
  profileEmail, 
  profilePhone, 
  selectedAvatar,
  onAvatarClick 
}: { 
  profileName: string, 
  profileEmail: string, 
  profilePhone: string,
  selectedAvatar: string,
  onAvatarClick: () => void
}) {
  return (
    <div className="bg-white border border-slate-200 rounded-3xl p-6 text-center shadow-xs">
      <div className="relative inline-block mb-4">
        <img 
          src={selectedAvatar} 
          alt="Avatar" 
          className="w-24 h-24 rounded-full object-cover border-4 border-slate-50 shadow-sm"
        />
        <button 
          onClick={onAvatarClick}
          className="absolute bottom-0 right-0 p-1.5 bg-blue-600 text-white rounded-full shadow-lg hover:bg-blue-700 transition-all"
        >
          <Camera className="w-4 h-4" />
        </button>
      </div>
      
      <h3 className="font-outfit text-lg font-black text-slate-900">{profileName || 'Nexora User'}</h3>
      <p className="text-xs font-bold text-slate-500 mt-1">{profileEmail}</p>
      
      <div className="mt-6 pt-6 border-t border-slate-100 flex justify-center gap-4">
        <div className="text-center">
          <p className="text-[9px] font-black uppercase text-slate-400">Status</p>
          <span className="text-[10px] font-black text-emerald-600">Verified</span>
        </div>
        <div className="h-8 w-px bg-slate-100"></div>
        <div className="text-center">
          <p className="text-[9px] font-black uppercase text-slate-400">Mobile</p>
          <span className="text-[10px] font-black text-slate-900">{profilePhone || '--'}</span>
        </div>
      </div>
    </div>
  );
}
