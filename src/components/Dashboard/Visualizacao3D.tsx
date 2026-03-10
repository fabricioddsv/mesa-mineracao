import { motion } from 'framer-motion';
import { Box } from 'lucide-react';

// Subcomponente de Status interno para evitar erro de importação no build
const StatusAjuste = ({ pitchNoAlvo, rollNoAlvo }: any) => {
  const isEstavel = pitchNoAlvo && rollNoAlvo;
  
  return (
    <div className="flex items-center gap-1.5">
      <motion.div 
        key={isEstavel ? 'stable' : 'calibrating'}
        animate={{ 
          opacity: [1, 0.4, 1],
          scale: isEstavel ? [1, 1, 1] : [1, 1.2, 1] 
        }} 
        transition={{ 
          repeat: Infinity, 
          duration: isEstavel ? 3 : 0.8,
          ease: "easeInOut" 
        }} 
        className={`w-1.5 h-1.5 rounded-full ${isEstavel ? 'bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.5)]' : 'bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.5)]'}`} 
      />
      <span className={`text-[9px] font-black uppercase tracking-tight ${isEstavel ? 'text-blue-600' : 'text-amber-600'}`}>
        {isEstavel ? 'Monitorando' : 'Calibrando'}
      </span>
    </div>
  );
};

export const Visualizacao3D = ({ data, pitchNoAlvo, rollNoAlvo, selectedPreset, CTM_VERDE, CTM_LARANJA }: any) => {
  const isEstavel = pitchNoAlvo && rollNoAlvo;

  return (
    <div className="bg-white rounded-[2.5rem] p-6 border border-slate-100 flex flex-col items-center relative h-72 shadow-sm overflow-hidden">
      <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: `radial-gradient(${CTM_VERDE} 1px, transparent 1px)`, backgroundSize: '20px 20px' }} />
      
      <div className="relative mt-8" style={{ perspective: '1000px', transformStyle: 'preserve-3d' }}>
          <motion.div 
            animate={{ 
              rotateX: 60 + data.pitch, 
              rotateY: data.roll,
              opacity: isEstavel ? 0.2 : 0.4
            }}
            className="absolute inset-0 bg-slate-400 blur-2xl -z-10 rounded-full"
            style={{ transform: 'translateY(40px) scale(0.8)' }}
          />

          <motion.div 
            animate={{ 
              rotateX: 60 + data.pitch,
              rotateY: data.roll,
            }} 
            transition={{ type: 'spring', stiffness: 50, damping: 15 }} 
            className={`w-48 h-32 rounded-xl border-t-4 border-2 flex flex-col items-center justify-center transition-colors duration-700 ${
              isEstavel 
                ? 'bg-blue-600 border-blue-400 shadow-[0_20px_40px_rgba(37,99,235,0.3)]' 
                : 'bg-white border-slate-200 shadow-lg'
            }`}
            style={{ transformStyle: 'preserve-3d' }}
          >
            <Box 
              className={isEstavel ? "text-white/40" : "text-slate-100"} 
              size={60} 
              style={{ transform: 'translateZ(20px)' }}
            />
            
            {isEstavel && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="absolute inset-0 flex items-center justify-center"
              >
                <div className="bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full border border-white/30">
                  <span className="text-[8px] text-white font-black tracking-widest uppercase">Estável</span>
                </div>
              </motion.div>
            )}
          </motion.div>
      </div>

      <div className="mt-auto w-full max-w-[240px] space-y-3 pb-2">
        <div className="flex justify-between items-center px-1">
          <span className="text-[8px] font-black text-slate-400 uppercase tracking-tighter">Telemetria Real-time</span>
          <StatusAjuste pitchNoAlvo={pitchNoAlvo} rollNoAlvo={rollNoAlvo} />
        </div>

        <div className="space-y-2">
          <BarraProgresso label="Eixo P (Longitudinal)" erro={selectedPreset ? Math.abs(data.pitch - selectedPreset.pitch) : null} isNoAlvo={pitchNoAlvo} cor={CTM_VERDE} />
          <BarraProgresso label="Eixo R (Lateral)" erro={selectedPreset ? Math.abs(data.roll - selectedPreset.roll) : null} isNoAlvo={rollNoAlvo} cor={CTM_LARANJA} />
        </div>
      </div>
    </div>
  );
};

const BarraProgresso = ({ label, erro, isNoAlvo, cor }: any) => (
  <div className="relative">
    <div className="flex justify-between text-[7px] mb-1 font-bold text-slate-400 uppercase">
      <span>{label}</span>
      <span>{erro !== null ? `${erro.toFixed(1)}° Erro` : '--'}</span>
    </div>
    <div className="h-1 w-full bg-slate-100 rounded-full overflow-hidden relative">
      <motion.div 
        initial={false} 
        animate={{ 
          width: erro !== null ? `${Math.max(2, 100 - (erro * 10))}%` : '0%', 
          backgroundColor: isNoAlvo ? '#3b82f6' : cor 
        }} 
        className="h-full" 
      />
    </div>
  </div>
);