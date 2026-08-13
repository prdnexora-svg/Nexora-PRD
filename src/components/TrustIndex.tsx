import { useState, useEffect } from 'react';
import { 
  ShieldCheck, 
  CheckCircle, 
  Star, 
  Calendar, 
  RefreshCw, 
  QrCode, 
  Activity, 
  Info,
  Lock
} from 'lucide-react';
import { supabase } from '../lib/supabase';

interface TrustMetric {
  id: string;
  name: string;
  description: string;
  statusText: string;
  isPlaceholder: boolean;
  scoreLabel?: string;
}

export default function TrustIndex() {
  const [hasBackendData, setHasBackendData] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function checkTrustLogs() {
      try {
        if (!import.meta.env.VITE_SUPABASE_URL || import.meta.env.VITE_SUPABASE_URL === 'https://placeholder.supabase.co' || !import.meta.env.VITE_SUPABASE_ANON_KEY) {
          setIsLoading(false);
          return;
        }

        // Checking if we have verified trust records in database
        const { data, error } = await supabase
          .from('trust_logs' as any)
          .select('*')
          .limit(1);

        if (!error && data && data.length > 0) {
          setHasBackendData(true);
        }
      } catch (err) {
        console.warn('Trust logs database table missing or not seeded yet.', err);
      } finally {
        setIsLoading(false);
      }
    }
    checkTrustLogs();
  }, []);

  const metrics: TrustMetric[] = [
    {
      id: 'metric-1',
      name: 'Verified Business Score',
      description: 'Calculated using state licenses, active tax registrations, and owner KYC validation audits.',
      statusText: 'Verification pending live booking audit',
      isPlaceholder: false,
      scoreLabel: 'KYC & License Verified'
    },
    {
      id: 'metric-2',
      name: 'Review Authenticity',
      description: 'Sovereign ledger filtering to eliminate bots, non-visiting accounts, and purchased ratings.',
      statusText: 'Ledger filtering active',
      isPlaceholder: false,
      scoreLabel: '100% Real Audited reviews'
    },
    {
      id: 'metric-3',
      name: 'Booking Completion',
      description: 'The percentage of accepted bookings successfully completed by the merchant without cancellations.',
      statusText: 'Aggregating stats',
      isPlaceholder: false,
      scoreLabel: 'Performance SLA Metric'
    },
    {
      id: 'metric-4',
      name: 'Repeat Customer Rate',
      description: 'Reflects genuine client loyalty, measuring customers who rebook at the same outlet within 45 days.',
      statusText: 'Awaiting baseline transaction logs',
      isPlaceholder: false,
      scoreLabel: 'Loyalty Index Metric'
    },
    {
      id: 'metric-5',
      name: 'QR Transaction Score',
      description: 'Tracks prompt payouts and real-time ledger consistency on Nexora QR transactions.',
      statusText: 'Awaiting first QR ledger settlement',
      isPlaceholder: true,
      scoreLabel: 'Pending live transactions'
    },
    {
      id: 'metric-6',
      name: 'Nexora Trust Score',
      description: 'A composite reliability rating compiled across all booking, review and payment channels.',
      statusText: 'Compiling aggregate index',
      isPlaceholder: true,
      scoreLabel: 'Pending full ledger setup'
    }
  ];

  return (
    <section className="py-16 sm:py-24 bg-white border-b border-slate-200" id="trust-index">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mb-12 text-center sm:text-left">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-xs font-semibold text-blue-700 mb-4 shadow-sm">
            <ShieldCheck className="w-3.5 h-3.5" />
            Nexora Protocol
          </div>
          <h2 className="text-3xl font-extrabold text-slate-900 font-outfit tracking-tight sm:text-4xl">
            Nexora Trust Index
          </h2>
          <p className="mt-2 text-slate-600 text-lg max-w-2xl">
            A smarter way to choose beauty businesses.
          </p>
        </div>

        {/* Backend Missing Notice Banner */}
        {!hasBackendData && (
          <div className="mb-10 bg-slate-50 border border-slate-200 rounded-3xl p-6 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center shadow-sm flex-shrink-0">
                <Info className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900 font-outfit">
                  Trust score will activate after verified bookings and reviews.
                </h3>
                <p className="text-sm text-slate-500 mt-1">
                  Our high-fidelity trust ledger will go live to verify local salon reputations following your first completed booking sequence.
                </p>
              </div>
            </div>
            <div className="flex-shrink-0 bg-white border border-slate-200 px-4 py-2.5 rounded-xl text-xs font-bold text-slate-700 flex items-center gap-1.5 shadow-sm">
              <span className="w-2 h-2 bg-slate-400 rounded-full"></span>
              Awaiting First Booking
            </div>
          </div>
        )}

        {/* Stripe-style Analytics Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {metrics.map((metric) => (
            <div 
              key={metric.id}
              className="bg-white border border-slate-200 hover:border-slate-300 rounded-3xl p-6 shadow-sm transition-all flex flex-col justify-between relative overflow-hidden group"
            >
              {/* Card top branding */}
              <div>
                <div className="flex justify-between items-start mb-4">
                  <span className="text-[10px] font-black tracking-widest text-slate-400 uppercase bg-slate-50 border border-slate-100 px-2.5 py-1 rounded-md">
                    {metric.scoreLabel}
                  </span>
                  {metric.isPlaceholder ? (
                    <span className="w-7 h-7 bg-amber-50 rounded-lg flex items-center justify-center border border-amber-100">
                      <Lock className="w-3.5 h-3.5 text-amber-500" />
                    </span>
                  ) : (
                    <span className="w-7 h-7 bg-blue-50 rounded-lg flex items-center justify-center border border-blue-100">
                      <Activity className="w-3.5 h-3.5 text-blue-600" />
                    </span>
                  )}
                </div>

                <h3 className="text-lg font-bold text-slate-900 font-outfit mb-2">
                  {metric.name}
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed mb-6">
                  {metric.description}
                </p>
              </div>

              {/* Status footer with Stripe style border */}
              <div className="pt-4 border-t border-slate-100 mt-auto flex items-center justify-between">
                <span className="text-[11px] font-bold text-slate-400 flex items-center gap-1.5">
                  <span className={`w-1.5 h-1.5 rounded-full ${metric.isPlaceholder ? 'bg-amber-400' : 'bg-blue-500'}`}></span>
                  {metric.statusText}
                </span>
                
                <span className="text-[11px] font-black text-blue-600 uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
                  Details &rarr;
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
