import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { supabase } from '../lib/supabase';

export type UserRole = 'guest' | 'customer' | 'shop_owner' | 'growth_partner' | 'distributor' | 'super_admin';

interface UserProfile {
  id: string;
  email: string;
  full_name: string;
  mobile_number?: string;
  city?: string;
  area?: string;
  avatar_url?: string;
  role: UserRole;
  nexora_id?: string;
  membership_status?: string;
  referral_code?: string;
  profile_completed_percent?: number;
}

interface ToastMessage {
  id: string;
  message: string;
  type: 'success' | 'error' | 'info';
}

interface AuthContextType {
  user: UserProfile | null;
  role: UserRole;
  isLoading: boolean;
  toasts: ToastMessage[];
  showToast: (message: string, type?: 'success' | 'error' | 'info') => void;
  removeToast: (id: string) => void;
  logout: () => Promise<void>;
  isLoginModalOpen: boolean;
  setLoginModalOpen: (isOpen: boolean) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [role, setRole] = useState<UserRole>('guest');
  const [isLoading, setIsLoading] = useState(true);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [isLoginModalOpen, setLoginModalOpen] = useState(false);

  // Helper to trigger toast
  const showToast = (message: string, type: 'success' | 'error' | 'info' = 'info') => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      removeToast(id);
    }, 4000);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const fetchProfile = async (userId: string, email: string): Promise<UserProfile> => {
    const { data: profileData, error } = await (supabase.from('profiles') as any)
      .select('*')
      .eq('id', userId)
      .single();

    if (error || !profileData) {
      // Return basic info if profile missing
      return {
        id: userId,
        email: email,
        full_name: email.split('@')[0],
        role: 'customer'
      };
    }

    const profile = profileData as any;

    // Fetch referral code if customer
    let referral_code = '';
    if (profile.role === 'customer') {
      const { data: referralData } = await (supabase.from('customer_referrals') as any)
        .select('referral_code')
        .eq('user_id', userId)
        .single();
      
      if (referralData) {
        referral_code = (referralData as any).referral_code;
      } else {
        // Create referral entry if missing
        const { data: newReferral } = await (supabase.from('customer_referrals') as any)
          .insert({ user_id: userId })
          .select('referral_code')
          .single();
        if (newReferral) referral_code = (newReferral as any).referral_code;
      }
    }

    return { ...profile, referral_code } as UserProfile;
  };

  // Check initial supabase session
  useEffect(() => {
    async function initAuth() {
      setIsLoading(true);
      try {
        const { data: { session } } = await supabase.auth.getSession();
        if (session?.user) {
          const profile = await fetchProfile(session.user.id, session.user.email || '');
          setUser(profile);
          setRole(profile.role);
          setIsLoading(false);
          return;
        }
        
        setUser(null);
        setRole('guest');
      } catch (err) {
        console.error('Error initializing auth:', err);
      } finally {
        setIsLoading(false);
      }
    }

    initAuth();

    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (_event, session) => {
      if (session?.user) {
        const profile = await fetchProfile(session.user.id, session.user.email || '');
        setUser(profile);
        setRole(profile.role);
      } else {
        setUser(null);
        setRole('guest');
      }
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  const logout = async () => {
    setIsLoading(true);
    try {
      await supabase.auth.signOut().catch(() => {});
      
      // Clear all local auth/profile state
      localStorage.removeItem('nexora_sandbox_profile');
      localStorage.removeItem('user');
      localStorage.removeItem('profile');
      localStorage.removeItem('session');
      localStorage.removeItem('customerProfile');
      
      // Clearing common prefixes
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key && (key.includes('profile') || key.includes('avatar') || key.includes('auth') || key.includes('supabase.auth.token'))) {
          localStorage.removeItem(key);
        }
      }
      
      setUser(null);
      setRole('guest');
      showToast('Logged out successfully', 'success');
    } catch (err: any) {
      showToast(err.message || 'Logout failed', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        role,
        isLoading,
        toasts,
        showToast,
        removeToast,
        logout,
        isLoginModalOpen,
        setLoginModalOpen
      }}
    >
      {children}

      {/* Floating Toast Container */}
      <div className="fixed bottom-6 right-6 z-[9999] flex flex-col gap-3 max-w-sm w-full pointer-events-none">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`pointer-events-auto flex items-center justify-between p-4 rounded-2xl shadow-xl border transition-all duration-300 transform translate-y-0 scale-100 ${
              toast.type === 'success'
                ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                : toast.type === 'error'
                ? 'bg-rose-50 border-rose-200 text-rose-800'
                : 'bg-blue-50 border-blue-200 text-blue-800'
            }`}
          >
            <div className="flex items-center gap-2.5">
              <div className={`w-2 h-2 rounded-full ${
                toast.type === 'success' 
                  ? 'bg-emerald-500 animate-pulse' 
                  : toast.type === 'error' 
                  ? 'bg-rose-500 animate-pulse' 
                  : 'bg-blue-500 animate-pulse'
              }`} />
              <p className="text-xs font-bold font-outfit">{toast.message}</p>
            </div>
            <button
              onClick={() => removeToast(toast.id)}
              className="text-slate-400 hover:text-slate-600 transition-colors ml-4 text-xs font-bold uppercase"
            >
              ✕
            </button>
          </div>
        ))}
      </div>
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
