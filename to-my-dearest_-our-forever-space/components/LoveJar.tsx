
import React, { useState } from 'react';

const reasons = [
  // THE LITTLE THINGS
  "The way your eyes sparkle when you're talking about something you love.",
  "Your incredible patience with me, even when I'm being difficult.",
  "The specific way you scrunch your nose when you're thinking hard.",
  "Your laugh—it's genuinely my favorite sound in the entire world.",
  "The way you smell like comfort and home.",
  "How you look when you've just woken up—pure and beautiful.",
  "The way you play with your hair when you're nervous.",
  "Your beautiful handwriting in the notes you give me.",
  "The way you remember small details I told you months ago.",
  "How you always know exactly what to say to calm my heart.",
  
  // OUR MEMORIES
  "How you make the most ordinary school day feel like an adventure.",
  "The way you care for 'Wewee' like a real little family.",
  "The way you look in a sharee; it literally takes my breath away.",
  "How you aren't afraid to show your emotions and cry for me when I'm sick.",
  "Your handmade gifts that mean more to me than anything bought from a store.",
  "The way you keep 'us' winning every single day.",
  "How you always find the perfect gift, even if you have to search the whole city.",
  "The comfort I feel just knowing you're in the same world as me.",
  "Your determination to make things work, even during our first argument.",
  "The way you give the best forehead kisses.",
  "How you make even a simple fuchka date feel like a 5-star experience.",
  "The way you support my dreams, no matter how small they seem.",
  "The little initials you added to your wallpaper—it made me so happy.",
  "The way you danced for me (or watched me dance for you!).",
  "How you've made me a better person just by being by my side.",
  "Our first phone call that lasted until the sun came up.",
  "The way you held my hand for the first time—I'll never forget that spark.",
  "The Rag Day memories we're building together.",
  "Our first date outside Uttara and how excited you were.",
  "The way you looked on your birthday—a literal princess.",
  
  // HER PERSONALITY & STRENGTH
  "Your resilience and how you try to stay strong for us.",
  "The kindness you show to people who can do nothing for you.",
  "Your intelligence and the way you solve problems so gracefully.",
  "How you aren't afraid to stand up for what you believe in.",
  "Your ambition and how hard you work for your future.",
  "The way you handle my mood swings with so much grace.",
  "Because you are my home, my safe place, and my forever.",
  "Your honesty, even when the truth is hard to say.",
  "The way you forgive me when I stumble.",
  "How you never give up on 'us', no matter the hurdles.",
  "Your sense of humor that perfectly matches mine.",
  "The way you protect our peace and our privacy.",
  "How you are both my best friend and the love of my life.",
  "The way you challenge me to be a better version of myself.",
  "Your soft heart that feels so deeply for everything.",
  
  // THE 'PERA' & QUIRKS
  "The way you get 'pera' when I'm late, because it shows you care.",
  "Your cute obsession with specific colors and aesthetics.",
  "How you get jealous in the most adorable way.",
  "The way you insist on taking 100 photos until one is perfect.",
  "Your specific taste in music that I've grown to love too.",
  "The way you eat your favorite food with so much joy.",
  "How you get sleepy and start talking in the cutest voice.",
  "Your 'childish' side that I promise to protect forever.",
  
  // FUTURE & PROMISES
  "The way you talk about our future children and home.",
  "How you make me feel like I'm the luckiest man alive.",
  "The fact that you chose me, out of everyone else.",
  "The way you look at me when you think I'm not looking.",
  "Because every song I hear now reminds me of you.",
  "The way you've become the main character in all my prayers.",
  "How you make 24 hours feel like 24 minutes when we're together.",
  "Because you are my first thought in the morning and my last at night.",
  "The way you trust me with your deepest secrets.",
  "How you make me believe in 'forever' in a world that's temporary.",
  "Because you are Nusba Ahmed, and there is no one else like you."
];

