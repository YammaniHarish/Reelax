import React from 'react';
import { 
  X, 
  LayoutDashboard, 
  Megaphone, 
  Users, 
  CreditCard, 
  BarChart3, 
  Settings, 
  HelpCircle,
  LogOut
} from 'lucide-react';

export default function Sidebar({ isOpen, onClose, activeTab = 'billing' }) {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'campaigns', label: 'Campaigns', icon: Megaphone },
    { id: 'influencers', label: 'Influencers', icon: Users },
    { id: 'billing', label: 'Billing & Plans', icon: CreditCard },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <>
      {/* Overlay Backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-sm transition-opacity duration-300"
          onClick={onClose}
        />
      )}

      {/* Sidebar Drawer */}
      <div 
        className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col bg-white border-r border-slate-200/80 shadow-2xl transition-transform duration-300 ease-in-out md:shadow-lg ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="flex h-16 items-center justify-between px-6 border-b border-slate-100">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-figma-md bg-brand-blue text-white shadow-md shadow-brand-blue/20">
              <span className="text-xl font-bold font-heading">R</span>
            </div>
            <span className="text-xl font-bold font-heading tracking-tight text-slate-900">
              Reelax
            </span>
          </div>
          <button 
            onClick={onClose}
            className="rounded-figma-md p-1.5 text-slate-400 hover:bg-slate-50 hover:text-slate-600 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 space-y-1.5 px-4 py-6">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = item.id === activeTab;

            return (
              <button
                key={item.id}
                className={`flex w-full items-center gap-3 rounded-figma-md px-4 py-3 text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-brand-blue text-white shadow-md shadow-brand-blue/10 font-semibold scale-[1.01]'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                <Icon className={`h-5 w-5 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                <span>{item.label}</span>
                {isActive && (
                  <span className="ml-auto h-2 w-2 rounded-full bg-white animate-pulse" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Footer Info / Profile */}
        <div className="border-t border-slate-100 p-4 space-y-4">
          <div className="flex items-center gap-3 px-2">
            <div className="h-10 w-10 rounded-full bg-brand-blue-light border border-brand-blue/10 flex items-center justify-center font-semibold text-brand-blue">
              AP
            </div>
            <div className="flex-1 overflow-hidden">
              <h4 className="text-sm font-semibold text-slate-800 truncate">Abhigyan Pandey</h4>
              <p className="text-xs text-slate-400 truncate">abhigyan.pandey@getreelax.com</p>
            </div>
          </div>
          
          <div className="flex gap-2">
            <button className="flex flex-1 items-center justify-center gap-2 rounded-figma-md border border-slate-200 py-2 text-xs font-medium text-slate-600 hover:bg-slate-50 transition-colors">
              <HelpCircle className="h-4 w-4 text-slate-400" />
              <span>Help</span>
            </button>
            <button className="flex items-center justify-center rounded-figma-md border border-rose-100 p-2 text-xs font-medium text-rose-600 hover:bg-rose-50 hover:text-rose-700 transition-colors">
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
