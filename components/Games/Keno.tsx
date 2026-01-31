
import React, { useState, useCallback } from 'react';
import { neonStore } from '../../store';
import { GameType } from '../../types';

const Keno: React.FC = () => {
  const [selected, setSelected] = useState<number[]>([]);
  const [bet, setBet] = useState(10);
  const [drawn, setDrawn] = useState<number[]>([]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [lastResult, setLastResult] = useState<{ matches: number; win: number } | null>(null);

  const toggleNumber = (num: number) => {
    if (isPlaying) return;
    if (selected.includes(num)) {
      setSelected(selected.filter(n => n !== num));
    } else if (selected.length < 10) {
      setSelected([...selected, num]);
    }
  };

  const autoPick = () => {
    if (isPlaying) return;
    const nums: number[] = [];
    while (nums.length < 10) {
      const r = Math.floor(Math.random() * 80) + 1;
      if (!nums.includes(r)) nums.push(r);
    }
    setSelected(nums);
  };

  const clear = () => {
    if (isPlaying) return;
    setSelected([]);
    setDrawn([]);
    setLastResult(null);
  };

  const play = useCallback(async () => {
    if (selected.length === 0) return;
    try {
      setIsPlaying(true);
      neonStore.recordBet(GameType.KENO, bet);
      
      const newDrawn: number[] = [];
      while (newDrawn.length < 20) {
        const r = Math.floor(Math.random() * 80) + 1;
        if (!newDrawn.includes(r)) newDrawn.push(r);
      }
      
      setDrawn(newDrawn);
      
      const matches = selected.filter(n => newDrawn.includes(n)).length;
      
      const payouts: { [key: number]: number } = {
        0: 0, 1: 0, 2: 0, 3: 0, 4: 1, 5: 2, 6: 5, 7: 10, 8: 20, 9: 50, 10: 100
      };
      
      const multiplier = payouts[matches] || 0;
      const winAmount = bet * multiplier;
      
      setTimeout(() => {
        neonStore.recordWin(GameType.KENO, bet, winAmount, { matches, drawn: newDrawn });
        setLastResult({ matches, win: winAmount });
        setIsPlaying(false);
      }, 1500);
      
    } catch (err: any) {
      alert(err.message);
      setIsPlaying(false);
    }
  }, [selected, bet]);

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row h-full max-h-[90vh]">
      <div className="flex-1 p-6 overflow-y-auto">
        <div className="grid grid-cols-10 gap-1 md:gap-2">
          {Array.from({ length: 80 }, (_, i) => i + 1).map(num => (
            <button
              key={num}
              onClick={() => toggleNumber(num)}
              className={`aspect-square rounded-lg text-xs md:text-sm font-bold flex items-center justify-center transition-all ${
                drawn.includes(num)
                  ? selected.includes(num) ? 'bg-emerald-500 text-white animate-pulse shadow-lg shadow-emerald-500/50' : 'bg-slate-600 text-slate-100'
                  : selected.includes(num)
                    ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/50'
                    : 'bg-slate-800 text-slate-500 hover:bg-slate-700'
              }`}
            >
              {num}
            </button>
          ))}
        </div>
      </div>

      <div className="w-full md:w-80 bg-slate-800/50 p-6 border-l border-slate-700 flex flex-col">
        <div className="space-y-6">
          <div>
            <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Bet Amount</label>
            <div className="flex gap-2">
              <input 
                type="number" 
                value={bet}
                onChange={(e) => setBet(Number(e.target.value))}
                className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-emerald-400 font-bold focus:outline-none focus:border-emerald-500"
              />
            </div>
            <div className="flex gap-2 mt-2">
              {[10, 50, 100].map(v => (
                <button key={v} onClick={() => setBet(v)} className="flex-1 bg-slate-700 hover:bg-slate-600 rounded-lg py-1 text-xs">{v}</button>
              ))}
            </div>
          </div>

          <div className="flex gap-2">
            <button onClick={autoPick} className="flex-1 bg-slate-700 hover:bg-slate-600 text-slate-100 py-3 rounded-xl font-bold transition-all">Auto Pick</button>
            <button onClick={clear} className="flex-1 bg-slate-700 hover:bg-slate-600 text-slate-100 py-3 rounded-xl font-bold transition-all">Clear</button>
          </div>

          <button 
            onClick={play}
            disabled={isPlaying || selected.length === 0}
            className="w-full bg-emerald-500 hover:bg-emerald-600 disabled:bg-slate-700 text-slate-900 py-4 rounded-2xl font-black text-lg transition-all shadow-xl shadow-emerald-500/20"
          >
            {isPlaying ? 'DRAWING...' : 'PLAY KENO'}
          </button>
        </div>

        <div className="mt-8 flex-1 space-y-4">
          <div className="bg-slate-900/80 p-4 rounded-2xl border border-slate-700">
            <h4 className="text-xs font-bold text-slate-500 uppercase mb-3 tracking-widest">Payout Info</h4>
            <div className="space-y-1 text-xs">
              <div className="flex justify-between"><span>4 Matches</span><span className="text-emerald-400 font-bold">1x</span></div>
              <div className="flex justify-between"><span>6 Matches</span><span className="text-emerald-400 font-bold">5x</span></div>
              <div className="flex justify-between"><span>10 Matches</span><span className="text-emerald-400 font-bold">100x</span></div>
            </div>
          </div>

          {lastResult && (
            <div className={`p-4 rounded-2xl border ${lastResult.win > 0 ? 'bg-emerald-500/10 border-emerald-500/50' : 'bg-red-500/10 border-red-500/50'} text-center animate-bounce`}>
              <p className="text-xs font-bold uppercase tracking-widest">{lastResult.win > 0 ? 'You Won!' : 'Loss'}</p>
              <p className="text-2xl font-black">{lastResult.win > 0 ? `+${lastResult.win}` : '0'}</p>
              <p className="text-[10px] text-slate-400">{lastResult.matches} matches found</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Keno;
