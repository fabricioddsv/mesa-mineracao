'use client';
import { useState, useEffect, useMemo } from 'react';
import { useMesa } from '@/hooks/useMesa';
import { motion, AnimatePresence } from 'framer-motion';
import { Moon, Sun } from 'lucide-react'; // Importados para o alternador

import { Visualizacao3D } from '@/components/Dashboard/Visualizacao3D';
import { DataCard } from '@/components/Dashboard/DataCard';
import { GraficoHistorico } from '@/components/Charts/GraficoHistorico';
import { ModalConexao } from '@/components/Bluetooth/ModalConexao';
import { ListaPresets } from '@/components/Presets/ListaPresets';
import { ModalNovoPreset } from '@/components/Presets/ModalNovoPreset';
import { Header } from '@/components/Navigation/Header';
import { TabBar } from '@/components/Navigation/TabBar';

const CTM_VERDE = '#114D3D';
const CTM_LARANJA = '#E18826';

export default function AppMesaCTM() {
  const { data, connected, conectar, desconectar, devices, isScanning, buscarDispositivos } = useMesa();
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('realtime');
  const [darkMode, setDarkMode] = useState(false); // NOVO ESTADO
  
  const [history, setHistory] = useState<any[]>([]);
  
  const [selectedPreset, setSelectedPreset] = useState<any | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [novoNome, setNovoNome] = useState('');
  const [manualPitch, setManualPitch] = useState('');
  const [manualRoll, setManualRoll] = useState('');

  const [presets, setPresets] = useState<any[]>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('@ctm:presets_v2');
      return saved ? JSON.parse(saved) : [];
    }
    return [];
  });

  // Carregar preferência de tema do usuário
  useEffect(() => {
    const savedPresets = localStorage.getItem('@ctm:presets_v2');
    const savedTheme = localStorage.getItem('@ctm:theme');
    
    if (savedPresets) setPresets(JSON.parse(savedPresets));
    if (savedTheme === 'dark') setDarkMode(true);
    
    const timer = setTimeout(() => setLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  // Salvar preferência de tema
  useEffect(() => {
    localStorage.setItem('@ctm:theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  const pitchNoAlvo = selectedPreset ? Math.abs(data.pitch - selectedPreset.pitch) <= 0.5 : false;
  const rollNoAlvo = selectedPreset ? Math.abs(data.roll - selectedPreset.roll) <= 0.5 : false;

  useEffect(() => {
    if (connected) {
      const time = new Date().toLocaleTimeString().slice(-5);
      setHistory(prev => [...prev, { time, pitch: data.pitch, roll: data.roll }].slice(-30));
    }
  }, [data, connected]);

  const handleSalvarPreset = () => {
    if (!novoNome) return;
    const p = manualPitch !== '' ? parseFloat(manualPitch) : data.pitch;
    const r = manualRoll !== '' ? parseFloat(manualRoll) : data.roll;
    setPresets([...presets, { nome: novoNome, pitch: p, roll: r }]);
    setIsSaving(false); setNovoNome(''); setManualPitch(''); setManualRoll('');
  };

  useEffect(() => {
    localStorage.setItem('@ctm:presets_v2', JSON.stringify(presets));
  }, [presets]);

  // 3. Atualize a sua função de deleção para garantir a integridade
  const deletarPreset = (index: number) => {
    const presetParaDeletar = presets[index];
    
    const novaLista = presets.filter((_, i) => i !== index);
    setPresets(novaLista);
    
    // Limpa a seleção se o preset ativo for o que foi removido
    if (selectedPreset && selectedPreset.nome === presetParaDeletar.nome) {
      setSelectedPreset(null);
    }
  };
  
  const velocidade = useMemo(() => {
    if (history.length < 2) return { pitch: "0.00", roll: "0.00" };
    const dt = 0.1; 
    const vP = Math.abs(history[history.length-1].pitch - history[history.length-2].pitch) / dt;
    const vR = Math.abs(history[history.length-1].roll - history[history.length-2].roll) / dt;
    return { pitch: vP < 0.1 ? "0.00" : vP.toFixed(2), roll: vR < 0.1 ? "0.00" : vR.toFixed(2) };
  }, [history]);

  if (loading) return (
    <div className={`min-h-screen flex flex-col items-center justify-center p-10 transition-colors duration-500 ${darkMode ? 'bg-slate-900' : 'bg-white'}`}>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center">
        <img src="/assets/icon.png" alt="Logo" className="w-40 h-40 object-contain mb-8" />
        <div className={`w-6 h-6 border-2 rounded-full animate-spin ${darkMode ? 'border-slate-700' : 'border-slate-100'}`} style={{ borderTopColor: CTM_VERDE }}></div>
      </motion.div>
    </div>
  );

  return (
    <main className={`min-h-screen flex flex-col overflow-hidden transition-colors duration-500 ${
      darkMode ? 'bg-slate-950 text-slate-100' : 'bg-[#FDFDFD] text-slate-800'
    }`}>
      {/* Botão de Alternância de Tema 
      <button 
        onClick={() => setDarkMode(!darkMode)}
        className={`fixed right-6 top-20 z-[100] p-3 rounded-full shadow-lg transition-all active:scale-90 ${
          darkMode ? 'bg-slate-800 text-yellow-400' : 'bg-white text-slate-400'
        }`}
      >
        {darkMode ? <Sun size={20} /> : <Moon size={20} />}
      </button>

      <div className={`pt-[env(safe-area-inset-top)] transition-colors ${darkMode ? 'bg-slate-900' : 'bg-white'}`} />
      */}
      {/* Passamos o darkMode como prop para os componentes filhos adaptarem suas cores internas */}
      <Header connected={connected} handleBluetooth={() => connected ? desconectar() : buscarDispositivos()} CTM_VERDE={CTM_VERDE} darkMode={darkMode} setDarkMode={setDarkMode}/>

      <div className="flex-1 p-4 overflow-y-auto pb-32">
        <AnimatePresence mode="wait">
          {activeTab === 'realtime' ? (
            <motion.div key="dash" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="space-y-4">
              <Visualizacao3D data={data} pitchNoAlvo={pitchNoAlvo} rollNoAlvo={rollNoAlvo} selectedPreset={selectedPreset} CTM_VERDE={CTM_VERDE} CTM_LARANJA={CTM_LARANJA} darkMode={darkMode} />
              <div className="grid grid-cols-2 gap-4">
                <DataCard label="Longitudinal (P)" value={data.pitch} isMatched={pitchNoAlvo} target={selectedPreset?.pitch} color={CTM_VERDE} darkMode={darkMode} />
                <DataCard label="Lateral (R)" value={data.roll} isMatched={rollNoAlvo} target={selectedPreset?.roll} color={CTM_LARANJA} darkMode={darkMode} />
              </div>
              <ListaPresets presets={presets} selectedPreset={selectedPreset} setSelectedPreset={setSelectedPreset} deletarPreset={deletarPreset} setIsSaving={setIsSaving} CTM_VERDE={CTM_VERDE} darkMode={darkMode} />
            </motion.div>
          ) : (
            <GraficoHistorico history={history} velocidade={velocidade} CTM_VERDE={CTM_VERDE} CTM_LARANJA={CTM_LARANJA} darkMode={darkMode} />
          )}
        </AnimatePresence>
      </div>

      <TabBar activeTab={activeTab} setActiveTab={setActiveTab} selectedPreset={selectedPreset} setSelectedPreset={setSelectedPreset} CTM_VERDE={CTM_VERDE} darkMode={darkMode} />
      
      <AnimatePresence>
        {isScanning && <ModalConexao isScanning={isScanning} devices={devices} conectar={conectar} desconectar={desconectar} darkMode={darkMode} />}
        {isSaving && <ModalNovoPreset novoNome={novoNome} setNovoNome={setNovoNome} manualPitch={manualPitch} setManualPitch={setManualPitch} manualRoll={manualRoll} setManualRoll={setManualRoll} data={data} handleSalvarPreset={handleSalvarPreset} setIsSaving={setIsSaving} CTM_VERDE={CTM_VERDE} darkMode={darkMode} />}
      </AnimatePresence>
    </main>
  );
}