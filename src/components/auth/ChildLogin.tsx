import React, { useState } from 'react';
import { Sparkles, Gamepad2, ArrowRight, Shield, Rocket } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';

interface ChildLoginProps {
  onLoginSuccess: () => void;
  onNavigateToPublic: () => void;
}

export const ChildLogin: React.FC<ChildLoginProps> = ({ onLoginSuccess, onNavigateToPublic }) => {
  const { t } = useLanguage();
  const [username, setUsername] = useState('');
  const [pin, setPin] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (!username.trim() || !pin.trim()) {
      setError('Iltimos, ism va PIN kodni kiriting!');
      return;
    }
    
    setIsLoading(true);
    
    // Simulate network request
    setTimeout(() => {
      setIsLoading(false);
      if (username.toLowerCase() === 'admin' && pin === '1234') {
        // Child successful authentication
        localStorage.setItem('yosh_avlod_child_token', 'demo-child-token');
        onLoginSuccess();
      } else if (pin.length >= 4) {
        // Accept any generic input for demo purposes
        localStorage.setItem('yosh_avlod_child_token', 'demo-child-token');
        onLoginSuccess();
      } else {
        setError('PIN kod noto‘g‘ri (kamida 4 ta raqam bo‘lishi kerak).');
      }
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-[#020617] flex flex-col items-center justify-center p-4 relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none -z-10" />
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none -z-10" />

      <div className="w-full max-w-md bg-[#0f172a]/80 backdrop-blur-2xl border border-slate-800/80 p-8 rounded-3xl shadow-2xl shadow-cyan-900/20">
        
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-400 to-blue-500 text-white mb-4 shadow-lg shadow-cyan-500/30">
            <Rocket className="w-8 h-8" />
          </div>
          <h1 className="text-2xl font-black text-white">{t('auth.child.title')}</h1>
          <p className="text-sm text-slate-400 mt-2">{t('auth.child.subtitle')}</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-5">
          {error && (
            <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-sm font-bold text-center">
              {error}
            </div>
          )}

          <div>
            <label className="block text-xs font-bold text-slate-400 mb-1.5 uppercase tracking-wide">
              {t('auth.child.username')}
            </label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full bg-[#1e293b] border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition placeholder:text-slate-500 font-medium"
              placeholder="Masalan: Azizbek"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-400 mb-1.5 uppercase tracking-wide">
              {t('auth.child.pin')}
            </label>
            <input
              type="password"
              value={pin}
              onChange={(e) => setPin(e.target.value)}
              className="w-full bg-[#1e293b] border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition placeholder:text-slate-500 font-medium tracking-widest text-center text-lg"
              placeholder="****"
              maxLength={6}
              required
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-white font-bold py-3.5 px-4 rounded-xl shadow-lg shadow-cyan-500/25 transition-all flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <>
                <Gamepad2 className="w-5 h-5" />
                <span>{t('auth.child.login_btn')}</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-slate-800 text-center">
          <button
            onClick={onNavigateToPublic}
            className="text-sm font-bold text-slate-400 hover:text-white transition flex items-center justify-center gap-2 mx-auto"
          >
            <Shield className="w-4 h-4" />
            <span>{t('auth.back')}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
