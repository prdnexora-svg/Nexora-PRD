import { useEffect } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import OwnerSidebar from '../components/navigation/OwnerSidebar';
import { useAuth } from '../contexts/AuthContext';
import { ShieldAlert, Sparkles, AlertCircle } from 'lucide-react';

export default function OwnerLayout() {
  const navigate = useNavigate();
  const { user, role, showToast, setLoginModalOpen } = useAuth();

  useEffect(() => {
    // If user is not shop owner, redirect to public homepage with signin modal
    if (role !== 'shop_owner') {
      showToast('Please login as a Shop Owner to access the business dashboard.', 'error');
      setLoginModalOpen(true);
      navigate('/');
    }
  }, [role, navigate, showToast, setLoginModalOpen]);

  if (role !== 'shop_owner') {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6 text-center">
        <div className="w-16 h-16 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center mb-4">
          <ShieldAlert className="w-8 h-8" />
        </div>
        <h3 className="text-lg font-bold font-outfit text-slate-900">Access Denied</h3>
        <p className="text-xs text-slate-500 font-semibold mt-1">Sovereign merchant session validation required.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F1F5F9] text-[#0F172A] flex flex-col lg:flex-row">
      {/* Sidebar - Desktop Only */}
      <div className="hidden lg:block flex-shrink-0">
        <OwnerSidebar />
      </div>

      {/* Mobile Owner Header */}
      <div className="lg:hidden bg-white border-b border-slate-200 px-4 py-3 flex items-center justify-between sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-black text-sm">
            N
          </div>
          <span className="font-outfit text-sm font-black text-slate-900">Owner Terminal</span>
        </div>
        <button
          onClick={() => navigate('/')}
          className="text-xs font-bold text-indigo-600 bg-indigo-50 px-3 py-1.5 rounded-lg border border-indigo-100"
        >
          Return Public OS
        </button>
      </div>

      {/* Main Workspace Area */}
      <div className="flex-1 flex flex-col min-h-screen overflow-x-hidden">
        
        {/* Top bar with real-time status */}
        <div className="bg-indigo-600 text-white px-6 py-2.5 text-xs font-black uppercase tracking-widest flex flex-wrap items-center justify-between gap-2 shadow-sm">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-300 animate-pulse" />
            <span>Active Owner Terminal: {user?.name}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="inline-block w-2 h-2 bg-emerald-400 rounded-full animate-ping"></span>
            <span>Daily Ledger Settlements Enabled</span>
          </div>
        </div>

        {/* Content View */}
        <main className="flex-grow p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
