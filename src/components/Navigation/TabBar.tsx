import { LayoutDashboard, LineChart as ChartIcon, Square } from 'lucide-react';

export const TabBar = ({ activeTab, setActiveTab, selectedPreset, setSelectedPreset, CTM_VERDE, darkMode }: any) => (
  <nav className={`fixed bottom-0 w-full border-t flex justify-around p-4 pb-10 backdrop-blur-md z-[60] transition-colors duration-500 ${
    darkMode ? 'bg-slate-900/90 border-slate-800' : 'bg-white/95 border-slate-100'
  }`}>
    <NavButton 
      active={activeTab === 'realtime'} 
      icon={<LayoutDashboard />} 
      onClick={() => setActiveTab('realtime')} 
      CTM_VERDE={CTM_VERDE} 
      darkMode={darkMode}
    />
    
    {selectedPreset && (
      <button 
        onClick={() => setSelectedPreset(null)} 
        className={`px-6 rounded-2xl border flex items-center gap-2 font-black text-[10px] uppercase tracking-tighter shadow-sm transition-colors ${
          darkMode 
            ? 'bg-red-950/30 text-red-400 border-red-900/50' 
            : 'bg-red-50 text-red-500 border-red-100'
        }`}
      >
        <Square fill="currentColor" size={20} />
        STOP
      </button>
    )}
    
    <NavButton 
      active={activeTab === 'history'} 
      icon={<ChartIcon />} 
      onClick={() => setActiveTab('history')} 
      CTM_VERDE={CTM_VERDE} 
      darkMode={darkMode}
    />
  </nav>
);

const NavButton = ({ active, icon, onClick, CTM_VERDE, darkMode }: any) => (
  <button 
    onClick={onClick} 
    className={`p-4 rounded-2xl transition-all duration-300 ${
      active 
        ? 'text-white shadow-lg scale-110' 
        : (darkMode ? 'text-slate-500 hover:text-slate-300' : 'text-slate-800 opacity-100')
    }`} 
    style={{ backgroundColor: active ? CTM_VERDE : 'transparent' }}
  >
    {icon}
  </button>
);