import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { Lock, ShieldAlert, KeyRound, CheckCircle2, X } from 'lucide-react';

export const ChildKioskGuard: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { activeMode, addNotification, addAuditLog } = useApp();
  const [isLocked, setIsLocked] = useState(false);
  const [pinInput, setPinInput] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  // Parent PIN default
  const PARENT_PIN = '4921';

  // Monitor tab visibility / window focus loss when STUDY_MODE or KIOSK is active
  useEffect(() => {
    const handleBlur = () => {
      if (activeMode === 'STUDY_MODE' || activeMode === 'EXAM_MODE') {
        setIsLocked(true);
        addAuditLog(
          'KIOSK_UNAUTHORIZED_APP_ATTEMPT',
          'Bola boshqa ilovaga o‘tishga urindi! Kiosk App Lock ishga tushirildi.',
          'WARNING'
        );
      }
    };

    window.addEventListener('blur', handleBlur);
    return () => window.removeEventListener('blur', handleBlur);
  }, [activeMode]);

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    if (pinInput === PARENT_PIN) {
      setIsLocked(false);
      setPinInput('');
      setErrorMsg('');
      addNotification('Kiosk Blokirovkasi Yechildi', 'Ota-ona PIN kodi muvaffaqiyatli tasdiqlandi.', 'SUCCESS');
    } else {
      setErrorMsg('Noto‘g‘ri PIN kod! Qayta urinib ko‘ring.');
      setPinInput('');
    }
  };

  return (
    <div className="relative min-h-screen">
      {children}

      {/* Kiosk App Lock Overlay */}
      {isLocked && (
        <div className="fixed inset-0 z-50 bg-slate-950/95 backdrop-blur-2xl flex items-center justify-center p-4 animate-fade-in">
          <div className="max-w-md w-full p-8 rounded-3xl bg-slate-900 border border-rose-500/40 shadow-2xl text-center space-y-6">
            <div className="w-16 h-16 rounded-2xl bg-rose-500/20 text-rose-400 border border-rose-500/30 flex items-center justify-center mx-auto shadow-lg shadow-rose-500/20">
              <Lock className="w-8 h-8" />
            </div>

            <div className="space-y-2">
              <h2 className="text-xl font-black text-white">Qat’iy Ilova Blokirovkasi (Kiosk Mode)</h2>
              <p className="text-xs text-slate-400 leading-relaxed">
                Ota-ona nazorati faol! Boshqa ilovalarga o‘tish taqiqlangan. Davom etish uchun ota-ona PIN kodini kiriting.
              </p>
            </div>

            <form onSubmit={handleUnlock} className="space-y-4">
              <div className="relative">
                <input
                  type="password"
                  maxLength={4}
                  value={pinInput}
                  onChange={(e) => setPinInput(e.target.value)}
                  placeholder="MAXFIY PIN (masalan: 4921)"
                  className="w-full text-center py-3.5 px-4 rounded-2xl bg-slate-950 border border-slate-700 text-white font-mono text-lg font-black tracking-widest focus:outline-none focus:border-rose-500"
                />
              </div>

              {errorMsg && <p className="text-xs font-bold text-rose-400">{errorMsg}</p>}

              <button
                type="submit"
                className="w-full py-3.5 rounded-2xl bg-rose-600 hover:bg-rose-500 text-white font-black text-xs transition shadow-lg shadow-rose-600/30"
              >
                Blokirovkadan Chiqarish
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
