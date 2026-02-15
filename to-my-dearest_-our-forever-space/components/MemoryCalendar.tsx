
import React, { useState } from 'react';
import { Memory } from '../types';

const MemoryCalendar: React.FC = () => {
  const [memories] = useState<Memory[]>([
    { id: '1', date: '2024-11-13T12:00:00Z', title: 'Birthday Gifts', description: 'She gave me some birthday gifts.', mood: 'Special' },
    { id: '2', date: '2024-11-14T12:00:00Z', title: 'The Confession', description: 'We confessed that we like each other. The start of us.', mood: 'Romantic' },
    { id: '3', date: '2024-11-15T12:00:00Z', title: 'First Phone Call', description: 'Our very first phone call, hearing your voice for hours.', mood: 'Special' },
    { id: '4', date: '2024-12-12T12:00:00Z', title: 'First Flowers', description: 'My first flowers from her.', mood: 'Romantic' },
    { id: '5', date: '2024-12-13T12:00:00Z', title: 'First Cheek Kiss', description: 'My first cheek kiss. Unforgettable.', mood: 'Romantic' },
    { id: '6', date: '2024-12-15T12:00:00Z', title: 'First Date', description: 'Our first date.', mood: 'Romantic' },
    { id: '7', date: '2024-12-19T12:00:00Z', title: 'Jhilmil Balloon', description: 'Got you a jhilmil balloon.', mood: 'Happy' },
    { id: '8', date: '2024-12-28T12:00:00Z', title: 'First Argument', description: 'Our first argument. It made us grow.', mood: 'Special' },
    { id: '9', date: '2025-01-03T12:00:00Z', title: 'Wallpaper Initials', description: 'Adding her initial in my wallpaper.', mood: 'Happy' },
    { id: '10', date: '2025-01-20T12:00:00Z', title: 'She is the One', description: 'She cried for my sickness, she’s the one.', mood: 'Special' },
    { id: '11', date: '2025-01-31T12:00:00Z', title: 'Self-made Necklace', description: 'Got you a self-made necklace.', mood: 'Romantic' },
    { id: '12', title: 'Valentine Gift', date: '2025-02-13T12:00:00Z', description: 'Gave her my first ever meaningful gift of valentine.', mood: 'Romantic' },
    { id: '13', title: 'First Hug', date: '2025-02-16T12:00:00Z', description: 'Our first hug.', mood: 'Romantic' },
    { id: '14', title: 'First Kiss', date: '2025-03-01T12:00:00Z', description: 'Our first kiss.', mood: 'Romantic' },
    { id: '15', title: 'Dancing For You', date: '2025-03-18T12:00:00Z', description: 'Dancing for u hahahah.', mood: 'Funny' },
    { id: '16', title: 'First Eid', date: '2025-03-31T12:00:00Z', description: 'Our first eid.', mood: 'Special' },
    { id: '17', title: 'Aloki Date', date: '2025-04-14T12:00:00Z', description: 'Aloki date.', mood: 'Romantic' },
    { id: '18', title: 'Gift Hunt', date: '2025-06-09T12:00:00Z', description: 'Discovered the whole city to find gifts for you.', mood: 'Special' },
    { id: '19', title: 'Handmade Labubu', date: '2025-07-22T12:00:00Z', description: 'Made a handmade labubu.', mood: 'Happy' },
    { id: '20', title: 'House Visit', date: '2025-07-25T12:00:00Z', description: 'First time visiting your house.', mood: 'Special' },
    { id: '21', title: 'Dip Fry Date', date: '2025-07-29T12:00:00Z', description: 'First dip fry date.', mood: 'Happy' },
    { id: '22', title: 'Khaosan Date', date: '2025-08-07T12:00:00Z', description: 'Khaosan date.', mood: 'Romantic' },
    { id: '23', title: 'Kyoto Date', date: '2025-08-31T12:00:00Z', description: 'Kyoto date.', mood: 'Romantic' },
    { id: '24', title: 'Fuchka Date', date: '2025-09-15T12:00:00Z', description: 'Our first fuchka date.', mood: 'Funny' },
    { id: '25', title: 'Her Birthday', date: '2025-09-17T12:00:00Z', description: 'Her first birthday with me.', mood: 'Special' },
    { id: '26', title: 'Burger Lab Date', date: '2025-09-26T12:00:00Z', description: 'Amazing burger lab date.', mood: 'Happy' },
    { id: '27', title: 'Lego Date', date: '2025-10-16T12:00:00Z', description: 'First lego date in iceland.', mood: 'Special' },
    { id: '28', title: 'Wewee', date: '2025-11-07T12:00:00Z', description: 'Our kid wewee.', mood: 'Happy' },
    { id: '29', title: 'My Birthday', date: '2025-11-11T12:00:00Z', description: 'My first birthday with her.', mood: 'Special' },
    { id: '30', title: 'Anniversary', date: '2025-11-14T12:00:00Z', description: 'Our first anniversary.', mood: 'Romantic' },
    { id: '31', title: 'Forehead Kiss', date: '2025-12-02T12:00:00Z', description: 'Our cute forehead kiss.', mood: 'Romantic' },
    { id: '32', title: 'Outside Uttara', date: '2025-12-04T12:00:00Z', description: 'First date outside uttara.', mood: 'Special' },
    { id: '33', title: 'Sharee Date', date: '2025-12-12T12:00:00Z', description: 'First sharee date.', mood: 'Romantic' },
    { id: '34', title: 'First Vlog', date: '2025-12-15T12:00:00Z', description: 'Our first vlog.', mood: 'Funny' },
    { id: '35', title: 'Koryori Date', date: '2026-01-03T12:00:00Z', description: 'First koryori date.', mood: 'Romantic' },
    { id: '36', title: 'Crosta Date', date: '2026-01-23T12:00:00Z', description: 'Crosta date.', mood: 'Happy' },
    { id: '37', title: 'Rag Day', date: '2026-02-09T12:00:00Z', description: 'Rag day.', mood: 'Special' },
  ]);
  
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedMemory, setSelectedMemory] = useState<Memory | null>(null);

  const daysInMonth = (month: number, year: number) => new Date(year, month + 1, 0).getDate();
  const firstDayOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1).getDay();

  const monthName = currentDate.toLocaleString('default', { month: 'long' });
  const year = currentDate.getFullYear();

  const handlePrevMonth = () => setCurrentDate(new Date(year, currentDate.getMonth() - 1, 1));
  const handleNextMonth = () => setCurrentDate(new Date(year, currentDate.getMonth() + 1, 1));

  const getMemoriesForDay = (day: number) => {
    return memories.filter(m => {
      const d = new Date(m.date);
      return d.getUTCDate() === day && d.getUTCMonth() === currentDate.getMonth() && d.getUTCFullYear() === year;
    });
  };

  return (
    <div className="space-y-12 w-full max-w-5xl mx-auto pb-24">
      <div className="bg-white/95 backdrop-blur-xl rounded-[2.5rem] md:rounded-[4rem] p-4 md:p-12 shadow-2xl border border-pink-50 w-full overflow-hidden">
        <div className="flex flex-col md:flex-row items-center justify-between mb-8 md:mb-16 gap-6">
          <div className="space-y-1 text-center md:text-left">
            <h2 className="text-2xl md:text-5xl font-serif italic text-pink-900">Archive</h2>
            <p className="text-[10px] md:text-xs font-bold text-pink-300 uppercase tracking-widest">Every date tells a story</p>
          </div>
          <div className="flex items-center space-x-4 md:space-x-8">
            <button onClick={handlePrevMonth} className="w-10 h-10 md:w-14 md:h-14 flex items-center justify-center bg-pink-50 text-pink-500 rounded-full shadow-sm hover:bg-pink-100 transition-all active:scale-95">←</button>
            <span className="font-serif italic text-pink-700 text-lg md:text-4xl min-w-[140px] md:min-w-[240px] text-center">{monthName} {year}</span>
            <button onClick={handleNextMonth} className="w-10 h-10 md:w-14 md:h-14 flex items-center justify-center bg-pink-50 text-pink-500 rounded-full shadow-sm hover:bg-pink-100 transition-all active:scale-95">→</button>
          </div>
        </div>

        <div className="grid grid-cols-7 gap-1 md:gap-4 mb-4 md:mb-8 text-center text-[9px] md:text-sm font-bold text-pink-300 uppercase tracking-tighter">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => <div key={d}>{d}</div>)}
        </div>

        <div className="grid grid-cols-7 gap-1 md:gap-4">
          {[...Array(firstDayOfMonth)].map((_, i) => <div key={`empty-${i}`} />)}
          {[...Array(daysInMonth(currentDate.getMonth(), year))].map((_, i) => {
            const day = i + 1;
            const dayMemories = getMemoriesForDay(day);
            const hasMemory = dayMemories.length > 0;
            return (
              <div
                key={day}
                onClick={() => hasMemory && setSelectedMemory(dayMemories[0])}
                className={`h-24 md:h-40 p-1 md:p-4 rounded-xl md:rounded-3xl border transition-all relative flex flex-col items-start overflow-hidden group
                  ${hasMemory ? 'bg-pink-50/70 border-pink-200 cursor-pointer shadow-sm hover:shadow-md hover:-translate-y-0.5' : 'bg-white border-gray-50/50'}
                `}
              >
                <span className={`text-xs md:text-2xl font-serif italic ${hasMemory ? 'text-pink-600' : 'text-gray-200'}`}>{day}</span>
                {dayMemories.length > 0 && (
                  <div className="w-full mt-1 md:mt-2 space-y-1">
                    {dayMemories.map(m => (
                      <div key={m.id} className="w-full truncate text-[7px] md:text-[10px] bg-white/90 py-0.5 md:py-1 px-1 md:px-2 rounded-md text-pink-700 font-bold border border-pink-100/50 shadow-sm leading-tight">
                        ❤ {m.title}
                      </div>
                    ))}
                  </div>
                )}
                {hasMemory && (
                  <div className="absolute bottom-1 right-1 w-1 h-1 md:w-2 md:h-2 bg-pink-400 rounded-full animate-pulse md:hidden"></div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div className="text-center px-6 pt-8 space-y-8 animate-in fade-in duration-1000">
        <div className="inline-block w-16 h-1 bg-gradient-to-r from-transparent via-pink-200 to-transparent rounded-full"></div>
        <div className="space-y-4">
           <h3 className="text-2xl md:text-3xl font-serif text-pink-900 italic">About the Calendar</h3>
           <p className="text-gray-500 text-lg md:text-2xl leading-relaxed italic font-serif max-w-3xl mx-auto">
             "This calendar is our sacred timeline. Every highlighted day is a chapter of us—a laugh shared, 
             a hurdle cleared, or a milestone reached. It's my way of making sure no moment of ours ever 
             fades away. Scroll through the months to revisit our history, and tap on any date to relive 
             the magic we created together."
           </p>
        </div>
        <div className="flex items-center justify-center gap-4 text-pink-300">
          <span className="text-[10px] font-bold uppercase tracking-[0.6em]">Legacy of Us</span>
          <span className="text-xl">❤</span>
          <span className="text-[10px] font-bold uppercase tracking-[0.6em]">Infinite Time</span>
        </div>
      </div>

      {selectedMemory && (
        <div className="fixed inset-0 bg-pink-900/60 backdrop-blur-md z-[200] flex items-center justify-center p-6" onClick={() => setSelectedMemory(null)}>
          <div className="bg-white rounded-[3rem] md:rounded-[4rem] p-10 md:p-16 max-w-2xl w-full shadow-3xl animate-in zoom-in duration-300 relative overflow-hidden" onClick={e => e.stopPropagation()}>
            <div className="absolute top-0 left-0 w-full h-2 bg-pink-500"></div>
            <div className="text-center space-y-8 md:space-y-10">
              <div className="text-5xl md:text-7xl animate-bounce">💖</div>
              <div className="space-y-3">
                <h3 className="text-3xl md:text-5xl font-serif italic text-pink-900 tracking-tight">{selectedMemory.title}</h3>
                <p className="text-[10px] md:text-sm font-bold text-pink-400 uppercase tracking-[0.3em]">
                  {new Date(selectedMemory.date).toLocaleDateString(undefined, { dateStyle: 'full', timeZone: 'UTC' })}
                </p>
              </div>
              <div className="relative">
                <span className="absolute -top-12 -left-6 text-9xl text-pink-50 font-serif opacity-50 select-none">“</span>
                <p className="text-xl md:text-3xl text-gray-700 leading-relaxed font-serif italic px-2 relative z-10">
                  {selectedMemory.description}
                </p>
                <span className="absolute -bottom-20 -right-6 text-9xl text-pink-50 font-serif opacity-50 select-none rotate-180">“</span>
              </div>
              <button
                onClick={() => setSelectedMemory(null)}
                className="mt-6 bg-pink-500 text-white font-bold py-4 md:py-5 px-12 md:px-16 rounded-full shadow-xl shadow-pink-200 active:scale-95 transition-all text-lg"
              >
                Close Moment
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MemoryCalendar;
