import React, { useState, useEffect, FormEvent } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useLocationContext } from '../contexts/LocationContext';
import { supabase } from '../lib/supabase';
import ProfileField from '../components/ui/ProfileField';
import { 
  User, Mail, MapPin, Phone, ShieldCheck, Gift, Calendar, Heart, 
  Sparkles, Clock, ArrowRight, Camera, CheckCircle2, Coins, LogOut, 
  Edit3, Save, Landmark, RefreshCw, AlertCircle, Share2, ShieldAlert,
  ChevronRight, Building, Map, Hash, HelpCircle, UserCheck, X,
  Facebook, MessageCircle, Twitter, Copy, Send
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  MembershipCard, RewardCenter, NexoraWalletPlaceholder, 
  BookingOverviewPlaceholder, FavoriteShops, ReviewCenter, 
  ReferralSection, AchievementsBadges, 
  NotificationCenter, QuickActions, SupportSection, ContactInfoSection, SecuritySection, WhatsAppNotificationSettings 
} from '../components/profile/DashboardSections';

// Preset avatars for the mock profile selection
const presetAvatars = [
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=120',
  'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=120',
  'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=120',
  'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=120',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=120'
];

export default function Profile() {
  const navigate = useNavigate();
  const { user, role, logout, showToast, setLoginModalOpen, isLoading: isAuthLoading } = useAuth();
  const { location, setLocation, availableLocations } = useLocationContext();

  // Automatic redirect if guest
  useEffect(() => {
    if (!isAuthLoading && role === 'guest') {
      navigate('/register');
    }
  }, [role, isAuthLoading, navigate]);

  // Page States
  const [activeTab, setActiveTab] = useState<'dashboard' | 'edit_profile' | 'notifications_privacy'>('dashboard');
  const [isLoading, setIsLoading] = useState(false);
  const [isEmptyState, setIsEmptyState] = useState(false);
  const [isAvatarPickerOpen, setIsAvatarPickerOpen] = useState(false);
  const [isSharing, setIsSharing] = useState(false);
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const [shareUrl, setShareUrl] = useState('');

  // Form Inputs & Persisted State
  const [profileName, setProfileName] = useState('');
  const [profilePhone, setProfilePhone] = useState('');
  const [profileCity, setProfileCity] = useState('');
  const [profileArea, setProfileArea] = useState('');
  const [profileGender, setProfileGender] = useState('Female');
  const [profileDob, setProfileDob] = useState('');
  const [selectedAvatar, setSelectedAvatar] = useState(presetAvatars[0]);

  // Sync with user from AuthContext
  useEffect(() => {
    if (user) {
      setProfileName(user.full_name || '');
      setProfilePhone(user.mobile_number || '');
      setProfileCity(user.city || '');
      setProfileArea(user.area || '');
      // Fallback for missing fields if not in AuthContext fetch
      if (user.avatar_url) setSelectedAvatar(user.avatar_url);
    }
  }, [user]);

  // Deep fetch for detailed profile fields if needed (though AuthContext does most)
  useEffect(() => {
    if (!user) return;

    async function loadDetailedProfile() {
      setIsLoading(true);
      const { data, error } = await (supabase
        .from('profiles') as any)
        .select('*')
        .eq('id', user!.id)
        .single();
      
      const profileData = data as any;
      if (profileData) {
        setProfileName(profileData.full_name || '');
        setProfilePhone(profileData.mobile_number || '');
        setProfileCity(profileData.city || '');
        setProfileArea(profileData.area || '');
        setProfileGender(profileData.gender || 'Female');
        setProfileDob(profileData.date_of_birth || '');
        if (profileData.avatar_url) setSelectedAvatar(profileData.avatar_url);
      }
      setIsLoading(false);
    }

    loadDetailedProfile();
  }, [user]);

  // Helper: Calculate profile completion %
  const calculateCompletion = () => {
    let score = 0;
    if (profileName?.trim()) score += 20;
    if (profilePhone?.trim()) score += 20;
    if (profileCity?.trim()) score += 20;
    if (profileArea?.trim()) score += 10;
    if (profileGender?.trim() && profileGender !== 'Prefer not to say') score += 10;
    if (profileDob?.trim()) score += 10;
    if (selectedAvatar) score += 10;
    return score;
  };

  const completionPct = calculateCompletion();

  useEffect(() => {
    const checkSession = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        showToast('Please login or register to access your profile.', 'error');
        navigate('/register');
      }
    };
    checkSession();
  }, [navigate]);

  // Save profile to Supabase
  const handleSaveProfile = async (e: FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setIsLoading(true);
    
    try {
      if (!profileName.trim()) {
        throw new Error('Name cannot be left blank.');
      }

      const { error } = await (supabase
        .from('profiles') as any)
        .update({
          full_name: profileName,
          mobile_number: profilePhone,
          city: profileCity,
          area: profileArea,
          gender: profileGender,
          date_of_birth: profileDob,
          avatar_url: selectedAvatar,
          profile_completed_percent: completionPct
        } as any)
        .eq('id', user.id);

      if (error) throw error;

      showToast('Your customer profile details have been securely committed to the database.', 'success');
      setActiveTab('dashboard');
    } catch (err: any) {
      const { getAuthErrorMessage } = await import('../lib/auth-helpers');
      showToast(getAuthErrorMessage(err), 'error');
    } finally {
      setIsLoading(false);
    }
  };

  // Toggle empty view simulator
  const handleToggleState = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setIsEmptyState(!isEmptyState);
      showToast(isEmptyState ? 'Populating verified ledger logs & bookmarks...' : 'Simulating empty platform state...', 'info');
    }, 500);
  };

  // Share profile toast helper
  const handleShareProfile = async () => {
    if (!user) {
      showToast('Please login to share your profile.', 'error');
      return;
    }

    if (isSharing) return;
    setIsSharing(true);

    // Generate the correct profile share URL
    // Using nexora_id as a user-friendly slug if available, else user.id
    const identifier = user.nexora_id || user.id;
    const profileUrl = `${window.location.origin}/profile/${identifier}`;
    
    setShareUrl(profileUrl);
    setIsShareModalOpen(true);
    console.log('Generated profile URL for sharing:', profileUrl);
  };

  // Custom Avatar upload
  const handleAvatarUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || !e.target.files[0]) return;
    const file = e.target.files[0];

    // 0. Get fresh session
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) {
      showToast('Please login again before uploading profile photo.', 'error');
      return;
    }

    // 1. Validate file type
    const allowedTypes = ['image/png', 'image/jpeg', 'image/webp'];
    if (!allowedTypes.includes(file.type)) {
      showToast('Only PNG, JPG, JPEG, and WEBP files are allowed.', 'error');
      return;
    }

    // 2. Validate file size (5 MB)
    if (file.size > 5 * 1024 * 1024) {
      showToast('File size should be less than 5 MB.', 'error');
      return;
    }

    const fileExt = file.name.split('.').pop();
    // Correct path: userId/avatar-timestamp.extension
    const filePath = `${session.user.id}/avatar-${Date.now()}.${fileExt}`;

    setIsLoading(true);
    const { error: uploadError } = await supabase.storage
      .from('avatars')
      .upload(filePath, file, {
        cacheControl: '3600',
        upsert: true
      });

    if (uploadError) {
      showToast('Avatar upload failed: ' + uploadError.message, 'error');
      setIsLoading(false);
      return;
    }

    const { data } = supabase.storage
      .from('avatars')
      .getPublicUrl(filePath);

    const { error: updateError } = await (supabase.from('profiles') as any)
      .update({ avatar_url: data.publicUrl } as any)
      .eq('id', session.user.id);

    if (updateError) {
      showToast('Failed to save profile: ' + updateError.message, 'error');
    } else {
      setSelectedAvatar(data.publicUrl);
      showToast('Profile photo updated successfully.', 'success');
    }
    setIsLoading(false);
  };

  const handleLogout = async () => {
    await logout();
    navigate('/register');
  };

  // --- ACCESS PROTECTION CHECKS ---
  if (role === 'guest') {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center py-12 px-4 text-center">
        <div className="bg-white border border-slate-200 rounded-3xl p-8 max-w-md w-full shadow-xs text-left">
          <div className="w-12 h-12 bg-blue-50 border border-blue-100 text-blue-600 rounded-xl flex items-center justify-center mb-5">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-black font-outfit text-slate-900">Authentication Session Required</h3>
          <p className="text-xs text-slate-500 font-semibold mt-2 leading-relaxed">
            Please log in with secure credentials to access your Customer Profile and Sovereign SalonOS Dashboard.
          </p>
          <button
            onClick={() => setLoginModalOpen(true)}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl text-xs font-black uppercase tracking-wider transition-all mt-6 cursor-pointer text-center"
          >
            Secure Login with Credentials
          </button>
        </div>
      </div>
    );
  }

  if (role === 'shop_owner') {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center py-12 px-4 text-center">
        <div className="bg-white border border-slate-200 rounded-3xl p-8 max-w-md w-full shadow-xs text-left">
          <div className="w-12 h-12 bg-rose-50 border border-rose-100 text-rose-600 rounded-xl flex items-center justify-center mb-5">
            <ShieldAlert className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-black font-outfit text-slate-900">Business Account Area</h3>
          <p className="text-xs text-slate-500 font-semibold mt-2 leading-relaxed">
            This profile area is for customers. Since you are logged in as a Salon Shop Owner, your primary dashboard is available on the SalonOS Workspace.
          </p>
          <div className="mt-6 flex flex-col gap-2.5">
            <Link
              to="/dashboard"
              className="w-full bg-slate-900 hover:bg-slate-800 text-white py-3 rounded-xl text-xs font-black uppercase tracking-wider transition-all text-center"
            >
              Navigate to Salon Workspace
            </Link>
            <button
              onClick={() => logout()}
              className="w-full bg-slate-50 hover:bg-slate-100 border border-slate-200 text-rose-600 py-3 rounded-xl text-xs font-black uppercase tracking-wider transition-all text-center flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <LogOut className="w-4 h-4" /> Logout Current Session
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 text-left">
      
      {/* Dynamic Loading screen overlay */}
      {isLoading && (
        <div className="fixed inset-0 bg-slate-900/10 backdrop-blur-xs z-50 flex flex-col items-center justify-center text-center">
          <div className="bg-white p-6 rounded-3xl shadow-lg border border-slate-150 flex flex-col items-center max-w-xs">
            <RefreshCw className="w-10 h-10 text-blue-600 animate-spin mb-4" />
            <h3 className="text-xs font-black text-slate-800 uppercase tracking-wider">Updating Secure Ledger...</h3>
            <p className="text-[10px] text-slate-400 font-semibold mt-1">Verifying cryptographic integrity parameters.</p>
          </div>
        </div>
      )}

      {/* Title block with dashboard toggle state */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-200 pb-5">
        <div>
          <h2 className="text-2xl font-black font-outfit text-slate-900 tracking-tight">My Nexora Dashboard</h2>
          <p className="text-xs text-slate-500 font-semibold mt-1">Manage luxury grooming bookings, points ledger, and client profiles.</p>
        </div>
      </div>

      {/* PROFILE HEADER OVERVIEW BLOCK */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 relative overflow-hidden shadow-xs">
        {/* Decorative ambient glows */}
        <div className="absolute top-0 right-0 w-48 h-48 bg-blue-50/60 rounded-full blur-2xl -mr-16 -mt-16 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-indigo-50/60 rounded-full blur-2xl -ml-16 -mb-16 pointer-events-none" />

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
          
          {/* Avatar and basic info */}
          <div className="flex flex-col sm:flex-row items-center gap-6 sm:gap-8">
            <div className="relative group flex-shrink-0">
              <div className="w-28 h-28 sm:w-36 sm:h-36 rounded-3xl bg-blue-600 flex items-center justify-center text-white text-4xl font-black shadow-xl shadow-blue-100 overflow-hidden border-4 border-white">
                {selectedAvatar ? (
                  <img 
                    src={selectedAvatar} 
                    alt="Profile Avatar" 
                    className="w-full h-full object-cover"
                  />
                ) : (
                  profileName?.charAt(0).toUpperCase()
                )}
                <button 
                  onClick={() => setIsAvatarPickerOpen(!isAvatarPickerOpen)}
                  className="absolute bottom-0 right-0 p-2.5 bg-slate-900 text-white rounded-xl hover:bg-blue-600 transition-colors shadow-lg cursor-pointer border-2 border-white"
                  title="Change Avatar image"
                >
                  <Camera className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="text-center sm:text-left flex-1 min-w-0">
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 mb-1.5">
                <span className="px-2.5 py-0.5 bg-blue-50 border border-blue-200 text-blue-700 text-[9px] font-black uppercase tracking-widest rounded-full flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3" /> Gold Patron
                </span>
                <span className="text-[10px] text-slate-400 font-bold">Member Since July 2026</span>
              </div>
              <h3 className="text-2xl font-extrabold text-slate-900 tracking-tight font-outfit">{profileName}</h3>
              <p className="text-[10px] font-bold text-blue-600 uppercase tracking-widest mt-0.5">Nexora ID: {user?.nexora_id || 'NX-PENDING-ID'}</p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-1 gap-x-4 mt-3 text-xs text-slate-500 font-semibold">
                <p className="flex items-center gap-1.5 justify-center sm:justify-start">
                  <Mail className="w-3.5 h-3.5 text-slate-400" /> {user?.email || 'user@nexora.com'}
                </p>
                <p className="flex items-center gap-1.5 justify-center sm:justify-start">
                  <Phone className="w-3.5 h-3.5 text-slate-400" /> {profilePhone || 'No mobile added'}
                </p>
                <div className="col-span-2 mt-2 pt-2 border-t border-slate-100">
                  <div className="flex flex-wrap items-center gap-3 justify-center sm:justify-start">
                    <div className="flex items-center gap-2 px-3 py-1.5 bg-slate-50 border border-slate-150 rounded-xl">
                      <Hash className="w-3.5 h-3.5 text-slate-400" />
                      <div>
                        <p className="text-[8px] font-black uppercase text-slate-400 leading-none">Referral Code</p>
                        <p className="text-[11px] font-black text-slate-900 mt-0.5">{user?.referral_code || 'NX-REF-PENDING'}</p>
                      </div>
                      <div className="flex items-center gap-1 ml-2 pl-2 border-l border-slate-200">
                        <button 
                          onClick={() => {
                            if (user?.referral_code) {
                              navigator.clipboard.writeText(user.referral_code);
                              showToast('Referral code copied!', 'success');
                            }
                          }}
                          className="p-1 hover:bg-white rounded transition-colors text-slate-400 hover:text-blue-600"
                          title="Copy Code"
                        >
                          <Copy className="w-3 h-3" />
                        </button>
                        <button 
                          onClick={() => {
                            if (user?.referral_code) {
                              const refUrl = `${window.location.origin}/register?ref=${user.referral_code}`;
                              navigator.clipboard.writeText(refUrl);
                              showToast('Referral link copied!', 'success');
                            }
                          }}
                          className="p-1 hover:bg-white rounded transition-colors text-slate-400 hover:text-blue-600"
                          title="Share Link"
                        >
                          <Share2 className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
                <p className="flex items-center gap-1.5 justify-center sm:justify-start col-span-2 mt-2">
                  <MapPin className="w-3.5 h-3.5 text-blue-600" /> {profileCity || 'City not set'}
                </p>
              </div>
            </div>
          </div>

          {/* Quick buttons and Profile Completion Gauge */}
          <div className="flex flex-col items-center sm:items-end gap-3 flex-shrink-0">
            <div className="hidden md:block text-center sm:text-right bg-slate-50 border border-slate-150 rounded-2xl p-3.5 w-full sm:w-56">
              <div className="flex justify-between items-center text-[10px] font-black text-slate-400 uppercase tracking-wide">
                <span>Profile Strength</span>
                <span className="text-blue-600 font-extrabold">{completionPct}%</span>
              </div>
              <div className="w-full bg-slate-200 h-2 rounded-full mt-1.5 overflow-hidden">
                <div className="bg-blue-600 h-full transition-all duration-500" style={{ width: `${completionPct}%` }} />
              </div>
              <p className="text-[9px] text-slate-400 font-bold mt-1.5">
                {completionPct < 100 ? 'Complete remaining inputs to reach 100% strength.' : 'Your ledger identification token is fully verified.'}
              </p>
            </div>

            <div className="flex flex-col gap-2 w-full">
              <div className="flex gap-2">
                <button 
                  onClick={handleShareProfile}
                  className="flex-1 px-4 py-3 bg-slate-900 text-white rounded-xl text-[10px] font-black uppercase tracking-widest transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-lg shadow-slate-200"
                >
                  <Share2 className="w-3.5 h-3.5" /> Share Profile
                </button>
                <button 
                  onClick={() => setActiveTab('edit_profile')}
                  className="flex-1 px-4 py-3 bg-white border border-slate-200 text-slate-700 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Edit3 className="w-3.5 h-3.5" /> Edit Details
                </button>
              </div>
              <button 
                onClick={handleLogout}
                className="hidden md:flex w-full px-4 py-3 bg-red-50 text-red-600 border border-red-100 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" /> Logout
              </button>
            </div>
          </div>

        </div>

        {/* Dynamic Avatar Selector Drawer */}
        {isAvatarPickerOpen && (
          <div className="mt-6 p-4 bg-slate-50 rounded-2xl border border-slate-200 text-left animate-in fade-in duration-200 relative">
            <button 
              onClick={() => setIsAvatarPickerOpen(false)}
              className="absolute top-3 right-3 p-1.5 bg-white border border-slate-200 hover:bg-slate-50 text-slate-500 rounded-full"
            >
              <X className="w-3.5 h-3.5" />
            </button>
            <p className="text-xs font-extrabold text-slate-700 uppercase tracking-wider mb-3">Choose a verified preset profile avatar:</p>
            
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
              <div className="flex flex-wrap gap-3">
                {presetAvatars.map((url, i) => (
                  <button
                    key={i}
                    onClick={() => {
                      setSelectedAvatar(url);
                      setIsAvatarPickerOpen(false);
                      showToast('Avatar selected. Remember to save changes in the edit tab!', 'info');
                    }}
                    className={`relative rounded-full overflow-hidden border-2 cursor-pointer transition-all ${
                      selectedAvatar === url ? 'border-blue-600 scale-105' : 'border-transparent hover:border-slate-300'
                    }`}
                  >
                    <img src={url} alt={`Preset ${i}`} className="w-12 h-12 object-cover" />
                    {selectedAvatar === url && (
                      <div className="absolute inset-0 bg-blue-600/20 flex items-center justify-center">
                        <CheckCircle2 className="w-4 h-4 text-white" />
                      </div>
                    )}
                  </button>
                ))}
              </div>

              <div className="border-l border-slate-200 pl-6 h-12 hidden sm:block" />

              <div>
                <p className="text-[10px] font-black uppercase text-slate-400">Custom Profile Picture</p>
                <label
                  htmlFor="avatarUpload"
                  className="mt-1.5 px-3 py-2 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 w-fit"
                >
                  <Camera className="w-3.5 h-3.5" /> Upload Custom Photo
                </label>
                <input type="file" id="avatarUpload" onChange={handleAvatarUpload} className="hidden" accept="image/*" />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* DASHBOARD TAB SHUTTLE NAVIGATION */}
      <div className="flex border-b border-slate-200 gap-1 overflow-x-auto no-scrollbar">
        <button
          onClick={() => setActiveTab('dashboard')}
          className={`py-3 px-4 text-xs font-black uppercase tracking-wider border-b-2 transition-all whitespace-nowrap cursor-pointer ${
            activeTab === 'dashboard' 
              ? 'border-blue-600 text-blue-600' 
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          📋 Dashboard Overview
        </button>
        <button
          onClick={() => setActiveTab('edit_profile')}
          className={`py-3 px-4 text-xs font-black uppercase tracking-wider border-b-2 transition-all whitespace-nowrap cursor-pointer ${
            activeTab === 'edit_profile' 
              ? 'border-blue-600 text-blue-600' 
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          ✏️ Edit Account Profile
        </button>
        <button
          onClick={() => setActiveTab('notifications_privacy')}
          className={`py-3 px-4 text-xs font-black uppercase tracking-wider border-b-2 transition-all whitespace-nowrap cursor-pointer ${
            activeTab === 'notifications_privacy' 
              ? 'border-blue-600 text-blue-600' 
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          🛡️ Consent & WhatsApp Toggles
        </button>
      </div>

      {/* MAIN VIEW CONTROLLER */}
      {activeTab === 'dashboard' && (
        <div className="space-y-6">
          
          {/* SECTION A: ACCORDIONS / DIGITAL CARD */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Left Column: Virtual Digital PWA Card */}
            <div className="lg:col-span-5">
              <div className="bg-slate-900 rounded-3xl p-6 text-white relative overflow-hidden h-full flex flex-col justify-between shadow-md border border-slate-800">
                {/* Micro chip decoration */}
                <div className="absolute top-0 right-0 w-40 h-40 bg-blue-500/10 rounded-full blur-2xl -mr-10 -mt-10 pointer-events-none" />
                <div className="absolute bottom-0 left-0 w-32 h-32 bg-purple-500/10 rounded-full blur-2xl -ml-10 -mb-10 pointer-events-none" />
                
                <div>
                  <div className="flex justify-between items-start">
                    <div className="flex items-center gap-1.5">
                      <Sparkles className="w-5 h-5 text-amber-300 animate-pulse" />
                      <span className="font-outfit text-sm font-black tracking-widest uppercase text-slate-100">Nexora SalonOS</span>
                    </div>
                    <span className="text-[8px] font-black tracking-widest uppercase bg-amber-400 text-slate-950 px-2 py-0.5 rounded-full">
                      PWA Premium
                    </span>
                  </div>

                  <div className="mt-8">
                    <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Sovereign Member Token</p>
                    <p className="text-xl font-extrabold font-outfit mt-1 tracking-tight text-slate-100">{profileName || 'Nexora User'}</p>
                    <p className="text-xs font-semibold text-slate-300 font-mono mt-0.5">
                      {user?.nexora_id || 'NX-PENDING-ID'} ({user?.city || profileCity || 'Registration Required'})
                    </p>
                  </div>
                </div>

                <div className="mt-12 flex justify-between items-end">
                  <div>
                    <p className="text-[8px] font-bold text-slate-400 uppercase tracking-widest leading-none">Category Status</p>
                    <p className="text-xs font-black text-amber-300 mt-1 uppercase font-outfit tracking-wide">
                      {user?.membership_status || 'Patron Tier'}
                    </p>
                  </div>

                  {/* Aesthetic barcode pattern simulating the scanning QR code */}
                  <div className="flex flex-col items-center">
                    <div className="bg-white p-1.5 rounded-lg border border-slate-800">
                      <div className="w-10 h-10 bg-slate-900 flex flex-col gap-[1.5px] p-0.5 justify-center overflow-hidden">
                        {/* Barcode lines */}
                        <div className="h-0.5 w-full bg-amber-400" />
                        <div className="h-0.5 w-full bg-white" />
                        <div className="h-0.5 w-full bg-blue-400" />
                        <div className="h-0.5 w-full bg-white" />
                        <div className="h-0.5 w-full bg-amber-400" />
                        <div className="h-0.5 w-full bg-white" />
                      </div>
                    </div>
                    <span className="text-[7px] font-bold uppercase tracking-wider text-slate-400 mt-1">Verified scan</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Mini Accordion Cards (Price Compare & Receipts) */}
            <div className="lg:col-span-7 space-y-4">
              
              {/* Dynamic Price Comparison Card */}
              <div className="bg-white border border-slate-200 rounded-3xl p-5 text-left shadow-xs">
                <h3 className="font-outfit text-sm font-extrabold text-slate-900">Live Service Price Index</h3>
                <p className="text-[10px] text-slate-500 font-semibold mt-0.5 mb-3.5">
                  “Price comparison will be connected after search and listings module.” Current regional guide:
                </p>
                
                <div className="grid grid-cols-2 gap-2 text-xs font-bold text-slate-600">
                  <div className="p-3 bg-slate-50 border border-slate-100 rounded-xl flex justify-between">
                    <span>Hair Wash & Styling</span>
                    <span className="text-slate-900">₹400 - ₹850</span>
                  </div>
                  <div className="p-3 bg-slate-50 border border-slate-100 rounded-xl flex justify-between">
                    <span>Balayage Highlights</span>
                    <span className="text-slate-900">₹3200 - ₹5500</span>
                  </div>
                  <div className="p-3 bg-slate-50 border border-slate-100 rounded-xl flex justify-between">
                    <span>Glow facial therapy</span>
                    <span className="text-slate-900">₹1200 - ₹2500</span>
                  </div>
                  <div className="p-3 bg-slate-50 border border-slate-100 rounded-xl flex justify-between">
                    <span>HydraFacial Deluxe</span>
                    <span className="text-slate-900">₹4500 - ₹8500</span>
                  </div>
                </div>
              </div>

              {/* Verified Double-Entry Receipt Ledger */}
              <div className="bg-white border border-slate-200 rounded-3xl p-5 text-left shadow-xs">
                <div className="flex justify-between items-center mb-3">
                  <h3 className="font-outfit text-sm font-extrabold text-slate-900">Double-Entry Receipt Ledger</h3>
                  <span className="px-2 py-0.5 bg-emerald-50 text-emerald-700 text-[8px] font-black uppercase rounded">Cryptographically Synced</span>
                </div>

                {isEmptyState ? (
                  <div className="border border-dashed border-slate-200 rounded-xl p-6 text-center text-slate-400 text-xs font-bold">
                    No active transaction receipts available.
                  </div>
                ) : (
                  <div className="space-y-2.5">
                    <div className="p-3 bg-slate-50 border border-slate-150 rounded-xl text-xs font-bold text-slate-700 flex justify-between items-center">
                      <div>
                        <p className="text-slate-900 font-black">Vogue Craft Salon check-out</p>
                        <p className="text-[10px] text-slate-400 font-semibold">Invoice: #NX-TXN-9182 · Jul 06, 2026</p>
                      </div>
                      <div className="text-right">
                        <p className="text-slate-900 font-extrabold">₹3,500.00</p>
                        <p className="text-[9px] text-emerald-600 font-black">₹525.00 Cashback Settled</p>
                      </div>
                    </div>

                    <div className="p-3 bg-slate-50 border border-slate-150 rounded-xl text-xs font-bold text-slate-700 flex justify-between items-center">
                      <div>
                        <p className="text-slate-900 font-black">Bella Vista Skin Facial</p>
                        <p className="text-[10px] text-slate-400 font-semibold">Invoice: #NX-TXN-8743 · Jun 28, 2026</p>
                      </div>
                      <div className="text-right">
                        <p className="text-slate-900 font-extrabold">₹1,500.00</p>
                        <p className="text-[9px] text-emerald-600 font-black">₹225.00 Cashback Settled</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>

            </div>
          </div>

          {/* SECTION B: GRID OF 12 SYSTEM DASHBOARD MODULES */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            
            {/* 1. Membership Card */}
            <MembershipCard user={user} onToast={showToast} />

            {/* 2. Reward Center */}
            <RewardCenter onToast={showToast} />

            {/* 3. Nexora Wallet */}
            <NexoraWalletPlaceholder onToast={showToast} />

            {/* 4. Booking Overview */}
            <BookingOverviewPlaceholder user={user} isEmptyState={isEmptyState} onToast={showToast} location={profileCity} />

            {/* 5. Favorite Shops */}
            <FavoriteShops user={user} isEmptyState={isEmptyState} onToast={showToast} location={profileCity} />

            {/* 6. Review Center */}
            <ReviewCenter user={user} isEmptyState={isEmptyState} onToast={showToast} location={profileCity} />

            {/* 7. Referral Program */}
            <ReferralSection user={user} onToast={showToast} />

            {/* 8. Achievements & Badges */}
            <AchievementsBadges user={user} />

            {/* 10. Notification Center */}
            <NotificationCenter />

            {/* 11. Quick Actions */}
            <QuickActions onToast={showToast} />

            {/* 12. Support Placeholder */}
            <SupportSection onToast={showToast} />
            
            {/* 14. Security Section */}
            <SecuritySection onToast={showToast} />

          </div>

        </div>
      )}

      {/* TAB: EDIT GENERAL MEMBERSHIP PROFILE */}
      {activeTab === 'edit_profile' && (
        <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 max-w-4xl mx-auto text-left shadow-xs">
          <div className="border-b border-slate-100 pb-4 mb-6">
            <h3 className="text-lg font-black font-outfit text-slate-900">Edit Account Profile Details</h3>
            <p className="text-xs text-slate-500 font-semibold mt-0.5">Maintain up-to-date regional registration for seamless beauty discovery.</p>
          </div>

          <form onSubmit={handleSaveProfile} className="space-y-6">
            
            {/* Standard Profile Fields */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              
              <ProfileField
                label="Full Registered Name"
                value={profileName}
                onChange={setProfileName}
                required
                placeholder="E.g., Ananya Sharma"
              />

              <ProfileField
                label="Registered Mobile Number"
                value={profilePhone}
                onChange={setProfilePhone}
                placeholder="E.g., +91 98290 12345"
              />

              <ProfileField
                label="Primary Active Email (Linked to OAuth)"
                value={user?.email || 'ananya@gmail.com'}
                disabled
              />

              <div>
                <label className="block text-[10px] font-black uppercase tracking-wider text-slate-400 mb-1.5">
                  Gender Preference
                </label>
                <select
                  value={profileGender}
                  onChange={(e) => setProfileGender(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 focus:bg-white focus:ring-2 focus:ring-blue-100 rounded-xl px-3.5 py-2.5 text-xs font-semibold outline-none transition-all text-slate-800"
                >
                  <option value="Female">Female</option>
                  <option value="Male">Male</option>
                  <option value="Non-binary">Non-binary</option>
                  <option value="Prefer not to say">Prefer not to say</option>
                </select>
              </div>

              <ProfileField
                label="Date of Birth"
                type="date"
                value={profileDob}
                onChange={setProfileDob}
              />
              
              <div className="hidden sm:block"></div>

            </div>

            {/* Geographical Identification (City) */}
            <div className="border-t border-slate-100 pt-6 space-y-4">
              <div className="flex items-center gap-1.5 text-xs font-extrabold text-blue-700">
                <Map className="w-4 h-4 text-blue-600" />
                <span>Geographical Identification</span>
              </div>
              <p className="text-[10px] text-slate-400 font-semibold leading-normal">
                Your location helps us find the best salons and deals near you.
              </p>

              <div>
                <label className="block text-[10px] font-black uppercase tracking-wider text-slate-400 mb-1.5">
                  Area in Jaipur
                </label>
                <select
                  value={profileCity}
                  onChange={(e) => {
                    setProfileCity(e.target.value);
                    showToast(`Primary area set to ${e.target.value}`, 'success');
                  }}
                  className="w-full bg-slate-50 border border-slate-200 focus:bg-white focus:ring-2 focus:ring-blue-100 rounded-xl px-3.5 py-2.5 text-xs font-semibold outline-none transition-all text-slate-800"
                >
                  <option value="">Select Area</option>
                  {availableLocations.map((loc) => (
                    <option key={loc} value={loc}>{loc}</option>
                  ))}
                </select>
              </div>

            </div>

            <div className="pt-4 border-t border-slate-100 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setActiveTab('dashboard')}
                className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold transition-all cursor-pointer"
              >
                Cancel Changes
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-black uppercase tracking-wider transition-all cursor-pointer flex items-center gap-1.5 shadow-sm shadow-blue-200"
              >
                <Save className="w-4 h-4" /> Commit Profile Parameters
              </button>
            </div>

          </form>
        </div>
      )}

      {/* TAB: WHATSAPP CONSENT & NOTIFICATION PREFERENCES */}
      {activeTab === 'notifications_privacy' && (
        <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 max-w-2xl mx-auto text-left shadow-xs">
          <div className="border-b border-slate-100 pb-4 mb-6">
            <h3 className="text-lg font-black font-outfit text-slate-900">Sovereign Consent Panel</h3>
            <p className="text-xs text-slate-500 font-semibold mt-0.5">Enable secure digital communication nodes on verified carriers.</p>
          </div>

          <div className="space-y-6">
            
            <div className="bg-blue-50/50 border border-blue-100 p-4 rounded-2xl flex items-start gap-2.5 text-blue-800 text-xs font-bold leading-relaxed">
              <Sparkles className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-extrabold text-blue-900">Zero-spam Verification Rules</p>
                <p className="text-[10px] text-slate-500 mt-0.5 font-semibold">Nexora SalonOS is committed to GDPR guidelines. We strictly route transactional notifications (such as cashback receipt updates, booking confirmations, and scheduled reminders) on secure APIs with zero spam advertising.</p>
              </div>
            </div>

            <div className="space-y-4">
              <p className="text-[10px] font-black uppercase text-slate-400 tracking-wider">Active Messaging Nodes</p>
              
              <WhatsAppNotificationSettings onToast={showToast} />
            </div>

            <div className="pt-4 border-t border-slate-100 flex justify-end">
              <button
                onClick={() => {
                  showToast('Your notification delivery channels have been successfully committed to the ledger.', 'success');
                  setActiveTab('dashboard');
                }}
                className="px-6 py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-black uppercase tracking-wider transition-all cursor-pointer"
              >
                Conclude Preference Configurations
              </button>
            </div>

          </div>
        </div>
      )}

      {/* SHARE PROFILE MODAL */}
      <AnimatePresence>
        {isShareModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsShareModalOpen(false)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-sm bg-white rounded-3xl shadow-2xl overflow-hidden"
            >
              <div className="p-6">
                <div className="flex justify-between items-center mb-6">
                  <div>
                    <h3 className="text-lg font-black font-outfit text-slate-900">Share Profile</h3>
                    <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Expand your styling network</p>
                  </div>
                  <button 
                    onClick={() => setIsShareModalOpen(false)}
                    className="p-2 hover:bg-slate-100 rounded-full transition-colors"
                  >
                    <X className="w-5 h-5 text-slate-400" />
                  </button>
                </div>

                <div className="space-y-4">
                  {/* URL Display & Copy */}
                  <div className="p-3 bg-slate-50 border border-slate-100 rounded-2xl flex items-center gap-3">
                    <div className="flex-1 min-w-0">
                      <p className="text-[10px] text-slate-400 font-bold uppercase mb-0.5">Profile URL</p>
                      <p className="text-xs font-semibold text-slate-700 truncate">{shareUrl}</p>
                    </div>
                    <button
                      onClick={async () => {
                        try {
                          await navigator.clipboard.writeText(shareUrl);
                          showToast('Link copied to clipboard!', 'success');
                        } catch (err) {
                          showToast('Could not copy link.', 'error');
                        }
                      }}
                      className="p-2 bg-white border border-slate-200 rounded-xl hover:border-blue-300 hover:text-blue-600 transition-all shadow-sm"
                    >
                      <Copy className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Social Grid */}
                  <div className="grid grid-cols-4 gap-4 py-4">
                    <a
                      href={`https://wa.me/?text=${encodeURIComponent(`Salon ja rahe ho? Nexora kiya kya? Aaj hi app download karein, Nexora QR se payment karein, cashback lein aur rewards bhi paayen. View my profile: ${shareUrl}`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex flex-col items-center gap-2 group"
                    >
                      <div className="w-12 h-12 rounded-2xl bg-green-50 text-green-600 flex items-center justify-center group-hover:bg-green-600 group-hover:text-white transition-all shadow-sm">
                        <MessageCircle className="w-6 h-6" />
                      </div>
                      <span className="text-[10px] font-bold text-slate-500 uppercase tracking-tight">WhatsApp</span>
                    </a>

                    <a
                      href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex flex-col items-center gap-2 group"
                    >
                      <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-all shadow-sm">
                        <Facebook className="w-6 h-6" />
                      </div>
                      <span className="text-[10px] font-bold text-slate-500 uppercase tracking-tight">Facebook</span>
                    </a>

                    <a
                      href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(`Salon ja rahe ho? Nexora kiya kya? Aaj hi app download karein, Nexora QR se payment karein, cashback lein aur rewards pao.`)}&url=${encodeURIComponent(shareUrl)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex flex-col items-center gap-2 group"
                    >
                      <div className="w-12 h-12 rounded-2xl bg-slate-50 text-slate-900 flex items-center justify-center group-hover:bg-slate-900 group-hover:text-white transition-all shadow-sm">
                        <Twitter className="w-6 h-6" />
                      </div>
                      <span className="text-[10px] font-bold text-slate-500 uppercase tracking-tight">Twitter</span>
                    </a>

                    <button
                      onClick={() => {
                        if (navigator.share) {
                          navigator.share({
                            title: 'WELCOME TO NEXORA SALONOS',
                            text: 'Salon ja rahe ho? Nexora kiya kya? Aaj hi app download karein, Nexora QR se payment karein, cashback lein aur rewards bhi paayen.',
                            url: shareUrl,
                          }).catch(console.error);
                        } else {
                          showToast('Native sharing not supported', 'info');
                        }
                      }}
                      className="flex flex-col items-center gap-2 group"
                    >
                      <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-all shadow-sm">
                        <Send className="w-6 h-6" />
                      </div>
                      <span className="text-[10px] font-bold text-slate-500 uppercase tracking-tight">Others</span>
                    </button>
                  </div>

                  <p className="text-[10px] text-center text-slate-400 font-semibold px-4 italic">
                    "Sharing your profile allows salons to instantly view your preferences and visit history."
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
