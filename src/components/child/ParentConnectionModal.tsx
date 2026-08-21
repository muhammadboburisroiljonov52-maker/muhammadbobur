import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { ShieldCheck, Smartphone, CheckCircle, AlertCircle, X, KeyRound, QrCode } from 'lucide-react';

interface ParentConnectionModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ParentConnectionModal: React.FC<ParentConnectionModalProps> = ({ isOpen, onClose }) => {
  const { activeChild, addAuditLog, addNotification } = useApp();
  const [pairingCode, setPairingCode] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [isPairedSuccess, setIsPairedSuccess] = useState(false);

  if (!isOpen) return null;

  const handlePairSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanCode = pairingCode.trim().toUpperCase();

    if (cleanCode.length < 6) {
      setStatusMessage({
        type: 'error',
        text: 'Iltimos, ota-onangiz bergan 6 yoki 9 belgili kodni kiriting (Masalan: YA-482-731)',
      });
      return;
    }

    setIsSubmitting(true);
    setStatusMessage(null);

    try {
      const res = await fetch('/api/pairing/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          code: cleanCode,
          deviceModel: navigator.userAgent.includes('Mobile') ? 'Mobil Qurilma' : 'Kompyuter / Noutbuk',
          platform: navigator.platform,
        }),
      });

      const data = await res.json();
      if (data.success) {
        setIsPairedSuccess(true);
        setStatusMessage({
          type: 'success',
          text: `Muvaffaqiyatli bog‘landi! Oila: "${data.familyName}". Qoidalar va xavfsizlik nazorati faollashtirildi.`,
        });
        addNotification(
          'Ota-ona bilan ulandi!',
          `Qurilma ota-ona profiliga muvaffaqiyatli bog‘landi (${data.familyName}).`,
          'SUCCESS'
        );
        addAuditLog('DEVICE_PAIR_SUCCESS', `Farzand (${activeChild.name}) ota-ona kodi orqali bog‘landi`);
      } else {
        setStatusMessage({
          type: 'error',
          text: data.message || 'Kiritilgan kod eskirgan yoki noto‘g‘ri. Ota-onangizdan yangi kod so‘rang.',
        });
      }
    } catch {
      setStatusMessage({
        type: 'error',
        text: 'Tarmoq xatosi yoki server bilan bog\'lanib bo\'lmadi.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-md p-6 rounded-3xl bg-[#0f172a]/90 border border-cyan-500/40 shadow-2xl backdrop-blur-2xl text-slate-100">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-xl bg-slate-800/60 hover:bg-slate-800 text-slate-400 hover:text-white transition"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Icon & Title */}
        <div className="text-center space-y-2 mb-6">
          <div className="inline-flex p-3.5 rounded-2xl bg-gradient-to-tr from-cyan-500/20 to-blue-500/20 border border-cyan-500/30 text-cyan-400 shadow-lg shadow-cyan-500/10">
            <ShieldCheck className="w-8 h-8" />
          </div>
          <h2 className="text-xl font-black text-white">Parent Bilan Ulanish</h2>
          <p className="text-xs text-slate-400 leading-relaxed">
            Ota-onangiz ilovasidagi <strong className="text-cyan-300">"Qurilma qo‘shish"</strong> bo‘limida ko‘rsatilgan vaqtinchalik kodni kiriting
          </p>
        </div>

        {isPairedSuccess ? (
          <div className="space-y-4 py-2 text-center">
            <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 space-y-2">
              <CheckCircle className="w-10 h-10 mx-auto text-emerald-400 animate-bounce" />
              <h3 className="font-extrabold text-sm text-white">Ulanish Muvaffaqiyatli!</h3>
              <p className="text-xs text-emerald-200/90 leading-relaxed">
                Ushbu qurilma ota-onangizning nazorat xonasi bilan xavfsiz bog‘landi. Dars vaqtlari va o‘yin me’yorlari avtomatik sinxronlashadi.
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-800/50 border border-slate-700/60 text-left text-xs space-y-1.5">
              <div className="flex justify-between">
                <span className="text-slate-400">Holat:</span>
                <span className="text-emerald-400 font-bold">Faol & Himoyalangan</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Oila kodi:</span>
                <span className="text-cyan-300 font-mono font-bold">#FAM-8492</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Sinxronizatsiya:</span>
                <span className="text-slate-300">Har 5 daqiqada</span>
              </div>
            </div>

            <button
              onClick={onClose}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-black text-xs transition shadow-lg shadow-cyan-500/25"
            >
              Tushunarli, Davom Etish
            </button>
          </div>
        ) : (
          <form onSubmit={handlePairSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-2">
                6 yoki 9 xonali Ulash Kodi:
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <KeyRound className="w-4 h-4 text-cyan-400" />
                </div>
                <input
                  type="text"
                  value={pairingCode}
                  onChange={(e) => setPairingCode(e.target.value.toUpperCase())}
                  placeholder="Masalan: YA-482-731"
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-900/80 border border-slate-700 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/20 text-white font-mono font-bold text-center tracking-widest text-base transition placeholder:tracking-normal placeholder:font-sans placeholder:text-xs placeholder:text-slate-500"
                  maxLength={12}
                />
              </div>
            </div>

            {statusMessage && (
              <div
                className={`p-3 rounded-xl text-xs flex items-start gap-2 ${
                  statusMessage.type === 'error'
                    ? 'bg-rose-500/10 border border-rose-500/30 text-rose-300'
                    : 'bg-emerald-500/10 border border-emerald-500/30 text-emerald-300'
                }`}
              >
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{statusMessage.text}</span>
              </div>
            )}

            <div className="p-3 rounded-xl bg-slate-800/40 border border-slate-700/50 text-[11px] text-slate-400 space-y-1">
              <div className="flex items-center gap-1.5 text-slate-300 font-bold">
                <Smartphone className="w-3.5 h-3.5 text-cyan-400" />
                <span>Qanday ulanadi?</span>
              </div>
              <p>1. Ota-onangiz o‘z telefonlarida Parent Portalga kiradilar.</p>
              <p>2. "Qurilmalar" bo‘limida "Qurilma qo‘shish" tugmasini bosadilar.</p>
              <p>3. Chiqqan kodni bu yerga kiriting va tasdiqlang.</p>
            </div>

            <button
              type="submit"
              disabled={isSubmitting || !pairingCode}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 disabled:opacity-50 text-white font-black text-xs transition shadow-lg shadow-cyan-500/25 flex items-center justify-center gap-2"
            >
              {isSubmitting ? (
                <span>Tekshirilmoqda...</span>
              ) : (
                <>
                  <ShieldCheck className="w-4 h-4" />
                  <span>Ota-ona Bilan Bog‘lash</span>
                </>
              )}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
