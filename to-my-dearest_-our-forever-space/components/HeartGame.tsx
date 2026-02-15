
import React, { useState, useEffect, useRef, useCallback } from 'react';

interface GameItem {
  id: number;
  x: number;
  y: number;
  speed: number;
  type: 'heart' | 'kitty' | 'obstacle';
  char: string;
}

const HeartGame: React.FC = () => {
  // Initialize score from localStorage to persist progress across visits
  const [score, setScore] = useState(() => {
    const saved = localStorage.getItem('nusba_heart_score');
    return saved ? parseInt(saved, 10) : 0;
  });
  const [isPlaying, setIsPlaying] = useState(false);
  const [gameLevel, setGameLevel] = useState(1);
  const [items, setItems] = useState<GameItem[]>([]);
  const [basketPos, setBasketPos] = useState(50);
  
  const gameAreaRef = useRef<HTMLDivElement>(null);
  const requestRef = useRef<number | null>(null);
  const scoreRef = useRef(score);
  const basketRef = useRef(50);

  const achievements = [
    { goal: 10, reward: "A virtual forehead kiss 💋", unlocked: score >= 10 },
    { goal: 100, reward: "A 10-second tight hug next time we meet 🤗", unlocked: score >= 100 },
    { goal: 1000, reward: "10 KitKats 🍫", unlocked: score >= 1000 },
    { goal: 10000, reward: "Saying 'yes' to whatever you say for a whole day! ✅", unlocked: score >= 10000 },
    { goal: 141124, reward: "THE HUGE SECRET GIFT 🎁", unlocked: score >= 141124 },
  ];

  // Sync scoreRef with state
  useEffect(() => {
    scoreRef.current = score;
    localStorage.setItem('nusba_heart_score', score.toString());
  }, [score]);

  const startGame = () => {
    setIsPlaying(true);
    setItems([]);
  };

  const spawnItem = useCallback(() => {
    const rand = Math.random();
    let type: GameItem['type'] = 'heart';
    let char = '❤️';
    let speedMult = 1;

    // Spawn logic: Hello Kitty (Rare), Obstacle (Medium), Heart (Common)
    if (rand > 0.94) {
      type = 'kitty';
      char = '🐱'; // Hello Kitty Face (equivalent to 5 hearts)
      speedMult = 1.15;
    } else if (rand > 0.84) {
      type = 'obstacle';
      char = '💣'; // Obstacle (-3 hearts)
      speedMult = 1.3;
    } else {
      const hearts = ['❤️', '💖', '💝', '💕', '💗'];
      char = hearts[Math.floor(Math.random() * hearts.length)];
    }

    // Adjusted speeds for better "catchability" as requested
    const baseSpeed = 0.25 + Math.random() * 0.25; 
    const levelBonus = (gameLevel - 1) * 0.08; 
    
    const newItem: GameItem = {
      id: Date.now() + Math.random(),
      x: Math.min(Math.max(Math.random() * 90, 5), 95),
      y: -10,
      speed: (baseSpeed + levelBonus) * speedMult,
      type,
      char
    };
    
    setItems(prev => [...prev, newItem]);
  }, [gameLevel]);

  // Main Game Loop using requestAnimationFrame for smoothness
  const update = useCallback(() => {
    if (!isPlaying) return;

    setItems(prev => {
      const nextItems = prev.map(item => ({ ...item, y: item.y + item.speed }));
      
      const remaining: GameItem[] = [];
      let scoreChange = 0;

      for (const item of nextItems) {
        // Collision Detection (Percentage based coordinates)
        if (item.y > 80 && item.y < 92 && Math.abs(item.x - basketRef.current) < 12) {
          if (item.type === 'heart') scoreChange += 1;
          else if (item.type === 'kitty') scoreChange += 5;
          else if (item.type === 'obstacle') scoreChange -= 3;
        } else if (item.y < 110) {
          remaining.push(item);
        }
      }

      if (scoreChange !== 0) {
        const newScore = Math.max(0, scoreRef.current + scoreChange);
        setScore(newScore);
      }

      return remaining;
    });

    requestRef.current = requestAnimationFrame(update);
  }, [isPlaying]);

  useEffect(() => {
    if (isPlaying) {
      requestRef.current = requestAnimationFrame(update);
      const spawner = setInterval(spawnItem, Math.max(700, 1600 - gameLevel * 250));
      return () => {
        if (requestRef.current) cancelAnimationFrame(requestRef.current);
        clearInterval(spawner);
      };
    }
  }, [isPlaying, update, spawnItem, gameLevel]);

  // Level Logic - Progressively harder but still fun
  useEffect(() => {
    if (score >= 10000) setGameLevel(5);
    else if (score >= 2000) setGameLevel(4);
    else if (score >= 500) setGameLevel(3);
    else if (score >= 100) setGameLevel(2);
  }, [score]);

  const handleInput = (clientX: number) => {
    if (!gameAreaRef.current) return;
    const rect = gameAreaRef.current.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * 100;
    const clampedX = Math.min(Math.max(x, 8), 92);
    setBasketPos(clampedX);
    basketRef.current = clampedX;
  };

  return (
    <div className="max-w-4xl mx-auto space-y-12 pb-32">
      <div className="glass p-8 md:p-12 rounded-[3.5rem] shadow-3xl border border-pink-100/50 relative overflow-hidden">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-10 gap-6">
          <div className="text-center md:text-left space-y-1">
            <h2 className="text-4xl font-serif text-pink-900 italic tracking-tight">Heart Catcher Pro</h2>
            <div className="flex items-center gap-2 justify-center md:justify-start">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
              <p className="text-[10px] font-bold text-pink-400 uppercase tracking-[0.3em]">Progress Saved to Local Memory</p>
            </div>
          </div>
          <div className="flex items-center gap-6">
            <div className="px-6 py-3 bg-pink-50/50 rounded-2xl border border-pink-100 flex flex-col items-center">
              <span className="text-[9px] text-pink-400 font-bold uppercase tracking-tighter">Level</span>
              <span className="text-2xl font-serif text-pink-600 font-bold">{gameLevel}</span>
            </div>
            <div className="px-10 py-3 bg-pink-500 rounded-2xl shadow-xl shadow-pink-200 flex flex-col items-center min-w-[140px]">
              <span className="text-[9px] text-pink-100 font-bold uppercase tracking-tighter">Current Score</span>
              <span className="text-2xl font-serif text-white font-bold">{score.toLocaleString()}</span>
            </div>
          </div>
        </div>

        {!isPlaying ? (
          <div className="h-[450px] flex flex-col items-center justify-center space-y-8 bg-pink-50/20 rounded-[3rem] border-2 border-dashed border-pink-200/50 backdrop-blur-sm">
            <div className="flex gap-8 items-center">
              <div className="flex flex-col items-center gap-2">
                 <span className="text-5xl animate-bounce">❤️</span>
                 <span className="text-[9px] font-bold text-pink-300 uppercase">1 pt</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                 <span className="text-7xl animate-pulse">🐱</span>
                 <span className="text-[9px] font-bold text-pink-300 uppercase">+5 pts!</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                 <span className="text-5xl animate-bounce" style={{ animationDelay: '0.2s' }}>💣</span>
                 <span className="text-[9px] font-bold text-gray-300 uppercase">-3 pts</span>
              </div>
            </div>
            <div className="text-center space-y-3 px-6">
              <h3 className="text-3xl font-serif text-pink-800 italic">Ready to win my heart?</h3>
              <p className="text-gray-500 max-w-sm mx-auto text-sm leading-relaxed">
                Catch the falling love and Hello Kitty faces!<br/>
                Move the basket using your mouse or finger.<br/>
                <span className="text-pink-400 font-bold">Your progress is always saved.</span>
              </p>
            </div>
            <button 
              onClick={startGame}
              className="bg-pink-500 hover:bg-pink-600 text-white font-bold py-5 px-16 rounded-full transition-all shadow-2xl shadow-pink-200 active:scale-95 text-xl tracking-wide"
            >
              Start Mission
            </button>
          </div>
        ) : (
          <div 
            ref={gameAreaRef}
            onMouseMove={(e) => handleInput(e.clientX)}
            onTouchMove={(e) => handleInput(e.touches[0].clientX)}
            className="relative h-[500px] bg-gradient-to-b from-pink-50/30 to-white rounded-[3rem] overflow-hidden cursor-none touch-none border border-pink-50/50 shadow-inner"
          >
            {/* Game Background Pattern */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: `url("https://www.transparenttextures.com/patterns/heart-eyes.png")` }}></div>

            {items.map(item => (
              <div 
                key={item.id} 
                className="absolute text-3xl md:text-5xl pointer-events-none will-change-transform drop-shadow-sm"
                style={{ 
                  left: `${item.x}%`, 
                  top: `${item.y}%`,
                  transform: `translate(-50%, -50%) ${item.type === 'obstacle' ? 'rotate('+(item.y*4)+'deg)' : ''}`
                }}
              >
                {item.char}
              </div>
            ))}
            
            {/* Basket / Catcher */}
            <div 
              className="absolute bottom-8 flex flex-col items-center transition-transform duration-75 ease-out will-change-transform"
              style={{ left: `${basketPos}%`, transform: 'translateX(-50%)' }}
            >
              <div className="text-5xl mb-[-12px] z-10 drop-shadow-md">🧺</div>
              <div className="bg-pink-400 w-20 h-10 rounded-b-3xl shadow-xl border-t-2 border-pink-500 flex items-center justify-center relative">
                <div className="absolute top-0 left-0 w-full h-1 bg-pink-300/30"></div>
                <span className="text-[8px] text-white font-bold uppercase tracking-widest px-2 text-center leading-none">Our World</span>
              </div>
            </div>
            
            <button 
              onClick={() => setIsPlaying(false)}
              className="absolute top-6 right-6 bg-white/80 backdrop-blur-md px-6 py-2 rounded-full text-[10px] font-bold text-pink-500 uppercase tracking-[0.3em] border border-pink-100 hover:bg-pink-500 hover:text-white transition-all shadow-sm z-50"
            >
              Pause & Save
            </button>
          </div>
        )}
      </div>

      {/* ACHIEVEMENTS & TASK LIST */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        <div className="glass p-10 rounded-[3.5rem] border border-white/80 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-pink-50/30 blur-3xl rounded-full -mr-16 -mt-16"></div>
          
          <div className="flex items-center gap-5 mb-10">
            <div className="w-14 h-14 bg-pink-100 rounded-2xl flex items-center justify-center text-3xl shadow-sm rotate-3">🏆</div>
            <div>
              <h3 className="text-2xl font-serif text-pink-900 italic">Love Milestones</h3>
              <p className="text-[10px] font-bold text-pink-300 uppercase tracking-widest">Unlockable rewards for Nusba</p>
            </div>
          </div>
          
          <div className="space-y-5">
            {achievements.map((ach, idx) => (
              <div key={idx} className={`flex items-center gap-5 p-5 rounded-3xl border transition-all duration-500 ${ach.unlocked ? 'bg-pink-500 border-pink-600 text-white shadow-xl scale-[1.02]' : 'bg-white/50 border-pink-50 text-gray-400 opacity-60'}`}>
                <div className={`w-10 h-10 rounded-full flex items-center justify-center text-lg ${ach.unlocked ? 'bg-white/20' : 'bg-gray-100'}`}>
                   {ach.unlocked ? '✅' : '🔒'}
                </div>
                <div className="flex-1">
                  <p className={`text-[10px] font-bold uppercase tracking-widest mb-1 ${ach.unlocked ? 'text-pink-100' : 'text-gray-300'}`}>Target: {ach.goal.toLocaleString()} Hearts</p>
                  <p className={`text-lg font-serif italic leading-tight ${ach.unlocked ? 'text-white' : 'text-gray-400'}`}>{ach.reward}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Progress Display */}
        <div className="glass p-10 rounded-[3.5rem] border border-white/80 shadow-2xl flex flex-col justify-center items-center text-center space-y-8 relative overflow-hidden">
          <div className="absolute bottom-0 left-0 w-full h-full opacity-[0.02] pointer-events-none" style={{ backgroundImage: `url("https://www.transparenttextures.com/patterns/cubes.png")` }}></div>
          
          <div className="relative group">
            <div className="w-40 h-40 md:w-56 md:h-56 rounded-full border-4 border-pink-50 border-t-pink-500 animate-spin-slow flex items-center justify-center shadow-inner relative z-10">
              <div className="text-6xl md:text-8xl transition-transform group-hover:scale-110 duration-500">🎁</div>
            </div>
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="w-48 h-48 md:w-64 md:h-64 bg-pink-100/20 blur-[60px] rounded-full animate-pulse"></div>
            </div>
          </div>
          
          <div className="space-y-4 relative z-10">
            <h3 className="text-3xl font-serif text-pink-900 italic">The Anniversary Grand Gift</h3>
            <p className="text-gray-500 text-sm md:text-base leading-relaxed px-6 max-w-sm mx-auto italic">
              "Collect 141,124 hearts to reveal a massive surprise on our special day. Your dedication is my greatest gift, Nusba."
            </p>
            
            <div className="pt-6 w-full max-w-xs mx-auto space-y-4">
              <div className="relative h-4 bg-pink-100/50 rounded-full overflow-hidden border border-pink-100 shadow-inner">
                <div 
                  className="h-full bg-gradient-to-r from-pink-400 to-pink-600 transition-all duration-1000 ease-out relative" 
                  style={{ width: `${Math.min(100, (score / 141124) * 100)}%` }}
                >
                  <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
                </div>
              </div>
              <div className="flex justify-between items-center px-1">
                <p className="text-[10px] font-black text-pink-500 uppercase tracking-widest">
                  {score.toLocaleString()} / 141,124
                </p>
                <p className="text-[11px] font-black text-pink-400 italic">
                  {((score / 141124) * 100).toFixed(4)}%
                </p>
              </div>
            </div>
          </div>

          <div className="pt-4 opacity-40">
            <p className="text-[9px] font-bold uppercase tracking-[0.6em] text-pink-300">Persistence Is Romance</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeartGame;
