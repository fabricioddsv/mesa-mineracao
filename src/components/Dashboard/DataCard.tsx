import { CheckCircle2 } from 'lucide-react';

export const DataCard = ({ label, value, isMatched, target, color, darkMode }: any) => (
  <div className={`p-5 rounded-[2.2rem] border transition-all duration-700 relative ${
    isMatched 
      ? (darkMode ? 'bg-blue-900/30 border-blue-700 shadow-lg shadow-blue-900/20' : 'bg-blue-50 border-blue-400 shadow-md shadow-blue-100') 
      : (darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100 shadow-sm')
  }`}>
    {isMatched && <CheckCircle2 className="absolute top-4 right-4 text-blue-500" size={16} />}
    <p className={`text-[9px] font-black uppercase mb-2 ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>{label}</p>
    <div className="flex items-baseline gap-1">
      <span className="text-3xl font-mono font-bold" style={{ color: isMatched ? '#60a5fa' : color }}>
        {value.toFixed(1)}
      </span>
      <span className={`text-[10px] font-black ${darkMode ? 'text-slate-700' : 'text-slate-300'}`}>°</span>
    </div>
    {target !== undefined && (
      <p className={`text-[8px] mt-1.5 font-bold uppercase ${darkMode ? 'text-slate-600' : 'text-slate-400'}`}>
        Alvo: {target.toFixed(1)}°
      </p>
    )}
  </div>
);