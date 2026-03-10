import { motion } from 'framer-motion';
import { Box, Activity } from 'lucide-react';

const StatusAjuste = ({ pitchNoAlvo, rollNoAlvo, darkMode }: any) => {
  const isEstavel = pitchNoAlvo && rollNoAlvo;
  
  return (
    <div className="flex items-center gap-1.5">
      <motion.div 
        key={isEstavel ? 'stable' : 'calibrating'}
        animate={{ opacity: [1, 0.4, 1], scale: isEstavel ? [1, 1, 1] : [1, 1.2, 1] }} 
        transition={{ repeat: Infinity, duration: isEstavel ? 3 : 0.8, ease: "easeInOut" }} 
        className={`w-1.5 h-1.5 rounded-full ${isEstavel ? 'bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.5)]' : 'bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.5)]'}`} 
      />
      <span className={`text-[9px] font-black uppercase tracking-tight ${
        isEstavel ? 'text-blue-600' : (darkMode ? 'text-amber-500' : 'text-amber-600')
      }`}>
        {isEstavel ? 'Monitorando' : 'Calibrando'}
      </span>
    </div>
  );
};

export const Visualizacao3D = ({ data, pitchNoAlvo, rollNoAlvo, selectedPreset, CTM_VERDE, CTM_LARANJA, darkMode }: any) => {
  const isEstavel = pitchNoAlvo && rollNoAlvo;

  return (
    <div className={`rounded-[2.5rem] p-6 border transition-colors duration-500 flex flex-col items-center relative h-72 shadow-sm overflow-hidden ${
      darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'
    }`}>
      <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: `radial-gradient(${CTM_VERDE} 1px, transparent 1px)`, backgroundSize: '20px 20px' }} />
      
      <div className="relative mt-8" style={{ perspective: '1000px', transformStyle: 'preserve-3d' }}>
          <motion.div 
            animate={{ rotateX: 60 + data.pitch, rotateY: data.roll, opacity: isEstavel ? 0.2 : 0.4 }}
            className={`absolute inset-0 blur-2xl -z-10 rounded-full ${darkMode ? 'bg-slate-400' : 'bg-slate-400'}`}
            style={{ transform: 'translateY(40px) scale(0.8)' }}
          />

          <motion.div 
            animate={{ rotateX: 60 + data.pitch, rotateY: data.roll }} 
            transition={{ type: 'spring', stiffness: 50, damping: 15 }} 
            className={`w-48 h-32 rounded-xl border-t-4 border-2 flex flex-col items-center justify-center transition-all duration-700 ${
              isEstavel 
                ? 'bg-blue-600 border-blue-400 shadow-[0_20px_40px_rgba(37,99,235,0.3)]' 
                : (darkMode ? 'bg-slate-800 border-slate-700 shadow-2xl' : 'bg-white border-slate-200 shadow-lg')
            }`}
            style={{ transformStyle: 'preserve-3d' }}
          >
            <Box 
              className={isEstavel ? "text-white/40" : (darkMode ? "text-slate-600" : "text-slate-100")} 
              size={60} 
              style={{ transform: 'translateZ(20px)' }}
            />
            {isEstavel && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="absolute inset-0 flex items-center justify-center">
                <div className="bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full border border-white/30">
                  <span className="text-[8px] text-white font-black tracking-widest uppercase">Estável</span>
                </div>
              </motion.div>
            )}
          </motion.div>
      </div>

      <div className="mt-auto w-full max-w-[240px] space-y-3 pb-2">
        <div className="flex justify-between items-center px-1">
          <span className={`text-[8px] font-black uppercase tracking-tighter ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>Telemetria Real-time</span>
          <StatusAjuste pitchNoAlvo={pitchNoAlvo} rollNoAlvo={rollNoAlvo} darkMode={darkMode} />
        </div>
        <div className="space-y-2">
          <BarraProgresso label="Eixo P" erro={selectedPreset ? Math.abs(data.pitch - selectedPreset.pitch) : null} isNoAlvo={pitchNoAlvo} cor={CTM_VERDE} darkMode={darkMode} />
          <BarraProgresso label="Eixo R" erro={selectedPreset ? Math.abs(data.roll - selectedPreset.roll) : null} isNoAlvo={rollNoAlvo} cor={CTM_LARANJA} darkMode={darkMode} />
        </div>
      </div>
    </div>
  );
};

const BarraProgresso = ({ label, erro, isNoAlvo, cor, darkMode }: any) => (
  <div className="relative">
    <div className="flex justify-between text-[7px] mb-1 font-bold uppercase">
      <span className={darkMode ? 'text-slate-500' : 'text-slate-400'}>{label}</span>
      <span className={darkMode ? 'text-slate-500' : 'text-slate-400'}>{erro !== null ? `${erro.toFixed(1)}° Erro` : '--'}</span>
    </div>
    <div className={`h-1 w-full rounded-full overflow-hidden relative ${darkMode ? 'bg-slate-800' : 'bg-slate-100'}`}>
      <motion.div 
        initial={false} 
        animate={{ width: erro !== null ? `${Math.max(2, 100 - (erro * 10))}%` : '0%', backgroundColor: isNoAlvo ? '#3b82f6' : cor }} 
        className="h-full" 
      />
    </div>
  </div>
);