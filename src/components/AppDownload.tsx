import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Smartphone, 
  Download, 
  QrCode, 
  CheckCircle, 
  Sparkles, 
  ArrowRight,
  ShieldCheck,
  Zap,
  Bell,
  Heart,
  History,
  Laptop
} from 'lucide-react';

export default function AppDownload() {
  const [activePlatform, setActivePlatform] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const handleDownloadTrigger = (platform: string) => {
    setActivePlatform(platform);
    setToastMessage(`Starting download simulation for Nexora SalonOS ${platform}. In high-fidelity preview mode, the PWA is ready for offline caching.`);
    setTimeout(() => {
      setActivePlatform(null);
      setToastMessage(null);
    }, 4000);
  };

  return (
    <section className="py-16 sm:py-24 bg-slate-50 border-b border-slate-200 overflow-hidden" id="app-download">
      {/* Toast Alert */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div 
            initial={{ opacity: 0, y: 50, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: 50, x: '-50%' }}
            className="fixed bottom-6 left-1/2 z-[100] bg-slate-900 text-white px-6 py-3 rounded-xl shadow-2xl font-medium text-sm flex items-center gap-2 max-w-md text-center"
          >
            <Smartphone className="w-4 h-4 text-blue-400 animate-pulse flex-shrink-0" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          {/* Left Column: Headline and Features list */}
          <div className="w-full lg:w-1/2 space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-xs font-semibold text-blue-700 shadow-xs">
                <Smartphone className="w-3.5 h-3.5" />
                Mobile Apps & Progressive Web App
              </div>
              <h2 className="text-3xl sm:text-5xl font-black text-slate-900 font-outfit tracking-tight leading-none">
                Install Nexora SalonOS
              </h2>
              <p className="text-slate-600 text-lg leading-relaxed">
                Faster discovery, easy booking and rewards-ready beauty experience. Access offline service menus and transaction ledgers instantly.
              </p>
            </div>

            {/* Application Benefits List */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { title: 'Ultra-Fast Booking', desc: 'Secure live slots in less than 3 taps', icon: Zap },
                { title: 'Real-time Notifications', desc: 'WhatsApp & push alerts for reminders', icon: Bell },
                { title: '15% QR Rewards', desc: 'Secure points locked instantly on checkout', icon: Sparkles },
                { title: 'Saved Favorite Salons', desc: 'Instant access to preferred local stylists', icon: Heart },
                { title: 'Secure Booking History', desc: 'Digital receipt ledger of your service spends', icon: History }
              ].map((benefit, idx) => {
                const IconComp = benefit.icon;
                return (
                  <div key={idx} className="flex gap-3 bg-white p-4 rounded-2xl border border-slate-200/60 shadow-xs">
                    <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center flex-shrink-0">
                      <IconComp className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-slate-800 leading-snug">{benefit.title}</h4>
                      <p className="text-[10px] text-slate-500 font-semibold mt-0.5">{benefit.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Platform Download Actions & Placeholders */}
            <div className="space-y-4">
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">Available Onboarding Channels</span>
              <div className="flex flex-wrap gap-3">
                
                {/* Android Trigger */}
                <button 
                  onClick={() => handleDownloadTrigger('Android APK')}
                  className="inline-flex items-center gap-2.5 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs uppercase tracking-wider px-5 py-3 rounded-xl shadow-xs transition-all hover:scale-[1.01]"
                >
                  <Download className="w-4 h-4 text-emerald-400" />
                  Android App
                </button>

                {/* iPhone Trigger */}
                <button 
                  onClick={() => handleDownloadTrigger('Apple TestFlight')}
                  className="inline-flex items-center gap-2.5 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs uppercase tracking-wider px-5 py-3 rounded-xl shadow-xs transition-all hover:scale-[1.01]"
                >
                  <Download className="w-4 h-4 text-blue-400" />
                  iPhone App
                </button>

                {/* Desktop PWA Trigger */}
                <button 
                  onClick={() => handleDownloadTrigger('PWA Desktop')}
                  className="inline-flex items-center gap-2.5 bg-white hover:bg-slate-50 text-slate-800 border border-slate-200 font-bold text-xs uppercase tracking-wider px-5 py-3 rounded-xl shadow-xs transition-all hover:scale-[1.01]"
                >
                  <Laptop className="w-4 h-4 text-slate-500" />
                  Desktop PWA
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Visual Mockup and QR download code */}
          <div className="w-full lg:w-1/2 flex flex-col sm:flex-row items-center justify-center gap-8">
            
            {/* Phone Layout Mockup */}
            <div className="w-64 bg-slate-950 rounded-[40px] p-3 shadow-2xl border-4 border-slate-800 relative flex-shrink-0">
              {/* Speaker capsule */}
              <div className="absolute top-4 left-1/2 transform -translate-x-1/2 w-20 h-4 bg-slate-900 rounded-full flex items-center justify-center z-20">
                <span className="w-3 h-1 bg-slate-700 rounded-full"></span>
              </div>

              {/* Simulated Mobile Application Screen */}
              <div className="bg-slate-50 rounded-[32px] overflow-hidden aspect-[9/19] flex flex-col justify-between p-4 relative z-10">
                
                {/* Simulated Screen Header */}
                <div className="pt-4 flex justify-between items-center pb-2 border-b border-slate-200/50">
                  <span className="text-[10px] font-black text-slate-900 font-outfit">Nexora OS</span>
                  <div className="flex items-center gap-1">
                    <span className="w-2 h-2 bg-emerald-500 rounded-full animate-ping"></span>
                    <span className="text-[8px] font-black text-slate-500 uppercase">Live</span>
                  </div>
                </div>

                {/* Simulated App Card Screen */}
                <div className="my-auto space-y-3">
                  <div className="bg-white border border-slate-200 p-3 rounded-2xl shadow-xs">
                    <span className="text-[8px] font-bold text-blue-600 uppercase tracking-widest block">Active Ticket</span>
                    <h5 className="font-extrabold text-[11px] text-slate-900 font-outfit mt-0.5">Vogue Craft Haircut</h5>
                    <div className="flex justify-between items-center text-[9px] text-slate-500 mt-2 font-semibold">
                      <span>Today 4:00 PM</span>
                      <span className="text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded-md font-bold">Confirmed</span>
                    </div>
                  </div>

                  <div className="bg-white border border-slate-200 p-3 rounded-2xl shadow-xs">
                    <span className="text-[8px] font-bold text-amber-600 uppercase tracking-widest block">Available Rewards</span>
                    <h5 className="font-black text-[13px] text-slate-900 font-outfit mt-0.5">₹340.00</h5>
                    <span className="text-[8px] text-slate-400 font-semibold block mt-1">15% QR cashbacks synced</span>
                  </div>
                </div>

                {/* Simulated Navigation Bar */}
                <div className="pt-2 border-t border-slate-200/50 flex justify-around text-slate-400 font-bold text-[8px] uppercase">
                  <span className="text-blue-600 font-black">Search</span>
                  <span>Bookings</span>
                  <span>Club</span>
                </div>
              </div>
            </div>

            {/* QR Download Code Card */}
            <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-md text-center max-w-xs space-y-4">
              <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4 flex justify-center">
                {/* Custom simulated pixel styled visual representing QR Code placeholder */}
                <div className="w-32 h-32 bg-slate-950 p-2 rounded-xl flex flex-wrap content-start gap-1 relative overflow-hidden">
                  <div className="absolute inset-0 bg-white p-3 flex flex-col justify-between">
                    <div className="flex justify-between">
                      <div className="w-6 h-6 border-4 border-slate-900 bg-transparent"></div>
                      <div className="w-6 h-6 border-4 border-slate-900 bg-transparent"></div>
                    </div>
                    <div className="flex justify-center my-1.5">
                      <QrCode className="w-10 h-10 text-slate-800 animate-pulse" />
                    </div>
                    <div className="flex justify-between">
                      <div className="w-6 h-6 border-4 border-slate-900 bg-transparent"></div>
                      <div className="w-3 h-3 bg-slate-900"></div>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-extrabold text-sm text-slate-900 font-outfit">
                  Scan QR to Download
                </h4>
                <p className="text-[10px] text-slate-400 font-semibold mt-1">
                  Point your smartphone camera to immediately fetch the sovereign apk package.
                </p>
              </div>

              <div className="bg-blue-50 border border-blue-100 text-blue-700 px-3 py-1.5 rounded-lg text-[10px] font-bold">
                100% Secure Package Checksums
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
