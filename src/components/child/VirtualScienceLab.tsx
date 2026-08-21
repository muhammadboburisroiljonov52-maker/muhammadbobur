import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../../context/AppContext';
import {
  FlaskConical,
  Zap,
  Atom,
  RotateCcw,
  Sparkles,
  CheckCircle2,
  Award,
  Globe,
  Sun,
  Play,
  Pause,
  Sliders,
  Power,
  Lightbulb,
} from 'lucide-react';

export const VirtualScienceLab: React.FC = () => {
  const { addXP, addNotification } = useApp();

  const [activeTab, setActiveTab] = useState<'ASTRO' | 'CIRCUIT' | 'CHEM'>('ASTRO');

  // Astronomy Orbital Simulator state
  const [orbitSpeed, setOrbitSpeed] = useState<number>(1);
  const [gravityFactor, setGravityFactor] = useState<number>(1);
  const [isSimulatingAstro, setIsSimulatingAstro] = useState<boolean>(true);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Electrical Circuit State
  const [switchOn, setSwitchOn] = useState<boolean>(false);
  const [voltage, setVoltage] = useState<number>(12); // Volts
  const [resistance, setResistance] = useState<number>(6); // Ohms
  const currentAmps = switchOn ? (voltage / (resistance || 1)).toFixed(2) : '0.00';
  const bulbBrightness = switchOn ? Math.min(100, Math.round((voltage / 24) * 100)) : 0;

  // Chemistry Lab State
  const [selectedChem1, setSelectedChem1] = useState<string>('H2O');
  const [selectedChem2, setSelectedChem2] = useState<string>('Na');
  const [reactionResult, setReactionResult] = useState<string | null>(null);

  // Canvas animation for Orbital Mechanics (3D Astronomy Simulation)
  useEffect(() => {
    if (activeTab !== 'ASTRO') return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let angleMercury = 0;
    let angleVenus = 0;
    let angleEarth = 0;
    let angleMars = 0;

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const centerX = canvas.width / 2;
      const centerY = canvas.height / 2;

      // Sun
      ctx.beginPath();
      ctx.arc(centerX, centerY, 22, 0, Math.PI * 2);
      ctx.fillStyle = '#f59e0b';
      ctx.shadowColor = '#f59e0b';
      ctx.shadowBlur = 25;
      ctx.fill();

      // Sun Glow Text
      ctx.fillStyle = '#fff';
      ctx.font = 'bold 10px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('QUYOSH', centerX, centerY + 4);

      if (isSimulatingAstro) {
        angleMercury += 0.04 * orbitSpeed * gravityFactor;
        angleVenus += 0.025 * orbitSpeed * gravityFactor;
        angleEarth += 0.015 * orbitSpeed * gravityFactor;
        angleMars += 0.01 * orbitSpeed * gravityFactor;
      }

      const planets = [
        { name: 'Merkuriy', r: 50, angle: angleMercury, size: 4, color: '#94a3b8' },
        { name: 'Venera', r: 85, angle: angleVenus, size: 7, color: '#fba518' },
        { name: 'Yer', r: 125, angle: angleEarth, size: 8, color: '#3b82f6' },
        { name: 'Mars', r: 165, angle: angleMars, size: 6, color: '#ef4444' },
      ];

      planets.forEach((p) => {
        // Orbit line
        ctx.beginPath();
        ctx.arc(centerX, centerY, p.r, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(255,255,255,0.08)';
        ctx.lineWidth = 1;
        ctx.stroke();

        // Planet pos
        const px = centerX + Math.cos(p.angle) * p.r;
        const py = centerY + Math.sin(p.angle) * p.r;

        ctx.beginPath();
        ctx.arc(px, py, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = 10;
        ctx.fill();

        // Label
        ctx.fillStyle = '#cbd5e1';
        ctx.font = '9px sans-serif';
        ctx.fillText(p.name, px, py - p.size - 4);
      });

      animId = requestAnimationFrame(render);
    };

    render();

    return () => cancelAnimationFrame(animId);
  }, [activeTab, isSimulatingAstro, orbitSpeed, gravityFactor]);

  const handleMix = () => {
    if (selectedChem1 === 'H2O' && selectedChem2 === 'Na') {
      setReactionResult('💥 Portlash kabi reaksiya! Suv va Natriy birikib, Natriy gidroksidi (NaOH) va Vodorod gazi (H2) hosil qildi!');
      addXP(30, 'Kimyoviy Reaksiyani tajribada o‘tkazish');
    } else if (selectedChem1 === 'HCl' && selectedChem2 === 'NaOH') {
      setReactionResult('🧪 Neytrallanish reaksiyasi! Tuz (NaCl) va Suv (H2O) hosil bo‘ldi.');
      addXP(30, 'Kislota va Ishqor reaksiyasi');
    } else {
      setReactionResult('✨ Aralashma hosil bo‘ldi. Harorat va rang o‘zgarishi kuzatildi!');
      addXP(15, 'Eksperiment o‘tkazish');
    }
  };

  return (
    <div className="space-y-6 animate-fade-in max-w-5xl mx-auto">
      {/* Header */}
      <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-purple-500 to-pink-500 p-0.5 shadow-lg shadow-purple-500/20 flex items-center justify-center">
            <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center">
              <FlaskConical className="w-6 h-6 text-purple-400" />
            </div>
          </div>
          <div>
            <h2 className="text-lg font-black text-white">3D Virtual Ilmiy & Fizika Laboratoriyasi</h2>
            <p className="text-xs text-slate-400">Astronomiya orbitalari, Elektr zanjiri hamda Kimyoviy reaksiyalar simulyatsiyasi.</p>
          </div>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center gap-1.5 bg-slate-950 p-1.5 rounded-2xl border border-slate-800">
          <button
            onClick={() => setActiveTab('ASTRO')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
              activeTab === 'ASTRO' ? 'bg-purple-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Globe className="w-4 h-4" />
            <span>Astronomiya & Gravitatsiya</span>
          </button>

          <button
            onClick={() => setActiveTab('CIRCUIT')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
              activeTab === 'CIRCUIT' ? 'bg-amber-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Zap className="w-4 h-4" />
            <span>Elektr Zanjiri (Om Qonuni)</span>
          </button>

          <button
            onClick={() => setActiveTab('CHEM')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
              activeTab === 'CHEM' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            <FlaskConical className="w-4 h-4" />
            <span>Kimyo Reaktor</span>
          </button>
        </div>
      </div>

      {/* LAB 1: ASTRONOMY ORBITAL MECHANICS */}
      {activeTab === 'ASTRO' && (
        <div className="p-6 rounded-3xl bg-slate-950 border border-slate-800 space-y-4 text-center">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Sun className="w-4 h-4 text-amber-400" />
              <span>Quyosh Tizimi Orbital Harakati & Gravitatsiya Simulyatori</span>
            </h3>
            <button
              onClick={() => setIsSimulatingAstro(!isSimulatingAstro)}
              className="px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-xs font-bold text-slate-300 flex items-center gap-1.5 hover:text-white"
            >
              {isSimulatingAstro ? <Pause className="w-4 h-4 text-amber-400" /> : <Play className="w-4 h-4 text-emerald-400" />}
              <span>{isSimulatingAstro ? 'Pauza' : 'Davom ettirish'}</span>
            </button>
          </div>

          <div className="relative bg-slate-900/90 rounded-2xl border border-slate-800 overflow-hidden flex justify-center items-center py-4">
            <canvas ref={canvasRef} width={500} height={380} className="max-w-full" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-lg mx-auto text-xs text-left">
            <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
              <div className="flex justify-between text-slate-300 font-bold">
                <span>Orbitada Aylanish Tezligi:</span>
                <span className="text-purple-400 font-mono">{orbitSpeed}x</span>
              </div>
              <input
                type="range"
                min={0.2}
                max={3}
                step={0.1}
                value={orbitSpeed}
                onChange={(e) => setOrbitSpeed(parseFloat(e.target.value))}
                className="w-full accent-purple-500 cursor-pointer"
              />
            </div>

            <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
              <div className="flex justify-between text-slate-300 font-bold">
                <span>Gravitatsiya Tortish Kuchi:</span>
                <span className="text-amber-400 font-mono">{gravityFactor}G</span>
              </div>
              <input
                type="range"
                min={0.5}
                max={2.5}
                step={0.1}
                value={gravityFactor}
                onChange={(e) => setGravityFactor(parseFloat(e.target.value))}
                className="w-full accent-amber-500 cursor-pointer"
              />
            </div>
          </div>
        </div>
      )}

      {/* LAB 2: ELECTRICAL CIRCUIT SIMULATOR */}
      {activeTab === 'CIRCUIT' && (
        <div className="p-6 rounded-3xl bg-slate-950 border border-slate-800 space-y-6">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div>
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <Zap className="w-4 h-4 text-amber-400" />
                <span>Elektr Zanjiri va Om Qonuni (I = U / R)</span>
              </h3>
              <p className="text-xs text-slate-400">Kuchlanish va Qarshilikni o‘zgartirib, tok kuchi hamda lampochka yorug‘ligini kuzating.</p>
            </div>

            <button
              onClick={() => {
                setSwitchOn(!switchOn);
                if (!switchOn) addXP(20, 'Elektr zanjirini ulash');
              }}
              className={`px-4 py-2 rounded-xl text-xs font-black flex items-center gap-2 transition ${
                switchOn ? 'bg-emerald-500 text-slate-950 shadow-lg shadow-emerald-500/20' : 'bg-slate-800 text-slate-300'
              }`}
            >
              <Power className="w-4 h-4" />
              <span>{switchOn ? 'ZANJIR ULANGAN (ON)' : 'ZANJIR UZILGAN (OFF)'}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
            {/* Visual Circuit Stage */}
            <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 text-center space-y-4 relative">
              <div className="w-24 h-24 rounded-full mx-auto flex items-center justify-center transition-all duration-300" style={{
                backgroundColor: switchOn ? `rgba(245, 158, 11, ${bulbBrightness / 100})` : '#1e293b',
                boxShadow: switchOn ? `0 0 ${bulbBrightness}px rgba(245, 158, 11, 0.8)` : 'none'
              }}>
                <Lightbulb className={`w-12 h-12 ${switchOn ? 'text-amber-100' : 'text-slate-600'}`} />
              </div>

              <div>
                <span className="text-xs font-bold text-slate-400 block uppercase">Lampochka Yorug‘ligi</span>
                <span className="text-xl font-black text-amber-400 font-mono">{bulbBrightness}%</span>
              </div>
            </div>

            {/* Gauge & Sliders */}
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 flex justify-around text-center">
                <div>
                  <span className="text-[10px] text-slate-400 font-bold block uppercase">Kuchlanish (U)</span>
                  <span className="text-lg font-black text-blue-400 font-mono">{voltage} Volty</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 font-bold block uppercase">Qarshilik (R)</span>
                  <span className="text-lg font-black text-rose-400 font-mono">{resistance} Om</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 font-bold block uppercase">Tok Kuchi (I)</span>
                  <span className="text-lg font-black text-emerald-400 font-mono">{currentAmps} Amper</span>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 space-y-1 text-xs">
                <div className="flex justify-between text-slate-300 font-bold">
                  <span>Manba Kuchlanishi (Volt):</span>
                  <span className="text-blue-400 font-mono">{voltage}V</span>
                </div>
                <input
                  type="range"
                  min={3}
                  max={24}
                  value={voltage}
                  onChange={(e) => setVoltage(parseInt(e.target.value))}
                  className="w-full accent-blue-500 cursor-pointer"
                />
              </div>

              <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 space-y-1 text-xs">
                <div className="flex justify-between text-slate-300 font-bold">
                  <span>O‘tkazgich Qarshiligi (Om):</span>
                  <span className="text-rose-400 font-mono">{resistance}Ω</span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={20}
                  value={resistance}
                  onChange={(e) => setResistance(parseInt(e.target.value))}
                  className="w-full accent-rose-500 cursor-pointer"
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* LAB 3: CHEMISTRY REACTANT */}
      {activeTab === 'CHEM' && (
        <div className="p-8 rounded-3xl bg-slate-950 border border-slate-800 text-center space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-md mx-auto">
            <div>
              <label className="text-xs font-extrabold text-slate-400 block mb-2">1-Modda</label>
              <select
                value={selectedChem1}
                onChange={(e) => setSelectedChem1(e.target.value)}
                className="w-full p-3 rounded-xl bg-slate-900 text-xs font-bold text-white border border-slate-800"
              >
                <option value="H2O">💧 Suv (H2O)</option>
                <option value="HCl">🧪 Xlorid kislota (HCl)</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-extrabold text-slate-400 block mb-2">2-Modda</label>
              <select
                value={selectedChem2}
                onChange={(e) => setSelectedChem2(e.target.value)}
                className="w-full p-3 rounded-xl bg-slate-900 text-xs font-bold text-white border border-slate-800"
              >
                <option value="Na">✨ Natriy (Na)</option>
                <option value="NaOH">🧂 Natriy gidroksid (NaOH)</option>
              </select>
            </div>
          </div>

          <button
            onClick={handleMix}
            className="px-8 py-3 rounded-2xl bg-purple-600 hover:bg-purple-500 text-white font-black text-xs transition shadow-lg shadow-purple-500/25"
          >
            🥼 Moddalarni Aralashtirish (+30 XP)
          </button>

          {reactionResult && (
            <div className="p-5 rounded-2xl bg-purple-950/40 border border-purple-500/40 text-purple-200 text-xs font-bold leading-relaxed max-w-lg mx-auto animate-fade-in">
              {reactionResult}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
