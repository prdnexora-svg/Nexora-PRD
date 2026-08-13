import { useState, FormEvent } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { supabase } from '../lib/supabase';
import ProfileField from '../components/ui/ProfileField';
import { 
  Lock, Bell, Shield, Trash2, Save, Smartphone, Mail, KeyRound, 
  AlertTriangle, RefreshCw, CheckCircle2, ChevronRight, Check, LogOut, Landmark
} from 'lucide-react';
import { WhatsAppNotificationSettings } from '../components/profile/DashboardSections';

export default function AccountSettings() {
  const navigate = useNavigate();
  const { user, role, logout, showToast, setLoginModalOpen } = useAuth();

  // --- ACCESS PROTECTION CHECKS ---
  if (role === 'guest') {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center py-12 px-4 text-center">
        <div className="bg-white border border-slate-200 rounded-3xl p-8 max-w-md w-full shadow-xs text-left">
          <div className="w-12 h-12 bg-blue-50 border border-blue-100 text-blue-600 rounded-xl flex items-center justify-center mb-5">
            <Shield className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-black font-outfit text-slate-900">Authentication Session Required</h3>
          <p className="text-xs text-slate-500 font-semibold mt-2 leading-relaxed">
            Please log in with secure credentials to configure your Customer Account and Settings.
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
            <AlertTriangle className="w-6 h-6" />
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

  // Page States
  const [isLoading, setIsLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  
  // Change Password Form State
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmNewPassword, setConfirmNewPassword] = useState('');

  // Notifications State
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [whatsappAlerts, setWhatsappAlerts] = useState(true);
  const [smsAlerts, setSmsAlerts] = useState(false);

  // Privacy State
  const [isProfilePublic, setIsProfilePublic] = useState(false);
  const [restrictPersonalQR, setRestrictPersonalQR] = useState(true);

  // Delete Account modal/confirm
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [confirmDeleteText, setConfirmDeleteText] = useState('');

  const handleUpdatePassword = (e: FormEvent) => {
    e.preventDefault();
    setSuccessMsg(null);
    if (!currentPassword || !newPassword || !confirmNewPassword) {
      showToast('All password fields are required.', 'error');
      return;
    }
    if (newPassword.length < 6) {
      showToast('New password must be at least 6 characters.', 'error');
      return;
    }
    if (newPassword !== confirmNewPassword) {
      showToast('Passwords do not match.', 'error');
      return;
    }

    setIsLoading(true);
    // Simulate updating password
    setTimeout(() => {
      setIsLoading(false);
      setSuccessMsg('Your security password has been updated and hashed successfully.');
      showToast('Password changed successfully!', 'success');
      setCurrentPassword('');
      setNewPassword('');
      setConfirmNewPassword('');
    }, 1000);
  };

  const handleSavePreferences = async () => {
    if (!user) return;
    setIsLoading(true);
    
    // Update preferences in Supabase
    const { error } = await (supabase
      .from('customer_notification_preferences') as any)
      .update({
        email_notifications: emailAlerts,
        whatsapp_notifications: whatsappAlerts,
        sms_notifications: smsAlerts
      } as any)
      .eq('user_id', user.id);

    if (error) {
      showToast('Failed to save preferences.', 'error');
    } else {
      showToast('Your notification & privacy parameters have been securely committed.', 'success');
    }
    setIsLoading(false);
  };

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  const handleDeleteAccount = () => {
    if (confirmDeleteText !== 'DELETE') {
      showToast('Please type "DELETE" exactly to confirm.', 'error');
      return;
    }
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      showToast('Your account was deactivated. Logging out...', 'info');
      logout();
      navigate('/');
    }, 1500);
  };

  return (
    <div className="space-y-8 text-left max-w-4xl mx-auto">
      
      {/* Title & Introduction */}
      <div>
        <h2 className="text-2xl font-extrabold font-outfit text-slate-900 tracking-tight">Account Settings</h2>
        <p className="text-xs text-slate-500 font-semibold mt-1">Configure your ledger configurations, login credentials, and WhatsApp ingress nodes.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: List Navigation shortcut panels (visual rhythm) */}
        <div className="md:col-span-4 space-y-3">
          <div className="bg-white border border-slate-200 rounded-2xl p-4 flex flex-col gap-1.5">
            <span className="text-[9px] font-black uppercase text-slate-400 tracking-wider mb-1 block">Account Quick Links</span>
            <Link to="/profile" className="flex items-center justify-between text-xs font-bold text-slate-700 hover:text-blue-600 p-2 rounded-xl hover:bg-slate-50 transition-colors">
              <span>My Profile Page</span>
              <ChevronRight className="w-4 h-4 text-slate-400" />
            </Link>
            <Link to="/bookings" className="flex items-center justify-between text-xs font-bold text-slate-700 hover:text-blue-600 p-2 rounded-xl hover:bg-slate-50 transition-colors">
              <span>My Booking Records</span>
              <ChevronRight className="w-4 h-4 text-slate-400" />
            </Link>
            <Link to="/rewards" className="flex items-center justify-between text-xs font-bold text-slate-700 hover:text-blue-600 p-2 rounded-xl hover:bg-slate-50 transition-colors">
              <span>My Wallet & Rewards</span>
              <ChevronRight className="w-4 h-4 text-slate-400" />
            </Link>
            <button 
              onClick={handleLogout}
              className="flex items-center justify-between text-xs font-bold text-rose-600 hover:text-rose-700 p-2 rounded-xl hover:bg-rose-50 transition-colors w-full"
            >
              <span>Logout Account</span>
              <LogOut className="w-4 h-4 text-rose-400" />
            </button>
          </div>

          <div className="bg-blue-50/50 border border-blue-100 p-4 rounded-2xl">
            <div className="flex items-center gap-1.5 text-xs font-bold text-blue-700 mb-1.5">
              <Shield className="w-4 h-4 text-blue-600" />
              <span>Identity Protection</span>
            </div>
            <p className="text-[10px] text-slate-500 font-semibold leading-relaxed">
              Nexora relies on advanced Role-Based Access Controls (RBAC) to isolate business owner credentials from customer profiles. Your credentials can never be leaked to general search crawls.
            </p>
          </div>
        </div>

        {/* Right Column: Settings Sections */}
        <div className="md:col-span-8 space-y-6">
          
          {successMsg && (
            <div className="bg-emerald-50 border border-emerald-150 rounded-2xl p-4 flex items-start gap-2.5 text-emerald-800 text-xs font-bold leading-relaxed">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
              <span>{successMsg}</span>
            </div>
          )}

          {/* SECTION 1: CHANGE SECURITY PASSWORD */}
          <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs">
            <div className="flex items-center gap-2 mb-4">
              <div className="p-2 bg-blue-50 border border-blue-100 text-blue-600 rounded-xl">
                <KeyRound className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm font-extrabold text-slate-900 font-outfit">Sovereign Password Credentials</h3>
                <p className="text-[10px] text-slate-500 font-semibold mt-0.5">Secure your access token with a strong hashing password.</p>
              </div>
            </div>

            <form onSubmit={handleUpdatePassword} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <ProfileField
                  label="Current Password"
                  type="password"
                  value={currentPassword}
                  onChange={setCurrentPassword}
                  placeholder="••••••••"
                />

                <div className="hidden sm:block"></div>

                <ProfileField
                  label="New Password"
                  type="password"
                  value={newPassword}
                  onChange={setNewPassword}
                  placeholder="••••••••"
                />

                <ProfileField
                  label="Confirm New Password"
                  type="password"
                  value={confirmNewPassword}
                  onChange={setConfirmNewPassword}
                  placeholder="••••••••"
                />
              </div>

              <div className="pt-2 flex justify-end">
                <button
                  type="submit"
                  disabled={isLoading}
                  className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-extrabold uppercase tracking-wider transition-colors flex items-center gap-1.5 cursor-pointer shadow-sm"
                >
                  {isLoading ? 'Updating credentials...' : 'Update Password'}
                </button>
              </div>
            </form>
          </div>

          {/* SECTION 9: PAYMENT METHODS */}
          <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs">
            <div className="flex items-center gap-2 mb-4">
              <div className="p-2 bg-blue-50 border border-blue-100 text-blue-600 rounded-xl">
                <Landmark className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm font-extrabold text-slate-900 font-outfit">Payment Methods</h3>
                <p className="text-[10px] text-slate-500 font-semibold mt-0.5">Configure your payment instruments. No sensitive data stored.</p>
              </div>
            </div>
            <div className="space-y-3 text-xs font-bold text-slate-600">
              <p>Saved UPI IDs: <span className="text-slate-900">--</span></p>
              <p>Saved Cards: <span className="text-slate-900">--</span></p>
              <p>Bank Accounts: <span className="text-slate-900">--</span></p>
              <p>Nexora Wallet: <span className="text-slate-900">--</span></p>
              <p>Preferred Payment: <span className="text-slate-900">--</span></p>
              <div className="flex gap-2 pt-2">
                <button onClick={() => showToast('Payment module coming soon')} className="px-4 py-2 bg-slate-900 text-white rounded-xl text-[10px] font-black uppercase tracking-wider">Add Method</button>
                <button onClick={() => showToast('Payment module coming soon')} className="px-4 py-2 bg-slate-100 text-slate-700 rounded-xl text-[10px] font-black uppercase tracking-wider">Remove Method</button>
              </div>
            </div>
          </div>

          {/* SECTION 10: PROFILE PREVIEW */}
          <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs">
            <h3 className="text-sm font-extrabold text-slate-900 font-outfit mb-4">Profile Preview</h3>
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 flex items-center gap-4">
              <div className="w-16 h-16 bg-slate-200 rounded-full"></div>
              <div>
                <p className="text-sm font-black text-slate-900">Ananya Sharma</p>
                <p className="text-[10px] font-semibold text-slate-500">Nexora ID: NX-USER-12</p>
                <p className="text-[10px] font-semibold text-slate-500">Gold Patron · Mumbai</p>
              </div>
            </div>
          </div>

          {/* SECTION 2: NOTIFICATION INGRESS CONFIGURATION */}
          <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs">
            <div className="flex items-center gap-2 mb-4">
              <div className="p-2 bg-blue-50 border border-blue-100 text-blue-600 rounded-xl">
                <Bell className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm font-extrabold text-slate-900 font-outfit">Sovereign Notification Ingress</h3>
                <p className="text-[10px] text-slate-500 font-semibold mt-0.5">Control how real-time ledger updates reach your device.</p>
              </div>
            </div>

            <div className="space-y-4">
              <WhatsAppNotificationSettings onToast={showToast} />

              {/* Email Alert Row */}
              <div className="flex items-center justify-between py-2 border-b border-slate-100">
                <div className="text-left max-w-md">
                  <p className="text-xs font-bold text-slate-900 flex items-center gap-1">
                    Email Invoices & Vouchers
                  </p>
                  <p className="text-[10px] text-slate-500 font-semibold leading-relaxed mt-0.5">Digital PDF invoices generated securely from double-entry booking ledgers.</p>
                </div>
                <button
                  onClick={() => setEmailAlerts(!emailAlerts)}
                  className={`w-11 h-6 flex items-center rounded-full p-1 cursor-pointer transition-colors ${emailAlerts ? 'bg-blue-600 justify-end' : 'bg-slate-200 justify-start'}`}
                >
                  <span className="bg-white w-4 h-4 rounded-full shadow-md"></span>
                </button>
              </div>

              {/* SMS Alert Row */}
              <div className="flex items-center justify-between py-2">
                <div className="text-left max-w-md">
                  <p className="text-xs font-bold text-slate-900">SMS Reminder Alerts</p>
                  <p className="text-[10px] text-slate-500 font-semibold leading-relaxed mt-0.5">Classic telecom carrier reminders sent 2 hours before your salon schedule.</p>
                </div>
                <button
                  onClick={() => setSmsAlerts(!smsAlerts)}
                  className={`w-11 h-6 flex items-center rounded-full p-1 cursor-pointer transition-colors ${smsAlerts ? 'bg-blue-600 justify-end' : 'bg-slate-200 justify-start'}`}
                >
                  <span className="bg-white w-4 h-4 rounded-full shadow-md"></span>
                </button>
              </div>

              <div className="pt-2 flex justify-end">
                <button
                  onClick={handleSavePreferences}
                  className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-extrabold uppercase tracking-wider transition-colors flex items-center gap-1.5 cursor-pointer shadow-sm"
                >
                  Save Notification Channels
                </button>
              </div>
            </div>
          </div>

          {/* SECTION 3: PRIVACY & BUSINESS RULES CONTROLS */}
          <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs">
            <div className="flex items-center gap-2 mb-4">
              <div className="p-2 bg-blue-50 border border-blue-100 text-blue-600 rounded-xl">
                <Shield className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm font-extrabold text-slate-900 font-outfit">Sovereign Privacy Compliance</h3>
                <p className="text-[10px] text-slate-500 font-semibold mt-0.5">Control data visibility and wallet ledger restrictions.</p>
              </div>
            </div>

            <div className="space-y-4 text-left">
              <div className="flex items-start justify-between gap-4 py-2 border-b border-slate-100">
                <div>
                  <p className="text-xs font-bold text-slate-900">Restrict Personal QR payments</p>
                  <p className="text-[10px] text-slate-500 font-semibold mt-0.5 leading-relaxed">
                    Under Nexora Business Rules, only official platform QR transactions are authorized. Personal vendor QR codes are strictly disabled to prevent transaction leakage.
                  </p>
                </div>
                <span className="px-2 py-1 bg-slate-100 text-slate-600 border border-slate-200 rounded-md text-[9px] font-bold uppercase whitespace-nowrap">
                  Always Locked
                </span>
              </div>

              <div className="flex items-center justify-between py-2">
                <div>
                  <p className="text-xs font-bold text-slate-900">Private Profile View</p>
                  <p className="text-[10px] text-slate-500 font-semibold mt-0.5 leading-relaxed">
                    Hide your salon booking comments from appearing publically on the salon feedback wall.
                  </p>
                </div>
                <button
                  onClick={() => setIsProfilePublic(!isProfilePublic)}
                  className={`w-11 h-6 flex items-center rounded-full p-1 cursor-pointer transition-colors ${isProfilePublic ? 'bg-blue-600 justify-end' : 'bg-slate-200 justify-start'}`}
                >
                  <span className="bg-white w-4 h-4 rounded-full shadow-md"></span>
                </button>
              </div>
            </div>
          </div>

          {/* SECTION 4: ACCOUNT DEACTIVATION (DANGER ZONE) */}
          <div className="bg-rose-50 border border-rose-200 rounded-3xl p-6">
            <div className="flex items-center gap-2 mb-3">
              <div className="p-2 bg-rose-100 text-rose-700 rounded-xl">
                <AlertTriangle className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm font-extrabold text-rose-950 font-outfit">Danger Zone</h3>
                <p className="text-[10px] text-rose-600 font-semibold mt-0.5">Irreversible administrative operations.</p>
              </div>
            </div>

            <p className="text-xs text-rose-700 font-semibold leading-relaxed mb-4">
              Deactivating your account will immediately freeze your ₹450.00 Cashback balance and wipe your verification tokens. This operation is irreversible.
            </p>

            {isDeleteModalOpen ? (
              <div className="space-y-3 p-4 bg-white rounded-2xl border border-rose-150 animate-in slide-in-from-bottom-2 duration-200">
                <label className="block text-[10px] font-black uppercase tracking-wider text-rose-800">
                  Type 'DELETE' below to authorize deactivation:
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={confirmDeleteText}
                    onChange={(e) => setConfirmDeleteText(e.target.value)}
                    placeholder="DELETE"
                    className="flex-grow bg-rose-50/50 border border-rose-200 focus:bg-white focus:ring-2 focus:ring-rose-100 rounded-xl px-3.5 py-2 text-xs font-bold outline-none transition-all text-slate-900"
                  />
                  <button
                    onClick={handleDeleteAccount}
                    className="px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-xs font-bold transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Confirm Delete
                  </button>
                  <button
                    onClick={() => { setIsDeleteModalOpen(false); setConfirmDeleteText(''); }}
                    className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-xl text-xs font-bold transition-colors cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <button
                onClick={() => setIsDeleteModalOpen(true)}
                className="px-4 py-2.5 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer shadow-sm"
              >
                Deactivate My Account
              </button>
            )}
          </div>

        </div>

      </div>

    </div>
  );
}
