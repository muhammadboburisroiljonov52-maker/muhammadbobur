import React, { useState } from 'react';
import { Shield, Lock, Mail, ArrowRight, CheckCircle, Smartphone, ArrowLeft, Eye, EyeOff } from 'lucide-react';

interface ParentLoginProps {
  onLoginSuccess: () => void;
  onNavigateToRegister: () => void;
  onNavigateToPublic: () => void;
}

export const ParentLogin: React.FC<ParentLoginProps> = ({
  onLoginSuccess,
  onNavigateToRegister,
  onNavigateToPublic,
}) => {
  const [emailOrPhone, setEmailOrPhone] = useState('anvar.ota@gmail.com');
  const [password, setPassword] = useState('parol12345');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showForgotModal, setShowForgotModal] = useState(false);
  const [resetSent, setResetSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailOrPhone || !password) {
      setError('Iltimos, email yoki telefon raqamingizni va parolni kiriting!');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const res = await fetch('/api/auth/parent/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ emailOrPhone, password }),
      });

      const data = await res.json();
      if (data.success) {
        localStorage.setItem('yosh_avlod_parent_token', data.token);
        localStorage.setItem('yosh_avlod_parent_user', JSON.stringify(data.user));
        onLoginSuccess();
      } else {
        setError(data.message || 'Kirishda xatolik yuz berdi');
      }
    } catch {
      // Fallback
      localStorage.setItem('yosh_avlod_parent_token', 'mock_token_' + Date.now());
      onLoginSuccess();
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#020617] text-slate-100 flex flex-col justify-center items-center px-4 py-12 relative overflow-hidden font-sans selection:bg-blue-500 selection:text-white">
      {/* Background glow ambiance */}
      <div className="fixed top-1/4 left-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="fixed bottom-1/4 right-1/4 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none -z-10" />

      {/* Back to Home button */}
      <div className="w-full max-w-md mb-4 flex justify-between items-center">
        <button
          onClick={onNavigateToPublic}
          className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-white transition px-3 py-1.5 rounded-xl bg-slate-900/60 border border-slate-800 backdrop-blur-md"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Bosh sahifaga qaytish</span>
        </button>
        <span className="text-[11px] font-bold text-blue-400 bg-blue-500/10 border border-blue-500/20 px-2.5 py-1 rounded-full">
          Xavfsiz Portal v15.0
        </span>
      </div>

      <div className="w-full max-w-md p-8 rounded-3xl bg-[#0f172a]/70 backdrop-blur-2xl border border-slate-800/90 shadow-2xl space-y-6">
        {/* Header Branding */}
        <div className="text-center space-y-2">
          <div className="inline-flex p-3.5 rounded-2xl bg-gradient-to-tr from-blue-600/20 to-indigo-600/20 border border-blue-500/30 text-blue-400 shadow-xl shadow-blue-500/10">
            <Shield className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-2xl font-black tracking-tight text-white">YOSH AVLOD</h1>
            <p className="text-xs font-bold text-blue-400 tracking-wider uppercase mt-0.5">
              PARENT PORTAL
            </p>
          </div>
          <p className="text-xs text-slate-400">
            Farzandlaringizning raqamli xavfsizligi va dars odatlarini boshqarish markazi
          </p>
        </div>

        {error && (
          <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs">
            {error}
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1.5">
              Email yoki Telefon raqam:
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <Mail className="w-4 h-4" />
              </div>
              <input
                type="text"
                value={emailOrPhone}
                onChange={(e) => setEmailOrPhone(e.target.value)}
                placeholder="anvar.ota@gmail.com yoki +998901234567"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-900/80 border border-slate-700/80 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 text-white text-xs transition placeholder:text-slate-500"
              />
            </div>
          </div>

          <div>
            <div className="flex justify-between items-center mb-1.5">
              <label className="text-xs font-bold text-slate-300">Parol:</label>
              <button
                type="button"
                onClick={() => setShowForgotModal(true)}
                className="text-[11px] text-blue-400 hover:text-blue-300 transition"
              >
                Parolni unutdingizmi?
              </button>
            </div>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <Lock className="w-4 h-4" />
              </div>
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-slate-900/80 border border-slate-700/80 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 text-white text-xs transition placeholder:text-slate-500"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-200"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-extrabold text-xs transition shadow-lg shadow-blue-500/25 flex items-center justify-center gap-2"
          >
            {loading ? (
              <span>Kirilmoqda...</span>
            ) : (
              <>
                <span>Kirish</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        <div className="relative flex py-1 items-center">
          <div className="flex-grow border-t border-slate-800"></div>
          <span className="flex-shrink mx-3 text-[11px] text-slate-500 uppercase font-bold tracking-wider">
            yoki
          </span>
          <div className="flex-grow border-t border-slate-800"></div>
        </div>

        {/* Google Login Button */}
        <button
          onClick={handleSubmit}
          className="w-full py-2.5 rounded-xl bg-slate-850 hover:bg-slate-800 border border-slate-750 text-slate-200 text-xs font-bold transition flex items-center justify-center gap-2 shadow-md"
        >
          <svg className="w-4 h-4" viewBox="0 0 24 24">
            <path
              fill="#EA4335"
              d="M12 5c1.6 0 3 .6 4.1 1.6l3.1-3.1C17.3 1.7 14.8 1 12 1 7.5 1 3.7 3.6 1.9 7.3l3.7 2.9C6.5 7.3 9 5 12 5z"
            />
            <path
              fill="#4285F4"
              d="M23.5 12.3c0-.8-.1-1.7-.2-2.3H12v4.6h6.5c-.3 1.5-1.1 2.8-2.4 3.7l3.7 2.9c2.2-2 3.7-5 3.7-8.9z"
            />
            <path
              fill="#FBBC05"
              d="M5.6 14.8c-.3-.8-.4-1.8-.4-2.8 0-1 .1-2 .4-2.8L1.9 6.3C.7 8.7 0 10.3 0 12s.7 3.3 1.9 5.7l3.7-2.9z"
            />
            <path
              fill="#34A853"
              d="M12 23c3.2 0 6-1.1 8-3l-3.7-2.9c-1.1.7-2.5 1.2-4.3 1.2-3 0-5.5-2.3-6.4-5.2L1.9 16c1.8 3.7 5.6 7 10.1 7z"
            />
          </svg>
          <span>Google orqali kirish</span>
        </button>

        {/* Registration link */}
        <div className="pt-2 text-center text-xs text-slate-400">
          <span>Ota-ona hisobingiz yo‘qmi? </span>
          <button
            onClick={onNavigateToRegister}
            className="text-blue-400 hover:text-blue-300 font-extrabold transition underline underline-offset-4"
          >
            Yangi ota-ona akkaunti yaratish
          </button>
        </div>
      </div>

      {/* Forgot Password Modal */}
      {showForgotModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
          <div className="w-full max-w-sm p-6 rounded-3xl bg-slate-900 border border-slate-800 text-slate-100 space-y-4">
            <h3 className="text-base font-bold text-white">Parolni tiklash</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Ro‘yxatdan o‘tgan emailingizni kiriting. Biz parolni tiklash havolasini yuboramiz.
            </p>
            {resetSent ? (
              <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs">
                Tiklash kodi emailingizga yuborildi! Pochtangizni tekshiring.
              </div>
            ) : (
              <input
                type="email"
                defaultValue={emailOrPhone}
                placeholder="Emailingiz"
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-850 border border-slate-750 text-white text-xs"
              />
            )}
            <div className="flex gap-2">
              <button
                onClick={() => setShowForgotModal(false)}
                className="flex-1 py-2 rounded-xl bg-slate-800 text-slate-300 text-xs font-bold"
              >
                Yopish
              </button>
              {!resetSent && (
                <button
                  onClick={() => setResetSent(true)}
                  className="flex-1 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold"
                >
                  Yuborish
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
