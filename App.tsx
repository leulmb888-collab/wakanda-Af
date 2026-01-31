
import React, { useState, useEffect } from 'react';
import { neonStore } from './store';
import { GameType } from './types';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import Keno from './components/Games/Keno';
import Mines from './components/Games/Mines';
import Crash from './components/Games/Crash';
import Wallet from './components/Wallet';
import AdminDashboard from './components/AdminDashboard';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'keno' | 'mines' | 'crash' | 'wallet' | 'admin'>('dashboard');
  const [user, setUser] = useState(neonStore.getUser());
  const [balance, setBalance] = useState(user.balance);

  // Sync balance globally
  const refreshUserData = () => {
    const updatedUser = neonStore.getUser();
    setUser({...updatedUser});
    setBalance(updatedUser.balance);
  };

  useEffect(() => {
    const interval = setInterval(refreshUserData, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex min-h-screen bg-slate-950 text-slate-100">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="flex-1 overflow-y-auto p-4 md:p-8">
        <header className="flex justify-between items-center mb-8 bg-slate-900/50 p-6 rounded-2xl border border-slate-800 shadow-xl">
          <div>
            <h1 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">
              {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}
            </h1>
            <p className="text-slate-400 text-sm">Welcome back, {user.username}</p>
          </div>
          
          <div className="flex items-center gap-4 bg-slate-800/80 px-4 py-2 rounded-full border border-slate-700">
            <div className="text-right">
              <p className="text-xs text-slate-400 font-medium">BALANCE</p>
              <p className="font-bold text-emerald-400">
                {balance.toLocaleString()} <span className="text-[10px] text-slate-500">ETB</span>
              </p>
            </div>
            <div className="h-8 w-8 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-400 border border-emerald-500/30">
              <i className="fas fa-wallet"></i>
            </div>
          </div>
        </header>

        <div className="max-w-6xl mx-auto">
          {activeTab === 'dashboard' && <Dashboard />}
          {activeTab === 'keno' && <Keno />}
          {activeTab === 'mines' && <Mines />}
          {activeTab === 'crash' && <Crash />}
          {activeTab === 'wallet' && <Wallet />}
          {activeTab === 'admin' && <AdminDashboard />}
        </div>
      </main>
    </div>
  );
};

export default App;
