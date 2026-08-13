import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, MapPin, Mic, Navigation2, Sparkles, SlidersHorizontal, ArrowRight, History, TrendingUp, ChevronDown, CheckCircle2, Store, Clock, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useLocationContext } from '../contexts/LocationContext';
import { useFilterContext } from '../contexts/FilterContext';

const searchPlaceholders = [
  "Haircut near me",
  "Bridal makeup Jaipur",
  "Spa in Mansarovar",
  "Tattoo studio near me",
  "Nail art Jaipur",
  "Massage under ₹500",
  "Beauty parlour in Vaishali Nagar"
];

const serviceChips = [
  "Haircut", "Beard", "Facial", "Spa", "Massage", "Tattoo", 
  "Nail Art", "Makeup", "Bridal Makeup", "Waxing", "Hair Color", "Keratin"
];

const smartFilters = [
  "Rating", "Distance", "Budget", "Open Now", "Verified", 
  "Offers", "Home Service", "Men", "Women", "Unisex", "Instant Booking"
];

export default function DiscoveryHub() {
  const navigate = useNavigate();
  const [placeholderIndex, setPlaceholderIndex] = useState(0);
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [isLocationFocused, setIsLocationFocused] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);
  const [stagedFilters, setStagedFilters] = useState<string[]>([]);
  
  const { location, setLocation, availableLocations } = useLocationContext();
  // We rename this since we're using context activeFilters
  const { activeFilters, setActiveFilters } = useFilterContext();
  
  const searchContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      if (!isSearchFocused && !searchQuery) {
        setPlaceholderIndex((prev) => (prev + 1) % searchPlaceholders.length);
      }
    }, 3000);
    return () => clearInterval(interval);
  }, [isSearchFocused, searchQuery]);

  // Handle click outside to close dropdown
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (searchContainerRef.current && !searchContainerRef.current.contains(event.target as Node)) {
        setIsSearchFocused(false);
        setIsLocationFocused(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSearch = () => {
    setIsSearchFocused(false);
    setIsLocationFocused(false);
    setToastMessage("Search page will be connected in the next step.");
    setTimeout(() => setToastMessage(null), 3000);
  };

  return (
    <div className="relative bg-white py-12 border-b border-slate-200">
      
      {/* Toast Notification */}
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
        
        {/* Discovery Status Bar */}
        <div className="flex flex-wrap items-center justify-end gap-4 mb-8 text-sm border-b border-slate-100 pb-4">
          <div className="flex flex-wrap items-center gap-4 text-slate-500 font-medium text-xs sm:text-sm">
            <span className="flex items-center gap-1.5"><Store className="w-4 h-4 text-purple-500" /> Marketplace Live</span>
            <span className="hidden sm:inline-block w-1 h-1 bg-slate-300 rounded-full"></span>
            <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-green-500" /> 1,200+ Verified</span>
            <span className="hidden sm:inline-block w-1 h-1 bg-slate-300 rounded-full"></span>
            <span className="flex items-center gap-1.5"><Clock className="w-4 h-4 text-orange-500" /> Instant Booking</span>
          </div>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Main Floating Search Container */}
          <div 
            ref={searchContainerRef}
            className={`relative bg-white rounded-2xl sm:rounded-full shadow-lg shadow-slate-200/50 border border-slate-200 transition-all duration-300 ${isSearchFocused ? 'ring-4 ring-blue-50 border-blue-300' : 'hover:border-blue-200 hover:shadow-xl'}`}
          >
            <div className="flex flex-col sm:flex-row items-center p-2 sm:p-2.5">
              
              {/* Service Input */}
              <div className="flex-1 flex items-center px-4 py-3 sm:py-2 w-full">
                <Search className={`w-5 h-5 mr-3 flex-shrink-0 transition-colors ${isSearchFocused ? 'text-blue-600' : 'text-slate-400'}`} />
                <div className="relative flex-1">
                  <input 
                    type="text" 
                    className="w-full bg-transparent border-none focus:outline-none text-slate-900 placeholder-transparent text-base relative z-10"
                    onFocus={() => { setIsSearchFocused(true); setIsLocationFocused(false); }}
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                  {!searchQuery && (
                    <div className="absolute inset-0 flex items-center text-slate-400 pointer-events-none whitespace-nowrap overflow-hidden">
                      <AnimatePresence mode="wait">
                        <motion.span
                          key={placeholderIndex}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          transition={{ duration: 0.3 }}
                          className="truncate"
                        >
                          {searchPlaceholders[placeholderIndex]}
                        </motion.span>
                      </AnimatePresence>
                    </div>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <div className="hidden sm:flex items-center justify-center px-2 py-0.5 rounded text-[10px] font-bold bg-purple-50 text-purple-600 border border-purple-100 uppercase tracking-wider gap-1">
                    <Sparkles className="w-3 h-3" /> AI
                  </div>
                  <button className="p-2 text-slate-400 hover:text-blue-600 hover:bg-slate-50 rounded-full transition-colors flex-shrink-0">
                    <Mic className="w-5 h-5" />
                  </button>
                </div>
              </div>
              
              <div className="h-px w-full sm:h-8 sm:w-px bg-slate-200 mx-0 sm:mx-2 my-2 sm:my-0 flex-shrink-0"></div>
              
              {/* Location Input */}
              <div className="flex-[0.7] flex items-center px-4 py-3 sm:py-2 w-full">
                <MapPin className="w-5 h-5 text-slate-400 mr-3 flex-shrink-0" />
                <input 
                  type="text" 
                  placeholder="Where?" 
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full bg-transparent border-none focus:outline-none text-slate-900 placeholder-slate-400 text-base"
                  onFocus={() => { setIsLocationFocused(true); setIsSearchFocused(false); }}
                />
                <button className="p-2 text-slate-400 hover:text-blue-600 hover:bg-slate-50 rounded-full transition-colors flex-shrink-0">
                  <Navigation2 className="w-4 h-4" />
                </button>
              </div>
              
              {/* Action Button */}
              <button 
                onClick={handleSearch}
                className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white px-8 py-3.5 sm:py-3 rounded-xl sm:rounded-full font-medium transition-all shadow-sm shadow-blue-200 flex items-center justify-center gap-2 flex-shrink-0 mt-2 sm:mt-0"
              >
                Find Services <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Autocomplete Dropdown for Search */}
            <AnimatePresence>
              {isSearchFocused && (
                <motion.div 
                  initial={{ opacity: 0, y: 10, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.98 }}
                  transition={{ duration: 0.15 }}
                  className="absolute top-full left-0 right-0 mt-4 bg-white rounded-2xl shadow-2xl border border-slate-100 overflow-hidden z-50 flex flex-col md:flex-row"
                >
                  <div className="flex-1 p-6 border-b md:border-b-0 md:border-r border-slate-100">
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4 flex items-center gap-2">
                      <History className="w-4 h-4" /> Recent Searches
                    </h4>
                    <ul className="space-y-1">
                      {['Haircut in Malviya Nagar', 'Facial under ₹1000', 'Tattoo artists'].map((item, i) => (
                        <li key={i}>
                          <button 
                            onClick={() => { setSearchQuery(item); setIsSearchFocused(false); handleSearch(); }}
                            className="w-full text-left px-3 py-2 rounded-lg hover:bg-slate-50 text-slate-700 text-sm flex items-center gap-3 transition-colors"
                          >
                            <Search className="w-4 h-4 text-slate-400" />
                            {item}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="flex-1 p-6 bg-slate-50/50">
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4 flex items-center gap-2">
                      <TrendingUp className="w-4 h-4 text-blue-500" /> Trending in {location}
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {['Bridal Makeup', 'Nail Extensions', 'Keratin Treatment', 'Men\'s Grooming', 'Couple Spa'].map((item, i) => (
                        <button 
                          key={i}
                          onClick={() => { setSearchQuery(item); setIsSearchFocused(false); handleSearch(); }}
                          className="px-3 py-1.5 bg-white border border-slate-200 rounded-full text-sm text-slate-600 hover:border-blue-300 hover:text-blue-600 transition-colors shadow-sm"
                        >
                          <TrendingUp className="w-3 h-3 inline-block mr-1.5 text-slate-400" />
                          {item}
                        </button>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Autocomplete Dropdown for Location */}
            <AnimatePresence>
              {isLocationFocused && (
                <motion.div 
                  initial={{ opacity: 0, y: 10, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.98 }}
                  transition={{ duration: 0.15 }}
                  className="absolute top-full left-0 right-0 mt-4 bg-white rounded-2xl shadow-2xl border border-slate-100 overflow-hidden z-50 flex flex-col md:flex-row"
                >
                  <div className="flex-1 p-6 border-b md:border-b-0 md:border-r border-slate-100">
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4 flex items-center gap-2">
                      <Navigation2 className="w-4 h-4" /> Current Location
                    </h4>
                    <button 
                      onClick={() => { setIsLocationFocused(false); handleSearch(); }}
                      className="w-full text-left px-3 py-3 rounded-xl bg-blue-50 text-blue-700 text-sm font-medium flex items-center gap-3 transition-colors mb-4"
                    >
                      <Navigation2 className="w-5 h-5 text-blue-500" />
                      Detect my current location
                    </button>
                  </div>
                  <div className="flex-1 p-6 bg-slate-50/50">
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4 flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-blue-500" /> Popular Areas
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {availableLocations.map((item, i) => (
                        <button 
                          key={i}
                          onClick={() => { setLocation(item); setIsLocationFocused(false); handleSearch(); }}
                          className="px-3 py-1.5 bg-white border border-slate-200 rounded-full text-sm text-slate-600 hover:border-blue-300 hover:text-blue-600 transition-colors shadow-sm"
                        >
                          <MapPin className="w-3 h-3 inline-block mr-1.5 text-slate-400" />
                          {item}
                        </button>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          
          {/* Smart Filters (Below Search) */}
          <div className="mt-8 flex items-center gap-3 overflow-x-auto pb-2 scrollbar-hide relative z-10">
            <button 
              onClick={() => {
                setStagedFilters([...activeFilters]);
                setIsFilterModalOpen(true);
              }}
              className="flex items-center gap-2 bg-slate-100 hover:bg-slate-200 transition-colors px-4 py-2 rounded-full text-sm font-medium text-slate-700 flex-shrink-0"
            >
              <SlidersHorizontal className="w-4 h-4" /> Filters
              {activeFilters.length > 0 && (
                <span className="bg-blue-600 text-white text-[10px] px-1.5 py-0.5 rounded-full font-bold ml-1">
                  {activeFilters.length}
                </span>
              )}
            </button>
            {activeFilters.length > 0 && <div className="w-px h-6 bg-slate-200 mx-1 flex-shrink-0"></div>}
            {activeFilters.map((filter, i) => (
              <span 
                key={i} 
                className="px-4 py-2 bg-blue-50 border border-blue-200 text-blue-700 font-semibold rounded-full text-sm whitespace-nowrap shadow-sm flex items-center gap-2 flex-shrink-0"
              >
                {filter}
                <button 
                  onClick={() => {
                    setActiveFilters(activeFilters.filter(f => f !== filter));
                  }}
                  className="text-blue-500 hover:text-blue-700 transition-colors bg-white rounded-full p-0.5"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            ))}
          </div>

          <AnimatePresence>
            {isFilterModalOpen && (
              <>
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[100]"
                  onClick={() => setIsFilterModalOpen(false)}
                />
                <motion.div
                  initial={{ opacity: 0, y: 50, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 20, scale: 0.95 }}
                  className="fixed bottom-0 sm:bottom-auto sm:top-1/2 left-0 sm:left-1/2 w-full sm:w-full sm:max-w-xl sm:-translate-x-1/2 sm:-translate-y-1/2 bg-white sm:rounded-3xl rounded-t-3xl shadow-2xl z-[101] overflow-hidden flex flex-col max-h-[85vh]"
                >
                  <div className="p-5 border-b border-slate-100 flex items-center justify-between bg-white">
                    <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                      <SlidersHorizontal className="w-5 h-5 text-blue-600" /> Filters
                    </h3>
                    <button 
                      onClick={() => setIsFilterModalOpen(false)}
                      className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded-full transition-colors"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                  <div className="p-6 overflow-y-auto bg-slate-50 flex-1">
                    <div className="flex flex-wrap gap-3">
                      {smartFilters.map((filter, i) => {
                        const isSelected = stagedFilters.includes(filter);
                        return (
                          <button
                            key={i}
                            onClick={() => {
                              if (isSelected) {
                                setStagedFilters(stagedFilters.filter(f => f !== filter));
                              } else {
                                setStagedFilters([...stagedFilters, filter]);
                              }
                            }}
                            className={`px-4 py-2 border rounded-xl text-sm font-medium transition-all ${
                              isSelected
                                ? 'bg-blue-50 border-blue-300 text-blue-700 shadow-sm'
                                : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300'
                            }`}
                          >
                            <div className="flex items-center gap-2">
                              <div className={`w-4 h-4 rounded border flex items-center justify-center transition-colors ${
                                isSelected ? 'bg-blue-600 border-blue-600' : 'bg-white border-slate-300'
                              }`}>
                                {isSelected && <CheckCircle2 className="w-3 h-3 text-white" />}
                              </div>
                              {filter}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                  <div className="p-5 border-t border-slate-100 bg-white flex items-center gap-4">
                    <button
                      onClick={() => setStagedFilters([])}
                      className="px-6 py-3 text-slate-600 font-semibold hover:bg-slate-50 rounded-xl transition-colors text-sm"
                    >
                      Clear All
                    </button>
                    <button
                      onClick={() => {
                        setActiveFilters(stagedFilters);
                        setIsFilterModalOpen(false);
                      }}
                      className="flex-1 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-semibold shadow-sm transition-colors"
                    >
                      Apply Filters
                    </button>
                  </div>
                </motion.div>
              </>
            )}
          </AnimatePresence>

        </div>

        {/* Localities Area */}
        <div className="mt-16">
          <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
            Top Localities
          </h3>
          <div className="flex flex-wrap gap-3">
            {availableLocations.map((loc, i) => (
              <button key={i} onClick={() => { setLocation(loc); handleSearch(); }} className="px-4 py-2.5 bg-white border border-slate-200 hover:border-slate-300 rounded-xl text-sm font-medium text-slate-600 transition-all flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-slate-400" />
                {loc}
              </button>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
