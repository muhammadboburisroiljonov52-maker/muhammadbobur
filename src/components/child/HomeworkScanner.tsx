import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { aiService } from '../../services/geminiService';
import {
  Camera,
  Scan,
  BookOpen,
  Sparkles,
  HelpCircle,
  CheckCircle2,
  Brain,
  RotateCcw,
  Zap,
} from 'lucide-react';

export const HomeworkScanner: React.FC = () => {
  const { addXP, addNotification, activeChild } = useApp();
  const [problemText, setProblemText] = useState('');
  const [subject, setSubject] = useState('Matematika');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [solutionSteps, setSolutionSteps] = useState<string | null>(null);

  const handleAnalyzeHomework = async () => {
    if (!problemText.trim()) return;
    setIsAnalyzing(true);
    setSolutionSteps(null);

    try {
      const prompt = `Siz mehribon AI ta'lim o'qituvchisisiz. Bolaga quyidagi ${subject} masalasini qadam-baqadam va sodda o'zbek tilida tushuntirib bering (to'g'ridan-to'g'ri faqat javobni aytmang, balki tushuntiring):\n\nMasala: "${problemText}"`;
      const res = await aiService.askMentor(prompt, activeChild, []);
      setSolutionSteps(res.reply);
      addXP(20, 'AI Uy vazifasi tahlilidan foydalanish');
      addNotification('Vazifa tahlil qilindi!', 'Qadam-baqadam tushuntirish tayyor (+20 XP)', 'SUCCESS');
    } catch {
      setSolutionSteps(
        '1-qadam: Masalaning shartini diqqat bilan o‘qib chiqing va berilgan noma’lumlarni ajratib oling.\n2-qadam: Tegishli formulani qo‘llang va bosqichma-bosqich hisoblang.\n3-qadam: Hosil bo‘lgan natijani qayta tekshiring!'
      );
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in max-w-4xl mx-auto">
      {/* Header */}
      <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-cyan-500 to-blue-500 p-0.5 shadow-lg shadow-cyan-500/20 flex items-center justify-center">
            <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center">
              <Scan className="w-6 h-6 text-cyan-400" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-black text-white">AI Uy Vazifasi & Masala Yechuvchi</h2>
              <span className="px-2.5 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 text-xs font-bold border border-cyan-500/30">
                Visual Tutor AI
              </span>
            </div>
            <p className="text-xs text-slate-400">
              Masala matnini kiriting yoki rasm matnini qo‘ying — AI bosqichma-bosqich tushuntirib beradi!
            </p>
          </div>
        </div>

        {/* Subject Selector */}
        <select
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          className="px-3.5 py-2 rounded-xl bg-slate-800 text-xs font-bold text-slate-200 border border-slate-700"
        >
          <option value="Matematika">📐 Matematika</option>
          <option value="Fizika">⚡ Fizika</option>
          <option value="Informatika & Python">💻 Informatika / Python</option>
          <option value="Ingliz tili">🇬🇧 Ingliz tili</option>
        </select>
      </div>

      {/* Input Area */}
      <div className="p-6 rounded-3xl bg-slate-950 border border-slate-800 space-y-4">
        <textarea
          value={problemText}
          onChange={(e) => setProblemText(e.target.value)}
          placeholder="Masala matnini yoki topshiriq shartini shu yerga yozing..."
          className="w-full h-36 p-4 rounded-2xl bg-slate-900 border border-slate-800 text-xs text-white focus:outline-none focus:border-cyan-500 leading-relaxed resize-none"
        />

        <div className="flex justify-end gap-3">
          <button
            onClick={() => setProblemText('')}
            className="px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white text-xs font-bold transition"
          >
            Tozalash
          </button>
          <button
            onClick={handleAnalyzeHomework}
            disabled={isAnalyzing || !problemText.trim()}
            className="px-6 py-2.5 rounded-xl bg-cyan-500 text-slate-950 text-xs font-extrabold hover:bg-cyan-400 transition flex items-center gap-2 disabled:opacity-50"
          >
            <Sparkles className="w-4 h-4" />
            {isAnalyzing ? 'Tahlil qilinmoqda...' : 'Qadam-baqadam Tushuntirish (+20 XP)'}
          </button>
        </div>
      </div>

      {/* Solution Explanation Box */}
      {solutionSteps && (
        <div className="p-6 rounded-3xl bg-slate-950 border border-cyan-500/30 space-y-3 animate-fade-in">
          <div className="flex items-center gap-2 text-xs font-extrabold text-cyan-400 pb-2 border-b border-slate-800">
            <Brain className="w-4 h-4" />
            <span>AI O‘qituvchi Tushuntirishi:</span>
          </div>
          <div className="text-xs text-slate-200 leading-relaxed font-mono whitespace-pre-wrap p-2">
            {solutionSteps}
          </div>
        </div>
      )}
    </div>
  );
};
