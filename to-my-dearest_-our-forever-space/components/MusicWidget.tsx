
import React, { useRef } from 'react';
import { Song } from '../types';

const ourSongs: Song[] = [
  { title: "Tumi", artist: "Level Five", emoji: "🎸" },
  { title: "Those Eyes", artist: "New West", emoji: "👀" },
  { title: "Her", artist: "JVKE", emoji: "👸" },
  { title: "Arz Kiya Hai", artist: "Anuv Jain", emoji: "✍️" },
  { title: "Long Distance Love", artist: "Coke Studio Bangla", emoji: "📞" },
  { title: "10 E 10", artist: "Shibu", emoji: "🔟" }
];

const MusicWidget: React.FC = () => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scrollDown = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ top: 120, behavior: 'smooth' });
    }
  };

  return (
    <div className="glass p-10 rounded-[3.5rem] border border-white/50 shadow-2xl relative overflow-hidden group">
      {/* Widget Header */}
      <div className="mb-8">
        <h3 className="text-2xl font-serif text-pink-900 italic tracking-tight">What makes me remember of you</h3>
        <p className="text-[10px] font-bold text-pink-400 uppercase tracking-[0.4em] mt-2">Personal Playlist</p>
      </div>

      {/* Songs Column with Scroll Container */}
      <div className="relative">
        <div 
          ref={scrollContainerRef}
          className="space-y-3 max-h-[420px] overflow-y-auto pr-1 scrollbar-hide relative pb-12"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {ourSongs.map((song) => (
            <div 
              key={song.title}
              className="flex items-center gap-5 p-5 rounded-[2rem] bg-white/40 hover:bg-white/80 hover:scale-[1.01] border border-transparent hover:border-pink-50 transition-all duration-500 group/item shadow-sm"
            >
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center shadow-md transition-all duration-700 bg-gradient-to-br from-pink-100 to-rose-100 group-hover/item:rotate-12">
                <span className="text-2xl">{song.emoji}</span>
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="font-bold truncate text-base text-gray-800">
                  {song.title}
                </div>
                <div className="text-[11px] font-medium italic text-gray-400">
                  {song.artist}
                </div>
              </div>

              <div className="w-8 h-8 rounded-full bg-pink-50 flex items-center justify-center opacity-40 group-hover/item:opacity-100 transition-opacity">
                <span className="text-pink-300 text-xs">❤</span>
              </div>
            </div>
          ))}
        </div>

        {/* Dynamic Fade Mask at bottom to signal more songs */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white/90 to-transparent pointer-events-none z-10"></div>
        
        {/* Scroll Indicator Button */}
        <button 
          onClick={scrollDown}
          className="absolute -bottom-2 right-4 w-12 h-12 rounded-full bg-pink-500 text-white flex items-center justify-center shadow-xl shadow-pink-200 hover:scale-110 active:scale-95 transition-all z-20 group"
        >
          <span className="text-xl group-hover:translate-y-0.5 transition-transform">↓</span>
        </button>
      </div>

      <div className="mt-8 pt-6 border-t border-pink-50 flex items-center justify-center gap-2">
        <span className="w-1.5 h-1.5 rounded-full bg-pink-300"></span>
        <span className="text-[9px] font-bold text-pink-300 uppercase tracking-widest">A melody of our journey</span>
        <span className="w-1.5 h-1.5 rounded-full bg-pink-300"></span>
      </div>
    </div>
  );
};

export default MusicWidget;
