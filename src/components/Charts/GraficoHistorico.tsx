import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Activity } from 'lucide-react';

export const GraficoHistorico = ({ history, velocidade, CTM_VERDE, CTM_LARANJA, darkMode }: any) => (
  <div className={`p-6 rounded-[2.5rem] border h-[420px] shadow-sm transition-colors duration-500 ${
    darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
  }`}>
    <div className="flex justify-between items-start mb-6 px-2">
      <div>
        <h3 className={`text-[10px] font-black uppercase tracking-widest ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Análise Dinâmica</h3>
        <p className={`text-[9px] font-bold uppercase ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>Cinemática de Oscilação</p>
      </div>
      <div className="flex gap-2">
        <div className="flex flex-col items-end">
          <span className="text-[10px] font-black" style={{ color: CTM_VERDE }}>{velocidade.pitch}°/s</span>
          <span className={`text-[7px] uppercase font-bold ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>Pitch</span>
        </div>
        <div className={`w-[1px] h-6 ${darkMode ? 'bg-slate-800' : 'bg-slate-200'}`} />
        <div className="flex flex-col items-end">
          <span className="text-[10px] font-black" style={{ color: CTM_LARANJA }}>{velocidade.roll}°/s</span>
          <span className={`text-[7px] uppercase font-bold ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>Roll</span>
        </div>
      </div>
    </div>
    <ResponsiveContainer width="100%" height="90%">
      <LineChart data={history}>
        <CartesianGrid strokeDasharray="3 3" stroke={darkMode ? "#334155" : "#e2e8f0"} vertical={false} />
        <XAxis dataKey="time" hide />
        <YAxis 
          stroke={darkMode ? "#94a3b8" : "#64748b"} 
          fontSize={10} 
          tickFormatter={(val) => `${val}°`} 
          domain={[-15, 15]} 
          axisLine={false} 
          tickLine={false} 
          width={40}
        />
        <Tooltip 
          contentStyle={{ 
            backgroundColor: darkMode ? '#1e293b' : '#ffffff',
            borderRadius: '15px', 
            border: darkMode ? '1px solid #334155' : '1px solid #e2e8f0', 
            boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' 
          }} 
          itemStyle={{ fontSize: '12px' }}
          labelStyle={{ display: 'none' }} 
        />
        <Line type="monotone" dataKey="pitch" stroke={CTM_VERDE} strokeWidth={3} dot={false} isAnimationActive={false} />
        <Line type="monotone" dataKey="roll" stroke={CTM_LARANJA} strokeWidth={3} dot={false} isAnimationActive={false} />
      </LineChart>
    </ResponsiveContainer>
    <div className={`mt-4 p-4 rounded-2xl flex items-center gap-3 border transition-colors ${
      darkMode ? 'bg-slate-800 border-slate-700 text-slate-400' : 'bg-slate-100 border-slate-200 text-slate-600'
    }`}>
      <Activity size={14} className={darkMode ? 'text-slate-500' : 'text-slate-600'} />
      <p className="text-[9px] font-medium leading-tight">
        <span className={`font-black uppercase ${darkMode ? 'text-slate-300' : 'text-slate-800'}`}>Aviso de Calibração:</span> Para garantir a precisão nominal da Inbras CT-16W, aguarde a estabilização abaixo de <strong>0.5°/s</strong> antes de validar a inclinação.
      </p>
    </div>
  </div>
);