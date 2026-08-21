import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { aiService } from '../../services/geminiService';
import {
  Mic,
  MicOff,
  Volume2,
  VolumeX,
  Sparkles,
  Bot,
  User,
  RotateCcw,
  Languages,
  CheckCircle2,
  Zap,
} from 'lucide-react';

export const AIVoiceTutor: React.FC = () => {
  const { addXP, addNotification, activeChild } = useApp();
  const [isListening, setIsListening] = useState(false);
  const [spokenText, setSpokenText] = useState('');
  const [aiResponse, setAiResponse] = useState<string>('Salom! Men sizning sun’iy intellekt ovozli o‘qituvchingizman. Menga inglizcha yoki o‘zbekcha savol bering!');
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [language, setLanguage] = useState<'uz' | 'en'>('uz');
  const [history, setHistory] = useState<{ sender: 'user' | 'ai'; text: string }[]>([]);

  // Speech Recognition setup
  const handleStartListening = () => {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      addNotification('Ovozli kiritish qo‘llab-quvvatlanmaydi', 'Brauzeringiz nutqni aniqlashni qo‘llab-quvvatlamaydi. Klaviatura orqali yozishingiz mumkin.', 'WARNING');
      return;
    }

    try {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      const recognition = new SpeechRecognition();
      recognition.lang = language === 'uz' ? 'uz-UZ' : 'en-US';
      recognition.interimResults = false;

      setIsListening(true);
      recognition.start();

      recognition.onresult = async (event: any) => {
        const text = event.results[0][0].transcript;
        setSpokenText(text);
        setIsListening(false);
        setHistory((prev) => [...prev, { sender: 'user', text }]);
        await generateAiVoiceReply(text);
      };

      recognition.onerror = () => {
        setIsListening(false);
      };

      recognition.onend = () => {
        setIsListening(false);
      };
    } catch {
      setIsListening(false);
    }
  };

  const generateAiVoiceReply = async (userPrompt: string) => {
    try {
      const res = await aiService.askMentor(
        `Ovozli muloqot rejimi. Til: ${language}. Bola bilan do'stona, sodda va 2 ta qisqa jumladan oshmagan holda gaplashing: ${userPrompt}`,
        activeChild,
        []
      );
      const reply = res.reply || (language === 'uz' ? 'Ajoyib savol! Davom etamiz!' : 'Great question! Let us continue!');
      setAiResponse(reply);
      setHistory((prev) => [...prev, { sender: 'ai', text: reply }]);
      speakText(reply);
      addXP(15, 'Ovozli AI Ustoz bilan muloqot qilish');
    } catch {
      const fallback = language === 'uz' ? 'Ajoyib savol! Davom etamiz!' : 'Great question! Let us continue!';
      setAiResponse(fallback);
      speakText(fallback);
    }
  };

  const speakText = (text: string) => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = language === 'uz' ? 'uz-UZ' : 'en-US';
    utterance.rate = 0.95;

    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    window.speechSynthesis.speak(utterance);
  };

  return (
    <div className="space-y-6 animate-fade-in max-w-4xl mx-auto">
      {/* Header */}
      <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-purple-500 to-indigo-500 p-0.5 shadow-lg shadow-purple-500/20 flex items-center justify-center">
            <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center">
              <Bot className="w-6 h-6 text-purple-400" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-black text-white">AI Ovozli Muloqot & Nutq Ustozi</h2>
              <span className="px-2.5 py-0.5 rounded-full bg-purple-500/20 text-purple-300 text-xs font-bold border border-purple-500/30">
                Voice AI Live
              </span>
            </div>
            <p className="text-xs text-slate-400">
              Ovozli muloqot orqali talaffuzingizni va tillarni jonli tarzda rivojlantiring!
            </p>
          </div>
        </div>

        {/* Language Selector */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setLanguage('uz')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1 ${
              language === 'uz'
                ? 'bg-purple-500 text-white font-black'
                : 'bg-slate-800 text-slate-400 hover:text-white'
            }`}
          >
            🇺🇿 O‘zbekcha
          </button>
          <button
            onClick={() => setLanguage('en')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1 ${
              language === 'en'
                ? 'bg-purple-500 text-white font-black'
                : 'bg-slate-800 text-slate-400 hover:text-white'
            }`}
          >
            🇬🇧 English
          </button>
        </div>
      </div>

      {/* Main Interactive Mic Circle */}
      <div className="p-8 rounded-3xl bg-slate-950 border border-slate-800 text-center space-y-6">
        <div className="relative inline-block">
          <div
            onClick={handleStartListening}
            className={`w-28 h-28 mx-auto rounded-full cursor-pointer flex items-center justify-center transition-all duration-300 shadow-2xl ${
              isListening
                ? 'bg-rose-500 text-white ring-8 ring-rose-500/30 animate-pulse scale-110'
                : 'bg-gradient-to-tr from-purple-600 to-indigo-600 text-white hover:scale-105 hover:shadow-purple-500/30'
            }`}
          >
            {isListening ? <Mic className="w-12 h-12" /> : <Mic className="w-12 h-12" />}
          </div>
          {isSpeaking && (
            <span className="absolute -top-2 -right-2 px-3 py-1 rounded-full bg-emerald-500 text-slate-950 text-[10px] font-black animate-bounce shadow-lg">
              Gapirmoqda... 🔊
            </span>
          )}
        </div>

        <div className="space-y-2">
          <p className="text-sm font-extrabold text-white">
            {isListening
              ? 'Eshitilmoqda... Savolingizni ayting!'
              : 'Gapirish uchun tugmani bosing va muloqot qiling'}
          </p>
          {spokenText && (
            <p className="text-xs text-purple-300 font-mono italic">"{spokenText}"</p>
          )}
        </div>

        {/* AI Reply Card */}
        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 max-w-lg mx-auto space-y-3 text-left">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-extrabold text-purple-400">
              <Sparkles className="w-4 h-4" />
              <span>AI Ustoz Javobi</span>
            </div>
            <button
              onClick={() => speakText(aiResponse)}
              className="p-1.5 rounded-lg bg-slate-800 text-purple-300 hover:text-white transition"
              title="Ovozni qayta eshitish"
            >
              <Volume2 className="w-4 h-4" />
            </button>
          </div>
          <p className="text-sm text-slate-200 leading-relaxed font-medium">{aiResponse}</p>
        </div>
      </div>
    </div>
  );
};
