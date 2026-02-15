
import React, { useState, useEffect } from 'react';
import { generateDailyLoveNote } from '../services/geminiService';

const DailyNote: React.FC = () => {
  const [note, setNote] = useState<string>('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    const fetchNote = async () => {
      const today = new Date().toDateString();
      const saved = localStorage.getItem('daily_note');
      const savedDate = localStorage.getItem('daily_note_date');

      if (saved && savedDate === today) {
        if (isMounted) {
          setNote(saved);
          setLoading(false);
        }
      } else {
        const fallback = "Every time I see you in the hallways, my world stops. You are the brightest star in my sky.";
        
        // Timeout to prevent infinite loading
        const timeoutPromise = new Promise<string>((resolve) => {
          setTimeout(() => resolve(fallback), 6000);
        });

        try {
          const newNote = await Promise.race([generateDailyLoveNote(), timeoutPromise]);
          if (isMounted) {
            setNote(newNote);
            localStorage.setItem('daily_note', newNote);
            localStorage.setItem('daily_note_date', today);
          }
        } catch (error) {
          console.error("Note fetch error:", error);
          if (isMounted) setNote(fallback);
        } finally {
          if (isMounted) setLoading(false);
        }
      }
    };

    fetchNote();
    return () => { isMounted = false; };
  }, []);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center p-20 text-pink-300 space-y-6 glass rounded-[3.5rem] max-w-4xl mx-auto border border-pink-50">
        <div className="w-16 h-16 border-4 border-pink-50 border-t-pink-400 rounded-full animate-spin"></div>
        <div className="text-center space-y-2">
           <p className="text-xs font-bold uppercase tracking-[0.3em] animate-pulse">Writing your soul-note...</p>
           <p className="text-[10px] text-pink-200">Retrieving magic from the stars</p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative group max-w-4xl mx-auto">
      {/* Decorative Stamp */}
      <div className="absolute -top-6 -right-6 w-24 h-24 bg-pink-50 rounded-2xl rotate-12 flex items-center justify-center border-2 border-dashed border-pink-100 z-10 shadow-sm transition-transform group-hover:rotate-6">
        <div className="text-4xl">🕊️</div>
      </div>

      <div className="glass p-12 md:p-16 rounded-[3.5rem] shadow-[0_32px_64px_-12px_rgba(236,72,153,0.1)] border border-white/80 relative overflow-hidden">
        {/* Background Accent */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-pink-50/40 blur-[80px] -z-10 rounded-full"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-rose-50/40 blur-[80px] -z-10 rounded-full"></div>

        <div className="flex flex-col items-center text-center space-y-8">
          <div className="space-y-3">
             <h2 className="text-3xl md:text-4xl font-serif text-pink-900 italic">Dearest,</h2>
             <div className="w-16 h-1 bg-pink-100 mx-auto rounded-full"></div>
          </div>
          
          <div className="relative max-w-2xl">
            <span className="absolute -top-10 -left-8 text-8xl text-pink-100/60 font-serif select-none pointer-events-none italic">“</span>
            <p className="text-xl md:text-2xl text-gray-800 leading-relaxed font-light italic px-4 relative z-10 tracking-wide font-serif">
              {note}
            </p>
            <span className="absolute -bottom-16 -right-8 text-8xl text-pink-100/60 font-serif select-none pointer-events-none rotate-180 italic">“</span>
          </div>

          <div className="pt-10 flex flex-col items-center gap-2">
            <p className="text-pink-400 font-cursive text-3xl">With all my love,</p>
            <span className="text-[10px] font-bold uppercase tracking-[0.5em] text-pink-200 mt-2">Your Forever Person</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DailyNote;
