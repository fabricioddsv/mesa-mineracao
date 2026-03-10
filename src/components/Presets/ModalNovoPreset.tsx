import { Save } from 'lucide-react';

export const ModalNovoPreset = ({ novoNome, setNovoNome, manualPitch, setManualPitch, manualRoll, setManualRoll, data, handleSalvarPreset, setIsSaving, CTM_VERDE }: any) => (
  <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[100] flex items-center justify-center p-6">
    <div className="bg-white w-full max-w-sm rounded-[2.5rem] p-8 shadow-2xl border border-slate-100">
      <h2 className="text-xl font-bold mb-2" style={{ color: CTM_VERDE }}>Nova Calibração</h2>
      <div className="space-y-4">
        <div><label className="text-[10px] font-black text-slate-400 ml-1">MATERIAL</label><input className="w-full bg-slate-50 border border-slate-100 rounded-xl p-3.5 text-sm mt-1 outline-none focus:border-green-500" value={novoNome} onChange={(e) => setNovoNome(e.target.value)} /></div>
        <div className="grid grid-cols-2 gap-3">
          <div><label className="text-[10px] font-black text-slate-400 ml-1">PITCH</label><input type="number" className="w-full bg-slate-50 border border-slate-100 rounded-xl p-3.5 text-sm mt-1 outline-none" placeholder={data.pitch.toFixed(1)} value={manualPitch} onChange={(e) => setManualPitch(e.target.value)} /></div>
          <div><label className="text-[10px] font-black text-slate-400 ml-1">ROLL</label><input type="number" className="w-full bg-slate-50 border border-slate-100 rounded-xl p-3.5 text-sm mt-1 outline-none" placeholder={data.roll.toFixed(1)} value={manualRoll} onChange={(e) => setManualRoll(e.target.value)} /></div>
        </div>
      </div>
      <button onClick={handleSalvarPreset} className="w-full mt-6 py-4 rounded-2xl text-sm font-bold text-white shadow-xl flex items-center justify-center gap-2" style={{ backgroundColor: CTM_VERDE }}><Save size={18} /> SALVAR</button>
      <button onClick={() => setIsSaving(false)} className="w-full mt-3 text-[10px] font-black text-slate-300 uppercase">Cancelar</button>
    </div>
  </div>
);