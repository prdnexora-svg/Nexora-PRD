import { useEffect } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import CustomerHeader from '../components/navigation/CustomerHeader';
import CustomerBottomNav from '../components/navigation/CustomerBottomNav';
import { useAuth } from '../contexts/AuthContext';
import { AlertTriangle, Sparkles } from 'lucide-react';

export default function CustomerAppLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, role, showToast, setLoginModalOpen } = useAuth();

  const isProfileOrSettings = location.pathname === '/profile' || location.pathname === '/account-settings';

  useEffect(() => {
    // If user is guest or not customer, redirect with message (unless it's profile or account settings)
    if (!isProfileOrSettings && role !== 'customer') {
      showToast('Please login to access your customer account.', 'error');
      setLoginModalOpen(true);
      navigate('/');
    }
  }, [role, navigate, showToast, setLoginModalOpen, isProfileOrSettings]);

  if (!isProfileOrSettings && role !== 'customer') {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6 text-center">
        <div className="w-16 h-16 bg-rose-100 text-rose-600 rounded-full flex items-center justify-center mb-4">
          <AlertTriangle className="w-8 h-8" />
        </div>
        <h3 className="text-lg font-bold font-outfit text-slate-900">Access Denied</h3>
        <p className="text-xs text-slate-500 font-semibold mt-1">Sovereign client session validation required.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] flex flex-col pb-20 md:pb-0">
      <CustomerHeader />
      
      <main className="flex-grow max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
        <Outlet />
      </main>

      {/* Sticky Mobile Bottom Navigation */}
      <CustomerBottomNav />
    </div>
  );
}
