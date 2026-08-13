import { useState, FormEvent } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import PublicHeader from '../components/navigation/PublicHeader';
import Footer from '../components/Footer';
import { useAuth, UserRole } from '../contexts/AuthContext';
import { ShieldCheck, User, Store, ArrowRight, Sparkles, AlertCircle } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { getAuthErrorMessage } from '../lib/auth-helpers';

export default function PublicLayout() {
  const navigate = useNavigate();
  const { isLoginModalOpen, setLoginModalOpen, showToast } = useAuth();
  const [activeTab, setActiveTab] = useState<'customer' | 'owner'>('customer');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleLoginSubmit = async (e: FormEvent) => {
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
      
      // Fetch profile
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
          role: 'customer'
        });
        if (upsertError) throw upsertError;
      } else {
        userRole = (profile as any).role as UserRole;
      }
      
      setLoginModalOpen(false);
      setEmail('');
      setPassword('');
      showToast('Welcome back!', 'success');
      // No redirect here, keep on same page or let onAuthStateChange handle it if needed
      // Actually usually modal login implies staying or redirecting to /profile if it was a protected action
    } catch (err: any) {
      showToast(getAuthErrorMessage(err), 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] flex flex-col justify-between">
      <div>
        <PublicHeader />
        <main className="w-full">
          <Outlet />
        </main>
      </div>
      <Footer />

      {/* Modern High-Fidelity Login / Register Modal */}
      {isLoginModalOpen && (
        <div className="fixed inset-0 z-[10000] flex items-center justify-center p-4">
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-xs transition-opacity"
            onClick={() => setLoginModalOpen(false)}
          />

          {/* Modal Content */}
          <div className="relative bg-white border border-slate-200 rounded-3xl max-w-md w-full shadow-2xl p-6 sm:p-8 overflow-hidden animate-in zoom-in-95 duration-200">
            {/* Corner Accent */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-full blur-2xl -mr-12 -mt-12 pointer-events-none" />

            <div className="flex justify-between items-start mb-6 relative">
              <div className="text-left">
                <h3 className="font-outfit text-2xl font-extrabold text-slate-900 tracking-tight">Welcome to Nexora</h3>
                <p className="text-xs text-slate-500 font-semibold mt-1">Select your account type to continue</p>
              </div>
              <button 
                onClick={() => setLoginModalOpen(false)}
                className="p-1.5 hover:bg-slate-100 text-slate-400 hover:text-slate-600 rounded-xl transition-colors text-sm font-bold"
              >
                ✕
              </button>
            </div>

            {/* Type selector tabs */}
            <div className="grid grid-cols-2 gap-2 bg-slate-100 p-1.5 rounded-2xl mb-6 relative">
              <button
                type="button"
                onClick={() => setActiveTab('customer')}
                className={`py-2.5 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 ${
                  activeTab === 'customer' 
                    ? 'bg-white text-blue-600 shadow-sm' 
                    : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                <User className="w-4 h-4" />
                Customer Sign In
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('owner')}
                className={`py-2.5 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 ${
                  activeTab === 'owner' 
                    ? 'bg-white text-indigo-600 shadow-sm' 
                    : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                <Store className="w-4 h-4" />
                Business Owner
              </button>
            </div>

            {/* Traditional Credentials Form */}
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
              <form onSubmit={handleLoginSubmit} className="space-y-4 text-left">
                <div>
                  <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-1.5">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="ananya@gmail.com"
                    className="w-full bg-slate-50 border border-slate-200 focus:bg-white focus:ring-2 focus:ring-blue-100 rounded-xl px-4 py-3 text-sm font-semibold outline-none transition-all placeholder:text-slate-400"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-1.5">
                    Security Password
                  </label>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full bg-slate-50 border border-slate-200 focus:bg-white focus:ring-2 focus:ring-blue-100 rounded-xl px-4 py-3 text-sm font-semibold outline-none transition-all placeholder:text-slate-400"
                    required
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-full py-3.5 rounded-xl text-xs font-extrabold uppercase tracking-widest text-white transition-all shadow-md ${
                    activeTab === 'customer' ? 'bg-slate-900 hover:bg-slate-800' : 'bg-slate-900 hover:bg-slate-800'
                  }`}
                >
                  {isSubmitting ? 'Verifying credentials...' : 'Sign In To Account'}
                </button>
                
                <div className="mt-4 text-center">
                  <p className="text-[10px] text-slate-500 font-semibold">
                    Don't have an account?{' '}
                    <button 
                      type="button"
                      onClick={() => {
                        setLoginModalOpen(false);
                        navigate('/register');
                      }}
                      className="text-blue-600 font-bold hover:underline"
                    >
                      Create Account
                    </button>
                  </p>
                </div>
              </form>
            )}

            <div className="mt-5 pt-4 border-t border-slate-100 text-center flex items-center justify-center gap-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
              <ShieldCheck className="w-4 h-4 text-blue-600" />
              Sovereign Ledger verification checks active
            </div>

          </div>
        </div>
      )}
    </div>
  );
}
