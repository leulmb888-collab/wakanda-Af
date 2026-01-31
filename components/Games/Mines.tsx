
import React, { useState, useEffect } from 'react';
import { neonStore } from '../../store';
import { GameType } from '../../types';

const Mines: React.FC = () => {
  const GRID_SIZE = 25;
  const [bet, setBet] = useState(10);
  const [mineCount, setMineCount] = useState(5);
  const [mines, setMines] = useState<number[]>([]);
  const [revealed, setRevealed] = useState<number[]>([]);
  const [isGameOver, setIsGameOver] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasWon, setHasWon] = useState(false);

  const startGame = () => {
    try {
      neonStore.recordBet(GameType.MINES, bet);
      const newMines: number[] = [];
      while (newMines.length < mineCount) {
        const r = Math.floor(Math.random() * GRID_SIZE);
        if (!newMines.includes(r)) newMines.push(r);
      }
      setMines(newMines);
      setRevealed([]);
      setIsGameOver(false);
      setIsPlaying(true);
      setHasWon(false);
    } catch (e: any) {
      alert(e.message);
    }
  };

  const revealCell = (idx: number) => {
    if (!isPlaying || revealed.includes(idx) || isGameOver) return;

    if (mines.includes(idx)) {
      setIsGameOver(true);
      setIsPlaying(false);
      setRevealed([...revealed, idx]);
    } else {
      setRevealed([...revealed, idx]);
    }
  };

  const cashout = () => {
    if (!isPlaying || revealed.length === 0) return;
    
    const multiplier = 1 + (revealed.length * (mineCount / 10));
    const winAmount = Math.floor(bet * multiplier);
    
    neonStore.recordWin(GameType.MINES, bet, winAmount, { revealed, mines });
    setIsPlaying(false);
    setIsGameOver(true);
    setHasWon(true);
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row">
      <div className="flex-1 p-6 md:p-12 flex justify-center items-center">
        <div className="grid grid-cols-5 gap-2 md:gap-4 w-full max-w-md">
          {Array.from({ length: GRID_SIZE }, (_, i) => (
            <button
              key={i}
              onClick={() => revealCell(i)}
              className={`aspect-square rounded-xl transition-all duration-300 transform ${
                revealed.includes(i)
                  ? mines.includes(i)
                    ? 'bg-red-500 shadow-lg shadow-red-500/50 scale-95'
                    : 'bg-emerald-500 shadow-lg shadow-emerald-500/50 scale-105'
                  : isGameOver && mines.includes(i)
                  ? 'bg-red-900/50 border border-red-500/50'
                  : 'bg-slate-800 hover:bg-slate-700 hover:scale-105 border border-slate-700/50 shadow-inner'
              } flex items-center justify-center text-xl`}
            >
              {revealed.includes(i) ? (
                mines.includes(i) ? <i className="fas fa-bomb text-white"></i> : <i className="fas fa-gem text-white"></i>
              ) : null}
            </button>
          ))}
        </div>
      </div>

      <div className="w-full md:w-80 bg-slate-800/30 p-8 border-l border-slate-800 space-y-8">
        <div>
          <label className="block text-xs font-bold text-slate-500 uppercase mb-3 tracking-widest">Wager</label>
          <div className="bg-slate-900 border border-slate-700 rounded-2xl p-4 flex justify-between items-center">
            <input 
              type="number" 
              value={bet}
              onChange={(e) => setBet(Number(e.target.value))}
              disabled={isPlaying}
              className="bg-transparent text-emerald-400 font-black text-xl w-full focus:outline-none"
            />
            <span className="text-slate-600 font-bold ml-2">ETB</span>
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-500 uppercase mb-3 tracking-widest">Mines: {mineCount}</label>
          <input 
            type="range" 
            min="1" 
            max="20" 
            value={mineCount}
            onChange={(e) => setMineCount(Number(e.target.value))}
            disabled={isPlaying}
            className="w-full accent-emerald-500 h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer"
          />
        </div>

        <div className="space-y-3 pt-4">
          {!isPlaying ? (
            <button 
              onClick={startGame}
              className="w-full bg-emerald-500 hover:bg-emerald-600 text-slate-950 py-4 rounded-2xl font-black text-lg transition-all shadow-xl shadow-emerald-500/20"
            >
              BET
            </button>
          ) : (
            <button 
              onClick={cashout}
              className="w-full bg-amber-500 hover:bg-amber-600 text-slate-950 py-4 rounded-2xl font-black text-lg transition-all shadow-xl shadow-amber-500/20 flex flex-col items-center justify-center leading-tight"
            >
              <span>CASHOUT</span>
              <span className="text-xs opacity-75">{Math.floor(bet * (1 + (revealed.length * (mineCount / 10))))} ETB</span>
            </button>
          )}

          {isGameOver && (
            <div className={`p-4 rounded-2xl border text-center ${hasWon ? 'bg-emerald-500/10 border-emerald-500/50' : 'bg-red-500/10 border-red-500/50'}`}>
              <p className="text-sm font-bold">{hasWon ? 'VICTORY' : 'BOOM!'}</p>
              <p className="text-xs text-slate-400">{hasWon ? 'Gems collected successfully' : 'Try again'}</p>
            </div>
          )}
        </div>

        <div className="pt-4 border-t border-slate-800">
           <div className="flex justify-between items-center text-xs text-slate-500">
             <span>Grid Size</span>
             <span>5x5</span>
           </div>
           <div className="flex justify-between items-center text-xs text-slate-500 mt-2">
             <span>Provably Fair</span>
             <i className="fas fa-shield-alt text-emerald-500/50"></i>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Mines;
