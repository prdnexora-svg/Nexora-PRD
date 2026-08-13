import { useState, useRef } from 'react';
import { Play, VolumeX, ShieldCheck, ChevronLeft, ChevronRight } from 'lucide-react';

const videoAds = [
  {
    id: '1',
    brand: "L'Oréal Professionnel",
    title: "Metal Detox: The Science Behind Perfect Color",
    thumbnail: "https://images.unsplash.com/photo-1596178065887-1198b6148b2b?auto=format&fit=crop&q=80&w=800&h=450",
    duration: "1:45"
  },
  {
    id: '2',
    brand: "Dyson Hair",
    title: "Supersonic™: Re-thinking the Hair Dryer",
    thumbnail: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80&w=800&h=450",
    duration: "2:10"
  },
  {
    id: '3',
    brand: "Olaplex",
    title: "The Original Bond Builder Transformation",
    thumbnail: "https://images.unsplash.com/photo-1595166416174-a09c2d1b7474?auto=format&fit=crop&q=80&w=800&h=450",
    duration: "0:59"
  },
  {
    id: '4',
    brand: "Kérastase",
    title: "Elixir Ultime: The Golden Drops of Luxury",
    thumbnail: "https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?auto=format&fit=crop&q=80&w=800&h=450",
    duration: "1:15"
  },
  {
    id: '5',
    brand: "Redken",
    title: "Shades EQ: The Gloss that Bosses",
    thumbnail: "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=800&h=450",
    duration: "1:30"
  },
  {
    id: '6',
    brand: "Wella Professionals",
    title: "Koleston Perfect ME+: Vibrant Color",
    thumbnail: "https://images.unsplash.com/photo-1521590832167-7bfcbaa6362d?auto=format&fit=crop&q=80&w=800&h=450",
    duration: "2:05"
  }
];

export default function SponsoredVideoAds() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: -350, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: 350, behavior: 'smooth' });
    }
  };

  return (
    <section className="py-16 sm:py-24 bg-white border-b border-slate-200 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
          <div>
            <h2 className="text-3xl font-extrabold text-slate-900 font-outfit tracking-tight">Beauty Industry Spotlight</h2>
            <p className="mt-2 text-slate-600 text-lg">Watch trusted beauty brands, distributors and professional product stories.</p>
          </div>
          
          <div className="hidden sm:flex items-center gap-3">
            <button 
              onClick={scrollLeft}
              className="p-3 rounded-full bg-white hover:bg-slate-50 text-slate-800 transition-colors border border-slate-200 hover:border-slate-300 shadow-xs"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button 
              onClick={scrollRight}
              className="p-3 rounded-full bg-white hover:bg-slate-50 text-slate-800 transition-colors border border-slate-200 hover:border-slate-300 shadow-xs"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="relative -mx-4 sm:mx-0">
          <div 
            ref={scrollContainerRef}
            className="flex overflow-x-auto snap-x snap-mandatory scrollbar-hide pb-8 px-4 sm:px-0 gap-4 sm:gap-6"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {videoAds.map((video) => (
              <div 
                key={video.id} 
                className="snap-start flex-none w-[85vw] sm:w-[400px] lg:w-[calc(33.333%-16px)] group bg-slate-50 rounded-3xl overflow-hidden border border-slate-200 shadow-xs hover:shadow-md hover:border-slate-300 transition-all duration-300 relative cursor-pointer"
              >
                {/* Video Thumbnail Area */}
                <div className="relative aspect-video w-full overflow-hidden bg-slate-100">
                  <div className="absolute inset-0 bg-slate-900/10 z-0 group-hover:bg-slate-900/5 transition-colors"></div>
                  
                  <img 
                    src={video.thumbnail} 
                    alt={video.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  
                  {/* Top Badges */}
                  <div className="absolute top-4 left-4 right-4 flex justify-between items-start z-10">
                    <div className="bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-full text-xs font-bold text-slate-800 flex items-center gap-1.5 border border-slate-200/80 shadow-xs">
                      <ShieldCheck className="w-3.5 h-3.5 text-blue-600" />
                      Sponsored
                    </div>
                    <div className="bg-slate-900/80 backdrop-blur-md px-2 py-1 rounded-md text-xs font-semibold text-white">
                      {video.duration}
                    </div>
                  </div>

                  {/* Play/Mute Controls Overlaid */}
                  <div className="absolute inset-0 flex items-center justify-center z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <button className="w-16 h-16 rounded-full bg-blue-600/90 text-white flex items-center justify-center shadow-md hover:bg-blue-500 hover:scale-110 transition-all border-4 border-white/25 pl-1">
                      <Play className="w-8 h-8 fill-current" />
                    </button>
                  </div>
                  
                  <button className="absolute bottom-4 right-4 p-2 rounded-full bg-black/50 text-white hover:bg-black/70 transition-colors z-20">
                    <VolumeX className="w-4 h-4" />
                  </button>
                </div>

                {/* Content Area */}
                <div className="p-5 sm:p-6 bg-slate-50">
                  <p className="text-xs font-bold text-blue-600 uppercase tracking-widest mb-2 font-outfit">{video.brand}</p>
                  <h3 className="font-extrabold text-base text-slate-900 mb-2 line-clamp-2 leading-tight font-outfit">{video.title}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
