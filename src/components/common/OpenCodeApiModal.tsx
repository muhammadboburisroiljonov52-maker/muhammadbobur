import React, { useEffect } from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import {
  Cpu,
  Wifi,
  CheckCircle2,
  AlertCircle,
  X,
  Server,
  Activity,
  Shield,
  Zap,
  RefreshCw,
} from 'lucide-react';

interface OpenCodeApiModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const OpenCodeApiModal: React.FC<OpenCodeApiModalProps> = ({ isOpen, onClose }) => {
  const { t } = useLanguage();

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md animate-fade-in">
      <div
        className="w-full max-w-xl rounded-3xl bg-[#0D1428] border border-cyan-500/30 shadow-[0_0_50px_rgba(0,217,255,0.2)] p-6 space-y-6 relative overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400 shadow-[0_0_20px_rgba(0,214,143,0.3)]">
              <Cpu className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-black text-white flex items-center gap-2">
                <span>OpenCode MDM & Telemetry API</span>
                <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-mono border border-emerald-500/40">
                  ONLINE v20.0
                </span>
              </h3>
              <p className="text-xs text-slate-400">Parental Control & Device Synchronization Gateway</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Live Metrics */}
        <div className="grid grid-cols-3 gap-3">
          <div className="p-3.5 rounded-2xl bg-[#090E20] border border-slate-800 text-center">
            <span className="text-[10px] font-mono text-slate-400 uppercase block">Protokol</span>
            <span className="text-sm font-black text-cyan-400 font-mono mt-1 block">WSS / REST v2</span>
          </div>
          <div className="p-3.5 rounded-2xl bg-[#090E20] border border-slate-800 text-center">
            <span className="text-[10px] font-mono text-slate-400 uppercase block">Kechikish (Latency)</span>
            <span className="text-sm font-black text-emerald-400 font-mono mt-1 block">18 ms</span>
          </div>
          <div className="p-3.5 rounded-2xl bg-[#090E20] border border-slate-800 text-center">
            <span className="text-[10px] font-mono text-slate-400 uppercase block">Sinxronizatsiya</span>
            <span className="text-sm font-black text-purple-400 font-mono mt-1 block">100% Real-time</span>
          </div>
        </div>

        {/* API Services Status List */}
        <div className="space-y-2">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
            Bog‘langan Xizmatlar:
          </span>
          <div className="space-y-2">
            {[
              { name: 'Device Policy & MDM Engine', endpoint: '/api/v1/mdm/policies', status: 'Online', code: 200 },
              { name: 'App & Game Activity Telemetry', endpoint: '/api/v1/activity/stream', status: 'Streaming', code: 200 },
              { name: 'AI Family Brain (Gemini 2.5)', endpoint: '/api/v1/ai/brain', status: 'Connected', code: 200 },
              { name: 'Screen Time & Smart Balance Hub', endpoint: '/api/v1/screentime/sync', status: 'Active', code: 200 },
            ].map((svc, i) => (
              <div
                key={i}
                className="p-3 rounded-2xl bg-[#090E20] border border-slate-800/80 flex items-center justify-between"
              >
                <div className="flex items-center gap-2.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <div>
                    <span className="text-xs font-bold text-white block">{svc.name}</span>
                    <span className="text-[10px] font-mono text-slate-400">{svc.endpoint}</span>
                  </div>
                </div>
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                  {svc.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-4 border-t border-slate-800 text-xs">
          <span className="text-slate-400 flex items-center gap-1.5">
            <Shield className="w-3.5 h-3.5 text-cyan-400" />
            256-bit AES shifrlangan kanal
          </span>
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-bold hover:shadow-[0_0_20px_rgba(0,217,255,0.3)] transition"
          >
            {t('ui.close', 'Yopish')}
          </button>
        </div>
      </div>
    </div>
  );
};
