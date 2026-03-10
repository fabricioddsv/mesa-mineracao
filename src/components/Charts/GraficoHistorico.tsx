import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Activity } from 'lucide-react';

export const GraficoHistorico = ({ history, velocidade, CTM_VERDE, CTM_LARANJA }: any) => (
  <div className="bg-white p-6 rounded-[2.5rem] border border-slate-200 h-[420px] shadow-sm">
    <div className="flex justify-between items-start mb-6 px-2">
      <div>
        <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Análise Dinâmica</h3>
        <p className="text-[9px] text-slate-400 font-bold uppercase">Cinemática de Oscilação</p>
      </div>
      <div className="flex gap-2">
        <div className="flex flex-col items-end">
          <span className="text-[10px] font-black" style={{ color: CTM_VERDE }}>{velocidade.pitch}°/s</span>
          <span className="text-[7px] text-slate-500 uppercase font-bold">Pitch</span>
        </div>
        <div className="w-[1px] h-6 bg-slate-200" />
        <div className="flex flex-col items-end">
          <span className="text-[10px] font-black" style={{ color: CTM_LARANJA }}>{velocidade.roll}°/s</span>
          <span className="text-[7px] text-slate-500 uppercase font-bold">Roll</span>
        </div>
      </div>
    </div>
    <ResponsiveContainer width="100%" height="75%">
      <LineChart data={history}>
        <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
        <XAxis dataKey="time" hide />
        <YAxis stroke="#64748b" fontSize={10} tickFormatter={(val) => `${val}°`} domain={[-15, 15]} axisLine={{ stroke: '#cbd5e1', strokeWidth: 1 }} tickLine={false} />
        <Tooltip contentStyle={{ borderRadius: '15px', border: '1px solid #e2e8f0', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }} labelStyle={{ display: 'none' }} />
        <Line type="monotone" dataKey="pitch" stroke={CTM_VERDE} strokeWidth={3} dot={false} isAnimationActive={false} />
        <Line type="monotone" dataKey="roll" stroke={CTM_LARANJA} strokeWidth={3} dot={false} isAnimationActive={false} />
      </LineChart>
    </ResponsiveContainer>
    <div className="mt-4 p-4 bg-slate-100 rounded-2xl flex items-center gap-3 border border-slate-200 text-slate-600">
      <Activity size={14} className="text-slate-600" />
      <p className="text-[9px] font-medium leading-tight">
        <span className="font-black text-slate-800 uppercase">Aviso de Calibração:</span> Para garantir a precisão nominal da Inbras CT-16W, aguarde a estabilização abaixo de <strong>0.5°/s</strong> antes de validar a inclinação <strong>(0º-15º)</strong>.
      </p>
    </div>
  </div>
);