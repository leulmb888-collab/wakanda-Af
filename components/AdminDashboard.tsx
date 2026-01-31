
import React from 'react';
import { neonStore } from '../store';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const AdminDashboard: React.FC = () => {
  const transactions = neonStore.getTransactions();
  const sessions = neonStore.getSessions();

  const platformStats = [
    { label: 'GGR (Gross Gaming Revenue)', value: '142,500 ETB', trend: '+12.5%', color: 'text-emerald-400' },
    { label: 'Avg. Bet Size', value: '142 ETB', trend: '-2.1%', color: 'text-amber-400' },
    { label: 'Active Webhooks', value: '4/4', trend: 'Healthy', color: 'text-blue-400' },
    { label: 'Database Load', value: '0.24ms', trend: 'Optimized', color: 'text-purple-400' },
  ];

  return (
    <div className="space-y-8">
      <div className="bg-emerald-500/10 border border-emerald-500/20 p-6 rounded-3xl flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-emerald-500/20 text-emerald-400 flex items-center justify-center rounded-2xl text-2xl">
            <i className="fas fa-server"></i>
          </div>
          <div>
            <h2 className="text-xl font-black">Neon PostgreSQL Cluster</h2>
            <p className="text-slate-400 text-sm">Status: <span className="text-emerald-400 font-bold uppercase text-[10px]">Production</span> • Region: aws-us-east-1</p>
          </div>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-slate-800 hover:bg-slate-700 rounded-xl text-xs font-bold transition-all border border-slate-700">Dump Schema</button>
          <button className="px-4 py-2 bg-emerald-500 text-slate-900 rounded-xl text-xs font-bold transition-all shadow-lg shadow-emerald-500/20">Sync WP Meta</button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {platformStats.map((stat, i) => (
          <div key={i} className="bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-xl">
            <p className="text-xs text-slate-500 font-bold uppercase mb-2 tracking-widest">{stat.label}</p>
            <div className="flex items-baseline justify-between">
              <span className={`text-xl font-black ${stat.color}`}>{stat.value}</span>
              <span className="text-[10px] text-slate-400 font-bold">{stat.trend}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-3xl shadow-xl overflow-hidden">
        <div className="p-6 border-b border-slate-800 flex justify-between items-center">
          <h3 className="text-lg font-bold flex items-center gap-2">
            <i className="fas fa-money-bill-transfer text-amber-400"></i> Manual Deposit Review
          </h3>
          <span className="bg-amber-500/20 text-amber-400 text-[10px] font-black px-3 py-1 rounded-full">3 PENDING</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-800/30 text-slate-400 text-xs uppercase tracking-wider">
              <tr>
                <th className="px-6 py-4">User</th>
                <th className="px-6 py-4">Method</th>
                <th className="px-6 py-4">Amount</th>
                <th className="px-6 py-4">Proof</th>
                <th className="px-6 py-4">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {[1, 2, 3].map((i) => (
                <tr key={i} className="hover:bg-slate-800/20 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-slate-700 overflow-hidden">
                        <img src={`https://picsum.photos/seed/${i+10}/100`} alt="user" className="w-full h-full object-cover" />
                      </div>
                      <span className="font-bold text-sm">User_{i}42</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-xs font-bold text-slate-300">TELEBIRR</td>
                  <td className="px-6 py-4 font-black text-emerald-400 text-sm">{(i * 500).toLocaleString()} ETB</td>
                  <td className="px-6 py-4">
                    <button className="text-blue-400 text-xs hover:underline flex items-center gap-1">
                      <i className="fas fa-file-image"></i> view_receipt.jpg
                    </button>
                  </td>
                  <td className="px-6 py-4 flex gap-2">
                    <button className="bg-emerald-500 hover:bg-emerald-600 text-slate-950 px-3 py-1.5 rounded-lg text-[10px] font-black uppercase transition-all">Approve</button>
                    <button className="bg-red-500 hover:bg-red-600 text-white px-3 py-1.5 rounded-lg text-[10px] font-black uppercase transition-all">Reject</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="bg-slate-900 border border-slate-800 p-8 rounded-3xl shadow-xl">
        <h3 className="text-lg font-bold mb-6">Database Health Check</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-slate-950 border border-slate-800 rounded-xl">
            <div className="flex items-center gap-3">
              <i className="fas fa-check-circle text-emerald-400"></i>
              <span className="text-sm font-medium">PostgreSQL 15 Instances</span>
            </div>
            <span className="text-xs text-slate-500">v15.3-neon-E2</span>
          </div>
          <div className="flex items-center justify-between p-4 bg-slate-950 border border-slate-800 rounded-xl">
            <div className="flex items-center gap-3">
              <i className="fas fa-check-circle text-emerald-400"></i>
              <span className="text-sm font-medium">Connection Pooling (PgBouncer)</span>
            </div>
            <span className="text-xs text-slate-500">Active - 42 clients</span>
          </div>
          <div className="flex items-center justify-between p-4 bg-slate-950 border border-slate-800 rounded-xl">
            <div className="flex items-center gap-3">
              <i className="fas fa-check-circle text-emerald-400"></i>
              <span className="text-sm font-medium">Auto-Scaling Logic</span>
            </div>
            <span className="text-xs text-slate-500">Ready (0.25 - 1.0 CU)</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
