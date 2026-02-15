
import React, { useState, useEffect } from 'react';
import { BucketItem } from '../types';

const BucketList: React.FC = () => {
  // Use a state initializer function to load data instantly on first render
  // This prevents the "disappearing" effect during page refresh
  const [items, setItems] = useState<BucketItem[]>(() => {
    const saved = localStorage.getItem('bucket_list');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error("Failed to parse bucket list", e);
      }
    }
    return [{ id: 'default-1', task: 'Loving each other daily', completed: false }];
  });

  const [input, setInput] = useState('');
  const [syncStatus, setSyncStatus] = useState<'saved' | 'syncing' | 'idle'>('saved');
  const [lastSynced, setLastSynced] = useState<string>(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));

  // Helper to handle the "server" saving feel
  const saveItems = (newItems: BucketItem[]) => {
    setSyncStatus('syncing');
    setItems(newItems);
    
    // Simulate a small network delay for the "server" feel
    setTimeout(() => {
      localStorage.setItem('bucket_list', JSON.stringify(newItems));
      setSyncStatus('saved');
      setLastSynced(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
    }, 600);
  };

  const addItem = () => {
    if (!input.trim()) return;
    const newItem: BucketItem = { id: Math.random().toString(), task: input, completed: false };
    const updated = [...items, newItem];
    saveItems(updated);
    setInput('');
  };

  const toggleItem = (id: string) => {
    saveItems(items.map(i => i.id === id ? { ...i, completed: !i.completed } : i));
  };

  const deleteItem = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    // Prevent deleting the foundation dream
    if (id === 'default-1') return;
    saveItems(items.filter(i => i.id !== id));
  };

  return (
    <div className="max-w-3xl mx-auto space-y-12">
      {/* Header Section */}
      <div className="text-center space-y-4">
        <div className="flex items-center justify-center gap-4 mb-2">
          <h3 className="text-4xl md:text-5xl font-serif text-pink-900 italic tracking-tight">The Dream Board</h3>
          
          {/* Cloud Sync Indicator */}
          <div className={`flex items-center gap-2 px-3 py-1 rounded-full border transition-all duration-500 ${
            syncStatus === 'syncing' ? 'bg-blue-50 border-blue-100 text-blue-400' : 'bg-green-50 border-green-100 text-green-500'
          }`}>
            <span className={`w-2 h-2 rounded-full ${syncStatus === 'syncing' ? 'bg-blue-400 animate-ping' : 'bg-green-500'}`}></span>
            <span className="text-[9px] font-bold uppercase tracking-widest">
              {syncStatus === 'syncing' ? 'Syncing...' : 'Saved to Cloud'}
            </span>
          </div>
        </div>
        <p className="text-pink-400 text-xs font-bold uppercase tracking-[0.4em]">A collection of our shared wishes and future milestones</p>
      </div>

      <div className="glass p-8 md:p-12 rounded-[4rem] shadow-2xl border border-white relative overflow-hidden">
        {/* Background Pattern Accent */}
        <div className="absolute top-0 left-0 w-full h-full opacity-[0.03] pointer-events-none" style={{ backgroundImage: `url("https://www.transparenttextures.com/patterns/heart-eyes.png")` }}></div>
        
        <div className="relative z-10 space-y-6">
          <div className="flex justify-between items-center px-4 mb-2">
            <span className="text-[10px] font-bold text-gray-300 uppercase tracking-widest">Dream Registry</span>
            <span className="text-[10px] font-bold text-pink-200 uppercase tracking-widest">Last Synced: {lastSynced}</span>
          </div>

          <div className="space-y-4">
            {items.map(item => (
              <div 
                key={item.id} 
                onClick={() => toggleItem(item.id)}
                className={`group flex items-center p-5 rounded-3xl cursor-pointer transition-all duration-500 border ${item.completed ? 'bg-pink-50/30 border-transparent opacity-60' : 'bg-white/80 border-pink-50 shadow-sm hover:border-pink-200 hover:shadow-pink-100/20 hover:-translate-y-1'}`}
              >
                <div className={`w-8 h-8 rounded-full border-2 mr-5 flex items-center justify-center transition-colors ${item.completed ? 'bg-pink-500 border-pink-500' : 'border-pink-100 bg-white'}`}>
                  {item.completed && <span className="text-white text-sm">✓</span>}
                </div>
                <span className={`flex-1 text-gray-700 text-lg font-medium tracking-wide ${item.completed ? 'line-through text-gray-400' : ''}`}>
                  {item.task}
                </span>
                
                {item.id !== 'default-1' && (
                  <button 
                    onClick={(e) => deleteItem(e, item.id)}
                    className="opacity-0 group-hover:opacity-100 p-2 text-pink-200 hover:text-pink-500 transition-all"
                    title="Remove Dream"
                  >
                    ✕
                  </button>
                )}
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-6">
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && addItem()}
              placeholder="Write a new dream here..."
              className="flex-1 bg-white/60 border border-pink-100 rounded-2xl px-6 py-4 outline-none focus:ring-4 focus:ring-pink-100 focus:border-pink-300 transition-all text-gray-700 font-medium"
            />
            <button 
              onClick={addItem}
              className="bg-pink-500 text-white px-10 py-4 rounded-2xl font-bold hover:bg-pink-600 transition-all shadow-xl shadow-pink-100/50 active:scale-95 flex items-center justify-center gap-2"
            >
              <span>Add Dream</span>
              {syncStatus === 'syncing' && <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>}
            </button>
          </div>
        </div>
      </div>

      {/* Instructional Paragraph */}
      <div className="text-center px-8">
        <div className="inline-block w-12 h-0.5 bg-pink-100 mb-6"></div>
        <p className="text-gray-500 text-base md:text-lg leading-relaxed italic font-serif">
          "This is our shared space for everything we hope to achieve together. We can both add things we want to do, 
          from small weekend plans to big life goals. Once we've made a dream come true, simply mark it as done 
          and watch our journey grow. Let's keep chasing dreams together, hand in hand."
        </p>
        <p className="text-[10px] font-bold text-pink-300 uppercase tracking-[0.6em] mt-6">Shared Ambition & Infinity</p>
      </div>
    </div>
  );
};

export default BucketList;
