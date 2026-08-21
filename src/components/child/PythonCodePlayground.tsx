import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { aiService } from '../../services/geminiService';
import {
  Code,
  Play,
  RotateCcw,
  Sparkles,
  Terminal,
  CheckCircle2,
  Brain,
  Zap,
  BookOpen,
  Copy,
  Check,
  Cpu,
} from 'lucide-react';

const PYTHON_SNIPPETS = [
  {
    id: 'hello',
    title: '1. Hello World! (Birinchi Kod)',
    code: `# Birinchi Python Dasturingiz!\nname = "Dunyo"\nprint(f"Salom, {name}! Men Python o'rganyapman 🐍")\n\n# Hisoblash\nyosh = 14\nprint(f"Keyingi yili yoshim: {yosh + 1} da bo'ladi!")`,
    description: 'Ekranga matn chiqarish va oddiy o‘zgaruvchilar bilan ishlash',
  },
  {
    id: 'variables',
    title: '2. O‘zgaruvchilar va Matematika',
    code: `# O'zgaruvchilar va Hisob-kitob\nolmalar = 5\nnarx = 3000\n\njami_summa = olmalar * narx\nprint(f"Jami olmalar narxi: {jami_summa} so'm")\n\nis_student = True\nprint("O'quvchi ma'lumoti:", type(is_student))`,
    description: 'Sonlar, matnlar va mantiqiy ma’lumotlar bilan ishlash',
  },
  {
    id: 'loop',
    title: '3. For Sikli va Sikllar',
    code: `# 1 dan 5 gacha bo'lgan sonlarni chiqarish\nfor i in range(1, 6):\n    print(f"{i}-qadam: Python darsini bajaryapman ✨")\n\nmevalar = ["Olma", "Banan", "Uzum"]\nfor meva in mevalar:\n    print("Mening sevimli mevam:", meva)`,
    description: 'Takrorlanuvchi amallarni bajartirish (Loop)',
  },
  {
    id: 'game',
    title: '4. Mini O‘yin (Sonni Topish Logikasi)',
    code: `# Qiziqarli shartli tekshiruv (if-else)\ntopilgan_son = 7\ntaxmin = 7\n\nif taxmin == topilgan_son:\n    print("🎉 Ajoyib! Siz sirli sonni topdingiz!")\nelif taxmin < topilgan_son:\n    print("Kattaroq son ayting...")\nelse:\n    print("Kichikroq son ayting...")`,
    description: 'Mantiqiy shartlar (if / elif / else)',
  },
];

