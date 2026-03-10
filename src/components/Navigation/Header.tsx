import { Target, Sun, Moon } from 'lucide-react';

export const Header = ({ connected, handleBluetooth, CTM_VERDE, darkMode, setDarkMode }: any) => (
  <header 
    className={`px-5 border-b transition-colors duration-500 flex justify-between items-center z-50 shadow-sm ${
      darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'
    }`}
    // Aplicamos o Safe Area via inline style para garantir prioridade e precisão
    style={{ 
      paddingTop: 'calc(env(safe-area-inset-top) + 0.75rem)', // Safe area + padding interno
      paddingBottom: '0.75rem' 
    }}
  >
    <div className="flex items-center gap-3">
      <img src="/assets/icon.png" className="w-8 h-8 object-contain" alt="CTM" />
      <div>
        <h1 className="font-bold text-[11px] leading-none" style={{ color: darkMode ? '#2dd4bf' : CTM_VERDE }}>GRAVI-TECH</h1>
        <p className={`text-[8px] font-bold uppercase tracking-wider ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>CT MINERAL</p>
      </div>
    </div>

    <div className="flex items-center gap-2">
      <button 
        onClick={() => setDarkMode(!darkMode)}
        className={`p-2 rounded-xl transition-all active:scale-90 ${
          darkMode ? 'bg-slate-800 text-yellow-400' : 'bg-slate-50 text-slate-400'
        }`}
      >
        {darkMode ? <Sun size={18} /> : <Moon size={18} />}
      </button>

      <div className={`w-[1px] h-4 mx-1 ${darkMode ? 'bg-slate-800' : 'bg-slate-200'}`} />

      <div className={`w-2 h-2 rounded-full transition-colors duration-500 ${connected ? 'bg-green-500 animate-pulse' : 'bg-red-400'}`} />
      
      <button 
        onClick={handleBluetooth} 
        className={`p-2 rounded-full transition-all active:scale-90 ${
          darkMode ? 'bg-slate-800 text-teal-400' : (connected ? 'bg-green-50 text-[#114D3D]' : 'bg-red-50 text-red-500')
        }`}
      >
        <Target size={20} />
      </button>
    </div>
  </header>
);