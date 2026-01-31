
import React, { useEffect, useState } from 'react';
import { neonStore } from '../store';
import { GameSession, Transaction } from '../types';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { getGeminiStrategy } from '../services/gemini';

const Dashboard: React.FC = () => {
  const [sessions, setSessions] = useState<GameSession[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [strategy, setStrategy] = useState<string>("");
  const [loadingAI, setLoadingAI] = useState(false);
  const user = neonStore.getUser();

  useEffect(() => {
    setSessions(neonStore.getSessions());
    setTransactions(neonStore.getTransactions());
  }, []);

  const chartData = sessions.slice(0, 10).map((s, i) => ({
    name: `Game ${i + 1}`,
    win: s.win_amount,
    bet: s.bet_amount
  })).reverse();

  const handleGetStrategy = async () => {
    setLoadingAI(true);
    const text = await getGeminiStrategy("General Hub", user.balance);
    setStrategy(text || "Try a small Keno bet!");
    setLoadingAI(false);
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-xl">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-blue-500/10 text-blue-400 flex items-center justify-center rounded-lg">
              <i className="fas fa-coins"></i>
            </div>
            <h3 className="text-slate-400 font-semibold">Total Deposits</h3>
          </div>
          <p className="text-2xl font-bold">{user.total_deposited.toLocaleString()} ETB</p>
          <div className="mt-4 flex items-center text-xs text-blue-400 bg-blue-400/5 px-2 py-1 rounded w-fit">
            <i className="fas fa-arrow-up mr-1"></i> Verified on Neon DB
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-xl">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-emerald-500/10 text-emerald-400 flex items-center justify-center rounded-lg">
              <i className="fas fa-trophy"></i>
            </div>
            <h3 className="text-slate-400 font-semibold">Total Winnings</h3>
          </div>
          <p className="text-2xl font-bold text-emerald-400">{user.total_won.toLocaleString()} ETB</p>
          <p className="text-xs text-slate-500 mt-2">Across {sessions.length} sessions</p>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-xl">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-amber-500/10 text-amber-400 flex items-center justify-center rounded-lg">
              <i className="fas fa-dice"></i>
            </div>
            <h3 className="text-slate-400 font-semibold">Total Wagers</h3>
          </div>
          <p className="text-2xl font-bold text-amber-400">{user.total_bet.toLocaleString()} ETB</p>
          <p className="text-xs text-slate-500 mt-2">Win/Loss Ratio: {user.total_won > 0 ? (user.total_won / user.total_bet).toFixed(2) : 0}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-xl">
          <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
            <i className="fas fa-chart-line text-emerald-400"></i> Performance History
          </h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorWin" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="name" stroke="#64748b" fontSize={12} />
                <YAxis stroke="#64748b" fontSize={12} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', borderRadius: '12px', border: 'none' }}
                  itemStyle={{ color: '#f8fafc' }}
                />
                <Area type="monotone" dataKey="win" stroke="#10b981" fillOpacity={1} fill="url(#colorWin)" />
                <Area type="monotone" dataKey="bet" stroke="#f43f5e" fillOpacity={0} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-xl">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-bold flex items-center gap-2">
              <i className="fas fa-robot text-purple-400"></i> Gemini AI Strategist
            </h3>
            <button 
              onClick={handleGetStrategy}
              disabled={loadingAI}
              className="px-4 py-2 bg-purple-500 hover:bg-purple-600 disabled:bg-purple-800 text-white rounded-xl text-sm font-bold transition-all shadow-lg shadow-purple-500/20"
            >
              {loadingAI ? 'Calculating...' : 'Get Insight'}
            </button>
          </div>
          <div className="bg-slate-800/50 p-6 rounded-xl border border-slate-700 min-h-[160px] flex items-center justify-center">
            {strategy ? (
              <p className="text-slate-300 italic leading-relaxed whitespace-pre-line text-sm md:text-base">
                {strategy}
              </p>
            ) : (
              <div className="text-center">
                <p className="text-slate-500 text-sm">Tap the button for an AI-powered gaming strategy based on your recent activity.</p>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-2xl shadow-xl overflow-hidden">
        <div className="p-6 border-b border-slate-800 flex justify-between items-center">
          <h3 className="text-lg font-bold">Recent Ledger</h3>
          <button className="text-emerald-400 text-sm hover:underline">View All Records</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-800/30 text-slate-400 text-xs uppercase tracking-wider">
              <tr>
                <th className="px-6 py-4">Transaction ID</th>
                <th className="px-6 py-4">Type</th>
                <th className="px-6 py-4">Amount</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Timestamp</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {transactions.slice(0, 5).map((tx) => (
                <tr key={tx.id} className="hover:bg-slate-800/20 transition-colors">
                  <td className="px-6 py-4 font-mono text-xs text-slate-500">{tx.id}</td>
                  <td className="px-6 py-4">
                    <span className={`flex items-center gap-2 font-semibold ${tx.amount > 0 ? 'text-emerald-400' : 'text-slate-300'}`}>
                      {tx.type === 'win' ? '🏆 Winning' : tx.type === 'bet' ? '🎲 Bet' : tx.type === 'deposit' ? '📥 Deposit' : '📤 Withdrawal'}
                    </span>
                  </td>
                  <td className={`px-6 py-4 font-bold ${tx.amount > 0 ? 'text-emerald-400' : 'text-slate-300'}`}>
                    {tx.amount > 0 ? '+' : ''}{tx.amount.toLocaleString()} ETB
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase ${
                      tx.status === 'completed' ? 'bg-emerald-500/20 text-emerald-400' : 
                      tx.status === 'pending' ? 'bg-amber-500/20 text-amber-400' : 'bg-red-500/20 text-red-400'
                    }`}>
                      {tx.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-xs text-slate-500">
                    {new Date(tx.created_at).toLocaleString()}
                  </td>
                </tr>
              ))}
              {transactions.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-6 py-10 text-center text-slate-500">No transactions recorded yet.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
