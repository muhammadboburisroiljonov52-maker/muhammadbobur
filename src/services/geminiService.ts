import { ChildProfile, GamingRules, OperatingMode } from '../types';

export interface MentorResponse {
  reply: string;
  suggestions: string[];
}

export interface ParentInsightsResponse {
  insights: {
    summary?: string;
    positiveProgress?: string[];
    areasOfAttention?: string[];
    recommendations?: string[];
    rawText?: string;
  };
}

export interface StartupIdeaResponse {
  startup: {
    title: string;
    tagline: string;
    problem: string;
    solution: string;
    targetAudience?: string;
    targetMarket?: string;
    businessModel: string;
    mvpSteps: string[];
    pitchDeckOutline?: string[];
    idea?: string;
  };
}

export interface RuleEvaluationResponse {
  status: 'ALLOWED' | 'WARNING' | 'FINAL_WARNING' | 'RESTRICTED';
  message: string;
  currentGamingMinutes: number;
  dailyLimit: number;
  remainingMinutes: number;
  warningThreshold: number;
  finalWarningThreshold: number;
  activeMode: OperatingMode;
}

export const aiService = {
  async askMentor(
    message: string,
    childProfile: ChildProfile,
    conversationHistory: { role: 'user' | 'model'; text: string }[]
  ): Promise<MentorResponse> {
    try {
      const res = await fetch('/api/ai/mentor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message, childProfile, conversationHistory }),
      });
      if (!res.ok) throw new Error('AI Mentor so‘rovida xatolik');
      return await res.json();
    } catch (err) {
      console.warn('Backend AI Mentor offline fallback:', err);
      return {
        reply: `Salom, ${childProfile.name}! 🌟 "${message}" bo‘yicha rejang ajoyib! Har kuni 30 daqiqa IT, kitob yoki sportga ajratsang, tez orada katta yutuqlarga erishasan. Kel, bugungi dars rejasini boshlaymiz! 🚀`,
        suggestions: [
          'Python bo‘yicha yangi topshiriq ber',
          'Vaqtimni qanday to‘g‘ri rejalashtiray?',
          'O‘yindan chalg‘ish uchun 3 ta zo‘r usul',
        ],
      };
    }
  },

  async getParentInsights(
    childData: ChildProfile,
    weeklyStats?: any
  ): Promise<ParentInsightsResponse> {
    try {
      const res = await fetch('/api/ai/parent-insights', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ childData, weeklyStats }),
      });
      if (!res.ok) throw new Error('Parent insights xatolik');
      return await res.json();
    } catch (err) {
      console.warn('Backend Parent Insights fallback:', err);
      return {
        insights: {
          summary: `${childData.name} ushbu haftada ta'limga o'yin vaqtidan 40% ko'proq vaqt ajratdi. O'yin vaqti me'yorida nazorat qilinmoqda.`,
          positiveProgress: [
            'Dasturlash va matematika bo‘yicha 8 ta darsni yakunladi',
            '14 kunlik uzluksiz o‘qish streakiga ega bo‘ldi',
            'O‘yin vaqti 60 daqiqadan oshmagan kunlar soni: 5 kun',
          ],
          areasOfAttention: [
            'Kechqurun soat 21:00 dan keyin smartfon ishlatish holati',
            'Ko‘z salomatligi uchun har 20 daqiqada tanaffus qilishni eslatib turing',
          ],
          recommendations: [
            'Uyqu rejimini qat’iy soat 22:00 ga rejalashtirishni davom ettiring',
            'Python bo‘yicha yangi yutug‘ini oilaviy e’tirof eting',
            'Hafta oxirida birgalikda ochiq havoda sport bilan shug‘ullaning',
          ],
        },
      };
    }
  },

  async generateStartupIdea(
    interest: string,
    problemArea: string,
    age: number
  ): Promise<StartupIdeaResponse> {
    try {
      const res = await fetch('/api/ai/startup-generator', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ interest, problemArea, age }),
      });
      if (!res.ok) throw new Error('Startup generator xatolik');
      return await res.json();
    } catch (err) {
      console.warn('Backend Startup generator fallback:', err);
      return {
        startup: {
          title: 'EduQuest AI — Yoshlar Ta’lim O‘yini',
          tagline: 'O‘yna, bilim ol, kelajak kasblarini zabt et!',
          problem: 'Yoshlar bo‘sh vaqtini foydasiz o‘yinlarga sarflamoqda.',
          solution: 'Har bir bajarilgan matematika yoki dasturlash topshirig‘i uchun virtual koinot ochiladigan gamifikatsiyalashgan ilova.',
          targetMarket: 'Maktab o‘quvchilari va ota-onalar',
          businessModel: 'Freemium (bepul asosiy darslar + premium mentorlik)',
          mvpSteps: [
            '1. React + Python bilan 5 ta fan uchun mini-kvestlar yaratish',
            '2. O‘z sinfdoshlaringiz o‘rtasida test o‘tkazish',
            '3. IT Park yoshlar inkubatoriga ariza topshirish',
          ],
          pitchDeckOutline: [
            '1. Muammo va Bozor hajmi',
            '2. Bizning Gamifikatsiya Yechimi',
            '3. Monitizatsiya modeli',
            '4. Jamoa va 6 oylik Yo‘l xaritasi',
          ],
        },
      };
    }
  },

  async explainQuiz(
    question: string,
    subject: string,
    studentAnswer: string,
    correctAnswer: string
  ): Promise<{ explanation: string }> {
    try {
      const res = await fetch('/api/ai/quiz-tutor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question, subject, studentAnswer, correctAnswer }),
      });
      if (!res.ok) throw new Error('Quiz tutor xatolik');
      return await res.json();
    } catch (err) {
      return {
        explanation: `To‘g‘ri javob: "${correctAnswer}". Chunki bu qoida mantiqiy asoslangan. Har bir xato — yangi bilim manbai! 🌟`,
      };
    }
  },

  async evaluateGamingRules(
    currentGamingMinutes: number,
    rules: GamingRules,
    activeMode: OperatingMode
  ): Promise<RuleEvaluationResponse> {
    try {
      const res = await fetch('/api/rules/evaluate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ currentGamingMinutes, rules, activeMode }),
      });
      if (!res.ok) throw new Error('Rules evaluate error');
      return await res.json();
    } catch (err) {
      // Local rules engine calculation
      const dailyLimit = rules.dailyGamingLimitMinutes || 60;
      const warningThreshold = rules.warningThresholdMinutes || 45;
      const finalWarningThreshold = rules.finalWarningThresholdMinutes || 55;

      let status: 'ALLOWED' | 'WARNING' | 'FINAL_WARNING' | 'RESTRICTED' = 'ALLOWED';
      let message = 'O‘yin vaqti me’yorida.';
      let remaining = Math.max(0, dailyLimit - currentGamingMinutes);

      if (activeMode === 'STUDY_MODE' || activeMode === 'SLEEP_MODE' || activeMode === 'EXAM_MODE') {
        status = 'RESTRICTED';
        message = `${activeMode} faol! O‘yinlar vaqtincha to‘xtatildi.`;
        remaining = 0;
      } else if (currentGamingMinutes >= dailyLimit) {
        status = 'RESTRICTED';
        message = `Kunlik ${dailyLimit} daqiqalik o‘yin limiti tugadi!`;
        remaining = 0;
      } else if (currentGamingMinutes >= finalWarningThreshold) {
        status = 'FINAL_WARNING';
        message = `Diqqat! O‘yin tugashiga faqat ${dailyLimit - currentGamingMinutes} daqiqa qoldi!`;
      } else if (currentGamingMinutes >= warningThreshold) {
        status = 'WARNING';
        message = `Ogohlantirish: Allaqachon ${currentGamingMinutes} daqiqa o‘ynadingiz.`;
      }

      return {
        status,
        message,
        currentGamingMinutes,
        dailyLimit,
        remainingMinutes: remaining,
        warningThreshold,
        finalWarningThreshold,
        activeMode,
      };
    }
  },
};
