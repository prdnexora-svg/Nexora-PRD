import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Scissors, Smile, Flower, HeartPulse, PenTool, HandMetal, Paintbrush, Gem, X, ChevronRight } from 'lucide-react';

const categories = [
  { 
    name: 'Salon', icon: Scissors, benefit: 'Haircuts & Styling', color: 'text-blue-600', bg: 'bg-blue-50',
    subcategories: ['Haircut', 'Hair Coloring', 'Keratin Treatment', 'Hair Spa', 'Hair Styling', 'Straightening'] 
  },
  { 
    name: 'Barber Shop', icon: Scissors, benefit: 'Men\'s Grooming', color: 'text-slate-700', bg: 'bg-slate-100',
    subcategories: ['Men\'s Haircut', 'Beard Trimming & Styling', 'Classic Shave', 'Head Massage', 'Hair Color']
  },
  { 
    name: 'Beauty Parlour', icon: Smile, benefit: 'Facials & Skincare', color: 'text-pink-600', bg: 'bg-pink-50',
    subcategories: ['Facial', 'Bleach & D-Tan', 'Waxing', 'Threading', 'Skin Treatment'] 
  },
  { 
    name: 'Spa', icon: Flower, benefit: 'Relax & Rejuvenate', color: 'text-teal-600', bg: 'bg-teal-50',
    subcategories: ['Full Body Spa', 'Aroma Therapy', 'Deep Tissue Spa', 'Thai Massage', 'Foot Reflexology'] 
  },
  { 
    name: 'Massage Center', icon: HeartPulse, benefit: 'Stress Relief', color: 'text-purple-600', bg: 'bg-purple-50',
    subcategories: ['Swedish Massage', 'Ayurvedic Massage', 'Head & Shoulder', 'Back Massage'] 
  },
  { 
    name: 'Tattoo Studio', icon: PenTool, benefit: 'Custom Body Art', color: 'text-indigo-600', bg: 'bg-indigo-50',
    subcategories: ['Custom Tattoo', 'Cover-up Tattoo', 'Minimalist Tattoo', 'Color Tattoo', 'Piercing'] 
  },
  { 
    name: 'Nail Art Studio', icon: HandMetal, benefit: 'Manicure & Pedicure', color: 'text-rose-600', bg: 'bg-rose-50',
    subcategories: ['Gel Extensions', 'Acrylic Nails', 'Classic Manicure', 'Spa Pedicure', 'Nail Art Design'] 
  },
  { 
    name: 'Makeup Artist', icon: Paintbrush, benefit: 'Party & Event Looks', color: 'text-fuchsia-600', bg: 'bg-fuchsia-50',
    subcategories: ['Party Makeup', 'Engagement Makeup', 'HD Makeup', 'Airbrush Makeup', 'Hairstyling'] 
  },
  { 
    name: 'Bridal Services', icon: Gem, benefit: 'Wedding Packages', color: 'text-amber-600', bg: 'bg-amber-50',
    subcategories: ['Bridal Makeup', 'Pre-Bridal Package', 'Mehendi', 'Saree Draping', 'Bridal Hair'] 
  },
];

export default function PopularCategories() {
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState<typeof categories[0] | null>(null);

  const handleSubcategoryClick = (sub: string) => {
    setToastMessage(`Searching for "${sub}"...`);
    setTimeout(() => setToastMessage(null), 3000);
    setActiveCategory(null); // Close modal
  };

  return (
    <section className="py-16 sm:py-24 bg-slate-50 border-b border-slate-200 relative">
      <AnimatePresence>
        {toastMessage && (
          <motion.div 
            initial={{ opacity: 0, y: 50, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: 50, x: '-50%' }}
            className="fixed bottom-6 left-1/2 z-[100] bg-slate-900 text-white px-6 py-3 rounded-xl shadow-2xl font-medium text-sm flex items-center gap-2"
          >
            <Sparkles className="w-4 h-4 text-blue-400" />
            {toastMessage}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10 text-center sm:text-left">
          <h2 className="text-3xl font-extrabold text-slate-900 font-outfit tracking-tight">Explore Categories & Services</h2>
          <p className="mt-2 text-slate-600 text-lg">Discover a wide range of beauty and wellness services</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-6">
          {categories.map((cat, index) => {
            const Icon = cat.icon;
            return (
              <button
                key={index}
                onClick={() => setActiveCategory(cat)}
                className="group flex flex-col items-start p-5 bg-white rounded-2xl shadow-sm border border-slate-200 hover:shadow-xl hover:border-blue-300 hover:ring-4 hover:ring-blue-50 hover:-translate-y-1 transition-all duration-300 w-full text-left relative overflow-hidden"
              >
                <div className="flex items-center justify-between w-full mb-4 relative z-10">
                  <div className={`w-12 h-12 rounded-xl ${cat.bg} ${cat.color} flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-sm border border-slate-50`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-blue-500 group-hover:translate-x-1 transition-all" />
                </div>
                <h3 className="text-base font-bold text-slate-900 mb-1 relative z-10 group-hover:text-blue-700 transition-colors">{cat.name}</h3>
                <p className="text-xs text-slate-500 font-medium mb-3 relative z-10">{cat.benefit}</p>
                <div className="text-xs font-semibold text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity mt-auto flex items-center gap-1">
                  View {cat.subcategories.length} services <ChevronRight className="w-3 h-3" />
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Subcategory Modal */}
      <AnimatePresence>
        {activeCategory && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveCategory(null)}
              className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[100]"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20, x: '-50%', translateY: '-50%' }}
              animate={{ opacity: 1, scale: 1, y: 0, x: '-50%', translateY: '-50%' }}
              exit={{ opacity: 0, scale: 0.95, y: 20, x: '-50%', translateY: '-50%' }}
              className="fixed top-1/2 left-1/2 w-full max-w-md bg-white rounded-3xl shadow-2xl z-[101] overflow-hidden border border-slate-100"
            >
              <div className={`p-6 border-b border-slate-100 flex items-center justify-between ${activeCategory.bg}`}>
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-xl bg-white ${activeCategory.color} flex items-center justify-center shadow-sm`}>
                    <activeCategory.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 font-outfit">{activeCategory.name}</h3>
                    <p className="text-sm text-slate-600 font-medium">{activeCategory.benefit}</p>
                  </div>
                </div>
                <button 
                  onClick={() => setActiveCategory(null)}
                  className="w-8 h-8 rounded-full bg-white/50 hover:bg-white flex items-center justify-center text-slate-500 hover:text-slate-900 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              <div className="p-4 max-h-[60vh] overflow-y-auto">
                <p className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-3 px-2">Select a Service</p>
                <div className="space-y-1">
                  {activeCategory.subcategories.map((sub, i) => (
                    <button 
                      key={i}
                      onClick={() => handleSubcategoryClick(sub)}
                      className="w-full text-left px-4 py-3.5 rounded-xl hover:bg-slate-50 text-slate-700 font-medium flex items-center justify-between transition-colors group"
                    >
                      {sub}
                      <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-blue-500 group-hover:translate-x-1 transition-all" />
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </section>
  );
}
