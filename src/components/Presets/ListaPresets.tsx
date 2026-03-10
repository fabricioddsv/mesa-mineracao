import { Plus, X } from 'lucide-react';

export const ListaPresets = ({ presets, selectedPreset, setSelectedPreset, deletarPreset, setIsSaving, CTM_VERDE }: any) => (
  <div className="bg-white p-6 rounded-[2.5rem] border border-slate-100 shadow-sm">
    <div className="flex justify-between items-center mb-5 px-1">
      <div>
        <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest text-slate-500">Memórias</h3>
        <p className="text-[9px] text-slate-300 font-bold uppercase">Presets CT-16W</p>
      </div>
      <button onClick={() => setIsSaving(true)} className="p-3 rounded-2xl text-white shadow-lg active:scale-95 transition-transform" style={{ backgroundColor: CTM_VERDE }}>
        <Plus size={18} strokeWidth={3}/>
      </button>
    </div>
    <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide -mx-2 px-2">
      {presets.map((p: any, i: number) => (
        <div key={i} className="relative flex-shrink-0">
          <button onClick={() => setSelectedPreset(p)} className={`relative w-36 p-4 rounded-[2rem] border transition-all flex flex-col items-start gap-2 ${selectedPreset?.nome === p.nome ? 'bg-slate-900 border-slate-900 shadow-xl' : 'bg-slate-50 border-slate-50 text-slate-400'}`}>
            <span className={`text-[10px] font-black uppercase truncate w-full text-left ${selectedPreset?.nome === p.nome ? 'text-white' : 'text-slate-500'}`}>{p.nome}</span>
            <div className="flex gap-2 mt-1">
              <div className="flex flex-col"><span className="text-[7px] font-black uppercase opacity-50">P</span><span className={`text-[11px] font-mono font-bold ${selectedPreset?.nome === p.nome ? 'text-green-400' : 'text-slate-400'}`}>{p.pitch.toFixed(1)}°</span></div>
              <div className="flex flex-col"><span className="text-[7px] font-black uppercase opacity-50">R</span><span className={`text-[11px] font-mono font-bold ${selectedPreset?.nome === p.nome ? 'text-orange-400' : 'text-slate-400'}`}>{p.roll.toFixed(1)}°</span></div>
            </div>
          </button>
          <button onClick={(e) => { e.stopPropagation(); deletarPreset(i); }} className="absolute -top-1 -right-1 bg-white shadow-md rounded-full p-1.5 border border-slate-100 text-red-400"><X size={10} strokeWidth={3} /></button>
        </div>
      ))}
    </div>
  </div>
);