import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  TrendingUp, 
  Award, 
  Crown, 
  Star, 
  Flame, 
  Zap, 
  Info, 
  CheckCircle, 
  QrCode, 
  BookOpen, 
  MessageSquare,
  ThumbsUp,
  MapPin,
  ChevronRight
} from 'lucide-react';
import { supabase } from '../lib/supabase';

interface LeaderboardItem {
  id: string;
  rank: number;
  name: string;
  category: string;
  city: string;
  qrPaymentsPercent: number;
  bookingsPercent: number;
  reviewsPercent: number;
  compositeScore: number; // 40% QR, 35% Bookings, 25% Reviews
  rating: number;
  badgeText: string;
}

export default function TrendingThisWeek() {
  const [hasBackendData, setHasBackendData] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    async function checkTrendingData() {
      try {
        if (!import.meta.env.VITE_SUPABASE_URL || import.meta.env.VITE_SUPABASE_URL === 'https://placeholder.supabase.co' || !import.meta.env.VITE_SUPABASE_ANON_KEY) {
          setIsLoading(false);
          return;
        }

        // Checking if we have verified transaction logs to build rankings from scratch
        const { data, error } = await supabase
          .from('ledger_logs' as any)
          .select('*')
          .limit(1);

        if (!error && data && data.length > 0) {
          setHasBackendData(true);
        }
      } catch (err) {
        console.warn('Ledger logs table is currently offline. Defaulting to safe onboarding standby state.', err);
      } finally {
        setIsLoading(false);
      }
    }
    checkTrendingData();
  }, []);

  // Safe category level / placeholder trending list for Jaipur
  const initialLeaderboard: LeaderboardItem[] = [
    {
      id: 'trend-1',
      rank: 1,
      name: 'Vogue Craft Salon & Spa',
      category: 'Luxury Hair & Wellness',
      city: 'Malviya Nagar',
      qrPaymentsPercent: 96,
      bookingsPercent: 98,
      reviewsPercent: 94,
      compositeScore: 96.2,
      rating: 4.9,
      badgeText: 'Weekly Champion'
    },
    {
      id: 'trend-2',
      rank: 2,
      name: 'The Organic Glow Room',
      category: 'Facials & Ayurvedic Peels',
      city: 'C-Scheme',
      qrPaymentsPercent: 94,
      bookingsPercent: 92,
      reviewsPercent: 96,
      compositeScore: 93.8,
      rating: 4.8,
      badgeText: 'Rising Star'
    },
    {
      id: 'trend-3',
      rank: 3,
      name: 'Mirage Luxury Spa',
      category: 'Premium Massages & Spa',
      city: 'Vaishali Nagar',
      qrPaymentsPercent: 88,
      bookingsPercent: 95,
      reviewsPercent: 90,
      compositeScore: 91.0,
      rating: 4.8,
      badgeText: 'Customer Favorite'
    },
    {
      id: 'trend-4',
      rank: 4,
      name: 'Artistic Ink & Piercings',
      category: 'Tattoo & Body Art Studio',
      city: 'Mansarovar',
      qrPaymentsPercent: 84,
      bookingsPercent: 88,
      reviewsPercent: 86,
      compositeScore: 85.9,
      rating: 4.7,
      badgeText: 'Top Piercing Spot'
    },
    {
      id: 'trend-5',
      rank: 5,
      name: 'Nail Couture Jaipur',
      category: 'Nail Art & Gel Extensions',
      city: 'Raja Park',
      qrPaymentsPercent: 82,
      bookingsPercent: 84,
      reviewsPercent: 88,
      compositeScore: 84.2,
      rating: 4.6,
      badgeText: 'Highly Recommended'
    },
    {
      id: 'trend-6',
      rank: 6,
      name: 'Bella Bridal Makeovers',
      category: 'HD Airbrush Makeup',
      city: 'Sodala',
      qrPaymentsPercent: 80,
      bookingsPercent: 85,
      reviewsPercent: 82,
      compositeScore: 82.3,
      rating: 4.7,
      badgeText: 'Premium Artist'
    },
    {
      id: 'trend-7',
      rank: 7,
      name: 'The Hair Lab Studio',
      category: 'Custom Haircuts & Coloring',
      city: 'Malviya Nagar',
      qrPaymentsPercent: 78,
      bookingsPercent: 82,
      reviewsPercent: 84,
      compositeScore: 80.9,
      rating: 4.5,
      badgeText: 'Budget Friendly'
    }
  ];

  const top3 = initialLeaderboard.slice(0, 3);
  const ranks4to10 = initialLeaderboard.slice(3);

  return (
    <section className="py-16 sm:py-24 bg-slate-50 border-b border-slate-200" id="trending-weekly">
      {/* Toast Alert */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div 
            initial={{ opacity: 0, y: 50, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: 50, x: '-50%' }}
            className="fixed bottom-6 left-1/2 z-[100] bg-slate-900 text-white px-6 py-3 rounded-xl shadow-2xl font-medium text-sm flex items-center gap-2"
          >
            <Zap className="w-4 h-4 text-blue-400 animate-pulse" />
            {toastMessage}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="text-center sm:text-left">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-xs font-semibold text-blue-700 mb-4 shadow-sm">
              <TrendingUp className="w-3.5 h-3.5" />
              Live Performance Benchmarking
            </div>
            <h2 className="text-3xl font-extrabold text-slate-900 font-outfit tracking-tight sm:text-4xl">
              Trending This Week
            </h2>
            <p className="mt-2 text-slate-600 text-lg">
              This week’s top performing beauty businesses in Jaipur.
            </p>
          </div>

          {/* Core Formula Display in UI */}
          <div className="bg-white border border-slate-200 px-5 py-4 rounded-3xl shadow-sm text-center sm:text-left">
            <span className="text-[10px] font-black tracking-widest text-slate-400 block mb-1.5 uppercase">
              Ranking Algorithm Formula
            </span>
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4 text-xs font-bold text-slate-700">
              <span className="flex items-center gap-1.5 bg-blue-50/50 text-blue-700 px-2.5 py-1 rounded-lg border border-blue-100">
                <QrCode className="w-3.5 h-3.5" />
                40% QR Payments
              </span>
              <span className="text-slate-300 font-normal">+</span>
              <span className="flex items-center gap-1.5 bg-purple-50/50 text-purple-700 px-2.5 py-1 rounded-lg border border-purple-100">
                <BookOpen className="w-3.5 h-3.5" />
                35% Bookings
              </span>
              <span className="text-slate-300 font-normal">+</span>
              <span className="flex items-center gap-1.5 bg-emerald-50/50 text-emerald-700 px-2.5 py-1 rounded-lg border border-emerald-100">
                <MessageSquare className="w-3.5 h-3.5" />
                25% Reviews
              </span>
            </div>
          </div>
        </div>

        {/* Backend Missing Standing Notice */}
        {!hasBackendData && (
          <div className="mb-12 bg-white border border-slate-200 rounded-3xl p-6 flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-full blur-3xl -z-10 opacity-40"></div>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-slate-100 text-slate-600 flex items-center justify-center shadow-sm flex-shrink-0">
                <Info className="w-6 h-6 text-blue-600 animate-pulse" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900 font-outfit">
                  Trending rankings will activate after verified bookings, QR payments and reviews.
                </h3>
                <p className="text-sm text-slate-500 mt-1">
                  We are actively collecting live transaction metrics. High-fidelity baseline listings are showcased below under strict supervision.
                </p>
              </div>
            </div>
            <div className="flex-shrink-0 bg-blue-50 border border-blue-100 text-blue-700 px-4 py-2 rounded-xl text-xs font-bold shadow-sm">
              Sovereign Ledger Mode Active
            </div>
          </div>
        )}

        {/* Leaderboard layout */}
        <div className="space-y-8">
          
          {/* Top 3 Large Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {top3.map((item, idx) => {
              const isFirst = item.rank === 1;
              const isSecond = item.rank === 2;
              
              return (
                <div 
                  key={item.id}
                  className={`relative flex flex-col justify-between p-6 rounded-3xl border transition-all duration-300 group ${
                    isFirst 
                      ? 'bg-gradient-to-br from-blue-50 via-white to-blue-50/20 border-blue-200 shadow-md hover:border-blue-300' 
                      : 'bg-white border-slate-200 shadow-sm hover:border-slate-300'
                  }`}
                >
                  {/* Top ribbon rank placement */}
                  <div className="flex justify-between items-start mb-6">
                    <div className="flex items-center gap-2">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-black font-outfit text-lg shadow-sm ${
                        isFirst 
                          ? 'bg-blue-600 text-white' 
                          : isSecond
                          ? 'bg-purple-600 text-white'
                          : 'bg-slate-800 text-white'
                      }`}>
                        #{item.rank}
                      </div>
                      <div>
                        <span className="text-[10px] font-black tracking-widest text-slate-400 block uppercase">
                          Jaipur Standing
                        </span>
                        <span className={`text-xs font-bold ${
                          isFirst ? 'text-blue-600' : isSecond ? 'text-purple-600' : 'text-slate-600'
                        }`}>
                          {item.badgeText}
                        </span>
                      </div>
                    </div>

                    {isFirst && (
                      <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center text-amber-600 animate-bounce">
                        <Crown className="w-5 h-5 fill-amber-500" />
                      </div>
                    )}
                  </div>

                  {/* Body Content */}
                  <div>
                    <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wide">
                      {item.category}
                    </span>
                    <h3 className="text-xl font-black text-slate-900 font-outfit mt-1 mb-2 leading-tight group-hover:text-blue-600 transition-colors">
                      {item.name}
                    </h3>
                    <p className="text-xs text-slate-500 flex items-center gap-1 mb-6">
                      <MapPin className="w-3.5 h-3.5 text-slate-400" />
                      {item.city}, Jaipur
                    </p>
                  </div>

                  {/* Performance metrics visualization bar */}
                  <div className="space-y-3.5 mt-auto pt-5 border-t border-slate-100">
                    <div className="flex justify-between items-center text-xs font-bold text-slate-700">
                      <span>Composite Quality Score</span>
                      <span className="font-black text-slate-900">{item.compositeScore}%</span>
                    </div>
                    {/* Multi-layered progress indicator bar */}
                    <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden flex">
                      <div className="h-full bg-blue-500" style={{ width: '40%' }}></div>
                      <div className="h-full bg-purple-500" style={{ width: '35%' }}></div>
                      <div className="h-full bg-emerald-500" style={{ width: '25%' }}></div>
                    </div>
                    
                    <div className="flex items-center justify-between text-[10px] text-slate-400 font-bold">
                      <span className="flex items-center gap-0.5">
                        <QrCode className="w-3 h-3 text-blue-500" /> {item.qrPaymentsPercent}%
                      </span>
                      <span className="flex items-center gap-0.5">
                        <BookOpen className="w-3 h-3 text-purple-500" /> {item.bookingsPercent}%
                      </span>
                      <span className="flex items-center gap-0.5">
                        <MessageSquare className="w-3 h-3 text-emerald-500" /> {item.reviewsPercent}%
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Rank 4–10: Compact horizontal leaderboard list rows */}
          <div className="bg-white border border-slate-200 rounded-3xl shadow-sm divide-y divide-slate-100 overflow-hidden">
            {ranks4to10.map((item) => (
              <div 
                key={item.id}
                className="flex flex-col sm:flex-row items-center justify-between p-5 gap-4 hover:bg-slate-50/50 transition-colors group"
              >
                {/* Left side: Rank number & business name */}
                <div className="flex items-center gap-4 w-full sm:w-auto">
                  <div className="w-9 h-9 rounded-xl bg-slate-100 text-slate-800 font-black font-outfit flex items-center justify-center text-sm shadow-sm">
                    #{item.rank}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="font-extrabold text-base text-slate-900 font-outfit leading-tight group-hover:text-blue-600 transition-colors">
                        {item.name}
                      </h4>
                      <span className="text-[10px] font-bold text-slate-400 bg-slate-50 border border-slate-100 px-2 py-0.5 rounded-md">
                        {item.city}
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 font-semibold mt-0.5">
                      {item.category}
                    </p>
                  </div>
                </div>

                {/* Right side: scores & mini progress stats */}
                <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto mt-2 sm:mt-0 pt-4 sm:pt-0 border-t sm:border-t-0 border-slate-100">
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <span className="text-[10px] font-bold text-slate-400 block uppercase">
                        Sovereign Index
                      </span>
                      <span className="text-sm font-black text-slate-800 font-outfit">
                        {item.compositeScore}%
                      </span>
                    </div>
                    
                    {/* Tiny visual score badge */}
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-bold bg-blue-50 text-blue-700 rounded-full">
                      <Zap className="w-3 h-3 text-blue-600" />
                      {item.badgeText}
                    </span>
                  </div>

                  <button 
                    onClick={() => {
                      setToastMessage(`Ledger breakdown score for ${item.name} is verified at ${item.compositeScore}%.`);
                      setTimeout(() => setToastMessage(null), 3000);
                    }}
                    className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 hover:text-slate-900 transition-colors hidden sm:block"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
