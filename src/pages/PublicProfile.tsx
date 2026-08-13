import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion } from 'motion/react';
import { User, QrCode, Sparkles, MapPin, Share2, ArrowLeft } from 'lucide-react';

export default function PublicProfile() {
  const { nexoraId } = useParams();

  // Mock data for display - in a real app, fetch this from Supabase/API
  const profileName = nexoraId?.replace(/[-_]/g, ' ') || 'Nexora User';
  const profileUrl = window.location.href;
  const shareImage = `${window.location.origin}/nexora_social_banner.jpg`;

  const title = "WELCOME TO NEXORA SALONOS";
  const description = "Salon ja rahe ho? Nexora kiya kya? Aaj hi app download karein, Nexora QR se payment karein, cashback lein aur rewards bhi paayen.";

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col items-center justify-center p-4">
      <Helmet>
        <title>{`${profileName} | Nexora SalonOS`}</title>
        <meta name="description" content={description} />
        
        {/* Open Graph / Facebook */}
        <meta property="og:type" content="profile" />
        <meta property="og:url" content={profileUrl} />
        <meta property="og:title" content={`${title} - ${profileName}`} />
        <meta property="og:description" content={description} />
        <meta property="og:image" content={shareImage} />

        {/* Twitter */}
        <meta property="twitter:card" content="summary_large_image" />
        <meta property="twitter:url" content={profileUrl} />
        <meta property="twitter:title" content={`${title} - ${profileName}`} />
        <meta property="twitter:description" content={description} />
        <meta property="twitter:image" content={shareImage} />
      </Helmet>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-white rounded-[2rem] shadow-xl overflow-hidden border border-slate-100"
      >
        <div className="bg-blue-600 p-8 text-white text-center relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full opacity-10">
            <QrCode className="w-64 h-64 -rotate-12 -translate-x-12 -translate-y-12" />
          </div>
          
          <div className="relative z-10">
            <div className="w-24 h-24 bg-white/20 backdrop-blur-md rounded-full mx-auto mb-4 flex items-center justify-center border-2 border-white/30">
              <User className="w-12 h-12" />
            </div>
            <h1 className="text-2xl font-black font-outfit uppercase tracking-tight">{profileName}</h1>
            <p className="text-blue-100 font-bold text-sm">@nexora_{nexoraId}</p>
          </div>
        </div>

        <div className="p-8 space-y-6">
          <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 text-center">
            <h2 className="text-lg font-bold text-slate-900 mb-2">Salon ja rahe ho?</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Nexora kiya kya? Aaj hi app download karein, Nexora QR se payment karein, cashback lein aur rewards bhi paayen.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 bg-white border border-slate-100 rounded-2xl shadow-sm text-center">
              <Sparkles className="w-6 h-6 text-blue-600 mx-auto mb-2" />
              <p className="text-[10px] text-slate-400 font-bold uppercase">Cashback</p>
              <p className="text-sm font-black text-slate-900">Upto 15%</p>
            </div>
            <div className="p-4 bg-white border border-slate-100 rounded-2xl shadow-sm text-center">
              <QrCode className="w-6 h-6 text-blue-600 mx-auto mb-2" />
              <p className="text-[10px] text-slate-400 font-bold uppercase">Payments</p>
              <p className="text-sm font-black text-slate-900">Secure QR</p>
            </div>
          </div>

          <div className="pt-4">
            <a 
              href="https://nexora.app/download"
              className="block w-full bg-slate-900 text-white py-4 rounded-2xl font-black text-center shadow-lg shadow-slate-200 hover:bg-black transition-all transform hover:-translate-y-0.5 active:translate-y-0"
            >
              DOWNLOAD NEXORA APP
            </a>
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-slate-100">
            <Link to="/" className="text-xs font-bold text-slate-400 flex items-center gap-1 hover:text-blue-600 transition-colors">
              <ArrowLeft className="w-3 h-3" /> Back to Home
            </Link>
            <div className="flex items-center gap-1">
               <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
               <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Verified Profile</span>
            </div>
          </div>
        </div>
      </motion.div>

      <div className="mt-8 text-center">
        <p className="text-slate-400 text-xs font-medium">Powered by Nexora SalonOS</p>
      </div>
    </div>
  );
}
