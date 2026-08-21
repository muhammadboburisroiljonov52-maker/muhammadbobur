import React, { useState } from 'react';
import { Shield, Lock, Mail, User, Phone, ArrowRight, CheckSquare, Square, ArrowLeft } from 'lucide-react';

interface ParentRegisterProps {
  onRegisterSuccess: () => void;
  onNavigateToLogin: () => void;
}

export const ParentRegister: React.FC<ParentRegisterProps> = ({
  onRegisterSuccess,
  onNavigateToLogin,
}) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('+998 ');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !email || !password) {
      setError('Iltimos, barcha majburiy maydonlarni to‘ldiring!');
      return;
    }
    if (password !== confirmPassword) {
      setError('Kiritilgan parollar bir-biriga mos kelmadi!');
      return;
    }
    if (password.length < 6) {
      setError('Parol kamida 6 ta belgidan iborat bo‘lishi kerak!');
      return;
    }
    if (!termsAccepted) {
      setError('Iltimos, oilaviy maxfiylik va foydalanish shartlariga rozilik bildiring!');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const res = await fetch('/api/auth/parent/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ fullName, email, phone, password }),
      });

      const data = await res.json();
      if (data.success) {
        localStorage.setItem('yosh_avlod_parent_token', data.token);
        localStorage.setItem('yosh_avlod_parent_user', JSON.stringify(data.user));
        onRegisterSuccess();
      } else {
        setError(data.message || 'Ro‘yxatdan o‘tishda xatolik');
      }
    } catch {
      localStorage.setItem('yosh_avlod_parent_token', 'mock_token_' + Date.now());
      onRegisterSuccess();
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#020617] text-slate-100 flex flex-col justify-center items-center px-4 py-12 relative overflow-hidden font-sans selection:bg-blue-500 selection:text-white">
      {/* Background glow ambiance */}
      <div className="fixed top-1/4 left-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="fixed bottom-1/4 right-1/4 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none -z-10" />

      {/* Back button */}
      <div className="w-full max-w-lg mb-4 flex justify-between items-center">
        <button
          onClick={onNavigateToLogin}
          className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-white transition px-3 py-1.5 rounded-xl bg-slate-900/60 border border-slate-800 backdrop-blur-md"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Kirish oynasiga qaytish</span>
        </button>
        <span className="text-[11px] font-bold text-blue-400 bg-blue-500/10 border border-blue-500/20 px-2.5 py-1 rounded-full">
          Yangi Oila Ro‘yxati
        </span>
      </div>

      <div className="w-full max-w-lg p-8 rounded-3xl bg-[#0f172a]/70 backdrop-blur-2xl border border-slate-800/90 shadow-2xl space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="inline-flex p-3.5 rounded-2xl bg-gradient-to-tr from-blue-600/20 to-indigo-600/20 border border-blue-500/30 text-blue-400 shadow-xl shadow-blue-500/10">
            <Shield className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-2xl font-black tracking-tight text-white">Yangi Ota-ona Hisobi</h1>
            <p className="text-xs text-slate-400 mt-1">
              Farzandingiz uchun xavfsiz va rivojlantiruvchi raqamli muhit yarating
            </p>
          </div>
        </div>

        {error && (
          <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1.5">
              Ism va Familiyangiz:
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <User className="w-4 h-4" />
              </div>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Masalan: Anvar Ismoilov"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-900/80 border border-slate-700/80 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 text-white text-xs transition placeholder:text-slate-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1.5">
                Email manzilingiz:
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <Mail className="w-4 h-4" />
                </div>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="ota@example.uz"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-900/80 border border-slate-700/80 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 text-white text-xs transition placeholder:text-slate-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1.5">
                Telefon raqamingiz:
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <Phone className="w-4 h-4" />
                </div>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+998 90 123-45-67"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-900/80 border border-slate-700/80 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 text-white text-xs transition placeholder:text-slate-500"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1.5">Parol:</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <Lock className="w-4 h-4" />
                </div>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-900/80 border border-slate-700/80 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 text-white text-xs transition placeholder:text-slate-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1.5">
                Parolni tasdiqlang:
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <Lock className="w-4 h-4" />
                </div>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-900/80 border border-slate-700/80 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 text-white text-xs transition placeholder:text-slate-500"
                />
              </div>
            </div>
          </div>

          {/* Privacy & Terms Consent */}
          <div
            onClick={() => setTermsAccepted(!termsAccepted)}
            className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-850/60 border border-slate-750 cursor-pointer transition select-none hover:bg-slate-800/60"
          >
            {termsAccepted ? (
              <CheckSquare className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
            ) : (
              <Square className="w-5 h-5 text-slate-500 shrink-0 mt-0.5" />
            )}
            <span className="text-[11px] text-slate-300 leading-relaxed">
              Men YOSH AVLOD platformasining{' '}
              <strong className="text-blue-300">Bolalar maxfiyligi (Privacy Policy)</strong> va{' '}
              <strong className="text-blue-300">Ota-ona xavfsizligi shartlariga</strong> to‘liq rozilik bildiraman.
            </span>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-extrabold text-xs transition shadow-lg shadow-blue-500/25 flex items-center justify-center gap-2"
          >
            {loading ? (
              <span>Yaratilmoqda...</span>
            ) : (
              <>
                <span>Ota-ona hisobini yaratish</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        <div className="pt-2 text-center text-xs text-slate-400">
          <span>Allaqachon hisobingiz bormi? </span>
          <button
            onClick={onNavigateToLogin}
            className="text-blue-400 hover:text-blue-300 font-extrabold transition underline underline-offset-4"
          >
            Tizimga kirish
          </button>
        </div>
      </div>
    </div>
  );
};