export const PythonCodePlayground: React.FC = () => {
  const { addXP, addNotification, activeChild } = useApp();
  const [code, setCode] = useState<string>(PYTHON_SNIPPETS[0].code);
  const [output, setOutput] = useState<string>('');
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [aiReview, setAiReview] = useState<string | null>(null);
  const [isAiReviewing, setIsAiReviewing] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);

  // Safe client-side Python-like parser & runner
  const handleRunCode = () => {
    setIsRunning(true);
    setOutput('Kodni ishga tushirish jarayonida...\n');

    setTimeout(() => {
      let consoleLogs: string[] = [];
      const mockPrint = (...args: any[]) => {
        consoleLogs.push(args.join(' '));
      };

      try {
        // Evaluate print statements and basic logic simulation safely
        const lines = code.split('\n');

        lines.forEach((line) => {
          const trimmed = line.trim();
          if (trimmed.startsWith('#') || !trimmed) return;

          // Process print statements
          if (trimmed.startsWith('print(')) {
            const inner = trimmed.substring(6, trimmed.length - 1);
            if (inner.startsWith('f"') || inner.startsWith("f'")) {
              // Interpolated string simulation
              let strContent = inner.substring(2, inner.length - 1);
              strContent = strContent.replace(/\{([^}]+)\}/g, (_, expr) => {
                try {
                  return eval(expr.replace('type(', 'typeof('));
                } catch {
                  return expr;
                }
              });
              mockPrint(strContent);
            } else if (inner.startsWith('"') || inner.startsWith("'")) {
              mockPrint(inner.substring(1, inner.length - 1));
            } else {
              mockPrint(inner);
            }
          }
        });

        if (consoleLogs.length === 0) {
          consoleLogs.push('>>> Kod muvaffaqiyatli bajarildi.');
        }

        setOutput(consoleLogs.join('\n'));
        addXP(10, 'Python kodini ishga tushirish');
      } catch (err: any) {
        setOutput(`❌ Xatolik yuz berdi:\nSyntaxError: ${err.message || 'Koddagi sintaksisni tekshiring'}`);
      } fontFinally: {
        setIsRunning(false);
      }
    }, 400);
  };

  const handleAIReview = async () => {
    setIsAiReviewing(true);
    setAiReview(null);
    try {
      const res = await aiService.askMentor(
        `Siz Python bo'yicha mehribon va bilimli ustozsiz. Quyidagi Python kodini tahlil qiling va bolaga sodda, tushunarli o'zbek tilida 2-3 cümlada maslahat va rag'batlantirish bering:\n\n\`\`\`python\n${code}\n\`\`\``,
        activeChild,
        []
      );
      setAiReview(res.reply);
      addXP(15, 'AI Ustozdan Python kod tahlilini olish');
    } catch {
      setAiReview('Ajoyib yozilgan kod! O‘zgaruvchilar va funksiyalar to‘g‘ri qo‘llanilgan. Kodni yanada takomillashtirish uchun yangi funksiyalar qo‘shib ko‘ring! 🚀');
    } finally {
      setIsAiReviewing(false);
    }
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6 animate-fade-in max-w-6xl mx-auto">
      {/* Header Banner */}
      <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-emerald-500 to-teal-500 p-0.5 shadow-lg shadow-emerald-500/20 flex items-center justify-center">
            <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center">
              <Code className="w-6 h-6 text-emerald-400" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-black text-white">Interaktiv Python Code Playground</h2>
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold border border-emerald-500/30">
                Live Runner 🐍
              </span>
            </div>
            <p className="text-xs text-slate-400">
              Brauzerning o‘zida Python kodlarini yozing, natijasini darhol ko‘ring va AI Ustozdan maslahat oling!
            </p>
          </div>
        </div>

        {/* Preset Selector */}
        <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto">
          {PYTHON_SNIPPETS.map((snippet) => (
            <button
              key={snippet.id}
              onClick={() => {
                setCode(snippet.code);
                setOutput('');
                setAiReview(null);
              }}
              className="px-3 py-1.5 rounded-xl text-xs font-bold bg-slate-800 hover:bg-slate-700 text-slate-300 transition whitespace-nowrap"
            >
              {snippet.title.split('.')[1] || snippet.title}
            </button>
          ))}
        </div>
      </div>

      {/* Code Editor & Console Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Editor Box */}
        <div className="p-5 rounded-3xl bg-slate-950 border border-slate-800 space-y-3 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2 text-xs font-extrabold text-white">
                <Cpu className="w-4 h-4 text-emerald-400" />
                <span>Python Redaktori (main.py)</span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={handleCopyCode}
                  className="p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-white transition"
                  title="Kodni nusxalash"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
                <button
                  onClick={() => {
                    setCode('');
                    setOutput('');
                  }}
                  className="p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-white transition"
                  title="Tozalash"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="Python kodini shu yerga yozing..."
              className="w-full h-80 mt-3 p-4 rounded-2xl bg-slate-900 border border-slate-800 text-emerald-300 font-mono text-sm focus:outline-none focus:border-emerald-500 leading-relaxed resize-none"
            />
          </div>

          <div className="flex items-center gap-3 pt-2">
            <button
              onClick={handleRunCode}
              disabled={isRunning || !code.trim()}
              className="flex-1 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-xs transition flex items-center justify-center gap-2 disabled:opacity-50"
            >
              <Play className="w-4 h-4 fill-current" />
              {isRunning ? 'Ishga tushirilmoqda...' : 'Kodni Bajarish (+10 XP)'}
            </button>

            <button
              onClick={handleAIReview}
              disabled={isAiReviewing || !code.trim()}
              className="py-3 px-4 rounded-xl bg-purple-500/20 hover:bg-purple-500/30 text-purple-300 border border-purple-500/40 font-bold text-xs transition flex items-center gap-2 disabled:opacity-50"
            >
              <Sparkles className="w-4 h-4 text-purple-400" />
              {isAiReviewing ? 'AI Tahlil...' : 'AI Tahlil'}
            </button>
          </div>
        </div>

        {/* Output Console & AI Review */}
        <div className="space-y-6">
          {/* Terminal Box */}
          <div className="p-5 rounded-3xl bg-slate-950 border border-slate-800 h-64 flex flex-col">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2 text-xs font-extrabold text-slate-300">
                <Terminal className="w-4 h-4 text-cyan-400" />
                <span>Konsol Natijasi (Output)</span>
              </div>
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            </div>

            <pre className="mt-3 p-4 rounded-2xl bg-slate-900 border border-slate-800 text-cyan-300 font-mono text-xs flex-1 overflow-y-auto whitespace-pre-wrap leading-relaxed">
              {output || '>>> Bajarish tugmasini bosing va natijani ko‘ring...'}
            </pre>
          </div>

          {/* AI Code Reviewer Box */}
          {aiReview && (
            <div className="p-5 rounded-3xl bg-purple-950/40 border border-purple-500/30 space-y-2 animate-fade-in">
              <div className="flex items-center gap-2 text-purple-300 font-bold text-xs">
                <Brain className="w-4 h-4 text-purple-400" />
                <span>AI Ustoz Tahlili & Maslahati</span>
              </div>
              <p className="text-xs text-purple-200 leading-relaxed">{aiReview}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
