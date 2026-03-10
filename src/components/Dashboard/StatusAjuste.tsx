import { motion } from 'framer-motion';

export const StatusAjuste = ({ pitchNoAlvo, rollNoAlvo }: any) => {
  const isEstavel = pitchNoAlvo && rollNoAlvo;
  
  return (
    <div className="flex items-center gap-1.5">
      {/* O uso do key faz com que a animação "reancore" ao mudar de estado */}
      <motion.div 
        key={isEstavel ? 'stable' : 'calibrating'}
        animate={{ 
          opacity: [1, 0.4, 1],
          scale: isEstavel ? [1, 1, 1] : [1, 1.2, 1] 
        }} 
        transition={{ 
          repeat: Infinity, 
          duration: isEstavel ? 3 : 0.8, // Pulsa rápido se estiver calibrando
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