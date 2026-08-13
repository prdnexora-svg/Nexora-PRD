import { 
  MapPin, 
  DollarSign, 
  ShieldCheck, 
  Video, 
  Users, 
  Clock, 
  MessageSquare, 
  Gift, 
  Calendar, 
  Layers,
  Sparkles
} from 'lucide-react';

interface BenefitCard {
  id: string;
  title: string;
  description: string;
  icon: any;
  tag?: string;
  tagClass?: string;
}

const benefits: BenefitCard[] = [
  {
    id: 'b-1',
    title: 'Nearby Trusted Salons',
    description: 'Dynamic mapping filters out non-registered shops to pinpoint salons in your immediate radius.',
    icon: MapPin
  },
  {
    id: 'b-2',
    title: 'Clear Rates Before Visit',
    description: 'Upfront prices strictly validated against actual checkout receipts, preventing surprises.',
    icon: DollarSign
  },
  {
    id: 'b-3',
    title: 'Verified Shops Only',
    description: 'Only beauty studios passing stringent KYC checks and licensing criteria are featured.',
    icon: ShieldCheck
  },
  {
    id: 'b-4',
    title: 'Photos & Videos',
    description: 'See verified walk-through videos and real product showcases directly from inside the salon.',
    icon: Video
  },
  {
    id: 'b-5',
    title: 'Staff Selection',
    description: 'Choose your preferred stylist based on rating breakdowns, skill badges and real availability reviews.',
    icon: Users,
    tag: 'Coming Soon',
    tagClass: 'bg-slate-100 text-slate-700'
  },
  {
    id: 'b-6',
    title: 'Fast Booking Experience',
    description: 'Direct calendar integration secures your desired time slot instantly with no back-and-forth.',
    icon: Clock
  },
  {
    id: 'b-7',
    title: 'WhatsApp Confirmation',
    description: 'Receive real-time ledger bookings and booking reminders sent straight to your mobile.',
    icon: MessageSquare,
    tag: 'Coming Soon',
    tagClass: 'bg-slate-100 text-slate-700'
  },
  {
    id: 'b-8',
    title: 'Rewards-ready Ecosystem',
    description: 'Every booking unlocks 15% QR reward points redeemable across any partner outlet inside Jaipur.',
    icon: Gift
  },
  {
    id: 'b-9',
    title: 'No Waiting Experience',
    description: 'Strict merchant SLA protocols guarantee zero seat delays when arriving on scheduled times.',
    icon: Calendar
  },
  {
    id: 'b-10',
    title: 'Price Transparency',
    description: 'No hidden taxes or platform service markups. What you see on the comparison page is what you pay.',
    icon: Layers
  }
];

export default function CustomerBenefits() {
  return (
    <section className="py-16 sm:py-24 bg-slate-50 border-b border-slate-200" id="customer-benefits">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mb-16 text-center">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-xs font-semibold text-blue-700 mb-4 shadow-sm">
            <Sparkles className="w-3.5 h-3.5" />
            Value Proposition
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-slate-900 font-outfit tracking-tight leading-none">
            Salon Nahi. Poora Experience Upgrade.
          </h2>
          <p className="mt-4 text-slate-600 text-lg max-w-2xl mx-auto font-sans font-medium">
            Redefining the beauty booking standard with live ledger validation and complete transaction transparency.
          </p>
        </div>

        {/* Bento Grid layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 max-w-7xl mx-auto">
          {benefits.map((benefit) => {
            const IconComp = benefit.icon;
            
            return (
              <div 
                key={benefit.id}
                className="group relative flex flex-col bg-white rounded-3xl p-6 shadow-sm border border-slate-200 hover:shadow-xl hover:border-blue-300 transition-all duration-300 overflow-hidden"
              >
                {/* Icon box */}
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shadow-xs border border-blue-100/50 mb-5 group-hover:scale-105 transition-transform duration-300">
                  <IconComp className="w-5 h-5" />
                </div>

                {/* Info Text */}
                <h3 className="font-extrabold text-base text-slate-900 font-outfit mb-2 leading-snug group-hover:text-blue-600 transition-colors">
                  {benefit.title}
                </h3>
                <p className="text-xs text-slate-500 font-medium leading-relaxed">
                  {benefit.description}
                </p>

                {/* Coming Soon indicator */}
                {benefit.tag && (
                  <div className="mt-4 self-start">
                    <span className={`inline-flex items-center px-2 py-0.5 text-[9px] font-bold rounded-md ${benefit.tagClass}`}>
                      {benefit.tag}
                    </span>
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
