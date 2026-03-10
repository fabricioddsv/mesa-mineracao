import { useState } from 'react';
import { ChevronDown, ChevronUp, Database, Plus, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const SelectorPresets = ({ presets, selectedPreset, setSelectedPreset, setIsSaving, CTM_VERDE }: any) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="bg-white rounded-[2rem] border border-slate-100 shadow-sm overflow-hidden">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full p-5 flex items-center justify-between bg-white active:bg-slate-50 transition-colors"
      >
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-slate-50 text-slate-400">
            <Database size={18} />
          </div>
          <div className="text-left">
            <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Configuração Ativa</h3>
            <p className="text-xs font-bold text-slate-700">
              {selectedPreset ? selectedPreset.nome : "Nenhum Preset Selecionado"}
            </p>
          </div>
        </div>
        {isOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }}
            className="border-t border-slate-50 bg-slate-50/50 overflow-hidden"
          >
            <div className="p-4 space-y-2">
              {presets.map((p: any, i: number) => (
                <button
                  key={i}
                  onClick={() => { setSelectedPreset(p); setIsOpen(false); }}
                  className={`w-full p-4 rounded-2xl border flex items-center justify-between transition-all ${
                    selectedPreset?.nome === p.nome 
                    ? 'bg-white border-blue-200 shadow-sm' 
                    : 'bg-transparent border-transparent text-slate-500'
                  }`}
                >
                  <span className="text-xs font-bold">{p.nome}</span>
                  <div className="flex gap-4 items-center">
                    <span className="text-[10px] font-mono opacity-60">P:{p.pitch}° R:{p.roll}°</span>
                    {selectedPreset?.nome === p.nome && <Check size={14} className="text-blue-500" />}
                  </div>
                </button>
              ))}
              <button 
                onClick={() => { setIsSaving(true); setIsOpen(false); }}
                className="w-full p-4 rounded-2xl border-2 border-dashed border-slate-200 text-slate-400 flex items-center justify-center gap-2 hover:bg-white transition-all"
              >
                <Plus size={16} />
                <span className="text-[10px] font-black uppercase">Novo Preset</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
