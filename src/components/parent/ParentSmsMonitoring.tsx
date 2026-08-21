import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  MessageSquare,
  PhoneCall,
  ShieldAlert,
  Search,
  Filter,
  Send,
  Plus,
  AlertTriangle,
  CheckCircle2,
  Trash2,
  UserCheck,
  UserX,
  Smartphone,
  Sparkles,
  Lock,
  MessageCircle,
  PhoneIncoming,
  PhoneOutgoing,
  PhoneMissed,
  Volume2,
  X,
} from 'lucide-react';

export const ParentSmsMonitoring: React.FC = () => {
  const { smsLogs, callLogs, logSms, logCall, activeChild } = useApp();

  const [activeSubTab, setActiveSubTab] = useState<'sms' | 'calls' | 'keywords'>('sms');
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState<'ALL' | 'SUSPICIOUS' | 'INCOMING' | 'OUTGOING'>('ALL');

  // Custom Simulator state
  const [simSender, setSimSender] = useState('+998 90 123 45 67');
  const [simText, setSimText] = useState('Salom, bugun darsdan so‘ng ko‘rishamizmi?');
  const [simContactName, setSimContactName] = useState('Davron');

  // Keyword rules state
  const [blockedKeywords, setBlockedKeywords] = useState<string[]>([
    'so‘kinish',
    'kiber-bulling',
    'parol',
    'karta raqam',
    'free uc',
    'pul o‘tkaz',
    'fake link',
  ]);
  const [newKeyword, setNewKeyword] = useState('');

  // Quick Preset Simulations
  const triggerPhishingSimulation = () => {
    logSms(
      '+998 99 999 88 77',
      'INCOMING',
      'Diqqat! Hisobingizga 100,000 UZS o‘tdi. Tasdiqlash uchun parolni kiriting: http://phishing-uz.me',
      'Noma’lum Raqam',
      true,
      'Kiber-firibgarlik (Karta ma’lumoti va soxta havolalar)'
    );
  };

  const triggerBullyingSimulation = () => {
    logSms(
      '+998 91 222 33 44',
      'INCOMING',
      'Sen bilan hech kim do‘st bo‘lmaydi, ertaga maktabga kelma!',
      'Noma’lum Profil',
      true,
      'Kiber-buling (Ruhiy bosim va tajovuzkor so‘zlar)'
    );
  };

  const triggerNormalSimulation = () => {
    logSms(
      '+998 90 876 54 32',
      'OUTGOING',
      'Ona, darslarim tugadi. Soat 15:30 da uyga yetib boraman!',
      'Ona (Farzand SMS yubordi)',
      false
    );
  };

  const triggerUnknownCallSimulation = () => {
    logCall('+998 95 888 77 66 (Notanish)', 'INCOMING', 42, true);
  };

  const addKeyword = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newKeyword.trim()) return;
    if (!blockedKeywords.includes(newKeyword.trim().toLowerCase())) {
      setBlockedKeywords([...blockedKeywords, newKeyword.trim().toLowerCase()]);
    }
    setNewKeyword('');
  };

  const removeKeyword = (kw: string) => {
    setBlockedKeywords(blockedKeywords.filter((k) => k !== kw));
  };

  // Filter SMS Logs
  const filteredSms = smsLogs.filter((s) => {
    const matchesSearch =
      s.senderOrRecipient.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.messageText.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (s.contactName && s.contactName.toLowerCase().includes(searchQuery.toLowerCase()));

    if (!matchesSearch) return false;

    if (filterType === 'SUSPICIOUS') return s.isSuspicious;
    if (filterType === 'INCOMING') return s.direction === 'INCOMING';
    if (filterType === 'OUTGOING') return s.direction === 'OUTGOING';
    return true;
  });

  const suspiciousCount = smsLogs.filter((s) => s.isSuspicious).length;
  const unknownCallsCount = callLogs.filter((c) => c.isUnknownNumber).length;

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-blue-900/40 via-indigo-900/30 to-purple-900/40 border border-blue-500/20 backdrop-blur-xl relative overflow-hidden">
        <div className="absolute -right-10 -bottom-10 w-60 h-60 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 relative z-10">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-xl shadow-blue-500/20 shrink-0">
              <MessageSquare className="w-7 h-7" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-black text-white tracking-tight">
                  SMS & Muloqot Monitoringi
                </h1>
                <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/30">
                  REAL-TIME MDM
                </span>
              </div>
              <p className="text-xs text-slate-300 mt-1">
                {activeChild.name} qurilmasidagi barcha kelgan/yuborilgan SMSlar, qo‘ng‘iroqlar va AI xavfsizlik tahlillari.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <div className="px-3 py-2 rounded-2xl bg-slate-900/80 border border-slate-800 text-center">
              <span className="text-[10px] text-slate-400 font-bold block uppercase">Jami SMS</span>
              <span className="text-lg font-black text-white">{smsLogs.length}</span>
            </div>
            <div className="px-3 py-2 rounded-2xl bg-slate-900/80 border border-rose-500/30 text-center">
              <span className="text-[10px] text-rose-400 font-bold block uppercase">Shubhali</span>
              <span className="text-lg font-black text-rose-400">{suspiciousCount}</span>
            </div>
            <div className="px-3 py-2 rounded-2xl bg-slate-900/80 border border-amber-500/30 text-center">
              <span className="text-[10px] text-amber-400 font-bold block uppercase">Notanish Qo‘ng‘iroq</span>
              <span className="text-lg font-black text-amber-400">{unknownCallsCount}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Interactive Simulator Bar */}
      <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-blue-400" />
            <h3 className="text-xs font-bold text-white uppercase tracking-wider">
              Jonli Simulyator (Ota-ona Test Paneli):
            </h3>
          </div>
          <span className="text-[10px] text-slate-400">Tugmani bosing va real-vaqt rejimida xabarni tekshiring</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
          <button
            onClick={triggerPhishingSimulation}
            className="p-2.5 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/30 text-rose-300 text-xs font-bold flex items-center justify-center gap-2 transition"
          >
            <ShieldAlert className="w-4 h-4 shrink-0" />
            <span>Phishing SMS Simulyatsiya</span>
          </button>

          <button
            onClick={triggerBullyingSimulation}
            className="p-2.5 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 text-amber-300 text-xs font-bold flex items-center justify-center gap-2 transition"
          >
            <AlertTriangle className="w-4 h-4 shrink-0" />
            <span>Kiber-buling SMS Simulyatsiya</span>
          </button>

          <button
            onClick={triggerNormalSimulation}
            className="p-2.5 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 text-xs font-bold flex items-center justify-center gap-2 transition"
          >
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>Oddiy Oila SMS Simulyatsiya</span>
          </button>

          <button
            onClick={triggerUnknownCallSimulation}
            className="p-2.5 rounded-xl bg-purple-500/10 hover:bg-purple-500/20 border border-purple-500/30 text-purple-300 text-xs font-bold flex items-center justify-center gap-2 transition"
          >
            <PhoneCall className="w-4 h-4 shrink-0" />
            <span>Notanish Qo‘ng‘iroq Simulyatsiya</span>
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-800 pb-3 overflow-x-auto">
        <button
          onClick={() => setActiveSubTab('sms')}
          className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition shrink-0 ${
            activeSubTab === 'sms'
              ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20'
              : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
          }`}
        >
          <MessageCircle className="w-4 h-4" />
          <span>SMS Xabarlar ({smsLogs.length})</span>
        </button>

        <button
          onClick={() => setActiveSubTab('calls')}
          className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition shrink-0 ${
            activeSubTab === 'calls'
              ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20'
              : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
          }`}
        >
          <PhoneCall className="w-4 h-4" />
          <span>Qo‘ng‘iroqlar Jurnali ({callLogs.length})</span>
        </button>

        <button
          onClick={() => setActiveSubTab('keywords')}
          className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition shrink-0 ${
            activeSubTab === 'keywords'
              ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20'
              : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
          }`}
        >
          <ShieldAlert className="w-4 h-4" />
          <span>AI Kalit So‘z Filterlari ({blockedKeywords.length})</span>
        </button>
      </div>

      {/* TAB 1: SMS LOGS */}
      {activeSubTab === 'sms' && (
        <div className="space-y-4">
          {/* Controls & Filter */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="relative w-full sm:w-72">
              <Search className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
              <input
                type="text"
                placeholder="Raqam yoki xabar bo‘yicha qidirish..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs focus:border-blue-500 focus:outline-none"
              />
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto">
              <button
                onClick={() => setFilterType('ALL')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition shrink-0 ${
                  filterType === 'ALL'
                    ? 'bg-slate-800 text-white border border-slate-700'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Barchasi
              </button>
              <button
                onClick={() => setFilterType('SUSPICIOUS')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition shrink-0 flex items-center gap-1 ${
                  filterType === 'SUSPICIOUS'
                    ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                    : 'text-slate-400 hover:text-rose-400'
                }`}
              >
                <AlertTriangle className="w-3.5 h-3.5" />
                <span>Shubhali ({suspiciousCount})</span>
              </button>
              <button
                onClick={() => setFilterType('INCOMING')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition shrink-0 ${
                  filterType === 'INCOMING'
                    ? 'bg-blue-500/20 text-blue-300 border border-blue-500/40'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Kelgan
              </button>
              <button
                onClick={() => setFilterType('OUTGOING')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition shrink-0 ${
                  filterType === 'OUTGOING'
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Yuborilgan
              </button>
            </div>
          </div>

          {/* SMS Feed List */}
          <div className="space-y-2.5">
            {filteredSms.length === 0 ? (
              <div className="p-8 text-center bg-slate-900/50 rounded-2xl border border-slate-800">
                <MessageSquare className="w-10 h-10 text-slate-600 mx-auto mb-2" />
                <p className="text-sm font-bold text-slate-400">SMS xabarlar topilmadi</p>
                <p className="text-xs text-slate-500">
                  Yuqoridagi simulyatordan foydalanib sinov SMS yuborib ko‘rishingiz mumkin.
                </p>
              </div>
            ) : (
              filteredSms.map((sms) => (
                <div
                  key={sms.id}
                  className={`p-4 rounded-2xl border transition flex flex-col md:flex-row md:items-center justify-between gap-3 ${
                    sms.isSuspicious
                      ? 'bg-rose-950/30 border-rose-500/40 hover:border-rose-500'
                      : 'bg-slate-900/80 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-start gap-3.5 min-w-0">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                        sms.isSuspicious
                          ? 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
                          : sms.direction === 'INCOMING'
                          ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                          : 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                      }`}
                    >
                      {sms.isSuspicious ? (
                        <AlertTriangle className="w-5 h-5" />
                      ) : sms.direction === 'INCOMING' ? (
                        <MessageCircle className="w-5 h-5" />
                      ) : (
                        <Send className="w-5 h-5" />
                      )}
                    </div>

                    <div className="space-y-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-extrabold text-white text-sm">
                          {sms.contactName || sms.senderOrRecipient}
                        </span>
                        <span className="text-xs text-slate-400 font-mono">
                          ({sms.senderOrRecipient})
                        </span>
                        <span
                          className={`text-[10px] font-extrabold px-2 py-0.5 rounded-md uppercase ${
                            sms.direction === 'INCOMING'
                              ? 'bg-blue-500/10 text-blue-300'
                              : 'bg-emerald-500/10 text-emerald-300'
                          }`}
                        >
                          {sms.direction === 'INCOMING' ? 'Kelgan SMS' : 'Yuborilgan SMS'}
                        </span>

                        {sms.isSuspicious && (
                          <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-md bg-rose-500/20 text-rose-300 border border-rose-500/30 flex items-center gap-1">
                            <ShieldAlert className="w-3 h-3" />
                            <span>Kiber-Xavf Signal</span>
                          </span>
                        )}
                      </div>

                      <p className="text-xs text-slate-200 leading-relaxed font-medium bg-slate-950/40 p-2.5 rounded-xl border border-slate-800/80">
                        "{sms.messageText}"
                      </p>

                      {sms.isSuspicious && sms.suspiciousReason && (
                        <div className="text-[11px] text-rose-300 font-bold flex items-center gap-1.5 pt-0.5">
                          <span>Sababi:</span>
                          <span className="underline">{sms.suspiciousReason}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center justify-between md:justify-end gap-3 shrink-0 text-right pt-2 md:pt-0 border-t md:border-t-0 border-slate-800">
                    <span className="text-[11px] text-slate-400 font-mono">{sms.timestamp}</span>
                    <button
                      onClick={() => alert(`Kontakt ma’lumotlari: ${sms.senderOrRecipient}`)}
                      className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-300 transition"
                    >
                      Batafsil
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* TAB 2: CALL LOGS */}
      {activeSubTab === 'calls' && (
        <div className="space-y-3">
          <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-white">Qo‘ng‘iroqlar Monitoringi (MDM Voice Logs)</h3>
              <p className="text-xs text-slate-400">Farzand telefonidagi kiruvchi, chiquvchi va o‘tkazib yuborilgan qo‘ng‘iroqlar.</p>
            </div>
            <button
              onClick={triggerUnknownCallSimulation}
              className="px-3 py-1.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold flex items-center gap-1.5 transition"
            >
              <Plus className="w-4 h-4" />
              <span>Simulyatsiya qilish</span>
            </button>
          </div>

          <div className="space-y-2">
            {callLogs.map((call) => (
              <div
                key={call.id}
                className="p-3.5 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                      call.direction === 'INCOMING'
                        ? 'bg-blue-500/20 text-blue-400'
                        : call.direction === 'OUTGOING'
                        ? 'bg-emerald-500/20 text-emerald-400'
                        : 'bg-rose-500/20 text-rose-400'
                    }`}
                  >
                    {call.direction === 'INCOMING' ? (
                      <PhoneIncoming className="w-4 h-4" />
                    ) : call.direction === 'OUTGOING' ? (
                      <PhoneOutgoing className="w-4 h-4" />
                    ) : (
                      <PhoneMissed className="w-4 h-4" />
                    )}
                  </div>

                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="font-bold text-white text-xs">{call.contactNameOrNumber}</h4>
                      {call.isUnknownNumber && (
                        <span className="text-[9px] font-black px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">
                          Notanish Raqam
                        </span>
                      )}
                    </div>
                    <span className="text-[10px] text-slate-400">
                      {call.direction === 'INCOMING'
                        ? 'Kiruvchi'
                        : call.direction === 'OUTGOING'
                        ? 'Chiquvchi'
                        : 'O‘tkazib yuborilgan'}{' '}
                      • Davomiyligi: {call.durationSeconds} sek
                    </span>
                  </div>
                </div>

                <span className="text-xs font-mono text-slate-400">{call.timestamp}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: AI KEYWORD FILTERS */}
      {activeSubTab === 'keywords' && (
        <div className="space-y-4">
          <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-4">
            <div>
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <ShieldAlert className="w-4 h-4 text-rose-400" />
                <span>AI Kalit So‘zlar va Avto-Bloklash Filtrlari</span>
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                Ushbu ro‘yxatdagi kalit so‘zlar SMS xabarda uchrasa, AI darhol xabarni shubhali deb belgilaydi va ota-onaga tezkor xabar beradi.
              </p>
            </div>

            <form onSubmit={addKeyword} className="flex gap-2">
              <input
                type="text"
                placeholder="Yangi taqiqlangan kalit so‘z qo‘shish (masalan: so'kinish, sovg'a...)"
                value={newKeyword}
                onChange={(e) => setNewKeyword(e.target.value)}
                className="flex-1 px-4 py-2.5 rounded-xl bg-slate-850 border border-slate-700 text-white text-xs focus:outline-none focus:border-blue-500"
              />
              <button
                type="submit"
                className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold flex items-center gap-2 transition"
              >
                <Plus className="w-4 h-4" />
                <span>Qo‘shish</span>
              </button>
            </form>

            <div className="flex flex-wrap gap-2 pt-2">
              {blockedKeywords.map((kw) => (
                <div
                  key={kw}
                  className="px-3 py-1.5 rounded-xl bg-rose-500/15 border border-rose-500/30 text-rose-300 text-xs font-bold flex items-center gap-2"
                >
                  <span>"{kw}"</span>
                  <button
                    onClick={() => removeKeyword(kw)}
                    className="hover:text-rose-100 transition"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
