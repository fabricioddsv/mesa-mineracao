import { CheckCircle2 } from 'lucide-react';

export const DataCard = ({ label, value, isMatched, target, color }: any) => (
  <div className={`p-5 rounded-[2.2rem] border transition-all duration-700 relative ${isMatched ? 'bg-blue-50 border-blue-400 shadow-md shadow-blue-100' : 'bg-white border-slate-100 shadow-sm'}`}>
    {isMatched && <CheckCircle2 className="absolute top-4 right-4 text-blue-500" size={16} />}
    <p className="text-[9px] font-black text-slate-400 uppercase mb-2">{label}</p>
    <div className="flex items-baseline gap-1">
      <span className="text-3xl font-mono font-bold" style={{ color: isMatched ? '#2563eb' : color }}>{value.toFixed(1)}</span>
      <span className="text-[10px] text-slate-300 font-black">°</span>
    </div>
    {target !== undefined && <p className="text-[9px] text-slate-400 mt-1.5 font-bold uppercase">Alvo: {target.toFixed(1)}°</p>}
  </div>
);