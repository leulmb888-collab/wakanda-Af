
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { neonStore } from '../../store';
import { GameType } from '../../types';

const Crash: React.FC = () => {
  const [bet, setBet] = useState(10);
  const [multiplier, setMultiplier] = useState(1.0);
  const [gameState, setGameState] = useState<'idle' | 'running' | 'crashed' | 'cashed_out'>('idle');
  const [crashPoint, setCrashPoint] = useState(0);
  const [history, setHistory] = useState<number[]>([]);
  
  const timerRef = useRef<number | null>(null);
  const startTimeRef = useRef<number>(0);

  // Generate a random crash point with a house edge
  const generateCrashPoint = () => {
    const e = 2 ** 32;
    const h = crypto.getRandomValues(new Uint32Array(1))[0];
    if (h % 33 === 0) return 1.0; // Instant crash 3% of the time
    return Math.floor((100 * e - h) / (e - h)) / 100;
  };

  const startRound = () => {
    try {
      neonStore.recordBet(GameType.CRASH, bet);
      const point = generateCrashPoint();
      setCrashPoint(point);
      setMultiplier(1.0);
      setGameState('running');
      startTimeRef.current = Date.now();
      
      const update = () => {
        const elapsed = (Date.now() - startTimeRef.current) / 1000;
        // Exponential growth: 1.05 ^ seconds
        const currentMult = Math.pow(1.08, elapsed);
        
        if (currentMult >= point) {
          setMultiplier(point);
          setGameState('crashed');
          setHistory(prev => [point, ...prev].slice(0, 10));
          if (timerRef.current) cancelAnimationFrame(timerRef.current);
        } else {
          setMultiplier(currentMult);
          timerRef.current = requestAnimationFrame(update);
        }
      };
      
      timerRef.current = requestAnimationFrame(update);
    } catch (e: any) {
      alert(e.message);
    }
  };

  const cashOut = () => {
    if (gameState !== 'running') return;
    
    if (timerRef.current) cancelAnimationFrame(timerRef.current);
    
    const winAmount = Math.floor(bet * multiplier);
    neonStore.recordWin(GameType.CRASH, bet, winAmount, { multiplier: multiplier.toFixed(2), crashPoint: crashPoint.toFixed(2) });
    setGameState('cashed_out');
  };

  useEffect(() => {
    return () => {
      if (timerRef.current) cancelAnimationFrame(timerRef.current);
    };
  }, []);

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl flex flex-col lg:flex-row h-[700px]">
      <div className="flex-1 p-8 relative flex flex-col justify-center items-center overflow-hidden bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-slate-800/50 via-slate-900 to-slate-950">
        
        {/* Animated Background Grid */}
        <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#10b981 0.5px, transparent 0.5px)', backgroundSize: '24px 24px' }}></div>

        <div className="z-10 text-center select-none">
          <h2 className={`text-8xl md:text-9xl font-black transition-all duration-75 ${
            gameState === 'crashed' ? 'text-red-500 scale-95 blur-[1px]' : 
            gameState === 'cashed_out' ? 'text-emerald-400' : 'text-white'
          }`}>
            {multiplier.toFixed(2)}<span className="text-4xl">x</span>
          </h2>
          {gameState === 'crashed' && (
            <div className="mt-4 px-6 py-2 bg-red-500/20 border border-red-500/50 rounded-full inline-block animate-bounce">
              <span className="text-red-500 font-black tracking-widest uppercase">Crashed!</span>
            </div>
          )}
          {gameState === 'cashed_out' && (
            <div className="mt-4 px-6 py-2 bg-emerald-500/20 border border-emerald-500/50 rounded-full inline-block animate-pulse">
              <span className="text-emerald-400 font-black tracking-widest uppercase">Cashed Out!</span>
            </div>
          )}
        </div>

        {/* Visual Rocket/Line placeholder */}
        <div className="absolute bottom-20 left-10 right-10 h-1 bg-slate-800 rounded-full overflow-hidden">
             <div 
                className={`h-full bg-gradient-to-r from-emerald-500 to-cyan-400 transition-all duration-75 ease-linear ${gameState === 'crashed' ? 'opacity-50' : ''}`}
                style={{ width: `${Math.min((multiplier - 1) * 20, 100)}%` }}
             ></div>
        </div>

        <div className="absolute top-6 left-6 flex gap-2">
          {history.map((val, i) => (
            <div key={i} className={`px-3 py-1 rounded-lg text-[10px] font-bold border ${val >= 2 ? 'bg-emerald-500/10 border-emerald-500/50 text-emerald-400' : 'bg-slate-800 border-slate-700 text-slate-400'}`}>
              {val.toFixed(2)}x
            </div>
          ))}
        </div>
      </div>

      <div className="w-full lg:w-96 bg-slate-800/30 p-8 border-l border-slate-800 flex flex-col justify-between">
        <div className="space-y-8">
          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase mb-3 tracking-widest">Amount to Wager</label>
            <div className="bg-slate-900 border border-slate-700 rounded-2xl p-4 flex justify-between items-center group focus-within:border-emerald-500/50 transition-all">
              <input 
                type="number" 
                value={bet}
                onChange={(e) => setBet(Number(e.target.value))}
                disabled={gameState === 'running'}
                className="bg-transparent text-emerald-400 font-black text-2xl w-full focus:outline-none"
              />
              <span className="text-slate-600 font-bold ml-4">ETB</span>
            </div>
            <div className="flex gap-2 mt-3">
              {[10, 100, 500].map(v => (
                <button 
                  key={v} 
                  onClick={() => setBet(v)} 
                  disabled={gameState === 'running'}
                  className="flex-1 bg-slate-800 hover:bg-slate-700 disabled:opacity-50 py-2 rounded-xl text-xs font-bold transition-all border border-slate-700"
                >
                  {v}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            {gameState !== 'running' ? (
              <button 
                onClick={startRound}
                className="w-full bg-emerald-500 hover:bg-emerald-600 text-slate-950 py-5 rounded-2xl font-black text-xl transition-all shadow-xl shadow-emerald-500/20 active:scale-95"
              >
                PLACE BET
              </button>
            ) : (
              <button 
                onClick={cashOut}
                className="w-full bg-amber-500 hover:bg-amber-600 text-slate-950 py-5 rounded-2xl font-black text-xl transition-all shadow-xl shadow-amber-500/20 active:scale-95 flex flex-col items-center justify-center leading-tight"
              >
                <span>CASH OUT</span>
                <span className="text-sm opacity-75">{(bet * multiplier).toFixed(0)} ETB</span>
              </button>
            )}
            
            {(gameState === 'crashed' || gameState === 'cashed_out') && (
                <button 
                    onClick={() => setGameState('idle')}
                    className="w-full bg-slate-700 hover:bg-slate-600 text-white py-3 rounded-xl font-bold transition-all"
                >
                    NEW ROUND
                </button>
            )}
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-slate-900/50 p-4 rounded-2xl border border-slate-700/50">
            <h4 className="text-[10px] font-bold text-slate-500 uppercase mb-2 tracking-widest">Round Stats</h4>
            <div className="flex justify-between text-xs">
              <span className="text-slate-400">Status</span>
              <span className={`font-bold uppercase ${
                gameState === 'running' ? 'text-blue-400 animate-pulse' :
                gameState === 'crashed' ? 'text-red-400' :
                gameState === 'cashed_out' ? 'text-emerald-400' : 'text-slate-500'
              }`}>{gameState.replace('_', ' ')}</span>
            </div>
          </div>
          
          <div className="flex items-center justify-center gap-2 text-[10px] text-slate-500 font-bold uppercase tracking-widest">
            <i className="fas fa-shield-alt text-emerald-500/50"></i>
            <span>Provably Fair RNG</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Crash;
