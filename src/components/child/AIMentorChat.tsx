import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { aiService } from '../../services/geminiService';
import {
  BrainCircuit,
  Send,
  Sparkles,
  Bot,
  User as UserIcon,
  RefreshCw,
  Code2,
  BookOpen,
  Gamepad2,
  Clock,
  Lightbulb,
} from 'lucide-react';

interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
  suggestions?: string[];
}

export const AIMentorChat: React.FC = () => {
  const { activeChild, addXP } = useApp();

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'm_init',
      sender: 'ai',
      text: `Salom, ${activeChild.name}! 🌟 Men sening YOSH AVLOD AI Mentoringman.
Bugun qaysi mavzuda yordam beray? O‘yin o‘rniga zo‘r dasturlash topshirig‘i xohlaysanmi, ingliz tili yoki yangi startap g‘oyasi tuzamizmi?`,
      timestamp: 'Hozirgina',
      suggestions: [
        'Python tilida birinchi kodimni qanday yozaman?',
        'O‘yin o‘ynash istagi kelganda nima qilish kerak?',
        'Bugungi kunlik ta’lim rejasini tuzib ber',
        'Kelajakda eng ko‘p oylik beriladigan IT kasblar qaysilar?',
      ],
    },
  ]);

  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading]);

  const handleSend = async (userText?: string) => {
    const textToSend = userText || input;
    if (!textToSend.trim() || loading) return;

    const userMsg: ChatMessage = {
      id: `user_${Date.now()}`,
      sender: 'user',
      text: textToSend,
      timestamp: new Date().toLocaleTimeString('uz-UZ', { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!userText) setInput('');
    setLoading(true);

    try {
      const history = messages.map((m) => ({
        role: m.sender === 'user' ? ('user' as const) : ('model' as const),
        text: m.text,
      }));

      const res = await aiService.askMentor(textToSend, activeChild, history);

      const aiMsg: ChatMessage = {
        id: `ai_${Date.now()}`,
        sender: 'ai',
        text: res.reply,
        timestamp: new Date().toLocaleTimeString('uz-UZ', { hour: '2-digit', minute: '2-digit' }),
        suggestions: res.suggestions,
      };

      setMessages((prev) => [...prev, aiMsg]);
      addXP(15, 'AI Mentor bilan o‘rganish');
    } catch (err) {
      console.error(err);
      setMessages((prev) => [
        ...prev,
        {
          id: `ai_err_${Date.now()}`,
          sender: 'ai',
          text: 'Ulanishda ozgina xatolik bo‘ldi, ammo o‘qishdan to‘xtama! Savolingni qayta berib ko‘rishing mumkin.',
          timestamp: 'Hozirgina',
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const quickCategories = [
    { label: 'Dasturlash (Python/JS)', prompt: 'Python tilida sikllar va funksiyalarni sodda qilib tushuntirib ber', icon: Code2 },
    { label: 'O‘yin Nazorati', prompt: 'Brawl Stars va PUBG o‘ynash o‘rniga qanday qiziqarli ko‘nikma o‘rgansam bo‘ladi?', icon: Gamepad2 },
    { label: 'Kun Tartibi', prompt: 'Dars, kitob, sport va dam olish uchun ideal 1 kunlik vaqt taqsimotini tuzib ber', icon: Clock },
    { label: 'Startap & G‘oyalar', prompt: 'O‘zbekiston yoshlari uchun 1 ta foydali IT startap g‘oyasini aytib ber', icon: Lightbulb },
  ];

  return (
    <div className="space-y-4 animate-fade-in max-w-4xl mx-auto">
      {/* Header */}
      <div className="p-5 rounded-3xl bg-[#0f172a]/70 backdrop-blur-xl border border-slate-800/80 flex items-center justify-between shadow-2xl">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-cyan-400 to-blue-600 p-0.5 shadow-lg shadow-cyan-500/25 flex items-center justify-center">
            <div className="w-full h-full bg-slate-950/80 rounded-[14px] flex items-center justify-center backdrop-blur-sm">
              <BrainCircuit className="w-6 h-6 text-cyan-400" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-black text-white">Bilimdon AI Mentor</h2>
              <span className="px-2.5 py-0.5 rounded-full bg-cyan-500/15 text-cyan-300 text-[10px] font-extrabold border border-cyan-500/30">
                Gemini 3.7 Flash
              </span>
            </div>
            <p className="text-xs text-slate-400">
              Sening shaxsiy sun’iy intellekt ustozi — ta’lim, kodlash va vaqtni boshqarish bo‘yicha maslahatlar
            </p>
          </div>
        </div>

        <button
          onClick={() => {
            setMessages([
              {
                id: 'm_init',
                sender: 'ai',
                text: `Salom, ${activeChild.name}! Suhbat yangilandi. Qanday savoling bor? 🚀`,
                timestamp: 'Hozirgina',
              },
            ]);
          }}
          className="p-2.5 rounded-xl bg-slate-800/60 hover:bg-slate-800 text-slate-400 hover:text-white border border-slate-700/60 backdrop-blur-md transition"
          title="Suhbatni tozalash"
        >
          <RefreshCw className="w-4 h-4" />
        </button>
      </div>

      {/* Quick Category Prompt Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs">
        {quickCategories.map((cat, i) => {
          const Icon = cat.icon;
          return (
            <button
              key={i}
              onClick={() => handleSend(cat.prompt)}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-800/50 hover:bg-slate-800/80 border border-slate-700/60 hover:border-cyan-500/40 text-slate-300 backdrop-blur-md transition shrink-0 font-medium"
            >
              <Icon className="w-3.5 h-3.5 text-cyan-400" />
              <span>{cat.label}</span>
            </button>
          );
        })}
      </div>

      {/* Chat Messages Area */}
      <div className="p-5 rounded-3xl bg-[#0f172a]/60 backdrop-blur-xl border border-slate-800/80 h-[480px] overflow-y-auto flex flex-col gap-4 shadow-2xl">
        {messages.map((m) => (
          <div
            key={m.id}
            className={`flex gap-3 max-w-[85%] ${
              m.sender === 'user' ? 'self-end flex-row-reverse' : 'self-start'
            }`}
          >
            <div
              className={`w-8 h-8 rounded-xl shrink-0 flex items-center justify-center ${
                m.sender === 'user'
                  ? 'bg-gradient-to-tr from-cyan-400 to-blue-500 text-white font-bold shadow-md shadow-cyan-500/20'
                  : 'bg-gradient-to-tr from-cyan-400 to-indigo-500 text-slate-950 font-black'
              }`}
            >
              {m.sender === 'user' ? <UserIcon className="w-4 h-4" /> : <Bot className="w-4 h-4 text-slate-950" />}
            </div>

            <div className="space-y-2">
              <div
                className={`p-4 rounded-2xl text-xs leading-relaxed ${
                  m.sender === 'user'
                    ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-medium rounded-tr-none shadow-lg shadow-cyan-500/20'
                    : 'bg-slate-800/60 backdrop-blur-md text-slate-200 border border-slate-700/60 rounded-tl-none whitespace-pre-wrap'
                }`}
              >
                {m.text}
              </div>

              {/* Follow-up suggestions */}
              {m.suggestions && m.suggestions.length > 0 && (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {m.suggestions.map((s, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleSend(s)}
                      className="text-[11px] px-3 py-1.5 rounded-xl bg-cyan-950/30 hover:bg-cyan-900/50 text-cyan-300 border border-cyan-500/30 backdrop-blur-md transition text-left font-medium"
                    >
                      💡 {s}
                    </button>
                  ))}
                </div>
              )}

              <span className="text-[10px] text-slate-500 block px-1">{m.timestamp}</span>
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex gap-3 self-start max-w-[80%]">
            <div className="w-8 h-8 rounded-xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center animate-spin border border-cyan-500/30">
              <Sparkles className="w-4 h-4" />
            </div>
            <div className="p-3.5 rounded-2xl bg-slate-800/60 backdrop-blur-md border border-slate-700/60 text-xs text-slate-300 flex items-center gap-2">
              <span>Bilimdon AI javob yozmoqda...</span>
              <div className="flex gap-1">
                <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-bounce" />
                <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-bounce delay-100" />
                <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-bounce delay-200" />
              </div>
            </div>
          </div>
        )}
        <div ref={chatEndRef} />
      </div>

      {/* Input Box */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSend();
        }}
        className="relative flex items-center gap-2"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="AI Mentordan darslar, dasturlash yoki vaqt rejasi haqida so‘rang..."
          className="w-full px-5 py-3.5 rounded-2xl bg-[#0f172a]/80 backdrop-blur-xl border border-slate-700/80 focus:border-cyan-500 focus:outline-none text-white text-xs placeholder-slate-500 shadow-2xl"
        />
        <button
          type="submit"
          disabled={!input.trim() || loading}
          className="absolute right-2 px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 disabled:opacity-40 text-white font-bold text-xs flex items-center gap-1.5 transition shadow-lg shadow-cyan-500/25 border border-cyan-400/30"
        >
          <span>Yuborish</span>
          <Send className="w-3.5 h-3.5" />
        </button>
      </form>
    </div>
  );
};
