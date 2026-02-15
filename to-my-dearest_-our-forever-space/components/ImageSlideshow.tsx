
import React, { useState, useEffect } from 'react';

const imageData = [
  { src: 'input_file_0.png', alt: 'Our Dinner Date', quote: "Every meal with you is a feast for my soul." },
  { src: 'input_file_1.png', alt: 'Sweet Selfies', quote: "My favorite view is always you." },
  { src: 'input_file_2.png', alt: 'Looking Up', quote: "The stars have nothing on your eyes." },
  { src: 'input_file_3.png', alt: 'Masked Kiss', quote: "Hidden smiles, obvious love." },
  { src: 'input_file_4.png', alt: 'Mirror Moment', quote: "Reflection of my better half." },
  { src: 'input_file_5.png', alt: 'Beard Filter Fun', quote: "Laughter is our secret language." },
  { src: 'input_file_6.png', alt: 'Holi Colors', quote: "You color my world in ways I never knew." },
  { src: 'input_file_7.png', alt: 'Love Pattern', quote: "Stitched together by destiny." },
  { src: 'input_file_8.png', alt: 'Piggyback Ride', quote: "I'll carry you through everything." },
  { src: 'input_file_9.png', alt: 'Funny Masks', quote: "Never a dull moment with my person." },
  { src: 'input_file_10.png', alt: 'Our Shadows', quote: "Even in the dark, we walk together." },
  { src: 'input_file_11.png', alt: 'Eternal Bloom', quote: "Growing together, forever." }
];

