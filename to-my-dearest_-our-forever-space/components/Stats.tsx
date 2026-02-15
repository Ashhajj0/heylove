
import React, { useState, useEffect } from 'react';

const Stats: React.FC = () => {
  const [days, setDays] = useState(0);

  useEffect(() => {
    const calculateDays = () => {
      const anniversary = new Date('2024-11-14');
      const today = new Date();
      const diffTime = Math.abs(today.getTime() - anniversary.getTime());
      const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
      setDays(diffDays);
    };

    calculateDays();
    // Refresh at midnight
    const now = new Date();
    const night = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 0, 0, 0);
    const msToMidnight = night.getTime() - now.getTime();
    const timer = setTimeout(calculateDays, msToMidnight);
    
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
      <div className="glass p-8 rounded-[2.5rem] text-center transition-transform hover:scale-105 duration-500 group">
        <div className="text-4xl font-serif text-pink-600 mb-2 group-hover:animate-pulse">{days}</div>
        <div className="text-[10px] uppercase tracking-[0.3em] font-bold text-gray-400">Days of Pure Love</div>
      </div>
      <div className="glass p-8 rounded-[2.5rem] text-center transition-transform hover:scale-105 duration-500 group">
        <div className="text-4xl font-serif text-pink-600 mb-2 group-hover:rotate-12 transition-transform">∞</div>
        <div className="text-[10px] uppercase tracking-[0.3em] font-bold text-gray-400">Forever Moments</div>
      </div>
      <div className="glass p-8 rounded-[2.5rem] text-center hidden md:block transition-transform hover:scale-105 duration-500 group">
        <div className="text-4xl font-serif text-pink-600 mb-2 group-hover:scale-110 transition-transform">100%</div>
        <div className="text-[10px] uppercase tracking-[0.3em] font-bold text-gray-400">Divine Connection</div>
      </div>
    </div>
  );
};

export default Stats;
