import React, { useState } from 'react';
import { Search, Sparkles, Plus, Menu, ChevronDown, Bell } from 'lucide-react';

export default function Navbar({ onMenuClick }) {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <header className="sticky top-0 z-30 flex h-16 w-full items-center justify-between border-b border-slate-200/80 bg-white px-4 md:px-8 shadow-sm">
      {/* Left Area: Search Input */}
      <div className="flex flex-1 max-w-md items-center">
        <div className="relative w-full">
          <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
            <Search className="h-4 w-4 text-slate-400" />
          </div>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Find influencers to collaborate with"
            className="w-full rounded-full border border-slate-200 bg-[#f8fafc] py-2 pl-10 pr-4 text-sm text-slate-900 placeholder-slate-400 outline-none transition-all duration-200 focus:border-brand-blue focus:bg-white focus:ring-2 focus:ring-brand-blue/15"
          />
        </div>
      </div>

      {/* Right Area: Buttons & User Profile */}
      <div className="flex items-center gap-2.5 md:gap-4 ml-4">
        {/* Upgrade Button */}
        <button className="flex items-center gap-1.5 rounded-figma-md border border-gold-border bg-gold-bg px-3 py-1.5 md:px-4 md:py-2 text-xs md:text-sm font-semibold text-gold-text shadow-sm hover:bg-[#fff9e0] hover:shadow transition-all duration-200 active:scale-95">
          <Sparkles className="h-3.5 w-3.5 fill-gold-text" />
          <span>Upgrade</span>
        </button>

        {/* Create Campaign Button */}
        <button className="flex items-center gap-1.5 rounded-figma-md bg-brand-blue px-3 py-1.5 md:px-4 md:py-2 text-xs md:text-sm font-semibold text-white shadow-md shadow-brand-blue/15 hover:bg-brand-blue-hover hover:shadow-lg hover:shadow-brand-blue/20 transition-all duration-200 active:scale-95">
          <Plus className="h-4 w-4" />
          <span>Create Campaign</span>
        </button>

        {/* Notifications Icon (Subtle addition for premium feel) */}
        <button className="hidden md:flex h-9 w-9 items-center justify-center rounded-full text-slate-400 hover:bg-slate-50 hover:text-slate-600 transition-colors">
          <Bell className="h-5 w-5" />
        </button>

        {/* User Options Drawer Trigger */}
        <div className="flex items-center gap-2 pl-1 md:pl-2 border-l border-slate-100">
          <button 
            onClick={onMenuClick}
            className="flex items-center gap-1.5 rounded-full p-1 hover:bg-slate-50 transition-colors"
          >
            {/* Avatar Circle */}
            <div className="relative flex h-8 w-8 items-center justify-center rounded-full bg-brand-blue font-semibold text-white text-xs shadow shadow-brand-blue/20">
              AP
              <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border-2 border-white bg-accent-green" />
            </div>
            
            {/* Hamburger / Menu toggle icon */}
            <Menu className="h-5 w-5 text-slate-500 hover:text-slate-900 transition-colors ml-1" />
          </button>
        </div>
      </div>
    </header>
  );
}
