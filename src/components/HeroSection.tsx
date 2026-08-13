import { Search, MapPin, Sparkles, CheckCircle2, Navigation2, Compass, ArrowRight, ShieldCheck, Clock, Award, Store, Star } from 'lucide-react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export default function HeroSection() {
  const navigate = useNavigate();
  const { showToast } = useAuth();
  return (
    <div className="relative overflow-hidden bg-slate-50 pt-10 pb-16 sm:pt-16 sm:pb-24 lg:pb-32">
      {/* Soft gradient mesh background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-70"></div>
        <div className="absolute top-32 right-10 w-96 h-96 bg-purple-100 rounded-full mix-blend-multiply filter blur-3xl opacity-70"></div>
        <div className="absolute -bottom-24 left-1/3 w-96 h-96 bg-pink-50 rounded-full mix-blend-multiply filter blur-3xl opacity-70"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-12 lg:gap-16 items-center">
          
          {/* Left Text Content */}
          <div className="lg:col-span-6 text-center lg:text-left mb-16 lg:mb-0">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 border border-blue-100 text-blue-700 font-medium text-sm mb-6">
                <Sparkles className="w-4 h-4" />
                <span>Jaipur's Premium Beauty Network</span>
              </div>
              
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight font-outfit leading-[1.1] mb-6">
                Salon Ja Rahe Ho? <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
                  Nexora Kiya Kya?
                </span>
              </h1>
              
              <p className="text-lg text-slate-600 mb-8 max-w-2xl mx-auto lg:mx-0">
                Find trusted salons, beauty parlours, spas, tattoo studios, massage centers and nail art studios near you. Book instantly, skip the wait.
              </p>
            </motion.div>



            {/* Quick Links & Trust */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-6"
            >
              <div className="flex flex-wrap justify-center lg:justify-start items-center gap-4 text-sm font-medium text-slate-600">
                <span className="flex items-center gap-1.5"><ShieldCheck className="w-4 h-4 text-green-500" /> Verified Salons</span>
                <span className="hidden sm:inline-block w-1 h-1 bg-slate-300 rounded-full"></span>
                <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-blue-500" /> Clear Prices</span>
                <span className="hidden sm:inline-block w-1 h-1 bg-slate-300 rounded-full"></span>
                <span className="flex items-center gap-1.5"><Award className="w-4 h-4 text-purple-500" /> Rewards Ready</span>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-8 flex flex-wrap justify-center lg:justify-start gap-3"
            >
              <button 
                onClick={() => showToast("Nearby listings will be connected in the next step.", "info")}
                className="px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-full text-sm font-medium hover:border-blue-300 hover:text-blue-600 transition-colors shadow-sm cursor-pointer"
              >
                Explore Nearby
              </button>
              <button 
                onClick={() => showToast("Shop owner onboarding will be connected later.", "info")}
                className="px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-full text-sm font-medium hover:border-blue-300 hover:text-blue-600 transition-colors shadow-sm flex items-center gap-2 cursor-pointer"
              >
                <Store className="w-4 h-4" /> Become Shop Owner
              </button>
            </motion.div>

          </div>

          {/* Right Visual Content */}
          <div className="lg:col-span-6 relative mt-16 lg:mt-0">
             <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="relative z-10"
             >
                {/* Main Visual Composition */}
                <div className="relative rounded-3xl overflow-hidden aspect-[4/3] shadow-2xl shadow-slate-200 border-8 border-white bg-slate-100">
                  <img 
                    src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=1200" 
                    alt="Premium Salon Experience" 
                    className="w-full h-full object-cover"
                  />
                  
                  {/* Overlay Gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-slate-900/10 to-transparent"></div>
                  
                  {/* Badge on image */}
                  <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end">
                    <div>
                      <div className="bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-blue-700 inline-block mb-2 uppercase tracking-wide shadow-sm">
                        Featured in Jaipur
                      </div>
                      <h3 className="text-white text-2xl font-bold font-outfit shadow-sm">The Royal Retreat Spa</h3>
                      <p className="text-slate-200 text-sm flex items-center gap-1 mt-1"><MapPin className="w-3.5 h-3.5" /> C-Scheme, Jaipur</p>
                    </div>
                  </div>
                </div>
                
                {/* Floating Trust Card 1 */}
                <motion.div 
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.6 }}
                  className="absolute -right-6 top-10 bg-white p-4 rounded-2xl shadow-xl border border-slate-100 flex items-center gap-4 hidden sm:flex"
                >
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-green-600">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-900">Instant Booking</p>
                    <p className="text-xs text-slate-500">Confirmed in seconds</p>
                  </div>
                </motion.div>
                
                {/* Floating Trust Card 2 */}
                <motion.div 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.8 }}
                  className="absolute -left-8 bottom-20 bg-white p-4 rounded-2xl shadow-xl border border-slate-100 flex items-center gap-3 hidden sm:flex"
                >
                  <div className="flex -space-x-2">
                    <img className="w-8 h-8 rounded-full border-2 border-white" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=100" alt="User" />
                    <img className="w-8 h-8 rounded-full border-2 border-white" src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=100" alt="User" />
                    <div className="w-8 h-8 rounded-full border-2 border-white bg-blue-100 text-blue-600 flex items-center justify-center text-xs font-bold">+2k</div>
                  </div>
                  <div>
                    <div className="flex items-center text-yellow-400 text-sm">
                      <Star className="w-3.5 h-3.5 fill-current" />
                      <Star className="w-3.5 h-3.5 fill-current" />
                      <Star className="w-3.5 h-3.5 fill-current" />
                      <Star className="w-3.5 h-3.5 fill-current" />
                      <Star className="w-3.5 h-3.5 fill-current" />
                    </div>
                    <p className="text-xs font-medium text-slate-700 mt-0.5">Happy Customers</p>
                  </div>
                </motion.div>
             </motion.div>
          </div>
        </div>



      </div>
    </div>
  );
}
