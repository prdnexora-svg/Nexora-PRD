import { useState, useEffect } from 'react';
import { Check, Heart, Star, MapPin, Footprints, ChevronRight, UserCircle } from 'lucide-react';
import { authService } from '../services/auth';
import { useAuth } from '../contexts/AuthContext';

const recommendedShops = [
  {
    id: 1,
    name: 'Glow Nail Lounge',
    category: 'Nail Art',
    location: 'Tonk Road',
    distance: '2.9 km',
    rating: 4.6,
    reviews: 118,
    price: 449,
    availability: '5 slots today',
    availColor: 'text-emerald-700',
    image: 'https://images.unsplash.com/photo-1519014816548-bf5fe059e98b?auto=format&fit=crop&q=80&w=800',
    buttonStyle: 'primary'
  },
  {
    id: 2,
    name: 'Serene Wellness Spa',
    category: 'Spa · Massage',
    location: 'Jagatpura',
    distance: '4.0 km',
    rating: 4.8,
    reviews: 331,
    price: 899,
    availability: 'Next: 6:00 PM',
    availColor: 'text-emerald-700',
    image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=800',
    buttonStyle: 'secondary'
  },
  {
    id: 3,
    name: 'Ink & Iron Tattoo',
    category: 'Tattoo Studio',
    location: 'Raja Park',
    distance: '3.1 km',
    rating: 4.9,
    reviews: 154,
    price: 1499,
    availability: '2 slots today',
    availColor: 'text-emerald-700',
    image: 'https://images.unsplash.com/photo-1598371839696-5e569f1cb6fb?auto=format&fit=crop&q=80&w=800',
    buttonStyle: 'secondary'
  },
  {
    id: 4,
    name: 'Blush Beauty Parlour',
    category: 'Beauty Parlour',
    location: 'Mansarovar',
    distance: '0.8 km',
    rating: 4.7,
    reviews: 89,
    price: 349,
    availability: 'Fully booked',
    availColor: 'text-orange-700',
    image: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80&w=800',
    buttonStyle: 'secondary'
  }
];

export default function RecommendedForYou() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loading, setLoading] = useState(true);
  const { setLoginModalOpen, showToast } = useAuth();

  useEffect(() => {
    async function checkAuth() {
      try {
        const session = await authService.getSession();
        setIsLoggedIn(!!session);
      } catch (err) {
        console.warn('Error checking auth session:', err);
      } finally {
        setLoading(false);
      }
    }
    checkAuth();
  }, []);

  return (
    <section className="py-16 sm:py-24 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-outfit tracking-tight">Recommended for you</h2>
            <p className="mt-1 text-slate-500 text-sm sm:text-base">Based on your area and past visits</p>
          </div>
          <button className="text-blue-600 font-medium text-sm flex items-center hover:text-blue-700 transition-colors">
            See all <ChevronRight className="w-4 h-4 ml-0.5" />
          </button>
        </div>

        {!loading && !isLoggedIn && (
           <div className="mb-8 bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-sm">
              <div className="flex items-center gap-4">
                 <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center text-blue-600 flex-shrink-0">
                    <UserCircle className="w-6 h-6" />
                 </div>
                 <div>
                    <h4 className="text-sm font-bold text-slate-900">Sign in to get personalized beauty recommendations.</h4>
                    <p className="text-xs text-slate-500 mt-0.5">These are general suggestions. Sign in for better matches.</p>
                 </div>
              </div>
              <button 
                onClick={() => setLoginModalOpen(true)}
                className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors shadow-sm whitespace-nowrap cursor-pointer"
              >
                 Sign In
              </button>
           </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {recommendedShops.map((shop) => (
            <div key={shop.id} className="group bg-white rounded-2xl overflow-hidden border border-slate-200 hover:shadow-xl transition-all duration-300 flex flex-col">
               <div className="relative h-48 w-full overflow-hidden bg-slate-100">
                 <img src={shop.image} alt={shop.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                 
                 <div className="absolute top-3 left-3 bg-blue-500 text-white text-[11px] font-medium px-2.5 py-1 rounded-md flex items-center gap-1 shadow-sm">
                   <Check className="w-3.5 h-3.5" /> Verified
                 </div>
                 
                 <button className="absolute top-3 right-3 bg-white w-8 h-8 rounded-full flex items-center justify-center text-slate-600 shadow-sm hover:text-red-500 transition-colors">
                   <Heart className="w-4 h-4" />
                 </button>
                 
                 <div className={`absolute bottom-3 left-3 bg-white/95 backdrop-blur-sm px-3 py-1.5 rounded-full text-[11px] font-bold shadow-sm ${shop.availColor}`}>
                   {shop.availability}
                 </div>
               </div>

               <div className="p-4 flex flex-col flex-grow">
                  <div className="flex justify-between items-start mb-1.5 gap-2">
                     <h3 className="font-bold text-slate-900 text-base leading-tight truncate">{shop.name}</h3>
                     <div className="flex items-center gap-1 bg-emerald-50 text-emerald-700 px-1.5 py-0.5 rounded text-xs font-bold flex-shrink-0">
                       <Star className="w-3 h-3 fill-emerald-700" /> {shop.rating}
                       <span className="text-emerald-600/70 font-normal">({shop.reviews})</span>
                     </div>
                  </div>
                  
                  <p className="text-sm text-slate-500 mb-3">{shop.category}</p>
                  
                  <div className="flex items-center gap-4 text-xs text-slate-500 font-medium mb-4">
                    <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" /> {shop.location}</span>
                    <span className="flex items-center gap-1"><Footprints className="w-3.5 h-3.5" /> {shop.distance}</span>
                  </div>
                  
                  <div className="h-px w-full bg-slate-100 mb-3"></div>
                  
                  <div className="flex items-center justify-between mt-auto">
                    <div>
                      <p className="text-[10px] text-slate-500 font-medium mb-0.5">Starting at</p>
                      <p className="text-slate-900 font-bold text-base leading-tight">₹{shop.price} <span className="text-[10px] text-slate-500 font-normal">onwards</span></p>
                    </div>
                    <button 
                      onClick={() => showToast(`Booking for ${shop.name} will be connected in the booking flow.`, 'info')}
                      className={`px-5 py-2 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${shop.buttonStyle === 'primary' ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-sm' : 'bg-blue-50 hover:bg-blue-100 text-blue-600'}`}
                    >
                      Book
                    </button>
                  </div>
               </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
