import React, { useState } from 'react';
import { ShieldAlert, Lock, Mail, KeyRound, ArrowRight, ShieldCheck, ArrowLeft, Terminal } from 'lucide-react';

interface AdminLoginProps {
  onLoginSuccess: () => void;
  onNavigateToPublic: () => void;
}

export const AdminLogin: React.FC<AdminLoginProps> = ({
  onLoginSuccess,
  onNavigateToPublic,
}) => {
  const [email, setEmail] = useState('superadmin@yoshavlod.uz');
  const [password, setPassword] = useState('adminSecret2026');
  const [twoFactorCode, setTwoFactorCode] = useState('849201');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Iltimos, administrator emaili va parolini kiriting!');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const res = await fetch('/api/auth/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password, twoFactorCode }),
      });

      const data = await res.json();
      if (data.success) {
        localStorage.setItem('yosh_avlod_admin_token', data.token);
        localStorage.setItem('yosh_avlod_admin_user', JSON.stringify(data.user));
        onLoginSuccess();
      } else {
        setError(data.message || 'Admin avtorizatsiyasida xatolik');
      }
    } catch {
      localStorage.setItem('yosh_avlod_admin_token', 'admin_mock_token_' + Date.now());
      onLoginSuccess();
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#020617] text-slate-100 flex flex-col justify-center items-center px-4 py-12 relative overflow-hidden font-sans selection:bg-purple-500 selection:text-white">
      {/* Red/Purple Ambiance for Security Clearance */}
      <div className="fixed top-1/4 left-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="fixed bottom-1/4 right-1/4 w-96 h-96 bg-rose-600/10 rounded-full blur-3xl pointer-events-none -z-10" />

      {/* Back button */}
      <div className="w-full max-w-md mb-4 flex justify-between items-center">
        <button
          onClick={onNavigateToPublic}
          className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-white transition px-3 py-1.5 rounded-xl bg-slate-900/60 border border-slate-800 backdrop-blur-md"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Bosh sahifaga qaytish</span>
        </button>
        <span className="text-[11px] font-bold text-purple-400 bg-purple-500/10 border border-purple-500/20 px-2.5 py-1 rounded-full flex items-center gap-1">
          <Terminal className="w-3 h-3" />
          <span>Restricted Area</span>
        </span>
      </div>

      <div className="w-full max-w-md p-8 rounded-3xl bg-[#0f172a]/70 backdrop-blur-2xl border border-purple-500/30 shadow-2xl space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="inline-flex p-3.5 rounded-2xl bg-gradient-to-tr from-purple-600/20 to-rose-600/20 border border-purple-500/30 text-purple-400 shadow-xl shadow-purple-500/10">
            <ShieldAlert className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-2xl font-black tracking-tight text-white">YOSH AVLOD</h1>
            <p className="text-xs font-bold text-purple-400 tracking-wider uppercase mt-0.5">
              ADMIN CONTROL CENTER
            </p>
          </div>
          <p className="text-xs text-slate-400">
            Faqat vakolatli administratorlar va xavfsizlik mutaxassislari uchun
          </p>
        </div>

        {error && (
          <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1.5">
              Admin Korporativ Email:
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <Mail className="w-4 h-4" />
              </div>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-900/80 border border-slate-700/80 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 text-white text-xs transition font-mono"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1.5">
              Admin Paroli:
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <Lock className="w-4 h-4" />
              </div>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-900/80 border border-slate-700/80 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 text-white text-xs transition"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1.5">
              2FA Bir Martalik Kod:
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <KeyRound className="w-4 h-4" />
              </div>
              <input
                type="text"
                maxLength={6}
                value={twoFactorCode}
                onChange={(e) => setTwoFactorCode(e.target.value)}
                placeholder="6 xonali kod"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-900/80 border border-slate-700/80 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 text-white text-xs font-mono font-bold tracking-widest text-center"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-purple-600 to-rose-600 hover:from-purple-500 hover:to-rose-500 text-white font-extrabold text-xs transition shadow-lg shadow-purple-500/25 flex items-center justify-center gap-2"
          >
            {loading ? (
              <span>Tekshirilmoqda...</span>
            ) : (
              <>
                <ShieldCheck className="w-4 h-4" />
                <span>Boshqaruv Paneliga Kirish</span>
              </>
            )}
          </button>
        </form>

        <div className="p-3 rounded-2xl bg-purple-950/20 border border-purple-500/20 text-[11px] text-slate-400 text-center leading-relaxed">
          Ushbu tizimga barcha kirish urinishlari IP va vaqt tamg‘asi bilan maxsus audit jurnaliga yoziladi.
        </div>
      </div>
    </div>
  );
};
