import { useState, FormEvent } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { useAuth, UserRole } from '../contexts/AuthContext';
import { supabase } from '../lib/supabase';
import { getAuthErrorMessage, redirectByRole } from '../lib/auth-helpers';
import { ShieldCheck, User, Store, ArrowRight, Sparkles, AlertCircle, Eye, EyeOff, Lock, Mail } from 'lucide-react';
import { motion } from 'motion/react';

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const { logout, showToast } = useAuth();
  
  const [activeTab, setActiveTab] = useState<'customer' | 'owner'>('customer');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (activeTab === 'owner') {
      showToast('Business owner login will be connected later.', 'info');
      return;
    }
    if (!email) {
      showToast('Please enter your email', 'error');
      return;
    }
    if (!password) {
      showToast('Please enter your password', 'error');
      return;
    }
    setIsSubmitting(true);
    try {
      const { data: { session }, error: signInError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (signInError) throw signInError;
      
      if (!session) {
          throw new Error('Login session not found. Please sign in again.');
      }
      
      // Fetch profile from profiles table
      const { data: profile, error: profileError } = await (supabase
        .from('profiles') as any)
        .select('*')
        .eq('id', session.user.id)
        .single();
      
      if (profileError && profileError.code !== 'PGRST116') throw profileError;

      let userRole: UserRole = 'customer';
      
      if (!profile) {
        // Create profile if missing
        const { error: upsertError } = await (supabase.from('profiles') as any).upsert({
          id: session.user.id,
          email: session.user.email,
          full_name: session.user.user_metadata?.full_name || 'Nexora User',
          mobile_number: session.user.user_metadata?.mobile_number || '',
          role: 'customer'
        });
        if (upsertError) throw upsertError;
      } else {
        userRole = (profile as any).role as UserRole;
      }
      
      // Redirect by role
      showToast('Login successful!', 'success');
      if (userRole === 'shop_owner') {
        showToast('Business dashboard will be connected later.', 'info');
        navigate('/profile'); // Redirect to profile as fallback
      } else if (userRole === 'super_admin') {
        showToast('Admin panel will be connected later.', 'info');
        navigate('/profile');
      } else {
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
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-50/50 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-50/50 rounded-full blur-3xl -ml-20 -mb-20 pointer-events-none" />

      <div className="sm:mx-auto sm:w-full sm:max-w-md relative z-10">
        <Link to="/" className="flex items-center justify-center gap-2 mb-6">
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white font-extrabold text-xl tracking-tighter shadow-md shadow-blue-200">
            N
          </div>
          <span className="font-outfit text-xl font-bold tracking-tight text-slate-900">Nexora <span className="text-blue-600">SalonOS</span></span>
        </Link>
        <h2 className="text-center text-3xl font-extrabold font-outfit text-slate-900 tracking-tight">
          Welcome back
        </h2>
        <p className="mt-2 text-center text-xs text-slate-500 font-semibold uppercase tracking-wider">
          Sovereign Business Operating System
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
              Customer Portal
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
              Shop Owner / Partner
            </button>
          </div>

          {/* Credentials Form */}
          {activeTab === 'owner' ? (
            <div className="py-12 px-4 text-center">
              <div className="w-16 h-16 bg-slate-50 text-slate-400 rounded-full flex items-center justify-center mx-auto mb-4">
                <Store className="w-8 h-8" />
              </div>
              <p className="text-slate-600 text-sm font-bold">
                Business owner login will be connected later.
              </p>
              <p className="text-slate-400 text-[10px] mt-2 font-semibold">
                We are currently onboarding partners for the Phase 1 rollout.
              </p>
            </div>
          ) : (
            <form className="space-y-5 text-left" onSubmit={handleSubmit}>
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
                    placeholder="ananya@gmail.com"
                    className="block w-full pl-10 bg-slate-50 border border-slate-200 focus:bg-white focus:ring-2 focus:ring-blue-100 focus:border-blue-500 rounded-xl px-4 py-3 text-sm font-semibold outline-none transition-all placeholder:text-slate-400"
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-1.5">
                  <label htmlFor="password" className="block text-xs font-extrabold uppercase tracking-wider text-slate-500">
                    Password
                  </label>
                  <Link
                    to="/forgot-password"
                    className="text-xs font-bold text-blue-600 hover:text-blue-700"
                  >
                    Forgot password?
                  </Link>
                </div>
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
                    placeholder="••••••••"
                    className="block w-full pl-10 pr-10 bg-slate-50 border border-slate-200 focus:bg-white focus:ring-2 focus:ring-blue-100 focus:border-blue-500 rounded-xl px-4 py-3 text-sm font-semibold outline-none transition-all placeholder:text-slate-400"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600 cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full flex justify-center py-3.5 px-4 border border-transparent rounded-xl shadow-md text-xs font-bold uppercase tracking-widest text-white bg-slate-900 hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-500 transition-colors cursor-pointer"
                >
                  {isSubmitting ? 'Verifying Account...' : 'Sign In To Nexora'}
                </button>
              </div>
            </form>
          )}

          {/* Redirection link */}
          <div className="mt-6 text-center text-xs text-slate-500 font-semibold">
            Don't have an account?{' '}
            <Link to="/register" className="font-extrabold text-blue-600 hover:text-blue-700">
              Register now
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
