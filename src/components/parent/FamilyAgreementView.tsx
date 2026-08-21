import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  FileCheck,
  CheckCircle2,
  ShieldCheck,
  Clock,
  Sparkles,
  UserCheck,
  Heart,
  Gamepad2,
  BookOpen,
  Moon,
  Home,
} from 'lucide-react';
import { FamilyDigitalAgreement } from '../../types';

export const FamilyAgreementView: React.FC = () => {
  const { activeChild, addNotification, addAuditLog, currentUser } = useApp();

  const [agreement, setAgreement] = useState<FamilyDigitalAgreement>({
    id: 'agr_01',
    familyId: 'fam_01',
    childId: activeChild.id,
    dailyGamingMinutes: 45,
    studyHoursText: '16:00 – 18:00 (Har kuni)',
    sleepStart: '22:00',
    deviceFreeTimeText: '19:30 – 20:30 (Oilaviy kechki ovqat vaqti)',
    parentSigned: true,
    childSigned: true,
    signedAt: 'Kecha, 19:00',
    rulesList: [
      'O‘yinlar faqat barcha dars va topshiriqlar bajarilgandan so‘ng o‘ynaladi.',
      'Soat 22:00 dan keyin barcha telefon va planshetlar zaryadlash joyiga qo‘yiladi.',
      'Ota-ona bilan kelishilgan haftalik chellenj bajarilsa +15 daqiqa bonus beriladi.',
      'Ekransiz oilaviy muloqot vaqtida (19:30-20:30) gadjetlardan foydalanilmaydi.',
    ],
  });

  const handleSignAgreement = (role: 'PARENT' | 'CHILD') => {
    if (role === 'PARENT') {
      setAgreement({ ...agreement, parentSigned: true, signedAt: 'Hozirgina' });
      addNotification('📜 Shartnoma Tasdiqlandi', 'Ota-ona raqamli bitimni tasdiqladi!', 'SUCCESS');
    } else {
      setAgreement({ ...agreement, childSigned: true, signedAt: 'Hozirgina' });
      addNotification('📜 Shartnoma Qabul Qilindi', 'Farzand raqamli bitimni qabul qildi!', 'SUCCESS');
    }
    addAuditLog('DIGITAL_AGREEMENT_SIGNED', `${role} raqamli bitimni imzoladi`);
  };

  return (
    <div className="space-y-6 animate-fade-in max-w-5xl mx-auto">
      {/* Header */}
      <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center justify-center shrink-0 shadow-xl shadow-emerald-500/10">
            <FileCheck className="w-7 h-7" />
          </div>
          <div>
            <h2 className="text-xl font-black text-white">Family Digital Agreement (Oilaviy Raqamli Bitim)</h2>
            <p className="text-xs text-slate-300 mt-1">
              Ota-ona va farzand o‘rtasida teng huquqli va o‘zaro ishonchga asoslangan raqamli qoidalar bitimi.
            </p>
          </div>
        </div>

        <div className="px-3.5 py-2 rounded-2xl bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-black flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>Bitim Kuchda ({agreement.signedAt})</span>
        </div>
      </div>

      {/* Contract Card */}
      <div className="p-6 sm:p-8 rounded-3xl bg-slate-900 border border-slate-800 space-y-6 relative">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 pb-6 border-b border-slate-800">
          <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-1">
            <span className="text-[10px] text-slate-400 font-bold uppercase flex items-center gap-1">
              <Gamepad2 className="w-3.5 h-3.5 text-rose-400" /> Kunlik O‘yin Limiti
            </span>
            <span className="text-lg font-black text-white">{agreement.dailyGamingMinutes} daqiqa</span>
          </div>

          <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-1">
            <span className="text-[10px] text-slate-400 font-bold uppercase flex items-center gap-1">
              <BookOpen className="w-3.5 h-3.5 text-blue-400" /> O‘quv Soatlari
            </span>
            <span className="text-xs font-black text-white">{agreement.studyHoursText}</span>
          </div>

          <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-1">
            <span className="text-[10px] text-slate-400 font-bold uppercase flex items-center gap-1">
              <Moon className="w-3.5 h-3.5 text-indigo-400" /> Uyqu Cheklovi
            </span>
            <span className="text-lg font-black text-white">{agreement.sleepStart} dan</span>
          </div>

          <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-1">
            <span className="text-[10px] text-slate-400 font-bold uppercase flex items-center gap-1">
              <Home className="w-3.5 h-3.5 text-emerald-400" /> Ekransiz Oilaviy Vaqt
            </span>
            <span className="text-xs font-black text-white">{agreement.deviceFreeTimeText}</span>
          </div>
        </div>

        {/* Rules Checklist */}
        <div className="space-y-3">
          <h3 className="text-xs font-extrabold text-white uppercase tracking-wider">
            Kelishilgan Asosiy Qoidalar:
          </h3>
          <div className="space-y-2">
            {agreement.rulesList.map((rule, idx) => (
              <div key={idx} className="p-3 rounded-2xl bg-slate-950 border border-slate-800 text-xs font-medium text-slate-200 flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>{rule}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Mutual Signatures Section */}
        <div className="pt-6 border-t border-slate-800 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Parent Signature */}
          <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <UserCheck className="w-5 h-5 text-blue-400" />
              <div>
                <span className="text-xs font-black text-white block">Ota-ona Imzosi</span>
                <span className="text-[10px] text-slate-400">
                  {agreement.parentSigned ? '✅ Imzolangan' : '⏳ Kutilmoqda'}
                </span>
              </div>
            </div>
            {!agreement.parentSigned && (
              <button
                onClick={() => handleSignAgreement('PARENT')}
                className="px-3 py-1.5 rounded-xl bg-blue-600 text-white font-black text-xs hover:bg-blue-500"
              >
                Tasdiqlash
              </button>
            )}
          </div>

          {/* Child Signature */}
          <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Heart className="w-5 h-5 text-rose-400" />
              <div>
                <span className="text-xs font-black text-white block">Farzand Roziligi ({activeChild.name})</span>
                <span className="text-[10px] text-slate-400">
                  {agreement.childSigned ? '✅ "Men Roziman"' : '⏳ Kutilmoqda'}
                </span>
              </div>
            </div>
            {!agreement.childSigned && (
              <button
                onClick={() => handleSignAgreement('CHILD')}
                className="px-3 py-1.5 rounded-xl bg-rose-600 text-white font-black text-xs hover:bg-rose-500"
              >
                Men Roziman
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
