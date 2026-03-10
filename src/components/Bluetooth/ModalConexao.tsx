import { motion } from 'framer-motion';
import { Target, Plus } from 'lucide-react';

export const ModalConexao = ({ isScanning, devices, conectar, desconectar }: any) => (
  <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-md z-[200] flex items-center justify-center p-6">
    <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} className="bg-white w-full max-w-sm rounded-[2.5rem] p-8 shadow-2xl border border-slate-100">
      <div className="flex flex-col items-center text-center mb-8">
        <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mb-4 relative">
          <Target className="text-[#114D3D] animate-pulse" size={32} />
          <motion.div animate={{ scale: [1, 1.4], opacity: [0.5, 0] }} transition={{ repeat: Infinity, duration: 2 }} className="absolute inset-0 border-2 border-[#114D3D] rounded-full" />
        </div>
        <h2 className="text-xl font-bold text-[#114D3D]">Buscando Mesa</h2>
        <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mt-1">Selecione o simulador abaixo</p>
      </div>
      <div className="space-y-3 max-h-48 overflow-y-auto pr-2 scrollbar-hide">
        {devices.map((device: any) => (
          <button key={device.id} onClick={() => conectar(device.id)} className="w-full p-4 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-between hover:border-green-500 transition-all active:scale-95">
            <div className="flex flex-col text-left">
              <span className="text-xs font-bold text-slate-700">{device.name || 'Mesa Desconhecida'}</span>
              <span className="text-[8px] font-mono text-slate-400 uppercase">{device.id}</span>
            </div>
            <Plus size={16} className="text-[#114D3D]" />
          </button>
        ))}
      </div>
      <button onClick={() => desconectar?.()} className="w-full mt-6 text-[10px] font-black text-slate-300 uppercase tracking-tighter">Fechar</button>
    </motion.div>
  </div>
);