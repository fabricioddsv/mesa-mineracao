import { motion } from 'framer-motion';
import { Target, Plus } from 'lucide-react';

export const ModalConexao = ({ isScanning, devices, conectar, desconectar, darkMode }: any) => (
  <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-md z-[200] flex items-center justify-center p-6">
    <motion.div 
      initial={{ scale: 0.9, opacity: 0 }} 
      animate={{ scale: 1, opacity: 1 }} 
      className={`w-full max-w-sm rounded-[2.5rem] p-8 shadow-2xl border transition-colors ${
        darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'
      }`}
    >
      <div className="flex flex-col items-center text-center mb-8">
        <div className={`w-16 h-16 rounded-full flex items-center justify-center mb-4 relative ${darkMode ? 'bg-slate-800' : 'bg-slate-50'}`}>
          <Target className="text-[#114D3D] animate-pulse" size={32} />
        </div>
        <h2 className={`text-xl font-bold ${darkMode ? 'text-slate-100' : 'text-[#114D3D]'}`}>Buscando Mesa</h2>
        <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mt-1">Selecione o simulador abaixo</p>
      </div>

      <div className="space-y-3 max-h-48 overflow-y-auto pr-2 scrollbar-hide">
        {devices.map((device: any) => (
          <button 
            key={device.id} 
            onClick={() => conectar(device.id)} 
            className={`w-full p-4 rounded-2xl border flex items-center justify-between transition-all active:scale-95 ${
              darkMode ? 'bg-slate-800 border-slate-700 hover:border-teal-500' : 'bg-slate-50 border-slate-100 hover:border-green-500'
            }`}
          >
            <div className="flex flex-col text-left">
              <span className={`text-xs font-bold ${darkMode ? 'text-slate-200' : 'text-slate-700'}`}>{device.name || 'Mesa Desconhecida'}</span>
              <span className="text-[8px] font-mono text-slate-500 uppercase">{device.id}</span>
            </div>
            <Plus size={16} className="text-teal-500" />
          </button>
        ))}
      </div>
      <button onClick={() => desconectar?.()} className="w-full mt-6 text-[10px] font-black text-slate-500 uppercase tracking-tighter">Fechar</button>
    </motion.div>
  </div>
);