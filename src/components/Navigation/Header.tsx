import { Target } from 'lucide-react';

export const Header = ({ connected, handleBluetooth, CTM_VERDE }: any) => (
  <header className="px-5 py-3 border-b border-slate-100 bg-white flex justify-between items-center z-50 shadow-sm">
    <div className="flex items-center gap-3">
      <img src="/assets/icon.png" className="w-8 h-8 object-contain" alt="CTM" />
      <div>
        <h1 className="font-bold text-[11px] leading-none" style={{ color: CTM_VERDE }}>GRAVI-TECH</h1>
        <p className="text-[8px] text-slate-400 font-bold uppercase tracking-wider">CT MINERAL</p>
      </div>
    </div>
    <div className="flex items-center gap-4">
      <div className={`w-2 h-2 rounded-full transition-colors duration-500 ${connected ? 'bg-green-500 animate-pulse' : 'bg-red-400'}`} />
      <button 
        onClick={handleBluetooth} 
        className="p-2 rounded-full transition-all active:scale-90"
        style={{ backgroundColor: connected ? '#f0fdf4' : '#fff1f2', color: connected ? CTM_VERDE : '#ef4444' }}
      >
        <Target size={20} className={connected ? "opacity-100" : "opacity-40"} />
      </button>
    </div>
  </header>
);