const ImageSlideshow: React.FC = () => {
  const [index, setIndex] = useState(0);
  const [loadedStates, setLoadedStates] = useState<Record<number, 'loading' | 'success' | 'failed'>>({});

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % imageData.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const currentIdx = index;
    if (!loadedStates[currentIdx]) {
        setLoadedStates(prev => ({ ...prev, [currentIdx]: 'loading' }));
        const timeout = setTimeout(() => {
            setLoadedStates(prev => {
                if (prev[currentIdx] === 'loading') {
                    return { ...prev, [currentIdx]: 'failed' };
                }
                return prev;
            });
        }, 5000); 
        return () => clearTimeout(timeout);
    }
  }, [index, loadedStates]);

  const markLoaded = (idx: number) => {
    setLoadedStates(prev => ({ ...prev, [idx]: 'success' }));
  };

  const markFailed = (idx: number) => {
    setLoadedStates(prev => ({ ...prev, [idx]: 'failed' }));
  };

  return (
    <div className="w-full flex flex-col gap-8 select-none">
      <div className="flex items-center justify-between px-2">
        <div className="space-y-1">
          <h3 className="text-3xl md:text-5xl font-serif text-pink-900 italic">Our Memories</h3>
          <p className="text-[10px] font-bold text-pink-300 uppercase tracking-[0.4em]">Every frame is a story</p>
        </div>
        <div className="flex gap-2">
           {imageData.map((_, i) => (
             <button 
               key={i} 
               onClick={() => setIndex(i)}
               className={`w-2 h-2 rounded-full transition-all duration-500 ${i === index ? 'bg-pink-500 w-8' : 'bg-pink-100 hover:bg-pink-200'}`}
             />
           ))}
        </div>
      </div>

      <div className="relative w-full aspect-[4/5] md:aspect-auto md:h-[750px] rounded-[3.5rem] overflow-hidden shadow-[0_30px_100px_-20px_rgba(236,72,153,0.2)] border-8 border-white bg-white">
        {imageData.map((img, i) => {
          const isVisible = i === index;
          const status = loadedStates[i] || 'loading';

          return (
            <div
              key={i}
              className="absolute inset-0 transition-all duration-1000 ease-in-out"
              style={{ 
                opacity: isVisible ? 1 : 0, 
                zIndex: isVisible ? 20 : 10,
                transform: isVisible ? 'scale(1)' : 'scale(1.1)',
                pointerEvents: isVisible ? 'auto' : 'none'
              }}
            >
              {/* Spinner */}
              {status === 'loading' && isVisible && (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-pink-50/5 z-50">
                  <div className="w-12 h-12 border-4 border-pink-100 border-t-pink-400 rounded-full animate-spin mb-6"></div>
                  <p className="text-[11px] text-pink-400 font-bold uppercase tracking-[0.5em] animate-pulse">Reliving moment...</p>
                </div>
              )}

              {/* Fallback View */}
              {status === 'failed' && (
                <div className="absolute inset-0 bg-gradient-to-br from-pink-100 via-rose-50 to-pink-50 flex items-center justify-center p-12 text-center">
                   <div className="space-y-8 max-w-sm">
                      <div className="w-24 h-24 bg-white rounded-full mx-auto flex items-center justify-center text-5xl shadow-inner border-4 border-pink-100 animate-float">
                        💖
                      </div>
                      <div className="space-y-4">
                        <h4 className="text-3xl font-serif italic text-pink-900 leading-tight">{img.alt}</h4>
                        <p className="text-pink-400 font-serif italic text-xl leading-relaxed">
                          "{img.quote}"
                        </p>
                      </div>
                   </div>
                </div>
              )}

              {/* The Actual Image */}
              <img
                src={img.src}
                alt={img.alt}
                onLoad={() => markLoaded(i)}
                onError={() => markFailed(i)}
                className={`w-full h-full object-cover transition-transform duration-[20s] ease-linear ${isVisible ? 'scale-110' : 'scale-100'}`}
                style={{ 
                  display: status === 'failed' ? 'none' : 'block',
                  opacity: status === 'success' ? 1 : 0,
                  transition: 'opacity 1s ease-in-out, transform 20s linear'
                }}
              />
              
              {/* Cinematic Overlays */}
              <div className="absolute inset-0 bg-gradient-to-t from-pink-950/80 via-transparent to-transparent opacity-90 z-20 pointer-events-none"></div>

              {/* Caption Content */}
              <div className="absolute bottom-12 left-12 right-12 z-30 transition-all duration-1000 delay-300" 
                   style={{ 
                      transform: isVisible ? 'translateY(0)' : 'translateY(40px)',
                      opacity: isVisible ? 1 : 0
                   }}>
                <div className="flex items-center gap-3 mb-4">
                  <span className="h-[1px] w-8 bg-pink-400"></span>
                  <p className="text-white/70 text-[10px] font-black uppercase tracking-[0.5em]">
                    Chapter #{i + 1}
                  </p>
                </div>
                <h4 className="text-white text-4xl md:text-6xl font-serif italic drop-shadow-2xl leading-tight mb-4">
                  {img.alt}
                </h4>
                <p className="text-pink-100/80 text-lg md:text-2xl font-serif italic max-w-xl border-l-2 border-pink-500/50 pl-6">
                  {img.quote}
                </p>
              </div>
            </div>
          );
        })}

        {/* Navigation Overlays */}
        <div 
          className="absolute inset-y-0 left-0 w-1/4 z-40 cursor-w-resize" 
          onClick={() => setIndex(prev => (prev - 1 + imageData.length) % imageData.length)}
        ></div>
        <div 
          className="absolute inset-y-0 right-0 w-1/4 z-40 cursor-e-resize" 
          onClick={() => setIndex(prev => (prev + 1) % imageData.length)}
        ></div>
      </div>
      
      <div className="text-center px-4 space-y-4">
        <p className="text-pink-300 font-cursive text-3xl italic opacity-80">
          "I could look at you forever and never get bored."
        </p>
        <div className="flex justify-center gap-4">
           <span className="text-xs font-bold text-pink-200 uppercase tracking-[0.4em]">Archived for Nusba</span>
        </div>
      </div>
    </div>
  );
};

export default ImageSlideshow;
