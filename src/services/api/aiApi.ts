/**
 * /api/ai API Client (Server-side Gemini proxy)
 */

import { isDemoMode } from '../../config';
import { httpClient } from './client';
import { ChildProfile } from '../../types';

export interface AIMentorChatPayload {
  message: string;
  childProfile?: ChildProfile;
  conversationHistory?: Array<{ sender: string; text: string }>;
}

export interface AIMentorChatResponse {
  reply: string;
  suggestions?: string[];
  fallbackReply?: string;
}

export interface ParentAIChatPayload {
  question: string;
  childData: any;
  telemetryData?: any;
  conversationHistory?: Array<{ role: string; content: string }>;
  familyId?: string;
}

export interface ParentAIInsightsPayload {
  childData: any;
  weeklyStats?: any;
}

export interface StartupGeneratorPayload {
  interest: string;
  problemArea: string;
  age: number;
}

export interface QuizTutorPayload {
  question: string;
  subject: string;
  studentAnswer: string;
  correctAnswer: string;
}

export const aiApi = {
  async chatWithAIMentor(payload: AIMentorChatPayload): Promise<AIMentorChatResponse> {
    if (isDemoMode()) {
      await new Promise((r) => setTimeout(r, 400));
      const msg = payload.message.toLowerCase();
      let reply = `Ajoyib savol! Dasturlash va ta’limda izlanishni davom ettirsang, buyuk natijalarga erishasan. Keling, bugun 20 daqiqa yangi dars o‘rganamiz! 🚀`;

      if (msg.includes('python') || msg.includes('kod')) {
        reply = `Python juda qiziqarli til! Masalan, \`print("Salom Dunyo")\` orqali kompyutering bilan gaplashishni boshlashing mumkin. Keling, o‘zgaruvchilar va sikllarni mashq qilamiz! 🐍💻`;
      } else if (msg.includes('o‘yin') || msg.includes('pubg') || msg.includes('brawl')) {
        reply = `O‘yin o‘ynash qiziq, ammo o‘yin yaratuvchisi bo‘lish undan 10 barobar qiziqroq! Python Pygame yoki Scratch orqali o‘z o‘yiningni yaratishga nima deysan? 🎮✨`;
      } else if (msg.includes('ingliz')) {
        reply = `Har kuni 5 ta yangi so‘z yodlash va 15 daqiqa inglizcha audiolarni tinglash orqali 6 oyda bemalol muloqot qila olasan! Bugungi yangi so‘zimiz: **Curiosity** (Qiziquvchanlik)! 📚`;
      }

      return {
        reply,
        suggestions: [
          'Python dasturlash darsini boshlash',
          'Ingliz tilidan 5 ta yangi so‘z',
          'Startap g‘oyasi tuzish',
          'O‘yindan chalg‘ish uchun tavsiya',
        ],
      };
    }

    return httpClient<AIMentorChatResponse>('/api/ai/mentor', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },

  async chatWithParentAI(payload: ParentAIChatPayload): Promise<{ reply: string }> {
    if (isDemoMode()) {
      await new Promise((r) => setTimeout(r, 450));
      return {
        reply: `Farzandingiz ${payload.childData?.name || 'Jasur'} bugun o‘rnatilgan o‘yin chegarasiga (60 daqiqa) rioya qilmoqda. Ta’lim darslarida yaxshi o‘sish bor. Kechki 21:00 dan so‘ng Uyqu rejimini yoqishni tavsiya qilamiz.`,
      };
    }

    return httpClient<{ reply: string }>('/api/ai/parent-chat', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },

  async generateParentInsights(payload: ParentAIInsightsPayload): Promise<{ insights: any }> {
    if (isDemoMode()) {
      await new Promise((r) => setTimeout(r, 450));
      return {
        insights: {
          summary: `${payload.childData?.name || 'Farzandingiz'} ushbu haftada ta’limga 8.6 soat, o‘yinlarga esa 5.6 soat vaqt sarfladi. Ta’lim ko‘rsatkichi o‘yin vaqtidan 35% yuqori!`,
          positiveProgress: [
            'Dasturlash darslarini 100% muvaffaqiyat bilan tugatdi',
            'O‘yin vaqti belgilangan 60 daqiqalik me’yordan oshmadi (4 kunda)',
            '1,450 XP to‘plab yangi darajaga erishdi',
          ],
          areasOfAttention: [
            'Kechki soat 21:30 dan keyin telefon ekraniga qarash holatlari',
            'Brawl Stars o‘yinida ketma-ket 45 daqiqadan ko‘p o‘tirish',
          ],
          recommendations: [
            'Kechki 21:00 da "Uyqu rejimi" (Sleep Mode) ni faollashtiring.',
            'Ingliz tili darslaridagi faolligi uchun oilaviy mukofot (sayr yoki kitob) bering.',
            'Ko‘z salomatligi uchun 20-20-20 qoidasini birgalikda bajaring.',
          ],
        },
      };
    }

    return httpClient<{ insights: any }>('/api/ai/parent-insights', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },

  async generateStartupIdea(payload: StartupGeneratorPayload): Promise<{ startup: any }> {
    if (isDemoMode()) {
      await new Promise((r) => setTimeout(r, 400));
      return {
        startup: {
          title: 'EduQuest AI — Maktablararo Bilim Almashish',
          tagline: 'O‘rgan, o‘rgat, reytingda peshqadam bo‘l!',
          problem: 'O‘quvchilar uyga vazifalarni bajarishda qiyinchilikka uchraydi va repetitor topish qiyin.',
          solution: 'Tengdoshlar o‘rtasida bilim almashish va AI tyutor orqali darslarni soddalashtirish.',
          targetAudience: '5-11 sinf o‘quvchilari va ota-onalar',
          businessModel: 'Freemium ta’lim obunasi',
          mvpSteps: [
            '1. Telegram mini-app prototipini ishga tushirish',
            '2. 3 ta maktabda sinov o‘tkazish',
            '3. Eng faol yordamchilarga vaucherlar berish',
          ],
        },
      };
    }

    return httpClient<{ startup: any }>('/api/ai/startup-generator', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },

  async getQuizTutorExplanation(payload: QuizTutorPayload): Promise<{ explanation: string }> {
    if (isDemoMode()) {
      await new Promise((r) => setTimeout(r, 300));
      return {
        explanation: `To‘g‘ri javob: "${payload.correctAnswer}". Ushbu tushuncha fanning asosiy qoidalariga asoslanadi. Har doim mantiqiy bog‘liqlikka e’tibor bering! 🌟`,
      };
    }

    return httpClient<{ explanation: string }>('/api/ai/quiz-tutor', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },
};
