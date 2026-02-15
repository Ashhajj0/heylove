
import React from 'react';

const Background: React.FC = () => {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-[#fff5f6]">
      {/* Decorative Gradients */}
      <div className="absolute top-[-20%] right-[-10%] w-[70vw] h-[70vw] bg-pink-100/40 rounded-full blur-[120px] animate-pulse"></div>
      <div className="absolute bottom-[-10%] left-[-10%] w-[60vw] h-[60vw] bg-rose-50/60 rounded-full blur-[100px]"></div>
      
      {/* Texture */}
      <div className="absolute inset-0 opacity-[0.05]" style={{ backgroundImage: `url("https://www.transparenttextures.com/patterns/cubes.png")` }}></div>

      {/* Floating Sparkles & Hearts */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="absolute animate-float opacity-30 text-pink-300"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDuration: `${5 + Math.random() * 7}s`,
              animationDelay: `${Math.random() * 3}s`,
              fontSize: `${8 + Math.random() * 20}px`
            }}
          >
            {i % 2 === 0 ? '✦' : '❤'}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Background;
