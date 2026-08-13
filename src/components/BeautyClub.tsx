import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Crown, 
  Sparkles, 
  Check, 
  ArrowRight, 
  Gem, 
  Award, 
  Zap,
  Star
} from 'lucide-react';

interface ClubTier {
  id: string;
  name: string;
  price: string;
  period: string;
  colorClass: string;
  badgeClass: string;
  icon: any;
  savingsLabel: string;
  features: string[];
  recommended?: boolean;
}

const tiers: ClubTier[] = [
  {
    id: 'tier-silver',
    name: 'Silver',
    price: '₹99',
    period: 'month',
    colorClass: 'border-slate-200 bg-white hover:border-slate-300',
    badgeClass: 'bg-slate-100 text-slate-800 border-slate-200',
    icon: Award,
    savingsLabel: 'Up to 5% member savings',
    features: [
      'Priority booking queues',
      'Exclusive birthday offer privileges',
      'Members-only flash deals',
      '1.2X premium reward points multiplier'
    ]
  },
  {
    id: 'tier-gold',
    name: 'Gold',
    price: '₹299',
    period: 'month',
    colorClass: 'border-amber-200 bg-gradient-to-b from-amber-50/50 to-white hover:border-amber-300 shadow-sm md:scale-105 relative z-10',
    badgeClass: 'bg-amber-100 text-amber-900 border-amber-200',
    icon: Crown,
    savingsLabel: 'Up to 10% member savings',
    features: [
      'Faster booking queue priority',
      'Exclusive seasonal festival offers',
      'Early access privileges on salon launches',
      'Priority customer support desk',
      '1.5X premium reward points multiplier'
    ],
    recommended: true
  },
  {
    id: 'tier-platinum',
    name: 'Platinum',
    price: '₹699',
    period: 'month',
    colorClass: 'border-blue-200 bg-gradient-to-b from-blue-50/20 to-white hover:border-blue-300',
    badgeClass: 'bg-blue-100 text-blue-900 border-blue-200',
    icon: Gem,
    savingsLabel: 'Up to 15% member savings',
    features: [
      'VIP front-row booking access',
      'Co-branded premium partner benefits',
      'Random quarterly surprise rewards',
      'Dedicated 24/7 personal support desk',
      'Official verified Platinum badge',
      '2X premium reward points multiplier'
    ]
  }
];

export default function BeautyClub() {
  const [selectedTier, setSelectedTier] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const handleSubscribe = (tierName: string) => {
    setSelectedTier(tierName);
    setToastMessage(`Thank you for choosing Nexora ${tierName}! Our sovereign subscription ledger will sync on payment launch.`);
    setTimeout(() => {
      setSelectedTier(null);
      setToastMessage(null);
    }, 4000);
  };

  return (
    <section className="py-16 sm:py-24 bg-white border-b border-slate-200 relative overflow-hidden" id="beauty-club">
      {/* Toast Alert */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div 
            initial={{ opacity: 0, y: 50, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: 50, x: '-50%' }}
            className="fixed bottom-6 left-1/2 z-[100] bg-slate-900 text-white px-6 py-3 rounded-xl shadow-2xl font-medium text-sm flex items-center gap-2 max-w-md text-center"
          >
            <Crown className="w-4 h-4 text-amber-400 animate-pulse flex-shrink-0" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Visual background accents */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-amber-100 rounded-full blur-3xl opacity-20 -translate-y-1/2 -z-10"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-100 rounded-full blur-3xl opacity-20 -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mb-16 text-center">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 border border-amber-100 text-xs font-semibold text-amber-800 mb-4 shadow-sm">
            <Crown className="w-3.5 h-3.5 fill-amber-500 text-amber-600 animate-pulse" />
            Premium Membership Club
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-slate-900 font-outfit tracking-tight leading-none">
            Nexora Beauty Club
          </h2>
          <p className="mt-4 text-slate-600 text-xl font-medium font-sans">
            One Membership. Every Beauty Service.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start max-w-6xl mx-auto">
          {tiers.map((tier) => {
            const IconComp = tier.icon;
            
            return (
              <div 
                key={tier.id}
                className={`flex flex-col bg-white rounded-3xl p-6 sm:p-8 border transition-all duration-300 ${tier.colorClass} ${
                  tier.recommended ? 'ring-2 ring-amber-500/20 shadow-lg' : 'shadow-sm'
                }`}
              >
                {/* Popularity Badge */}
                <div className="flex justify-between items-start mb-6">
                  <div className="flex items-center gap-2">
                    <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-700 shadow-sm border border-slate-100">
                      <IconComp className="w-5 h-5 text-inherit" />
                    </div>
                    <div>
                      <h3 className="font-extrabold text-lg text-slate-900 font-outfit">
                        {tier.name}
                      </h3>
                      <span className="text-[10px] font-bold text-slate-400 block uppercase tracking-wide">
                        Sovereign Tier
                      </span>
                    </div>
                  </div>

                  {tier.recommended && (
                    <span className="px-3 py-1 text-[10px] font-black uppercase tracking-wider bg-amber-500 text-white rounded-full shadow-sm">
                      Most Popular
                    </span>
                  )}
                </div>

                {/* Savings Focus Tagline (Mandated UP TO SAVINGS format) */}
                <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4 mb-6">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-0.5">
                    Tier Benefit
                  </span>
                  <span className="text-sm font-black text-slate-800 flex items-center gap-1.5 font-outfit">
                    <Sparkles className="w-4 h-4 text-amber-500" />
                    {tier.savingsLabel}
                  </span>
                </div>

                {/* Price Display */}
                <div className="mb-6">
                  <div className="flex items-baseline">
                    <span className="text-4xl font-black text-slate-900 font-outfit tracking-tight">
                      {tier.price}
                    </span>
                    <span className="text-slate-500 font-semibold ml-1 text-sm">
                      /{tier.period}
                    </span>
                  </div>
                  <span className="text-xs text-slate-400 font-semibold mt-1 block">
                    No lock-in, cancel any time online.
                  </span>
                </div>

                {/* Features List */}
                <ul className="space-y-3 mb-8 flex-grow">
                  {tier.features.map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs font-semibold text-slate-600 leading-relaxed">
                      <div className="w-4 h-4 rounded-full bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600 mt-0.5 flex-shrink-0">
                        <Check className="w-2.5 h-2.5 stroke-[3]" />
                      </div>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                {/* Subscribe CTA Button */}
                <button
                  onClick={() => handleSubscribe(tier.name)}
                  className={`w-full py-3 px-4 rounded-2xl text-xs font-black uppercase tracking-wider transition-all flex items-center justify-center gap-1.5 shadow-sm hover:shadow
                    ${tier.recommended 
                      ? 'bg-amber-500 hover:bg-amber-600 text-white' 
                      : 'bg-slate-900 hover:bg-slate-800 text-white'
                    }`}
                >
                  Join {tier.name} <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