const LoveJar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [currentNote, setCurrentNote] = useState<string | null>(null);
  const [isShaking, setIsShaking] = useState(false);

  const pullNote = () => {
    if (isOpen) {
      setIsOpen(false);
      setTimeout(() => setCurrentNote(null), 300);
      return;
    }

    setIsShaking(true);
    setTimeout(() => {
      setIsShaking(false);
      const randomReason = reasons[Math.floor(Math.random() * reasons.length)];
      setCurrentNote(randomReason);
      setIsOpen(true);
    }, 600);
  };

  return (
    <div className="w-full h-full flex flex-col items-center justify-center py-12 px-4 select-none relative">
      <div className="text-center mb-12 space-y-4">
        <h3 className="text-4xl md:text-5xl font-serif text-pink-900 italic">The Jar of Reasons</h3>
        <p className="text-[10px] font-bold text-pink-300 uppercase tracking-[0.4em]">Tap the jar to reveal a hidden truth</p>
      </div>

      <div className="relative w-full max-w-md aspect-[3/4] flex items-center justify-center">
        {/* The Jar Container */}
        <div 
          onClick={pullNote}
          className={`relative w-64 h-80 md:w-80 md:h-[450px] cursor-pointer transition-all duration-500 transform
            ${isShaking ? 'animate-bounce' : 'hover:scale-105'}
            ${isOpen ? 'translate-y-12' : ''}
          `}
        >
          {/* Lid */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-8 bg-pink-200 rounded-t-xl z-20 shadow-md border-b-2 border-pink-300/30"></div>
          
          {/* Glass Body */}
          <div className="absolute inset-0 bg-white/30 backdrop-blur-md rounded-[3.5rem] border-4 border-white/60 shadow-[0_20px_50px_rgba(236,72,153,0.15)] overflow-hidden">
            {/* Gloss Reflection */}
            <div className="absolute top-0 left-4 w-4 h-full bg-white/20 blur-sm rounded-full"></div>
            
            {/* Floating Hearts Inside */}
            <div className="absolute inset-0 p-8 flex flex-wrap gap-4 justify-center content-center opacity-40">
              {[...Array(15)].map((_, i) => (
                <div 
                  key={i} 
                  className="text-2xl animate-float"
                  style={{ animationDelay: `${i * 0.3}s` }}
                >
                  {i % 4 === 0 ? '💖' : i % 4 === 1 ? '💌' : i % 4 === 2 ? '🌸' : '🎀'}
                </div>
              ))}
            </div>

            {/* Label */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-32 bg-pink-50/90 border-2 border-dashed border-pink-200 rounded-2xl flex flex-col items-center justify-center rotate-3 shadow-inner">
               <span className="text-pink-400 font-cursive text-3xl">Nusba's</span>
               <span className="text-[9px] font-bold text-pink-300 uppercase tracking-widest mt-1">100+ Reasons</span>
            </div>
          </div>
        </div>

        {/* The Popped Note */}
        {isOpen && currentNote && (
          <div className="absolute inset-0 z-50 flex items-center justify-center pointer-events-none">
            <div className="bg-white p-10 md:p-14 rounded-[3rem] shadow-[0_50px_120px_rgba(236,72,153,0.35)] border border-pink-100 max-w-xs md:max-w-sm text-center animate-in zoom-in duration-500 slide-in-from-bottom-20 pointer-events-auto">
               <div className="text-5xl mb-8 animate-bounce">✨</div>
               <p className="text-2xl md:text-3xl font-serif italic text-pink-950 leading-relaxed mb-10">
                 "{currentNote}"
               </p>
               <button 
                onClick={(e) => { e.stopPropagation(); setIsOpen(false); }}
                className="group flex flex-col items-center gap-2 mx-auto"
               >
                 <span className="text-[10px] font-bold text-pink-300 uppercase tracking-[0.5em] group-hover:text-pink-500 transition-colors">Put back in jar</span>
                 <div className="w-8 h-0.5 bg-pink-100 group-hover:w-12 transition-all"></div>
               </button>
            </div>
          </div>
        )}
      </div>

      <div className="mt-12 text-center max-w-xs">
        <p className="text-pink-300 font-serif italic text-xl leading-relaxed">
          "Reach in whenever you doubt your magic. There are infinite reasons why I choose you every single day."
        </p>
      </div>
    </div>
  );
};

export default LoveJar;
