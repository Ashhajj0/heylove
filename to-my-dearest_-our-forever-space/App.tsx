
import React, { useState } from 'react';
import Background from './components/Background';
import Navigation from './components/Navigation';
import DailyNote from './components/DailyNote';
import MemoryCalendar from './components/MemoryCalendar';
import HeartGame from './components/HeartGame';
import Stats from './components/Stats';
import BucketList from './components/BucketList';
import MusicWidget from './components/MusicWidget';
import LoveJar from './components/LoveJar';
import LoveLetter from './components/LoveLetter';
import { View } from './types';

const App: React.FC = () => {
  const [currentView, setView] = useState<View>('home');

  const renderView = () => {
    switch (currentView) {
      case 'home':
        return (
          <div className="flex flex-col gap-16 md:gap-32 pb-12 transition-all duration-1000">
            {/* Header Section */}
            <header className="text-center pt-16 md:pt-24 space-y-6 md:space-y-10 px-4">
              <div className="inline-block px-4 md:px-8 py-2 rounded-full bg-pink-100/50 border border-pink-200/30 backdrop-blur-xl shadow-lg shadow-pink-100/10">
                <span className="text-[9px] md:text-[11px] font-bold uppercase tracking-[0.4em] md:tracking-[0.6em] text-pink-500 whitespace-nowrap">Exclusively For Nusba Ahmed</span>
              </div>
              
              <div className="space-y-4">
                <h1 className="text-5xl md:text-9xl font-serif text-pink-900 italic tracking-tighter leading-tight">
                  Our Forever Space
                </h1>
                <div className="flex justify-center">
                  <div className="w-24 md:w-48 h-[1px] bg-gradient-to-r from-transparent via-pink-400 to-transparent rounded-full shadow-sm"></div>
                </div>
              </div>
              
              <div className="max-w-4xl mx-auto space-y-6 px-2">
                <p className="text-pink-800/80 font-medium text-xl md:text-3xl leading-snug italic font-serif">
                  Welcome, Nusba — this is where every second we spend together is archived in gold.
                </p>
                <div className="space-y-4 max-w-2xl mx-auto">
                  <p className="text-gray-500 text-xs md:text-base leading-relaxed font-light opacity-90 px-4">
                    A private digital sanctuary crafted to celebrate the magic of us since our journey began.
                  </p>
                  <div className="flex items-center justify-center gap-2 md:gap-3">
                    <span className="w-1 h-1 md:w-1.5 md:h-1.5 rounded-full bg-pink-300"></span>
                    <p className="text-pink-400 text-[8px] md:text-[10px] font-bold uppercase tracking-[0.3em] md:tracking-[0.5em]">Crafted with love since 14.11.24</p>
                    <span className="w-1 h-1 md:w-1.5 md:h-1.5 rounded-full bg-pink-300"></span>
                  </div>
                </div>
              </div>
            </header>

            {/* Core Dashboard Section */}
            <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-16 items-start px-4 md:px-6">
              {/* Left Column - Dynamic Stats & Music */}
              <div className="lg:col-span-5 space-y-8 md:space-y-12 md:sticky md:top-12">
                <Stats />
                <MusicWidget />
                
                <div className="glass p-8 md:p-12 rounded-[2.5rem] md:rounded-[3.5rem] border border-white/70 shadow-2xl group relative overflow-hidden transition-all">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-pink-100/20 blur-[100px] rounded-full -mr-32 -mt-32 pointer-events-none"></div>
                  <div className="flex items-center gap-4 mb-6 md:mb-10">
                    <div className="w-12 h-12 md:w-16 md:h-16 rounded-2xl bg-pink-50 flex items-center justify-center text-2xl md:text-4xl shadow-sm">💭</div>
                    <div>
                      <h3 className="text-xl md:text-2xl font-serif text-pink-900 italic">Today's Pulse</h3>
                      <p className="text-[9px] font-bold text-pink-300 uppercase tracking-widest">Our Shared Vibe</p>
                    </div>
                  </div>
                  <p className="text-gray-700 leading-relaxed italic text-lg md:text-2xl font-light tracking-wide">
                    "Meeting you was like finding a part of myself I never knew was missing."
                  </p>
                  <div className="mt-8 md:mt-14 pt-6 md:pt-10 border-t border-pink-100/50 flex flex-col sm:flex-row items-center justify-between gap-6">
                    <div className="flex flex-col text-center sm:text-left">
                      <span className="text-[9px] font-bold text-pink-400 uppercase tracking-[0.4em]">Forever Yours</span>
                      <span className="text-[10px] text-gray-400">Archived Moments</span>
                    </div>
                    <div className="flex -space-x-4 md:-space-x-5">
                      {[
                        { char: '❤️', animation: 'animate-pulse-fast' },
                        { char: '🧸', animation: 'animate-pulse-slow' },
                        { char: '💍', animation: 'animate-pulse-soft' },
                        { char: '✨', animation: 'animate-pulse-bounce' },
                        { char: '🎀', animation: 'animate-pulse-delayed' }
                      ].map((icon, idx) => (
                        <div 
                          key={idx} 
                          style={{ zIndex: 10 - idx }}
                          className={`w-10 h-10 md:w-14 md:h-14 rounded-full border-2 md:border-4 border-white bg-pink-50 shadow-lg flex items-center justify-center transition-transform ${icon.animation}`}
                        >
                          <span className="text-lg md:text-2xl">{icon.char}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Right Column - The Interactive Love Jar Section */}
              <div className="lg:col-span-7 h-full">
                 <LoveJar />
              </div>
            </section>

            {/* Bottom Section - The Daily Love Letter */}
            <section className="pt-16 md:pt-32 pb-16 md:pb-32 border-t border-pink-100/30 px-4 md:px-6">
               <div className="text-center mb-16 md:mb-24 space-y-4 md:space-y-6">
                 <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/60 border border-pink-100 backdrop-blur-md shadow-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-pink-400 animate-pulse"></span>
                    <span className="text-[9px] md:text-[11px] font-bold uppercase tracking-[0.4em] text-pink-500">Mental Boost Station</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-pink-400 animate-pulse"></span>
                 </div>
                 <h2 className="text-4xl md:text-8xl font-serif text-pink-900 italic tracking-tighter">Heart to Heart</h2>
                 <p className="text-gray-400 text-sm md:text-xl max-w-2xl mx-auto font-medium leading-relaxed opacity-80 italic px-4">
                   A fresh piece of my soul, generated daily just for you, to remind you that you are my one and only.
                 </p>
               </div>
               <DailyNote />
            </section>

            {/* Final Reminder Section */}
            <section className="pb-32 md:pb-48 px-4 md:px-6">
               <div className="max-w-4xl mx-auto glass p-10 md:p-24 rounded-[3rem] md:rounded-[4rem] text-center space-y-8 border border-white shadow-3xl relative overflow-hidden">
                 <div className="relative z-10 space-y-6 md:space-y-8">
                    <h2 className="text-2xl md:text-6xl font-serif text-pink-900 italic tracking-tight leading-tight px-2">
                      Please open this everyday... <br className="hidden md:block" /> don't forget this easily?
                    </h2>
                    
                    <div className="pt-2">
                      <a 
                        href="https://drive.google.com/file/d/1PZptDTFilXxOkVcwiDLu9kclv45cX0bo/view?usp=drive_link" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="inline-block bg-pink-500 text-white font-bold py-4 px-10 md:py-6 md:px-16 rounded-full hover:bg-pink-600 transition-all shadow-xl text-lg md:text-xl tracking-wide group"
                      >
                        <span className="mr-2">Click here</span>
                        <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
                      </a>
                    </div>
                 </div>
               </div>
            </section>
          </div>
        );
      case 'calendar':
        return (
          <div className="transition-all duration-700 py-16 md:py-32 px-4 flex flex-col items-center">
            <div className="mb-12 md:mb-20 text-center space-y-4 md:space-y-6">
              <h2 className="text-5xl md:text-8xl font-serif italic text-pink-900 mb-2 tracking-tighter">Our Journey</h2>
              <div className="w-20 md:w-32 h-[1px] bg-pink-500 mx-auto rounded-full"></div>
              <p className="text-pink-400 text-[10px] md:text-sm font-bold uppercase tracking-[0.4em] md:tracking-[0.6em] mt-4 md:mt-8 text-center px-4">Exploring every memory, one day at a time.</p>
            </div>
            
            <MemoryCalendar />
          </div>
        );
      case 'read':
        return (
          <div className="transition-all duration-700 py-20 md:py-32">
            <LoveLetter />
          </div>
        );
      case 'goals':
        return (
          <div className="transition-all duration-700 py-20 md:py-32 px-4">
            <div className="mb-12 md:mb-24 text-center space-y-4 md:space-y-6">
              <h2 className="text-5xl md:text-8xl font-serif italic text-pink-900 mb-2 tracking-tighter">Our Dreams</h2>
              <div className="w-20 md:w-32 h-[1px] bg-pink-500 mx-auto rounded-full"></div>
              <p className="text-pink-400 text-[10px] md:text-sm font-bold uppercase tracking-[0.4em] mt-4">Writing our tomorrow, together</p>
            </div>
            <BucketList />
          </div>
        );
      case 'game':
        return (
          <div className="transition-all duration-700 py-20 md:py-32 px-4">
            <div className="mb-12 md:mb-24 text-center space-y-4 md:space-y-6">
              <h2 className="text-5xl md:text-8xl font-serif italic text-pink-900 mb-2 tracking-tighter">Play Time</h2>
              <div className="w-20 md:w-32 h-[1px] bg-pink-500 mx-auto rounded-full"></div>
              <p className="text-pink-400 text-[10px] md:text-sm font-bold uppercase tracking-[0.4em] mt-4">Sharing a laugh in our world</p>
            </div>
            <HeartGame />
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen pb-32 md:pb-48 px-2 md:px-4 max-w-[1500px] mx-auto overflow-x-hidden selection:bg-pink-100 selection:text-pink-600">
      <Background />
      <main className="relative z-10">{renderView()}</main>
      <Navigation currentView={currentView} setView={setView} />
      
      {/* Dynamic Status Bar - Hidden on small screens */}
      <div className="fixed top-8 left-8 hidden lg:flex items-center gap-4 group cursor-default z-50">
        <div className="w-2.5 h-2.5 rounded-full bg-pink-400 animate-pulse"></div>
        <div className="flex flex-col">
          <span className="text-[9px] font-bold text-gray-500 uppercase tracking-widest">Digital Heartbeat Active</span>
        </div>
      </div>

      {/* Signature - Hidden on small screens */}
      <footer className="fixed top-8 right-8 hidden lg:flex flex-col items-end gap-1 z-50">
        <span className="text-[9px] text-pink-300 font-bold uppercase tracking-widest opacity-60">
          Forever Yours Since 14.11.24
        </span>
      </footer>
    </div>
  );
};

export default App;
