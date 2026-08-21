import React, { useState } from 'react';
import {
  Shield,
  Gamepad2,
  BrainCircuit,
  GraduationCap,
  UserCheck,
  Lock,
  ArrowRight,
  Sparkles,
  KeyRound,
  Mail,
  User,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  X,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { UserRole } from '../../types';

interface RoleLoginGatewayProps {
  isOpen: boolean;
  onClose: () => void;
  targetRole?: UserRole;
  onSuccessLogin?: (role: UserRole) => void;
}

export const RoleLoginGateway: React.FC<RoleLoginGatewayProps> = ({
  isOpen,
  onClose,
  targetRole = 'CHILD',
  onSuccessLogin,
}) => {
  const { switchRole, addNotification, addAuditLog } = useApp();
  const { t } = useLanguage();

  const [selectedRole, setSelectedRole] = useState<UserRole>(targetRole);
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  if (!isOpen) return null;

  const roleConfigs = [
    {
      role: 'CHILD' as UserRole,
      title: 'Farzand (Bola) Ilovasi',
      subtitle: 'O‘quvchilar va bola profili uchun maxfiy PIN',
      icon: Gamepad2,
      color: 'from-cyan-500 to-blue-600',
      badgeColor: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/30',
      defaultUser: 'azizbek',
      defaultPass: '1234',
    },
    {
      role: 'PARENT' as UserRole,
      title: 'Ota-ona Portali',
      subtitle: 'Ota-ona va vasiylar uchun MDM xavfsiz kalit',
      icon: Shield,
      color: 'from-blue-600 to-indigo-600',
      badgeColor: 'bg-blue-500/20 text-blue-300 border-blue-500/30',
      defaultUser: 'parent@yoshavlod.uz',
      defaultPass: 'parent123',
    },
    {
      role: 'ADMIN' as UserRole,
      title: 'Administrator Paneli',
      subtitle: 'Tizim moderatsiyasi va platforma boshqaruvi',
      icon: BrainCircuit,
      color: 'from-purple-600 to-rose-600',
      badgeColor: 'bg-purple-500/20 text-purple-300 border-purple-500/30',
      defaultUser: 'admin@yoshavlod.uz',
      defaultPass: 'admin999',
    },
    {
      role: 'MENTOR' as UserRole,
      title: 'IT Mentor Kabineti',
      subtitle: 'Startap va loyihalar bo‘yicha murabbiy',
      icon: GraduationCap,
      color: 'from-amber-500 to-orange-600',
      badgeColor: 'bg-amber-500/20 text-amber-300 border-amber-500/30',
      defaultUser: 'mentor@yoshavlod.uz',
      defaultPass: 'mentor123',
    },
  ];

  const currentConfig = roleConfigs.find((r) => r.role === selectedRole) || roleConfigs[0];

  const handleFillDemo = (config: typeof roleConfigs[0]) => {
    setSelectedRole(config.role);
    setIdentifier(config.defaultUser);
    setPassword(config.defaultPass);
    setErrorMsg(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!identifier.trim() || !password.trim()) {
      setErrorMsg('Iltimos, login va maxfiy parolni kiriting!');
      return;
    }

    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      switchRole(selectedRole);
      addNotification(
        '🔐 Kirish Muvaffaqiyatli',
        `${currentConfig.title} ga muvaffaqiyatli kirdingiz!`,
        'SUCCESS'
      );
      addAuditLog('ROLE_LOGIN_SUCCESS', `${selectedRole} roliga kirdi: ${identifier}`);

      if (onSuccessLogin) onSuccessLogin(selectedRole);
      onClose();
    }, 800);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 animate-fade-in">
      <div className="w-full max-w-xl bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden relative space-y-6 p-6 sm:p-8">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-400 hover:text-white transition"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Role Selector Tabs */}
        <div>
          <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider block mb-2">
            Rolni Tanlang (Alohirda Kirish Oynasi)
          </span>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {roleConfigs.map((cfg) => {
              const Icon = cfg.icon;
              const isSelected = selectedRole === cfg.role;
              return (
                <button
                  key={cfg.role}
                  type="button"
                  onClick={() => {
                    setSelectedRole(cfg.role);
                    setIdentifier('');
                    setPassword('');
                    setErrorMsg(null);
                  }}
                  className={`p-2.5 rounded-2xl border text-left transition flex flex-col items-center justify-center gap-1.5 ${
                    isSelected
                      ? `bg-gradient-to-tr ${cfg.color} text-white border-transparent shadow-lg`
                      : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:bg-slate-800'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="text-[10px] font-black uppercase text-center leading-tight">
                    {cfg.role}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Role Header */}
        <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 flex items-center gap-3">
          <div className={`p-3 rounded-xl bg-gradient-to-tr ${currentConfig.color} text-white shadow-md`}>
            <currentConfig.icon className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-base font-black text-white">{currentConfig.title}</h3>
            <p className="text-xs text-slate-400">{currentConfig.subtitle}</p>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {errorMsg && (
            <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs font-bold flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          <div>
            <label className="block text-xs font-extrabold text-slate-400 mb-1 uppercase">
              {selectedRole === 'CHILD' ? 'Foydalanuvchi Nomi (Login)' : 'Email / Login'}
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-slate-500 absolute left-3.5 top-3.5" />
              <input
                type="text"
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                placeholder={selectedRole === 'CHILD' ? 'Masalan: azizbek' : 'Masalan: parent@yoshavlod.uz'}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-4 py-3 text-xs text-white focus:outline-none focus:border-blue-500 font-bold"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-extrabold text-slate-400 mb-1 uppercase">
              {selectedRole === 'CHILD' ? 'Maxfiy PIN (4 ta raqam)' : 'Parol'}
            </label>
            <div className="relative">
              <KeyRound className="w-4 h-4 text-slate-500 absolute left-3.5 top-3.5" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-4 py-3 text-xs text-white focus:outline-none focus:border-blue-500 font-bold tracking-widest"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className={`w-full py-3.5 rounded-2xl bg-gradient-to-r ${currentConfig.color} hover:opacity-90 text-white font-black text-xs transition shadow-lg flex items-center justify-center gap-2 disabled:opacity-50`}
          >
            {isLoading ? (
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <>
                <Lock className="w-4 h-4" />
                <span>Tizimga Kirish</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        {/* Quick Demo Credentials Autofill */}
        <div className="pt-2 border-t border-slate-800">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-amber-400" />
              <span>Tezkor Demo Loginlar (1-Klik):</span>
            </span>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            {roleConfigs.map((cfg) => (
              <button
                key={cfg.role}
                type="button"
                onClick={() => handleFillDemo(cfg)}
                className={`px-2.5 py-1.5 rounded-xl border text-[10px] font-extrabold transition flex items-center gap-1 ${cfg.badgeColor}`}
              >
                <span>⚡ {cfg.role} Demo</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
