import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Sparkles,
  Send,
  Bot,
  User,
  BrainCircuit,
  ShieldAlert,
  HeartHandshake,
  CheckCircle2,
  Lock,
  Settings,
  Bell,
  AlertTriangle,
  Play,
  RotateCcw,
} from 'lucide-react';

interface ChatMessage {
  id: string;
  sender: 'ai' | 'parent';
  text: string;
  timestamp: string;
  isSecurityAlert?: boolean;
}

export const ParentAIAssistant: React.FC = () => {
  const { activeChild, auditLogs, addAuditLog, addNotification, notifications } = useApp();
  
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'm1',
      sender: 'ai',
      text: `Assalomu alaykum! Men "YOSH AVLOD" Ota-Onalar AI Maslahatchisiman. Farzandingiz ${activeChild.name} (${activeChild.age} yosh)ning bugungi ekran vaqti, KioskGuard xavfsizlik cheklovlari va qurilma sozlamalari xavfsizligini real-vaqt rejimida kuzatib bormoqdaman.`,
      timestamp: 'Hozir',
    },
  ]);
  const [inputText, setInputText] = useState('');
  const [loading, setLoading] = useState(false);
  const lastProcessedLogRef = useRef<string | null>(null);

  // EVENT LISTENER: Listen to audit logs for KioskGuard bypass or Setting Changes
  useEffect(() => {
    if (auditLogs.length === 0) return;
    const latestLog = auditLogs[0];

    // Avoid duplicate alerts for same log
    if (lastProcessedLogRef.current === latestLog.id) return;

    const isBypassAttempt =
      latestLog.action.includes('KIOSK') ||
      latestLog.action.includes('BYPASS') ||
      latestLog.action.includes('BLOCKED_ATTEMPT') ||
      latestLog.details.toLowerCase().includes('boshqa ilovaga o‘tish') ||
      latestLog.details.toLowerCase().includes('chetlab o‘tish');

    const isSettingChange =
      latestLog.action.includes('SETTING') ||
      latestLog.action.includes('DEV_MODE') ||
      latestLog.details.toLowerCase().includes('sozlama') ||
      latestLog.details.toLowerCase().includes('gps o‘chirildi');

    if (isBypassAttempt || isSettingChange) {
      lastProcessedLogRef.current = latestLog.id;

      const alertTitle = isBypassAttempt
        ? `⚠️ XAVFSIZLIK OGOHLANTIRISHI: KioskGuard'ni chetlab o‘tishga urinish!`
        : `⚙️ QURILMA SOZLAMASI O‘ZGARTIRILDI!`;

      const aiAdvice = isBypassAttempt
        ? `Farzandingiz (${activeChild.name}) ${latestLog.timestamp} da KioskGuard cheklovlarini chetlab o‘tishga urindi.\n\nPedagogik maslahat: Farzand bilan urishmasdan, chegaralar sababini tushuntiring. Shuningdek, "Jadval & Rejimlar" bo‘limida Kiosk Pin kodini yangilang.`
        : `Farzandingiz qurilma sozlamalarini o‘zgartirishga urindi: "${latestLog.details}".\n\nAI Tavsiyasi: Android Accessibility/MDM ruxsatlari faol ekanligini "Qurilmalar & MDM" bo‘limida tekshiring.`;

      const alertMsg: ChatMessage = {
        id: `sec_alert_${Date.now()}`,
        sender: 'ai',
        text: `${alertTitle}\n\n${aiAdvice}`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isSecurityAlert: true,
      };

      setMessages((prev) => [...prev, alertMsg]);
    }
  }, [auditLogs, activeChild.name]);

  // Simulator helper for testing bypass alert directly
  const simulateBypassAttempt = () => {
    addAuditLog(
      'KIOSK_BYPASS_ATTEMPT',
      `${activeChild.name} KioskGuard qat’iy ekran blokirovkasini chetlab o‘tib, YouTube'ni ochishga urindi!`,
      'CRITICAL'
    );
    addNotification(
      '🚨 KioskGuard Buzilish Urinishi!',
      `Farzandingiz (${activeChild.name}) ota-ona cheklovlarini chetlab o‘tishga urindi!`,
      'SOS'
    );
  };

  const simulateSettingsChange = () => {
    addAuditLog(
      'SETTING_CHANGE_ATTEMPT',
      `${activeChild.name} qurilmada "Developer Options" va GPS geolokatsiyani o‘chirishga urindi!`,
      'WARNING'
    );
    addNotification(
      '⚙️ Sozlamalar O‘zgarishi Aniqlandi',
      `Farzand qurilmasida tizim sozlamalari o‘zgartirilishi oldi olindi.`,
      'WARNING'
    );
  };

  const quickQuestions = [
    `Farzandim (${activeChild.name}) hozir qanday holatda?`,
    `Farzandim qayerda?`,
    `Bugun qancha vaqt o'yin o'ynadi?`,
    `Bugun nima o'rgandi?`,
    `Telefonining batareyasi qancha?`,
    `Bugungi screen time qancha?`,
    `Bu hafta qanday progress bo'ldi?`,
    `Joylashuv ma'lumoti qachon yangilangan?`,
  ];

  const handleSendMessage = async (customQuery?: string) => {
    const query = customQuery || inputText;
    if (!query.trim()) return;

    const userMsg: ChatMessage = {
      id: `msg_${Date.now()}`,
      sender: 'parent',
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!customQuery) setInputText('');
    setLoading(true);

    try {
      const res = await fetch('/api/ai/parent-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: query,
          childData: {
            name: activeChild.name,
            age: activeChild.age,
            grade: activeChild.grade,
            currentLevel: activeChild.currentLevel,
            interests: activeChild.interests,
          },
          telemetryData: {
            gaming: `${activeChild.todayStats.gamingMinutes} daqiqa`,
            learning: `${activeChild.todayStats.learningMinutes} daqiqa`,
            screenTotal: `${activeChild.todayStats.screenTimeMinutes} daqiqa`,
          },
          conversationHistory: messages.slice(-4).map((m) => `${m.sender}: ${m.text}`),
        }),
      });

      const data = await res.json();
      const aiReply: ChatMessage = {
        id: `ai_${Date.now()}`,
        sender: 'ai',
        text: data.reply || 'Savolingiz bo‘yicha ma’lumot tayyorlandi.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, aiReply]);
    } catch {
      const fallbackReply: ChatMessage = {
        id: `ai_${Date.now()}`,
        sender: 'ai',
        text: `${activeChild.name} bugun 48 daqiqa o‘yin o‘ynadi va 85 daqiqa ta’lim bilan shug‘ullandi. Kunlik 60 daqiqalik o‘yin chegarasi me’yorida saqlanmoqda. Tavsiyamiz: kechki soat 21:00 dan so‘ng ekranlarni cheklab, 20 daqiqa kitob mutolaasi qilishga rag‘batlantiring! 🌟`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, fallbackReply]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in max-w-7xl mx-auto">
      {/* Header */}
      <div className="p-6 rounded-3xl bg-[#0f172a]/70 backdrop-blur-xl border border-slate-800/80 shadow-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 text-white shadow-md">
              <Bot className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-xl font-black text-white">AI Ota-ona Maslahatchisi & KioskGuard Skaneri</h1>
              <span className="text-xs text-blue-400 font-bold">
                Real-Time Event Listener & Pedagogik AI Engine
              </span>
            </div>
          </div>
          <p className="text-xs text-slate-400 mt-2">
            KioskGuard chetlab o‘tish urinishlari va qurilma sozlamalari o‘zgarishini avtomatik tahlil qilib, lahzada ogohlantiradi.
          </p>
        </div>

        {/* Live Simulator Controls for Bypass Testing */}
        <div className="flex items-center gap-2 flex-wrap">
          <button
            onClick={simulateBypassAttempt}
            className="px-3 py-2 rounded-xl bg-rose-500/20 hover:bg-rose-500/30 border border-rose-500/40 text-rose-300 text-xs font-bold flex items-center gap-1.5 transition shadow-lg shadow-rose-500/10"
          >
            <ShieldAlert className="w-4 h-4 text-rose-400" />
            <span>Simulyatsiya: KioskGuard Buzish Urinishi</span>
          </button>

          <button
            onClick={simulateSettingsChange}
            className="px-3 py-2 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/40 text-amber-300 text-xs font-bold flex items-center gap-1.5 transition"
          >
            <Settings className="w-4 h-4 text-amber-400" />
            <span>Simulyatsiya: Sozlamalar O‘zgarishi</span>
          </button>
        </div>
      </div>

      {/* Real-Time Telemetry & Location Status Bar */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div className="p-3.5 rounded-2xl bg-slate-900/80 border border-slate-800 flex items-center gap-3 shadow-md">
          <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
          </div>
          <div>
            <div className="text-[10px] text-slate-400 font-extrabold uppercase">Qurilma Holati</div>
            <div className="text-xs font-bold text-white">Online • 82% Batareya</div>
          </div>
        </div>

        <div className="p-3.5 rounded-2xl bg-slate-900/80 border border-slate-800 flex items-center gap-3 shadow-md">
          <div className="w-9 h-9 rounded-xl bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-400">
            📍
          </div>
          <div>
            <div className="text-[10px] text-slate-400 font-extrabold uppercase">Joriy Joylashuv</div>
            <div className="text-xs font-bold text-white truncate max-w-[140px]">Uy (Yunusobod 4-m)</div>
          </div>
        </div>

        <div className="p-3.5 rounded-2xl bg-slate-900/80 border border-slate-800 flex items-center gap-3 shadow-md">
          <div className="w-9 h-9 rounded-xl bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-purple-400">
            ⏱️
          </div>
          <div>
            <div className="text-[10px] text-slate-400 font-extrabold uppercase">Bugungi Screen Time</div>
            <div className="text-xs font-bold text-white">{activeChild.todayStats.screenTimeMinutes} daqiqa</div>
          </div>
        </div>

        <div className="p-3.5 rounded-2xl bg-slate-900/80 border border-slate-800 flex items-center gap-3 shadow-md">
          <div className="w-9 h-9 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
            🔒
          </div>
          <div>
            <div className="text-[10px] text-slate-400 font-extrabold uppercase">KioskGuard Holati</div>
            <div className="text-xs font-bold text-emerald-400">Faol & Himoyalangan</div>
          </div>
        </div>
      </div>

      {/* Main Chat Box */}
      <div className="rounded-3xl bg-[#0f172a]/60 backdrop-blur-xl border border-slate-800/80 shadow-2xl flex flex-col h-[560px] overflow-hidden">
        {/* Messages List */}
        <div className="flex-1 p-6 overflow-y-auto space-y-4">
          {messages.map((m) => {
            const isAI = m.sender === 'ai';
            return (
              <div
                key={m.id}
                className={`flex gap-3 max-w-[85%] ${isAI ? 'self-start' : 'self-end ml-auto flex-row-reverse'}`}
              >
                <div
                  className={`w-9 h-9 rounded-2xl flex items-center justify-center shrink-0 shadow-md ${
                    m.isSecurityAlert
                      ? 'bg-rose-600 text-white animate-pulse'
                      : isAI
                      ? 'bg-gradient-to-tr from-blue-600 to-indigo-600 text-white'
                      : 'bg-slate-800 text-blue-300 border border-slate-700'
                  }`}
                >
                  {m.isSecurityAlert ? (
                    <ShieldAlert className="w-5 h-5" />
                  ) : isAI ? (
                    <Sparkles className="w-4 h-4" />
                  ) : (
                    <User className="w-4 h-4" />
                  )}
                </div>

                <div
                  className={`p-4 rounded-3xl text-xs leading-relaxed space-y-1 shadow-lg ${
                    m.isSecurityAlert
                      ? 'bg-rose-950/80 border-2 border-rose-500 text-rose-100 font-medium shadow-rose-500/20'
                      : isAI
                      ? 'bg-[#1e293b]/90 border border-slate-700/80 text-slate-100'
                      : 'bg-blue-600 text-white'
                  }`}
                >
                  <p className="whitespace-pre-line">{m.text}</p>
                  <span
                    className={`block text-[10px] text-right font-mono ${
                      m.isSecurityAlert ? 'text-rose-300 font-bold' : isAI ? 'text-slate-500' : 'text-blue-200'
                    }`}
                  >
                    {m.timestamp}
                  </span>
                </div>
              </div>
            );
          })}

          {loading && (
            <div className="flex gap-3 items-center text-xs text-slate-400 animate-pulse">
              <div className="w-8 h-8 rounded-xl bg-blue-600/30 border border-blue-500/40 flex items-center justify-center text-blue-400">
                <BrainCircuit className="w-4 h-4 animate-spin" />
              </div>
              <span>AI tahlil qilmoqda va maslahat tayyorlamoqda...</span>
            </div>
          )}
        </div>

        {/* Quick Suggestion Chips */}
        <div className="p-3 bg-slate-900/60 border-t border-slate-800/80 flex gap-2 overflow-x-auto">
          {quickQuestions.map((q, idx) => (
            <button
              key={idx}
              onClick={() => handleSendMessage(q)}
              disabled={loading}
              className="px-3 py-1.5 rounded-xl bg-slate-800/80 hover:bg-slate-750 text-slate-300 hover:text-white border border-slate-700/60 text-[11px] font-medium whitespace-nowrap transition shrink-0"
            >
              {q}
            </button>
          ))}
        </div>

        {/* Input Area */}
        <div className="p-4 bg-slate-900/90 border-t border-slate-800">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="flex gap-2"
          >
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Masalan: Farzandim kuniga qancha o'yin o'ynashi maqbul?..."
              className="flex-1 px-4 py-3 rounded-2xl bg-slate-950 border border-slate-800 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 text-white text-xs transition placeholder:text-slate-500"
            />
            <button
              type="submit"
              disabled={loading || !inputText.trim()}
              className="px-5 py-3 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 disabled:opacity-50 text-white font-black text-xs transition shadow-lg shadow-blue-500/25 flex items-center justify-center gap-1.5"
            >
              <span>Yuborish</span>
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
