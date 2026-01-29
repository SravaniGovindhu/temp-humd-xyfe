
import React from 'react';
import { ViewType } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  activeView: ViewType;
  setActiveView: (view: ViewType) => void;
  selectedRoom: string;
  setSelectedRoom: (room: string) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, activeView, setActiveView, selectedRoom, setSelectedRoom }) => {
  const rooms = [
    { id: 'living', name: 'Living Room', icon: 'home' },
    { id: 'kitchen', name: 'Kitchen', icon: 'kitchen' },
    { id: 'bedroom', name: 'Master Bedroom', icon: 'bed' },
    { id: 'garage', name: 'Garage', icon: 'garage' }
  ];

  if (activeView === 'login') return <>{children}</>;

  return (
    <div className="flex flex-col min-h-screen bg-background-light dark:bg-background-dark transition-colors duration-300">
      {/* Top Navigation Bar */}
      <header className="flex items-center justify-between border-b border-solid border-slate-200 dark:border-[#233f48] px-6 py-3 bg-white dark:bg-background-dark sticky top-0 z-50">
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-3 text-primary cursor-pointer" onClick={() => setActiveView('dashboard')}>
            <div className="size-8 flex items-center justify-center bg-primary/10 rounded-lg">
              <span className="material-symbols-outlined font-bold">analytics</span>
            </div>
            <h2 className="text-slate-900 dark:text-white text-lg font-bold leading-tight tracking-tight">ClimateHub <span className="text-primary">Pro</span></h2>
          </div>
          <div className="hidden md:flex items-center gap-6">
            <button 
              onClick={() => setActiveView('dashboard')}
              className={`${activeView === 'dashboard' ? 'text-primary' : 'text-slate-400'} text-sm font-semibold hover:text-primary transition-colors`}
            >
              Overview
            </button>
            <button 
              onClick={() => setActiveView('devices')}
              className={`${activeView === 'devices' ? 'text-primary' : 'text-slate-400'} text-sm font-semibold hover:text-primary transition-colors`}
            >
              Devices
            </button>
            <button className="text-slate-400 text-sm font-semibold hover:text-primary transition-colors">Automation</button>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center bg-slate-100 dark:bg-[#233f48] rounded-full px-4 py-1.5 gap-2 border border-slate-200 dark:border-[#325a67]">
            <span className="material-symbols-outlined text-green-500 text-[10px] animate-pulse">circle</span>
            <span className="text-[10px] font-bold uppercase tracking-widest text-green-500">Live Sync</span>
          </div>
          <button className="size-10 flex items-center justify-center rounded-xl bg-slate-100 dark:bg-[#233f48] text-slate-600 dark:text-white hover:bg-primary/20 hover:text-primary transition-all active:scale-95">
            <span className="material-symbols-outlined">notifications</span>
          </button>
          <div 
            onClick={() => setActiveView('login')}
            className="size-10 rounded-full bg-cover bg-center border-2 border-primary/30 cursor-pointer hover:border-primary hover:scale-105 transition-all" 
            style={{backgroundImage: 'url("https://api.dicebear.com/7.x/avataaars/svg?seed=Felix")'}}
          />
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar Navigation */}
        <aside className="w-64 hidden lg:flex flex-col border-r border-slate-200 dark:border-[#233f48] bg-white dark:bg-background-dark p-6 gap-8 custom-scrollbar">
          <div className="flex flex-col gap-2">
            <h3 className="text-slate-400 dark:text-[#92bbc9] text-[10px] font-bold uppercase tracking-[0.2em] px-2 mb-2">Zones</h3>
            {rooms.map(room => (
              <div 
                key={room.id}
                onClick={() => {
                  setSelectedRoom(room.id);
                  if (activeView !== 'dashboard' && activeView !== 'devices') setActiveView('dashboard');
                }}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all cursor-pointer group ${
                  selectedRoom === room.id 
                    ? 'bg-primary text-white shadow-lg shadow-primary/20' 
                    : 'text-slate-500 dark:text-[#92bbc9] hover:bg-slate-50 dark:hover:bg-[#1a2c33] hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <span className={`material-symbols-outlined ${selectedRoom === room.id ? 'text-white' : 'text-slate-400 group-hover:text-primary'} transition-colors`}>{room.icon}</span>
                <p className="text-sm font-bold">{room.name}</p>
              </div>
            ))}
          </div>

          <div className="mt-auto flex flex-col gap-6">
            <div className="bg-slate-50 dark:bg-[#16252a] rounded-2xl p-5 flex flex-col gap-5 border border-slate-200 dark:border-[#325a67]">
               <h3 className="text-slate-400 dark:text-[#92bbc9] text-[10px] font-bold uppercase tracking-widest">Master Control</h3>
              <div className="flex items-center justify-between">
                <div className="flex flex-col">
                  <span className="text-[10px] font-bold text-slate-400">Target Temp</span>
                  <span className="text-sm font-black text-slate-900 dark:text-white">22.5°C</span>
                </div>
                <div className="flex gap-1.5">
                  <button className="size-8 rounded-lg bg-white dark:bg-[#233f48] border border-slate-200 dark:border-[#325a67] flex items-center justify-center hover:bg-primary/10 hover:text-primary text-slate-600 dark:text-white transition-all active:scale-90">
                    <span className="material-symbols-outlined text-sm font-bold">remove</span>
                  </button>
                  <button className="size-8 rounded-lg bg-white dark:bg-[#233f48] border border-slate-200 dark:border-[#325a67] flex items-center justify-center hover:bg-primary/10 hover:text-primary text-slate-600 dark:text-white transition-all active:scale-90">
                    <span className="material-symbols-outlined text-sm font-bold">add</span>
                  </button>
                </div>
              </div>
              <div className="h-px bg-slate-200 dark:bg-[#233f48]" />
              <div className="flex items-center justify-between">
                <div className="flex flex-col">
                  <span className="text-[10px] font-bold text-slate-400">Air Flow</span>
                  <span className="text-sm font-black text-slate-900 dark:text-white">Eco Mode</span>
                </div>
                <span className="material-symbols-outlined text-primary animate-spin" style={{animationDuration: '4s'}}>cyclone</span>
              </div>
            </div>
            
            <button 
              onClick={() => setActiveView('pricing')}
              className="w-full group relative overflow-hidden flex items-center justify-center gap-3 py-3.5 rounded-2xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-black hover:scale-[1.02] transition-all shadow-xl shadow-black/10 dark:shadow-white/5"
            >
              <span className="material-symbols-outlined text-sm">workspace_premium</span>
              Upgrade to Pro
            </button>
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto p-4 md:p-10 bg-background-light dark:bg-[#0d1519] custom-scrollbar">
          {children}
        </main>
      </div>
    </div>
  );
};

export default Layout;
