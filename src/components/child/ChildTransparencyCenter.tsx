import React from 'react';
import {
  ShieldCheck,
  Eye,
  EyeOff,
  Lock,
  CheckCircle2,
  XCircle,
  HelpCircle,
  MessageSquare,
  Key,
  Camera,
  Smartphone,
  BookOpen,
} from 'lucide-react';

export const ChildTransparencyCenter: React.FC = () => {
  const visibleItems = [
    { title: 'Ekran va o‘yin vaqti ko‘rsatkichlari', desc: 'Kunlik necha daqiqa o‘yin o‘ynalgani va ekranda bo‘lingani', icon: Smartphone },
    { title: 'Ilovadan foydalanish statistikasi', desc: 'Qaysi o‘quv va o‘yin ilovalari ishlatilgani', icon: BookOpen },
    { title: 'Ta’lim yutuqlari va test natijalari', desc: 'Python darslari, topshirilgan quizlar va XP ballari', icon: CheckCircle2 },
    { title: 'Qurilmaning onlayn/oflayn va batareya holati', desc: 'Qurilma ulanganligi va batareya zaryadi', icon: ShieldCheck },
  ];

  const hiddenPrivateItems = [
    { title: 'Shaxsiy muloqot va SMS xabarlar mazmuni', desc: 'Xabarlaringiz matni yoki shaxsiy suhbatlaringiz o‘qilmaydi va saqlanmaydi', icon: MessageSquare },
    { title: 'Kamera tasvirlari va video yozuvlar', desc: 'Kamerangizdan hech qachon yashirincha tasvir olinmaydi yoki saqlanmaydi', icon: Camera },
    { title: 'Parollar va shaxsiy hisob ma’lumotlari', desc: 'Maxfiy parollaringiz ota-onaga yoki uchinchi shaxslarga ko‘rinmaydi', icon: Key },
    { title: 'Shaxsiy yozishmalar va shaxsiy fotosuratlar', desc: 'Galereya va shaxsiy fayllariz daxlsiz qoladi', icon: Lock },
  ];

  return (
    <div className="space-y-6 animate-fade-in max-w-5xl mx-auto">
      {/* Header */}
      <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-indigo-500/20 text-indigo-400 border border-indigo-500/30 flex items-center justify-center shrink-0 shadow-xl shadow-indigo-500/10">
            <Eye className="w-7 h-7" />
          </div>
          <div>
            <h2 className="text-xl font-black text-white">Ota-onam Nimani Ko‘ra Oladi? (Shaffoflik Markazi)</h2>
            <p className="text-xs text-slate-300 mt-1">
              YOSH AVLOD platformasi maxfiylik va o‘zaro ishonchga asoslangan. Qaysi ma’lumotlar ota-onaga ko‘rinishini ochiq ko‘rishingiz mumkin.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* WHAT IS VISIBLE */}
        <div className="p-6 rounded-3xl bg-slate-900 border border-emerald-500/30 space-y-4">
          <div className="flex items-center gap-2 pb-3 border-b border-slate-800">
            <CheckCircle2 className="w-5 h-5 text-emerald-400" />
            <h3 className="text-sm font-black text-white uppercase tracking-wider">
              ✓ Ota-onaga Ko‘rinadigan Ma’lumotlar
            </h3>
          </div>

          <div className="space-y-3">
            {visibleItems.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div key={idx} className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 space-y-1">
                  <div className="flex items-center gap-2">
                    <Icon className="w-4 h-4 text-emerald-400" />
                    <span className="text-xs font-black text-white">{item.title}</span>
                  </div>
                  <p className="text-[11px] text-slate-400 leading-relaxed pl-6">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* WHAT IS HIDDEN & PRIVATE */}
        <div className="p-6 rounded-3xl bg-slate-900 border border-rose-500/30 space-y-4">
          <div className="flex items-center gap-2 pb-3 border-b border-slate-800">
            <EyeOff className="w-5 h-5 text-rose-400" />
            <h3 className="text-sm font-black text-white uppercase tracking-wider">
              ✗ YASHIRIN & KO‘RILMAYDIGAN SHAXSIY MA’LUMOTLAR
            </h3>
          </div>

          <div className="space-y-3">
            {hiddenPrivateItems.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div key={idx} className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 space-y-1">
                  <div className="flex items-center gap-2">
                    <Icon className="w-4 h-4 text-rose-400" />
                    <span className="text-xs font-black text-white">{item.title}</span>
                  </div>
                  <p className="text-[11px] text-slate-400 leading-relaxed pl-6">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
