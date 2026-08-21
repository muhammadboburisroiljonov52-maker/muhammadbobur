import React from 'react';
import { Sparkles, BrainCircuit, Activity, ShieldCheck, Zap, Server } from 'lucide-react';

export const AdminAITelemetry: React.FC = () => {
  const models = [
    { name: 'Gemini 3.7 Flash', purpose: 'Mentor AI, Parent Insights, Quiz Tutor', latency: '42ms', tokensToday: '1,420,500', errorRate: '0.01%', status: 'OPTIMAL' },
    { name: 'Gemini 3.5 Pro (Fallback)', purpose: 'Complex code analysis & Startup Pitch', latency: '110ms', tokensToday: '320,100', errorRate: '0.00%', status: 'OPTIMAL' },
  ];

  return (
    <div className="space-y-6 animate-fade-in max-w-7xl mx-auto">
      <div className="p-6 rounded-3xl bg-[#0f172a]/70 backdrop-blur-xl border border-purple-500/20 shadow-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-black text-white">AI Engine & Gemini Server Telemetriyasi</h1>
            <span className="px-2.5 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 text-xs font-bold border border-cyan-500/30">
              Real-Time AI Telemetry
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Server-side Google GenAI SDK ulanish holati, token iste’moli va javob tezligi
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {models.map((m, idx) => (
          <div
            key={idx}
            className="p-6 rounded-3xl bg-[#0f172a]/60 backdrop-blur-xl border border-slate-800/80 shadow-2xl space-y-4"
          >
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400">
                  <BrainCircuit className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-extrabold text-white text-base">{m.name}</h3>
                  <span className="text-xs text-slate-400">{m.purpose}</span>
                </div>
              </div>
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[10px] font-bold">
                {m.status}
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2 text-xs pt-2">
              <div className="p-3 rounded-xl bg-slate-850/60 border border-slate-800">
                <span className="text-slate-400 block text-[10px]">O‘rtacha Latency</span>
                <span className="font-bold text-white font-mono">{m.latency}</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-850/60 border border-slate-800">
                <span className="text-slate-400 block text-[10px]">Bugungi Tokenlar</span>
                <span className="font-bold text-cyan-300 font-mono">{m.tokensToday}</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-850/60 border border-slate-800">
                <span className="text-slate-400 block text-[10px]">Xatolik foizi</span>
                <span className="font-bold text-emerald-400 font-mono">{m.errorRate}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
