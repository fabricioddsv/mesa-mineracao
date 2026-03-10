import { useState } from 'react';
import { 
  Plus, 
  X, 
  ChevronDown, 
  ChevronUp, 
  Search, 
  Database, 
  Check, 
  Trash2 
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const ListaPresets = ({ 
  presets, 
  selectedPreset, 
  setSelectedPreset, 
  deletarPreset, 
  setIsSaving, 
  CTM_VERDE,
  darkMode // Recebendo a nova prop
}: any) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredPresets = presets.filter((p: any) =>
    p.nome.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className={`rounded-[2rem] border transition-all duration-500 shadow-sm overflow-hidden ${
      darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'
    }`}>
      {/* HEADER DO SELETOR */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className={`w-full p-5 flex items-center justify-between transition-colors ${
          darkMode ? 'bg-slate-900 active:bg-slate-800' : 'bg-white active:bg-slate-50'
        }`}
      >
        <div className="flex items-center gap-3">
          <div className={`p-2 rounded-xl ${darkMode ? 'bg-slate-800 text-slate-500' : 'bg-slate-50 text-slate-400'}`}>
            <Database size={18} />
          </div>
          <div className="text-left">
            <h3 className={`text-[10px] font-black uppercase tracking-widest ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>Configuração Ativa</h3>
            <p className={`text-xs font-bold ${darkMode ? 'text-slate-200' : 'text-slate-700'}`}>
              {selectedPreset ? selectedPreset.nome : "Selecionar Preset"}
            </p>
          </div>
        </div>
        <div className={darkMode ? 'text-slate-600' : 'text-slate-300'}>
          {isOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
        </div>
      </button>

      {/* ÁREA EXPANSÍVEL */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className={`border-t transition-colors ${darkMode ? 'border-slate-800 bg-slate-900/50' : 'border-slate-50 bg-slate-50/50'}`}
          >
            <div className="p-4 space-y-3">
              
              {/* CAMPO DE BUSCA */}
              <div className="relative">
                <Search className={`absolute left-3 top-1/2 -translate-y-1/2 ${darkMode ? 'text-slate-600' : 'text-slate-300'}`} size={14} />
                <input 
                  type="text"
                  placeholder="Buscar preset..."
                  className={`w-full border rounded-xl py-2 pl-9 pr-4 text-xs outline-none transition-all ${
                    darkMode 
                      ? 'bg-slate-800 border-slate-700 text-slate-200 focus:border-blue-500' 
                      : 'bg-white border-slate-200 text-slate-700 focus:border-blue-400'
                  }`}
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>

              {/* LISTA DE PRESETS */}
              <div className="max-h-60 overflow-y-auto space-y-2 pr-1 scrollbar-hide">
                {filteredPresets.length > 0 ? (
                  filteredPresets.map((p: any, i: number) => (
                    <div key={i} className="flex gap-2">
                      <button
                        onClick={() => { setSelectedPreset(p); setIsOpen(false); }}
                        className={`flex-1 p-4 rounded-2xl border flex items-center justify-between transition-all ${
                          selectedPreset?.nome === p.nome 
                          ? (darkMode ? 'bg-slate-800 border-blue-900 shadow-md' : 'bg-white border-blue-200 shadow-sm') 
                          : (darkMode ? 'bg-transparent border-transparent text-slate-400 hover:bg-slate-800/50' : 'bg-transparent border-transparent text-slate-500 hover:bg-white/50')
                        }`}
                      >
                        <div className="flex flex-col text-left">
                          <span className={`text-xs font-bold ${selectedPreset?.nome === p.nome && darkMode ? 'text-blue-400' : ''}`}>{p.nome}</span>
                          <span className={`text-[9px] font-mono uppercase ${darkMode ? 'opacity-40' : 'opacity-50'}`}>
                            Alvo: P {p.pitch.toFixed(1)}° | R {p.roll.toFixed(1)}°
                          </span>
                        </div>
                        {selectedPreset?.nome === p.nome && (
                          <div className="bg-blue-500 rounded-full p-0.5">
                            <Check size={12} className="text-white" />
                          </div>
                        )}
                      </button>
                      
                      <button 
                        onClick={() => deletarPreset(presets.indexOf(p))}
                        className={`p-3 transition-colors ${darkMode ? 'text-red-900/50 hover:text-red-500' : 'text-red-300 hover:text-red-500'}`}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  ))
                ) : (
                  <p className={`text-[10px] text-center py-4 font-bold uppercase tracking-tighter ${darkMode ? 'text-slate-700' : 'text-slate-400'}`}>
                    Nenhum preset encontrado
                  </p>
                )}
              </div>

              {/* BOTÃO ADICIONAR NOVO */}
              <button 
                onClick={() => { setIsSaving(true); setIsOpen(false); }}
                className={`w-full p-4 rounded-2xl border-2 border-dashed flex items-center justify-center gap-2 transition-all mt-2 ${
                  darkMode 
                    ? 'border-slate-800 text-slate-600 hover:bg-slate-800 hover:text-slate-400' 
                    : 'border-slate-200 text-slate-400 hover:bg-white hover:border-slate-300'
                }`}
              >
                <Plus size={16} />
                <span className="text-[10px] font-black uppercase tracking-tighter">Nova Configuração</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};