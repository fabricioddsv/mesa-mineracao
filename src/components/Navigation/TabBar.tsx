import { LayoutDashboard, LineChart as ChartIcon, Square } from 'lucide-react';

export const TabBar = ({ activeTab, setActiveTab, selectedPreset, setSelectedPreset, CTM_VERDE }: any) => (
  <nav className="fixed bottom-0 w-full bg-white/95 border-t border-slate-100 flex justify-around p-4 pb-10 backdrop-blur-md z-[60]">
    <NavButton active={activeTab === 'realtime'} icon={<LayoutDashboard />} onClick={() => setActiveTab('realtime')} CTM_VERDE={CTM_VERDE} />
    {selectedPreset && (
      <button onClick={() => setSelectedPreset(null)} className="px-6 rounded-2xl bg-red-50 text-red-500 border border-red-100 flex items-center gap-2 font-black text-[10px] uppercase tracking-tighter shadow-sm">
        <Square fill="currentColor" size={20} />STOP
      </button>
    )}
    <NavButton active={activeTab === 'history'} icon={<ChartIcon />} onClick={() => setActiveTab('history')} CTM_VERDE={CTM_VERDE} />
  </nav>
);

const NavButton = ({ active, icon, onClick, CTM_VERDE }: any) => (
  <button onClick={onClick} className={`p-4 rounded-2xl transition-all duration-300 ${active ? 'text-white shadow-lg scale-110' : 'text-slate-800 opacity-100'}`} style={{ backgroundColor: active ? CTM_VERDE : 'transparent' }}>
    {icon}
  </button>
);