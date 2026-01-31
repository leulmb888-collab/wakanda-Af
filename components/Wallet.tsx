
import React, { useState } from 'react';
import { neonStore } from '../store';
import { Status } from '../types';

const Wallet: React.FC = () => {
  const [amount, setAmount] = useState(100);
  const [method, setMethod] = useState('TELEBIRR');
  const [message, setMessage] = useState<string | null>(null);

  const handleDeposit = () => {
    if (amount <= 0) return;
    neonStore.deposit(amount, method);
    setMessage(`Successfully initiated ${amount} ETB deposit via ${method}. Please upload your screenshot below.`);
    setTimeout(() => setMessage(null), 5000);
  };

  const methods = [
    { id: 'TELEBIRR', name: 'Telebirr', icon: '📱', color: 'bg-blue-500' },
    { id: 'CBE_BIRR', name: 'CBE Birr', icon: '🏦', color: 'bg-purple-600' },
    { id: 'M_PESA', name: 'M-Pesa', icon: '💸', color: 'bg-emerald-600' },
    { id: 'KACHA', name: 'Kacha', icon: '💳', color: 'bg-amber-600' },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div className="bg-slate-900 border border-slate-800 p-8 rounded-3xl shadow-xl">
        <h2 className="text-2xl font-black mb-8">Refill Funds</h2>
        
        <div className="space-y-8">
          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase mb-4 tracking-widest">Choose Gateway</label>
            <div className="grid grid-cols-2 gap-3">
              {methods.map((m) => (
                <button
                  key={m.id}
                  onClick={() => setMethod(m.id)}
                  className={`flex items-center gap-3 p-4 rounded-2xl border transition-all ${
                    method === m.id ? 'bg-emerald-500/10 border-emerald-500/50 ring-2 ring-emerald-500/20' : 'bg-slate-800 border-slate-700 hover:bg-slate-700'
                  }`}
                >
                  <span className="text-2xl">{m.icon}</span>
                  <span className={`font-bold ${method === m.id ? 'text-emerald-400' : 'text-slate-300'}`}>{m.name}</span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase mb-4 tracking-widest">Amount to Deposit</label>
            <div className="bg-slate-950 border border-slate-800 rounded-2xl p-6 flex justify-between items-center group focus-within:border-emerald-500/50 transition-all">
              <input 
                type="number" 
                value={amount}
                onChange={(e) => setAmount(Number(e.target.value))}
                className="bg-transparent text-emerald-400 font-black text-3xl w-full focus:outline-none"
              />
              <span className="text-slate-600 font-bold ml-4">ETB</span>
            </div>
            <div className="flex gap-2 mt-4">
              {[100, 500, 1000, 5000].map(v => (
                <button key={v} onClick={() => setAmount(v)} className="bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white px-3 py-1 rounded-lg text-xs font-bold transition-all border border-slate-700">+{v}</button>
              ))}
            </div>
          </div>

          <div className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700 space-y-4">
            <h4 className="text-sm font-bold text-slate-300">Quick Instructions:</h4>
            <ol className="text-xs text-slate-400 space-y-2 list-decimal list-inside">
              <li>Open your {method} App or dial USSD code.</li>
              <li>Send {amount} ETB to Merchant No: <span className="text-emerald-400 font-mono">123456</span></li>
              <li>Use Reference: <span className="text-amber-400 font-mono">PLAY-777</span></li>
              <li>Upload screenshot after clicking deposit.</li>
            </ol>
          </div>

          {message && (
            <div className="bg-emerald-500/10 border border-emerald-500/50 p-4 rounded-xl text-emerald-400 text-sm font-medium animate-pulse">
              <i className="fas fa-check-circle mr-2"></i> {message}
            </div>
          )}

          <button 
            onClick={handleDeposit}
            className="w-full bg-emerald-500 hover:bg-emerald-600 text-slate-950 py-5 rounded-2xl font-black text-xl transition-all shadow-xl shadow-emerald-500/20"
          >
            DEPOSIT NOW
          </button>
        </div>
      </div>

      <div className="bg-slate-900 border border-slate-800 p-8 rounded-3xl shadow-xl">
        <h2 className="text-2xl font-black mb-8">Withdrawal Hub</h2>
        <div className="bg-slate-800/30 border border-slate-700 p-10 rounded-2xl flex flex-col items-center justify-center text-center">
          <div className="w-20 h-20 bg-slate-700 rounded-full flex items-center justify-center mb-6 text-3xl text-slate-500">
            <i className="fas fa-lock"></i>
          </div>
          <h3 className="text-xl font-bold mb-2">Security Verification Required</h3>
          <p className="text-slate-500 text-sm max-w-xs leading-relaxed">To withdraw funds, please complete the KYC verification in your profile settings. This ensures the safety of your Neon DB assets.</p>
          <button className="mt-8 px-8 py-3 bg-slate-700 hover:bg-slate-600 rounded-xl font-bold transition-all">Verify Identity</button>
        </div>

        <div className="mt-8 space-y-4">
          <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest">Active Requests</h4>
          <div className="bg-slate-800/50 border border-slate-700 p-4 rounded-xl flex justify-between items-center">
             <div>
               <p className="text-sm font-bold">2,500 ETB</p>
               <p className="text-[10px] text-slate-500 uppercase tracking-tighter">Via Telebirr • 2 hours ago</p>
             </div>
             <span className="bg-amber-500/20 text-amber-400 text-[10px] font-black px-2 py-1 rounded uppercase">Processing</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Wallet;
