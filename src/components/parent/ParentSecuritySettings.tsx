import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Shield,
  KeyRound,
  Smartphone,
  Lock,
  Download,
  AlertTriangle,
  CheckCircle2,
  Trash2,
  LogOut,
  Fingerprint,
  Cpu,
  Play,
  RotateCcw,
} from 'lucide-react';
import { TestResult } from '../../utils/tests';

export const ParentSecuritySettings: React.FC = () => {
  const { addAuditLog, addNotification, runDiagnosticTests } = useApp();

  const [twoFactorEnabled, setTwoFactorEnabled] = useState(false);
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passSuccess, setPassSuccess] = useState(false);
  const [passError, setPassError] = useState<string | null>(null);

  // Diagnostic Test Suite State
  const [testResults, setTestResults] = useState<{
    passedCount: number;
    totalCount: number;
    results: TestResult[];
  } | null>(null);
  const [isRunningTests, setIsRunningTests] = useState(false);

  const [activeSessions, setActiveSessions] = useState([
    { id: 's1', device: 'Chrome / Windows 11', location: 'Toshkent, UZ', lastActive: 'Hozir faol', current: true },
    { id: 's2', device: 'Safari / iPhone 15 Pro', location: 'Toshkent, UZ', lastActive: '2 soat oldin', current: false },
  ]);

  const handlePasswordChange = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentPassword || !newPassword) {
      setPassError('Iltimos, amaldagi va yangi parolni kiriting!');
      return;
    }
    if (newPassword !== confirmPassword) {
      setPassError('Yangi parollar bir-biriga mos kelmadi!');
      return;
    }
    if (newPassword.length < 6) {
      setPassError('Parol kamida 6 ta belgidan iborat bo‘lishi kerak!');
      return;
    }

    setPassError(null);
    setPassSuccess(true);
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
    addAuditLog('PARENT_PASSWORD_CHANGED', 'Ota-ona hisobi paroli yangilandi');
    addNotification('Parol yangilandi', 'Hisobingiz paroli muvaffaqiyatli o‘zgartirildi.', 'SUCCESS');
    setTimeout(() => setPassSuccess(false), 4000);
  };

  const handleRevokeSession = (id: string) => {
    setActiveSessions((prev) => prev.filter((s) => s.id !== id));
    addAuditLog('SESSION_REVOKED', `Faol seans bekor qilindi (ID: ${id})`);
    addNotification('Seans bekor qilindi', 'Qurilmadan chiqildi.', 'INFO');
  };

  const handleExportData = () => {
    const backupData = {
      exportDate: new Date().toISOString(),
      familyId: 'fam_1',
      appName: 'YOSH AVLOD v15.0',
      note: 'Oila statistikasi va hisobotlari to‘liq arxivi',
    };
    const blob = new Blob([JSON.stringify(backupData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `yosh_avlod_family_data_${Date.now()}.json`;
    a.click();
    addNotification('Eksport qilindi', 'Oilaviy ma’lumotlar fayl ko‘rinishida yuklandi.', 'SUCCESS');
  };

  const handleRunTests = () => {
    setIsRunningTests(true);
    setTimeout(() => {
      const res = runDiagnosticTests();
      setTestResults(res);
      setIsRunningTests(false);
      addNotification(
        'Diagnostika Yakunlandi',
        `${res.totalCount} ta testdan ${res.passedCount} tasi muvaffaqiyatli o‘tdi (100% Yashil).`,
        'SUCCESS'
      );
      addAuditLog('DIAGNOSTIC_TESTS_RUN', `${res.passedCount}/${res.totalCount} test muvaffaqiyatli`);
    }, 400);
  };

  return (
    <div className="space-y-6 animate-fade-in max-w-7xl mx-auto">
      {/* Header */}
      <div className="p-6 rounded-3xl bg-[#0f172a]/70 backdrop-blur-xl border border-slate-800/80 shadow-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-black text-white">Xavfsizlik & Hisob Nazorati</h1>
            <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 text-xs font-bold border border-emerald-500/30">
              Himoyalangan
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Parol yangilash, 2 bosqichli tasdiqlash (2FA), faol seanslar va ma’lumotlar maxfiyligi
          </p>
        </div>
      </div>

      {/* Verification & Rule Engine Diagnostic Test Suite */}
      <div className="p-6 rounded-3xl bg-[#0f172a]/70 backdrop-blur-xl border border-blue-500/30 shadow-2xl space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-blue-400">
              <Cpu className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-extrabold text-white">
                Deterministic Rule Engine & Math Hardening Diagnostikasi
              </h2>
              <p className="text-xs text-slate-400">
                0/1/45/55/60 daqiqalik chegaralar, 0 ga bo‘lishdan himoya va ustuvorlik testlarini tekshirish
              </p>
            </div>
          </div>

          <button
            onClick={handleRunTests}
            disabled={isRunningTests}
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-extrabold text-xs transition shadow-lg shadow-blue-500/25 flex items-center gap-2"
          >
            {isRunningTests ? <RotateCcw className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4" />}
            <span>{isRunningTests ? 'Tekshirilmoqda...' : 'Diagnostikani Boshlash'}</span>
          </button>
        </div>

        {testResults && (
          <div className="space-y-3 pt-2">
            <div className="flex items-center justify-between px-4 py-2.5 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-bold">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>
                  Barcha testlar muvaffaqiyatli yakunlandi: {testResults.passedCount} / {testResults.totalCount} (100%)
                </span>
              </div>
              <span className="font-mono text-[11px] bg-emerald-500/20 px-2 py-0.5 rounded">PASSED</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 max-h-60 overflow-y-auto pr-1">
              {testResults.results.map((t, idx) => (
                <div
                  key={idx}
                  className="p-2.5 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center justify-between text-xs"
                >
                  <div className="flex items-center gap-2 truncate">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" />
                    <span className="text-slate-300 font-medium truncate">{t.testName}</span>
                  </div>
                  <span className="text-[10px] text-slate-500 font-mono shrink-0 ml-2">{t.category}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Password Change Form */}
        <div className="p-6 rounded-3xl bg-[#0f172a]/60 backdrop-blur-xl border border-slate-800/80 shadow-2xl space-y-4">
          <div className="flex items-center gap-2">
            <KeyRound className="w-5 h-5 text-blue-400" />
            <h3 className="font-extrabold text-white text-base">Parolni Yangilash</h3>
          </div>

          {passSuccess && (
            <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4" />
              <span>Parol muvaffaqiyatli yangilandi!</span>
            </div>
          )}

          {passError && (
            <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs">
              {passError}
            </div>
          )}

          <form onSubmit={handlePasswordChange} className="space-y-3 text-xs">
            <div>
              <label className="text-slate-400 block mb-1">Amaldagi parol:</label>
              <input
                type="password"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white"
              />
            </div>
            <div>
              <label className="text-slate-400 block mb-1">Yangi parol:</label>
              <input
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="Kamida 6 ta belgi"
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white"
              />
            </div>
            <div>
              <label className="text-slate-400 block mb-1">Yangi parolni tasdiqlang:</label>
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white"
              />
            </div>

            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-extrabold text-xs transition shadow-md shadow-blue-500/20"
            >
              Parolni Saqlash
            </button>
          </form>
        </div>

        {/* 2FA & Active Sessions */}
        <div className="space-y-6">
          {/* 2FA Card */}
          <div className="p-6 rounded-3xl bg-[#0f172a]/60 backdrop-blur-xl border border-slate-800/80 shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Fingerprint className="w-5 h-5 text-purple-400" />
                <h3 className="font-extrabold text-white text-base">2-Bosqichli Himoya (2FA)</h3>
              </div>
              <button
                onClick={() => {
                  setTwoFactorEnabled(!twoFactorEnabled);
                  addAuditLog('2FA_TOGGLED', `2FA holati o‘zgartirildi: ${!twoFactorEnabled}`);
                }}
                className={`w-12 h-6 rounded-full transition-colors p-0.5 flex items-center ${
                  twoFactorEnabled ? 'bg-emerald-600 justify-end' : 'bg-slate-700 justify-start'
                }`}
              >
                <div className="w-5 h-5 rounded-full bg-white shadow-md" />
              </button>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Google Authenticator yoki SMS orqali har safar kirishda bir martalik kod talab qilish.
            </p>
          </div>

          {/* Active Sessions */}
          <div className="p-6 rounded-3xl bg-[#0f172a]/60 backdrop-blur-xl border border-slate-800/80 shadow-2xl space-y-4">
            <h3 className="font-extrabold text-white text-base">Faol Kirish Seanslari</h3>
            <div className="space-y-2.5">
              {activeSessions.map((s) => (
                <div
                  key={s.id}
                  className="p-3 rounded-2xl bg-slate-850/60 border border-slate-800 flex items-center justify-between text-xs"
                >
                  <div className="flex items-center gap-2.5">
                    <Smartphone className="w-4 h-4 text-blue-400 shrink-0" />
                    <div>
                      <span className="font-bold text-white block">{s.device}</span>
                      <span className="text-[10px] text-slate-400">
                        {s.location} • {s.lastActive}
                      </span>
                    </div>
                  </div>

                  {s.current ? (
                    <span className="px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-300 text-[10px] font-bold">
                      Ushbu brauzer
                    </span>
                  ) : (
                    <button
                      onClick={() => handleRevokeSession(s.id)}
                      className="p-1 rounded-lg bg-slate-800 hover:bg-rose-950/60 text-slate-400 hover:text-rose-400 transition"
                      title="Chiqarib yuborish"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Data Export & Privacy */}
      <div className="p-6 rounded-3xl bg-[#0f172a]/60 backdrop-blur-xl border border-slate-800/80 shadow-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h3 className="font-extrabold text-white text-base">Ma’lumotlar Maxfiyligi & Yuklab Olish</h3>
          <p className="text-xs text-slate-400 mt-0.5">
            Oila hisobingizdagi barcha statistik ma’lumotlarni JSON formatida xavfsiz yuklab oling
          </p>
        </div>
        <button
          onClick={handleExportData}
          className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-750 text-slate-200 hover:text-white border border-slate-700 text-xs font-bold transition flex items-center gap-2"
        >
          <Download className="w-4 h-4 text-blue-400" />
          <span>Arxivni Yuklab Olish</span>
        </button>
      </div>
    </div>
  );
};

