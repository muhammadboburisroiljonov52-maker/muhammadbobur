import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  EDUCATION_SUBJECTS,
  SAMPLE_LESSONS,
  SAMPLE_QUIZZES,
  SAMPLE_FLASHCARDS,
} from '../../data/mockData';
import { SubjectModule, LessonItem, QuizItem, FlashcardItem } from '../../types';
import { aiService } from '../../services/geminiService';
import {
  BookOpen,
  CheckCircle2,
  HelpCircle,
  Sparkles,
  ArrowRight,
  BrainCircuit,
  RotateCw,
  Search,
  Filter,
  Play,
  Award,
  Layers,
} from 'lucide-react';

export const EducationHub: React.FC = () => {
  const { addXP } = useApp();

  const [activeTab, setActiveTab] = useState<'subjects' | 'quiz' | 'flashcards'>('subjects');
  const [selectedSubject, setSelectedSubject] = useState<SubjectModule | null>(EDUCATION_SUBJECTS.find(s => s.id === 'sub_prog') || EDUCATION_SUBJECTS[0]); // Default Programming
  const [selectedLesson, setSelectedLesson] = useState<LessonItem | null>(SAMPLE_LESSONS[0]);
  const [completedLessonIds, setCompletedLessonIds] = useState<string[]>(['les_py_1']);

  // Quiz State
  const [currentQuizIndex, setCurrentQuizIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [quizScore, setQuizScore] = useState(0);
  const [aiExplanation, setAiExplanation] = useState<string | null>(null);
  const [aiExplaining, setAiExplaining] = useState(false);

  // Flashcards State
  const [flashcardIndex, setFlashcardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  // Search & Filter
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('ALL');

  const filteredSubjects = EDUCATION_SUBJECTS.filter((sub) => {
    const matchesSearch = sub.title.toLowerCase().includes(searchQuery.toLowerCase()) || sub.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = categoryFilter === 'ALL' || sub.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  const handleFinishLesson = (lesson: LessonItem) => {
    if (!completedLessonIds.includes(lesson.id)) {
      setCompletedLessonIds((prev) => [...prev, lesson.id]);
      addXP(lesson.xpReward, `"${lesson.title}" darsini yakunlash`);
    }
  };

  const handleQuizSubmit = () => {
    if (selectedOption === null) return;
    setQuizSubmitted(true);
    const quiz = SAMPLE_QUIZZES[currentQuizIndex];
    if (selectedOption === quiz.correctIndex) {
      setQuizScore((prev) => prev + 1);
      addXP(quiz.xpReward, `Test savoliga to‘g‘ri javob (+${quiz.xpReward} XP)`);
    }
  };

  const handleAskAITutor = async () => {
    const quiz = SAMPLE_QUIZZES[currentQuizIndex];
    setAiExplaining(true);
    try {
      const studentAns = selectedOption !== null ? quiz.options[selectedOption] : 'Javob berilmadi';
      const correctAns = quiz.options[quiz.correctIndex];
      const res = await aiService.explainQuiz(quiz.question, 'Dasturlash va STEM', studentAns, correctAns);
      setAiExplanation(res.explanation);
    } catch (e) {
      setAiExplanation('AI Tutor tushuntirish berishda xatolikka uchradi.');
    } finally {
      setAiExplaining(false);
    }
  };

  const nextQuizQuestion = () => {
    setSelectedOption(null);
    setQuizSubmitted(false);
    setAiExplanation(null);
    setCurrentQuizIndex((prev) => (prev + 1) % SAMPLE_QUIZZES.length);
  };

  return (
    <div className="space-y-6 animate-fade-in max-w-7xl mx-auto">
      {/* Top Banner & Tab Navigation */}
      <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-xl">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-black text-white">Ta’lim Markazi (Education Hub)</h1>
            <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold border border-emerald-500/30">
              12 Fan • 230+ Dars
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Har bir o‘rganilgan dars va test sizni kelajak yetakchisiga aylantiradi!
          </p>
        </div>

        {/* Tab switch */}
        <div className="flex items-center gap-1.5 p-1 bg-slate-800/80 rounded-2xl border border-slate-700/80 text-xs font-bold">
          <button
            onClick={() => setActiveTab('subjects')}
            className={`px-3.5 py-2 rounded-xl transition ${
              activeTab === 'subjects'
                ? 'bg-emerald-500 text-slate-950 shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Fanlar va Darslar
          </button>
          <button
            onClick={() => setActiveTab('quiz')}
            className={`px-3.5 py-2 rounded-xl transition ${
              activeTab === 'quiz'
                ? 'bg-emerald-500 text-slate-950 shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Interaktiv Testlar (Quiz)
          </button>
          <button
            onClick={() => setActiveTab('flashcards')}
            className={`px-3.5 py-2 rounded-xl transition ${
              activeTab === 'flashcards'
                ? 'bg-emerald-500 text-slate-950 shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Fleshkartalar (Lug‘at)
          </button>
        </div>
      </div>

      {/* 1. SUBJECTS & LESSONS VIEW */}
      {activeTab === 'subjects' && (
        <div className="space-y-6">
          {/* Search and Filters */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="relative w-full sm:w-80">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Fanni qidirish (Python, AI, Ingliz tili...)"
                className="w-full pl-10 pr-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto text-xs">
              {['ALL', 'TECH', 'STEM', 'HUMANITIES', 'FINANCE'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategoryFilter(cat)}
                  className={`px-3 py-1.5 rounded-xl border transition ${
                    categoryFilter === cat
                      ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-300 font-bold'
                      : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {cat === 'ALL' && 'Barchasi'}
                  {cat === 'TECH' && 'IT & Dasturlash'}
                  {cat === 'STEM' && 'STEM'}
                  {cat === 'HUMANITIES' && 'Tillar & Tarix'}
                  {cat === 'FINANCE' && 'Biznes & Moliya'}
                </button>
              ))}
            </div>
          </div>

          {/* Subjects Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filteredSubjects.map((sub) => (
              <div
                key={sub.id}
                onClick={() => {
                  setSelectedSubject(sub);
                  // Update the selected lesson to the first lesson of the newly selected subject
                  const subjectLessons = SAMPLE_LESSONS.filter(l => l.subjectId === sub.id);
                  setSelectedLesson(subjectLessons.length > 0 ? subjectLessons[0] : null);
                }}
                className={`group p-5 rounded-2xl border cursor-pointer transition shadow-lg relative overflow-hidden ${
                  selectedSubject?.id === sub.id
                    ? 'bg-slate-850 border-emerald-500 ring-1 ring-emerald-500/50'
                    : 'bg-slate-900 border-slate-800 hover:border-slate-700 hover:bg-slate-850'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-3xl p-2 rounded-xl bg-slate-800/80">{sub.icon}</span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 border border-slate-700">
                    {sub.difficulty}
                  </span>
                </div>

                <h3 className="font-extrabold text-white text-base mt-3 group-hover:text-emerald-400 transition">
                  {sub.title}
                </h3>
                <p className="text-xs text-slate-400 mt-1 line-clamp-2">{sub.description}</p>

                <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
                  <span>{sub.lessonCount} ta dars</span>
                  <span className="text-emerald-400 font-bold">+{sub.xpRewardTotal} XP</span>
                </div>
              </div>
            ))}
          </div>

          {/* Selected Subject Lesson Reader Modal / Card */}
          {selectedSubject && (
            <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl">
              <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                <div className="flex items-center gap-3">
                  <span className="text-3xl">{selectedSubject.icon}</span>
                  <div>
                    <h2 className="text-lg font-black text-white">{selectedSubject.title} darslari</h2>
                    <p className="text-xs text-slate-400">Kerakli darsni tanlang va bilimingizni boyiting</p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
                {/* Lesson List */}
                <div className="space-y-3">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                    Darslar ro‘yxati
                  </span>
                  {SAMPLE_LESSONS.filter(l => l.subjectId === selectedSubject.id).length === 0 ? <div className="text-slate-500 text-sm py-4">Bu fan uchun darslar tez orada qo'shiladi...</div> : SAMPLE_LESSONS.filter(l => l.subjectId === selectedSubject.id).map((les) => {
                    const isCompleted = completedLessonIds.includes(les.id);
                    const isCurrent = selectedLesson?.id === les.id;
                    return (
                      <div
                        key={les.id}
                        onClick={() => setSelectedLesson(les)}
                        className={`p-3.5 rounded-2xl border cursor-pointer transition flex items-center justify-between ${
                          isCurrent
                            ? 'bg-emerald-500/10 border-emerald-500/50 text-emerald-200'
                            : 'bg-slate-850 border-slate-800 text-slate-300 hover:bg-slate-800'
                        }`}
                      >
                        <div className="flex items-center gap-2.5">
                          {isCompleted ? (
                            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                          ) : (
                            <Play className="w-4 h-4 text-slate-500 shrink-0" />
                          )}
                          <span className="text-xs font-bold truncate max-w-[180px]">{les.title}</span>
                        </div>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-800 text-slate-400">
                          {les.durationMinutes}m • +{les.xpReward}XP
                        </span>
                      </div>
                    );
                  })}
                </div>

                {/* Lesson Content Viewer */}
                {selectedLesson && (
                  <div className="lg:col-span-2 p-5 rounded-2xl bg-slate-950 border border-slate-800 space-y-4">
                    <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                      <h3 className="font-black text-white text-base">{selectedLesson.title}</h3>
                      <span className="text-xs font-bold text-emerald-400">+{selectedLesson.xpReward} XP</span>
                    </div>

                    <div className="prose prose-invert text-xs text-slate-300 leading-relaxed whitespace-pre-line">
                      {selectedLesson.contentMarkdown}
                    </div>

                    {selectedLesson.keyPoints && (
                      <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
                        <span className="text-xs font-bold text-emerald-400">Asosiy xulosalar:</span>
                        <ul className="list-disc pl-4 text-xs text-slate-300 space-y-1">
                          {selectedLesson.keyPoints.map((kp, idx) => (
                            <li key={idx}>{kp}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    <div className="pt-2 flex items-center justify-end">
                      <button
                        onClick={() => handleFinishLesson(selectedLesson)}
                        className={`px-5 py-2.5 rounded-xl text-xs font-black transition flex items-center gap-2 ${
                          completedLessonIds.includes(selectedLesson.id)
                            ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                            : 'bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow-lg shadow-emerald-500/20'
                        }`}
                      >
                        <CheckCircle2 className="w-4 h-4" />
                        <span>
                          {completedLessonIds.includes(selectedLesson.id)
                            ? 'Dars Bajarilgan ✅'
                            : 'Darsni Tugatdim (+XP olish)'}
                        </span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      )}

      {/* 2. INTERACTIVE QUIZ VIEW */}
      {activeTab === 'quiz' && (
        <div className="max-w-2xl mx-auto p-6 rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-slate-800">
            <div>
              <span className="text-xs font-bold text-emerald-400">
                Savol {currentQuizIndex + 1} / {SAMPLE_QUIZZES.length}
              </span>
              <h2 className="text-lg font-black text-white mt-0.5">STEM & IT Bilimdonlik Testi</h2>
            </div>
            <div className="px-3 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-bold flex items-center gap-1.5">
              <Award className="w-4 h-4" />
              <span>Ball: {quizScore}</span>
            </div>
          </div>

          {/* Current Question */}
          <div className="space-y-4">
            <p className="text-sm font-bold text-slate-200 leading-relaxed">
              {SAMPLE_QUIZZES[currentQuizIndex].question}
            </p>

            <div className="space-y-2.5">
              {SAMPLE_QUIZZES[currentQuizIndex].options.map((opt, idx) => {
                const isSelected = selectedOption === idx;
                const isCorrect = idx === SAMPLE_QUIZZES[currentQuizIndex].correctIndex;
                let btnStyle = 'bg-slate-850 border-slate-800 text-slate-300 hover:bg-slate-800';

                if (quizSubmitted) {
                  if (isCorrect) btnStyle = 'bg-emerald-500/20 border-emerald-500 text-emerald-200 font-bold';
                  else if (isSelected && !isCorrect) btnStyle = 'bg-rose-500/20 border-rose-500 text-rose-200';
                } else if (isSelected) {
                  btnStyle = 'bg-cyan-500/20 border-cyan-500 text-cyan-200 font-bold';
                }

                return (
                  <button
                    key={idx}
                    disabled={quizSubmitted}
                    onClick={() => setSelectedOption(idx)}
                    className={`w-full p-3.5 rounded-2xl border text-left text-xs transition flex items-center justify-between ${btnStyle}`}
                  >
                    <span>{opt}</span>
                    {quizSubmitted && isCorrect && <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="pt-4 border-t border-slate-800 flex items-center justify-between gap-3">
            {!quizSubmitted ? (
              <button
                disabled={selectedOption === null}
                onClick={handleQuizSubmit}
                className="w-full py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-400 disabled:opacity-40 text-slate-950 font-black text-xs transition shadow-lg shadow-emerald-500/20"
              >
                Javobni Tasdiqlash (+{SAMPLE_QUIZZES[currentQuizIndex].xpReward} XP)
              </button>
            ) : (
              <div className="w-full flex flex-col gap-3">
                <div className="flex items-center gap-3">
                  <button
                    onClick={handleAskAITutor}
                    disabled={aiExplaining}
                    className="flex-1 py-2.5 rounded-2xl bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border border-cyan-500/40 text-xs font-bold transition flex items-center justify-center gap-2"
                  >
                    <BrainCircuit className="w-4 h-4" />
                    <span>{aiExplaining ? 'AI Tutor tahlil qilmoqda...' : 'AI Tutor bilan tushuntirish'}</span>
                  </button>

                  <button
                    onClick={nextQuizQuestion}
                    className="flex-1 py-2.5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-black transition flex items-center justify-center gap-2"
                  >
                    <span>Keyingi Savol</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

                {/* AI Explanation Box */}
                {aiExplanation && (
                  <div className="p-4 rounded-2xl bg-slate-950 border border-cyan-500/40 text-xs text-cyan-200 leading-relaxed animate-fade-in">
                    <div className="flex items-center gap-1.5 font-bold mb-1 text-cyan-300">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Bilimdon AI Tutor Tushuntirishi:</span>
                    </div>
                    {aiExplanation}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* 3. FLASHCARDS VIEW */}
      {activeTab === 'flashcards' && (
        <div className="max-w-md mx-auto p-6 rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl space-y-6 text-center">
          <div>
            <span className="text-xs font-bold text-emerald-400">
              Fleshkarta {flashcardIndex + 1} / {SAMPLE_FLASHCARDS.length}
            </span>
            <h2 className="text-lg font-black text-white mt-0.5">Intervalli Takrorlash & Lug‘at</h2>
          </div>

          {/* Interactive Flip Card */}
          <div
            onClick={() => setIsFlipped(!isFlipped)}
            className="w-full h-64 rounded-3xl bg-gradient-to-br from-slate-850 to-slate-950 border-2 border-emerald-500/40 p-6 flex flex-col items-center justify-center cursor-pointer transition transform hover:scale-[1.02] shadow-2xl relative"
          >
            <span className="absolute top-4 right-4 text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-800 text-slate-400">
              {SAMPLE_FLASHCARDS[flashcardIndex].category}
            </span>

            <p className="text-xs text-slate-400 mb-2">
              {isFlipped ? 'Tarjimasi / Ma’nosi:' : 'Atama / So‘z:'}
            </p>
            <h3 className="text-xl font-extrabold text-white">
              {isFlipped
                ? SAMPLE_FLASHCARDS[flashcardIndex].back
                : SAMPLE_FLASHCARDS[flashcardIndex].front}
            </h3>

            <span className="text-[11px] text-emerald-400 mt-4 flex items-center gap-1 font-bold">
              <RotateCw className="w-3.5 h-3.5" /> Kartani aylantirish uchun bosing
            </span>
          </div>

          <div className="flex items-center justify-between gap-3">
            <button
              onClick={() => {
                setIsFlipped(false);
                setFlashcardIndex((prev) => (prev > 0 ? prev - 1 : SAMPLE_FLASHCARDS.length - 1));
              }}
              className="flex-1 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-300 transition"
            >
              Oldingisi
            </button>
            <button
              onClick={() => {
                setIsFlipped(false);
                setFlashcardIndex((prev) => (prev + 1) % SAMPLE_FLASHCARDS.length);
                addXP(10, 'Fleshkarta yodlash');
              }}
              className="flex-1 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-xs font-extrabold text-slate-950 transition shadow-lg shadow-emerald-500/20"
            >
              Yodladim! (+10 XP)
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
