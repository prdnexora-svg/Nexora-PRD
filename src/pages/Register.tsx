import { useState, FormEvent, useEffect } from 'react';
import { useNavigate, Link, useSearchParams } from 'react-router-dom';
import { useAuth, UserRole } from '../contexts/AuthContext';
import { useLocationContext } from '../contexts/LocationContext';
import { supabase } from '../lib/supabase';
import { ShieldCheck, User, Store, ArrowRight, Sparkles, MapPin, Eye, EyeOff, Lock, Mail, Smartphone, Gift, CheckCircle2, AlertCircle } from 'lucide-react';
import { getAuthErrorMessage, redirectByRole } from '../lib/auth-helpers';
import { motion } from 'motion/react';

export default function Register() {
  const navigate = useNavigate();
  const { showToast } = useAuth();
  const { availableLocations } = useLocationContext();

  const [activeTab, setActiveTab] = useState<'customer' | 'owner'>('customer');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [mobile, setMobile] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [needsVerification, setNeedsVerification] = useState(false);
  const [searchParams] = useSearchParams();

  // Referral State
  const [referralCode, setReferralCode] = useState('');
  const [referralStatus, setReferralStatus] = useState<{message: string, type: 'success' | 'error' | 'none'}>({message: '', type: 'none'});

  // Auto-fill referral from URL
  useEffect(() => {
    const ref = searchParams.get('ref');
    if (ref) {
      setReferralCode(ref);
      validateReferral(ref);
    }
  }, [searchParams]);

  const validateReferral = async (code: string) => {
    const trimmedCode = code.trim().toUpperCase();
    if (!trimmedCode) {
      setReferralStatus({ message: '', type: 'none' });
      return;
    }

    // Set checking state
    setReferralStatus({ message: 'Checking...', type: 'none' });
    
    try {
      // 1. Try customer_referrals table (user's preferred table)
      const { data: customerRefData } = await supabase
        .from('customer_referrals')
        .select('id, user_id')
        .eq('referral_code', trimmedCode)
        .maybeSingle();

      if (customerRefData) {
        setReferralStatus({ message: 'Referral code applied', type: 'success' });
        return;
      }

      // 2. Fallback to referral_codes table
      const { data: altRefData } = await supabase
        .from('referral_codes')
        .select('id, profile_id')
        .eq('code', trimmedCode)
        .maybeSingle();

      if (altRefData) {
        setReferralStatus({ message: 'Referral code applied', type: 'success' });
      } else {
        setReferralStatus({ message: 'Invalid referral code', type: 'error' });
      }
    } catch (err) {
      console.error('Referral validation error:', err);
      // If error occurs (e.g. table missing), don't block user but don't show success either
      setReferralStatus({ message: 'Validation failed', type: 'error' });
      // Clear after 2 seconds so they can still try to register if they want
      setTimeout(() => setReferralStatus({ message: '', type: 'none' }), 2000);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      showToast('Full name is required', 'error');
      return;
    }
    if (!email.trim()) {
      showToast('Email is required', 'error');
      return;
    }
    const mobileRegex = /^[6-9]\d{9}$/;
    if (!mobileRegex.test(mobile.replace(/\D/g, ''))) {
      showToast('Enter a valid 10-digit mobile number.', 'error');
      return;
    }
    if (password.length < 8) {
      showToast('Password must be at least 8 characters', 'error');
      return;
    }
    if (password !== confirmPassword) {
      showToast('Passwords do not match', 'error');
      return;
    }
    
    if (activeTab === 'customer' && referralCode.trim() && referralStatus.type === 'error') {
      showToast('Please enter a valid referral code or leave it empty.', 'error');
      return;
    }

    setIsSubmitting(true);
    try {
      const assignedRole: UserRole = activeTab === 'customer' ? 'customer' : 'shop_owner';
      const cleanRefCode = referralCode.trim().toUpperCase();

      // Sign up
      const { data: signUpData, error: signUpError } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            full_name: name,
            mobile_number: mobile,
            role: assignedRole,
            referred_by_code: referralStatus.type === 'success' ? cleanRefCode : null
          }
        }
      });
      
      if (signUpError) throw signUpError;

      const user = signUpData.user;
      const session = signUpData.session;

      if (user) {
        // Prepare profile data
        const profileUpdate: any = {
          id: user.id,
          full_name: name,
          mobile_number: mobile,
          role: assignedRole,
          updated_at: new Date().toISOString(),
          profile_completed_percent: 50
        };

        // Only add referred_by_code if valid
        if (referralStatus.type === 'success' && cleanRefCode) {
          profileUpdate.referred_by_code = cleanRefCode;
        }

        // Upsert profile
        const { error: profileError } = await (supabase.from('profiles') as any).upsert(profileUpdate);
        
        // If it failed due to missing column, try without the column
        if (profileError && profileError.message.includes('column "referred_by_code" does not exist')) {
          delete profileUpdate.referred_by_code;
          await (supabase.from('profiles') as any).upsert(profileUpdate);
        } else if (profileError) {
          throw profileError;
        }

        // Ensure related rows exist for customers
        if (assignedRole === 'customer') {
          // Fire and forget related table creation
          Promise.all([
            (supabase.from('customer_notification_preferences') as any).upsert({ user_id: user.id } as any),
            (supabase.from('customer_referrals') as any).upsert({ user_id: user.id } as any).catch(() => {}),
            (supabase.from('customer_memberships') as any).upsert({ user_id: user.id } as any).catch(() => {})
          ]);

          // Handle referral tracking if code was valid
          if (referralStatus.type === 'success' && cleanRefCode) {
            try {
              // Try to find the referral record in either table
              let referrerId = null;
              let refCodeId = null;

              const { data: refData } = await supabase
                .from('customer_referrals')
                .select('id, user_id')
                .eq('referral_code', cleanRefCode)
                .maybeSingle();
              
              if (refData) {
                refCodeId = (refData as any).id;
                referrerId = (refData as any).user_id;
              } else {
                const { data: altRefData } = await supabase
                  .from('referral_codes')
                  .select('id, profile_id')
                  .eq('code', cleanRefCode)
                  .maybeSingle();
                if (altRefData) {
                  refCodeId = (altRefData as any).id;
                  referrerId = (altRefData as any).profile_id;
                }
              }

              if (refCodeId) {
                // Try to insert into referrals tracking table
                await (supabase.from('referrals') as any).insert({
                  referral_code_id: refCodeId,
                  referred_profile_id: user.id,
                  status: 'pending'
                }).catch((e: any) => console.error('Referral tracking insert failed:', e));
              }
            } catch (err) {
              console.error('Error in referral tracking flow:', err);
            }
          }
        }
      }

      if (!session) {
        setNeedsVerification(true);
        showToast('Account created. Please verify your email, then sign in.', 'success');
      } else {
        showToast('Registration successful!', 'success');
        if (assignedRole === 'shop_owner') {
          showToast('Business dashboard will be connected later.', 'info');
        }
        navigate('/profile');
      }
    } catch (err: any) {
      showToast(getAuthErrorMessage(err), 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Visual background accents */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-50/50 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-50/50 rounded-full blur-3xl -ml-20 -mb-20 pointer-events-none" />

      <div className="sm:mx-auto sm:w-full sm:max-w-md relative z-10">
        <Link to="/" className="flex items-center justify-center gap-2 mb-6">
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white font-extrabold text-xl tracking-tighter shadow-md shadow-blue-200">
            N
          </div>
          <span className="font-outfit text-xl font-bold tracking-tight text-slate-900">Nexora <span className="text-blue-600">SalonOS</span></span>
        </Link>
        <h2 className="text-center text-3xl font-extrabold font-outfit text-slate-900 tracking-tight">
          Create an account
        </h2>
        <p className="mt-2 text-center text-xs text-slate-500 font-semibold uppercase tracking-wider">
          Empower your beauty experience today
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md relative z-10">
        <div className="bg-white py-8 px-6 shadow-xl border border-slate-200 rounded-3xl sm:px-10">
          
          {/* Active Segment Tabs */}
          <div className="grid grid-cols-2 gap-2 bg-slate-100 p-1 rounded-2xl mb-6">
            <button
              type="button"
              onClick={() => setActiveTab('customer')}
              className={`py-2.5 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                activeTab === 'customer'
                  ? 'bg-white text-blue-600 shadow-xs'
                  : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              <User className="w-3.5 h-3.5" />
              Customer Registration
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('owner')}
              className={`py-2.5 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                activeTab === 'owner'
                  ? 'bg-white text-indigo-600 shadow-xs'
                  : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              <Store className="w-3.5 h-3.5" />
              Salon Owner
            </button>
          </div>

          {needsVerification ? (
            <div className="text-center py-8">
              <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Mail className="w-8 h-8" />
              </div>
              <h2 className="text-xl font-black text-slate-900 mb-2">Verify Your Email</h2>
              <p className="text-slate-500 text-sm font-semibold mb-6">
                Account created. Please verify your email, then sign in.
              </p>
              <Link 
                to="/login"
                className="inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-xl text-sm font-bold shadow-lg shadow-blue-200"
              >
                Go to Sign In <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          ) : (
            <form className="space-y-4 text-left" onSubmit={handleSubmit}>
            <div>
              <label htmlFor="name" className="block text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-1.5">
                Full Name
              </label>
              <div className="relative rounded-xl shadow-xs">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <User className="w-4 h-4" />
                </div>
                <input
                  id="name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Ananya Sharma"
                  className="block w-full pl-10 bg-slate-50 border border-slate-200 focus:bg-white focus:ring-2 focus:ring-blue-100 focus:border-blue-500 rounded-xl px-4 py-3 text-sm font-semibold outline-none transition-all placeholder:text-slate-400"
                />
              </div>
            </div>

            <div>
              <label htmlFor="mobile" className="block text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-1.5">
                Mobile Number
              </label>
              <div className="relative rounded-xl shadow-xs">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <Smartphone className="w-4 h-4" />
                </div>
                <input
                  id="mobile"
                  type="tel"
                  required
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value.replace(/\D/g, '').slice(0, 10))}
                  placeholder="9876543210"
                  className="block w-full pl-10 bg-slate-50 border border-slate-200 focus:bg-white focus:ring-2 focus:ring-blue-100 focus:border-blue-500 rounded-xl px-4 py-3 text-sm font-semibold outline-none transition-all placeholder:text-slate-400"
                />
              </div>
            </div>

            <div>
              <label htmlFor="email" className="block text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-1.5">
                Email Address
              </label>
              <div className="relative rounded-xl shadow-xs">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <Mail className="w-4 h-4" />
                </div>
                <input
                  id="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="e.g. user@nexora.com"
                  className="block w-full pl-10 bg-slate-50 border border-slate-200 focus:bg-white focus:ring-2 focus:ring-blue-100 focus:border-blue-500 rounded-xl px-4 py-3 text-sm font-semibold outline-none transition-all placeholder:text-slate-400"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="password" title="Password must be at least 8 characters" className="block text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-1.5">
                  Password
                </label>
                <div className="relative rounded-xl shadow-xs">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <Lock className="w-4 h-4" />
                  </div>
                  <input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Create password"
                    className="block w-full pl-10 pr-10 bg-slate-50 border border-slate-200 focus:bg-white focus:ring-2 focus:ring-blue-100 focus:border-blue-500 rounded-xl px-4 py-3 text-sm font-semibold outline-none transition-all placeholder:text-slate-400"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div>
                <label htmlFor="confirmPassword" title="Confirm your password" className="block text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-1.5">
                  Confirm Password
                </label>
                <div className="relative rounded-xl shadow-xs">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <Lock className="w-4 h-4" />
                  </div>
                  <input
                    id="confirmPassword"
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Repeat password"
                    className="block w-full pl-10 bg-slate-50 border border-slate-200 focus:bg-white focus:ring-2 focus:ring-blue-100 focus:border-blue-500 rounded-xl px-4 py-3 text-sm font-semibold outline-none transition-all placeholder:text-slate-400"
                  />
                </div>
              </div>
            </div>

            {activeTab === 'customer' && (
              <div>
                <label htmlFor="referralCode" className="block text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-1.5 flex justify-between">
                  <span>Referral Code (Optional)</span>
                  {referralStatus.type !== 'none' && (
                    <span className={`flex items-center gap-1 text-[10px] ${referralStatus.type === 'success' ? 'text-green-600' : 'text-red-500'}`}>
                      {referralStatus.type === 'success' ? <CheckCircle2 className="w-3 h-3" /> : <AlertCircle className="w-3 h-3" />}
                      {referralStatus.message}
                    </span>
                  )}
                </label>
                <div className="relative rounded-xl shadow-xs">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <Gift className="w-4 h-4" />
                  </div>
                  <input
                    id="referralCode"
                    type="text"
                    value={referralCode}
                    onChange={(e) => {
                      const val = e.target.value.toUpperCase();
                      setReferralCode(val);
                      validateReferral(val);
                    }}
                    placeholder="ENTER CODE"
                    className={`block w-full pl-10 bg-slate-50 border focus:bg-white focus:ring-2 rounded-xl px-4 py-3 text-sm font-bold outline-none transition-all placeholder:text-slate-400 uppercase tracking-widest ${
                      referralStatus.type === 'success' 
                        ? 'border-green-200 focus:ring-green-100 focus:border-green-500' 
                        : referralStatus.type === 'error'
                        ? 'border-red-200 focus:ring-red-100 focus:border-red-500'
                        : 'border-slate-200 focus:ring-blue-100 focus:border-blue-500'
                    }`}
                  />
                </div>
              </div>
            )}
            <p className="mt-1 text-[10px] text-slate-400 font-medium leading-tight">
              Use at least 8 characters with uppercase, lowercase, number and special character.
            </p>

            <div className="pt-2">
              <button
                type="submit"
                disabled={isSubmitting || (activeTab === 'customer' && referralStatus.type === 'error')}
                className={`w-full flex justify-center py-3.5 px-4 border border-transparent rounded-xl shadow-md text-xs font-bold uppercase tracking-widest text-white transition-colors cursor-pointer ${
                  (isSubmitting || (activeTab === 'customer' && referralStatus.type === 'error')) 
                    ? 'bg-slate-400 cursor-not-allowed' 
                    : 'bg-slate-900 hover:bg-slate-800'
                }`}
              >
                {isSubmitting ? 'Registering Account...' : 'Create Nexora Account'}
              </button>
            </div>
          </form>
          )}

          {/* Redirection link */}
          <div className="mt-6 text-center text-xs text-slate-500 font-semibold">
            Already have an account?{' '}
            <Link to="/login" className="font-extrabold text-blue-600 hover:text-blue-700">
              Sign In
            </Link>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-100 text-center flex items-center justify-center gap-1.5 text-[9px] font-bold text-slate-400 uppercase tracking-wider">
            <ShieldCheck className="w-4 h-4 text-blue-600" />
            Sovereign Ledger protection enabled
          </div>
        </div>
      </div>
    </div>
  );
}
