
import React from 'react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: any) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  const menuItems = [
    { id: 'dashboard', icon: 'fa-chart-pie', label: 'Dashboard' },
    { id: 'keno', icon: 'fa-th', label: 'Play Keno' },
    { id: 'mines', icon: 'fa-bomb', label: 'Play Mines' },
    { id: 'crash', icon: 'fa-rocket', label: 'Play Crash' },
    { id: 'wallet', icon: 'fa-wallet', label: 'Wallet' },
    { id: 'admin', icon: 'fa-user-shield', label: 'Admin Hub' },
  ];

  return (
    <aside className="w-20 md:w-64 bg-slate-900 border-r border-slate-800 flex flex-col p-4">
      <div className="mb-10 flex items-center justify-center md:justify-start gap-3 px-2">
        <div className="w-10 h-10 bg-emerald-500 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-500/20">
          <i className="fas fa-bolt text-white text-xl"></i>
        </div>
        <span className="hidden md:block font-black text-xl tracking-tighter">NEON<span className="text-emerald-400">GAMING</span></span>
      </div>

      <nav className="flex-1 space-y-2">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-200 group ${
              activeTab === item.id 
                ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 shadow-lg shadow-emerald-500/5' 
                : 'text-slate-400 hover:bg-slate-800 hover:text-slate-100'
            }`}
          >
            <div className={`w-8 flex justify-center text-lg ${activeTab === item.id ? 'text-emerald-400' : 'group-hover:text-slate-100'}`}>
              <i className={`fas ${item.icon}`}></i>
            </div>
            <span className="hidden md:block font-semibold">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="mt-auto md:p-4 p-0">
        <div className="hidden md:block bg-slate-800/50 rounded-2xl p-4 border border-slate-700/50">
          <p className="text-xs text-slate-500 mb-1 uppercase font-bold">Neon System</p>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
            <span className="text-sm font-medium text-slate-300">Connected to AWS-E2</span>
          </div>
        </div>
        <button className="w-full mt-4 flex items-center justify-center md:justify-start gap-4 px-4 py-3 text-red-400 hover:bg-red-500/10 rounded-xl transition-all">
          <i className="fas fa-sign-out-alt"></i>
          <span className="hidden md:block font-semibold">Logout</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
