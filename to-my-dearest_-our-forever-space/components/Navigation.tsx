
import React from 'react';
import { View } from '../types';

interface NavigationProps {
  currentView: View;
  setView: (view: View) => void;
}

const Navigation: React.FC<NavigationProps> = ({ currentView, setView }) => {
  const tabs: { id: View; label: string; icon: string }[] = [
    { id: 'home', label: 'Love', icon: '💌' },
    { id: 'calendar', label: 'Memories', icon: '📅' },
    { id: 'read', label: 'Read', icon: '📖' },
    { id: 'goals', label: 'Dreams', icon: '✨' },
    { id: 'game', label: 'Play', icon: '🎮' }
  ];

  return (
    <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[96%] max-w-lg bg-white/80 backdrop-blur-3xl rounded-[2.5rem] p-2 shadow-[0_25px_60px_-15px_rgba(236,72,153,0.3)] border border-white/60 flex justify-between items-center z-[100] ring-1 ring-pink-100/50">
      {tabs.map(tab => (
        <button
          key={tab.id}
          onClick={() => {
            setView(tab.id);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className={`flex-1 flex flex-col items-center py-4 px-1 rounded-[2rem] transition-all duration-500 relative group
            ${currentView === tab.id ? 'bg-pink-500 text-white shadow-lg shadow-pink-200 scale-105' : 'text-pink-300 hover:text-pink-500 hover:bg-pink-50/50'}
          `}
        >
          <span className="text-xl mb-1.5 transition-transform group-active:scale-125">{tab.icon}</span>
          <span className="text-[7px] font-bold uppercase tracking-[0.2em]">{tab.label}</span>
          {currentView === tab.id && (
            <div className="absolute -bottom-1 w-1.5 h-1.5 bg-white rounded-full shadow-sm animate-pulse"></div>
          )}
        </button>
      ))}
    </nav>
  );
};

export default Navigation;
