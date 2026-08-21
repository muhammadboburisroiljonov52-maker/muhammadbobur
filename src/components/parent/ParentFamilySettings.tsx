import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Users, UserPlus, KeyRound, Shield, Check, Mail, Phone, Crown, Trash2 } from 'lucide-react';

export const ParentFamilySettings: React.FC = () => {
  const { addAuditLog, addNotification } = useApp();
  const [familyName, setFamilyName] = useState('Ismoilovlar Oilasi');
  const [securityPin, setSecurityPin] = useState('4829');
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteRole, setInviteRole] = useState<'SECONDARY_PARENT' | 'GUARDIAN'>('SECONDARY_PARENT');
  const [parents, setParents] = useState([
    { id: 'p1', name: 'Anvar Ismoilov', role: 'Bosh Ota-ona (Admin)', email: 'anvar.ota@gmail.com', phone: '+998 90 123-45-67' },
    { id: 'p2', name: 'Nargiza Ismoilova', role: 'Ona (Vasiy)', email: 'nargiza.ona@gmail.com', phone: '+998 90 765-43-21' },
  ]);

  const handleInvite = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inviteEmail.trim()) return;

    setParents((prev) => [
      ...prev,
      {
        id: `p_${Date.now()}`,
        name: inviteEmail.split('@')[0],
        role: inviteRole === 'SECONDARY_PARENT' ? 'Ikkinchi Ota-ona' : 'Qonuniy Vasiy',
        email: inviteEmail,
        phone: '—',
      },
    ]);
    addNotification('Taklifnoma yuborildi', `${inviteEmail} manziliga oilaviy kirish taklifnomasi jo‘natildi.`, 'INFO');
    addAuditLog('PARENT_INVITED', `Oilaga yangi ota-ona taklif qilindi: ${inviteEmail}`);
    setShowInviteModal(false);
    setInviteEmail('');
  };

  return (
    <div className="space-y-6 animate-fade-in max-w-7xl mx-auto">
      {/* Header */}
      <div className="p-6 rounded-3xl bg-[#0f172a]/70 backdrop-blur-xl border border-slate-800/80 shadow-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-black text-white">Oila Sozlamalari & Hamkor Ota-onalar</h1>
            <span className="px-2.5 py-0.5 rounded-full bg-blue-500/15 text-blue-300 text-xs font-bold border border-blue-500/30">
              #FAM-8492
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Oilaviy guruh nomini boshqarish, ikkinchi ota-onani (onani/vasiyni) taklif qilish va xavfsizlik PIN-kodi
          </p>
        </div>

        <button
          onClick={() => setShowInviteModal(true)}
          className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-extrabold text-xs transition shadow-lg shadow-blue-500/25 flex items-center gap-2"
        >
          <UserPlus className="w-4 h-4" />
          <span>Ikkinchi Ota-onani Taklif Qilish</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Family Details Card */}
        <div className="p-6 rounded-3xl bg-[#0f172a]/60 backdrop-blur-xl border border-slate-800/80 shadow-2xl space-y-4">
          <h3 className="font-extrabold text-white text-base">Oila Tafsilotlari</h3>
          <div className="space-y-3 text-xs">
            <div>
              <label className="text-slate-400 block mb-1 font-bold">Oila Guruh Nomi:</label>
              <input
                type="text"
                value={familyName}
                onChange={(e) => setFamilyName(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white font-bold"
              />
            </div>

            <div>
              <label className="text-slate-400 block mb-1 font-bold">
                Ota-ona Xavfsizlik PIN-kodi (4 xonali):
              </label>
              <div className="relative">
                <input
                  type="password"
                  maxLength={4}
                  value={securityPin}
                  onChange={(e) => setSecurityPin(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white font-mono tracking-widest text-base"
                />
              </div>
              <span className="text-[10px] text-slate-500 mt-1 block">
                Farzand qurilmasida o‘yin chegarasini vaqtinchalik ochishda ushbu PIN so‘raladi.
              </span>
            </div>

            <div className="p-3 rounded-xl bg-slate-850 border border-slate-800 flex items-center justify-between">
              <span className="text-slate-400">Obuna Holati:</span>
              <span className="px-2 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300 font-bold flex items-center gap-1">
                <Crown className="w-3.5 h-3.5" />
                <span>Family Pro</span>
              </span>
            </div>
          </div>
        </div>

        {/* Parents List Card */}
        <div className="p-6 rounded-3xl bg-[#0f172a]/60 backdrop-blur-xl border border-slate-800/80 shadow-2xl space-y-4">
          <h3 className="font-extrabold text-white text-base">Biriktirilgan Ota-onalar & Vasiylar</h3>
          <div className="space-y-3">
            {parents.map((p) => (
              <div
                key={p.id}
                className="p-3.5 rounded-2xl bg-slate-850/60 border border-slate-800 flex items-center justify-between text-xs"
              >
                <div>
                  <h4 className="font-bold text-white text-sm">{p.name}</h4>
                  <span className="text-blue-400 font-medium block">{p.role}</span>
                  <span className="text-[11px] text-slate-500 font-mono">{p.email}</span>
                </div>
                <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[10px] font-bold">
                  Faol
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Invite Modal */}
      {showInviteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
          <div className="w-full max-w-md p-6 rounded-3xl bg-[#0f172a] border border-blue-500/40 shadow-2xl space-y-4 text-slate-100">
            <h3 className="font-extrabold text-white text-base">Ota-ona yoki Vasiyni Taklif Qilish</h3>
            <p className="text-xs text-slate-400">
              Ushbu oila nazorat paneliga kirish uchun hamkoringizning email manzilini kiriting
            </p>

            <form onSubmit={handleInvite} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">Email manzili:</label>
                <input
                  type="email"
                  required
                  value={inviteEmail}
                  onChange={(e) => setInviteEmail(e.target.value)}
                  placeholder="ona@example.uz"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">Huquq turi:</label>
                <select
                  value={inviteRole}
                  onChange={(e: any) => setInviteRole(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs"
                >
                  <option value="SECONDARY_PARENT">Ikkinchi Ota-ona (To‘liq huquq)</option>
                  <option value="GUARDIAN">Vasiy / Murabbiy (Faqat ko‘rish)</option>
                </select>
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowInviteModal(false)}
                  className="flex-1 py-2.5 rounded-xl bg-slate-800 text-slate-300 text-xs font-bold"
                >
                  Bekor qilish
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white text-xs font-extrabold shadow-lg shadow-blue-500/25"
                >
                  Taklifnoma Yuborish
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
