import { isDemoMode } from '../../config';
import { httpClient } from './client';
import { ApiResponse } from '../../types';

export interface WellbeingFactor {
  name: string;
  category: 'SCREEN_TIME' | 'GAMING_BALANCE' | 'EDUCATION' | 'BREAKS' | 'SLEEP' | 'ACTIVITY';
  score: number; // 0-100
  weight: number; // e.g. 0.20
  status: 'EXCELLENT' | 'GOOD' | 'FAIR' | 'NEEDS_ATTENTION';
  description: string;
}

export interface WellbeingAnalysis {
  overallScore: number;
  grade: 'A+' | 'A' | 'B' | 'C' | 'D';
  verdict: string;
  summary: string;
  factors: WellbeingFactor[];
  recommendations: Array<{
    id: string;
    title: string;
    description: string;
    impact: 'HIGH' | 'MEDIUM' | 'LOW';
    actionText: string;
  }>;
  historicalScores: Array<{
    date: string;
    score: number;
  }>;
}

export const wellbeingApi = {
  async getWellbeingAnalysis(childId: string): Promise<ApiResponse<WellbeingAnalysis>> {
    if (isDemoMode()) {
      return {
        success: true,
        data: {
          overallScore: 92,
          grade: 'A+',
          verdict: 'A’lo darajadagi muvozanat',
          summary: 'Farzandingiz ta’lim va o‘yin vaqtini a’lo darajada uyg‘unlashtirmoqda. Ko‘z mashqlari va tanaffus qoidalariga rioya qilingan.',
          factors: [
            {
              name: 'Ta’lim / O‘yin nisbati',
              category: 'EDUCATION',
              score: 95,
              weight: 0.25,
              status: 'EXCELLENT',
              description: 'Ta’lim vaqti o‘yin vaqtidan 2.1 barobar ko‘p (85m ta’lim vs 48m o‘yin).',
            },
            {
              name: 'O‘yin chegaralariga rioya',
              category: 'GAMING_BALANCE',
              score: 90,
              weight: 0.25,
              status: 'EXCELLENT',
              description: 'Kunlik 60 daqiqalik me’yordan oshilmagan, avtomatik ogohlantirishlar ishlagan.',
            },
            {
              name: '20-20-20 Ko‘z tanaffuslari',
              category: 'BREAKS',
              score: 88,
              weight: 0.20,
              status: 'GOOD',
              description: 'Har 20 daqiqada tanaffus qilish chastotasi 88% muvaffaqiyat bilan bajarildi.',
            },
            {
              name: 'Tungi uyqu rejimi',
              category: 'SLEEP',
              score: 94,
              weight: 0.15,
              status: 'EXCELLENT',
              description: '21:30 dan so‘ng barcha ko‘ngilochar ilovalar o‘z vaqtida cheklangan.',
            },
            {
              name: 'Jismoniy faollik & dam olish',
              category: 'ACTIVITY',
              score: 91,
              weight: 0.15,
              status: 'EXCELLENT',
              description: 'Kun davomida yetarli tanaffuslar va jismoniy mashg‘ulotlar qayd etilgan.',
            },
          ],
          recommendations: [
            {
              id: 'rec_1',
              title: 'Haftalik kitob o‘qish chellenjini faollashtiring',
              description: 'Dam olish kunlari 30 daqiqa mustaqil kitob mutolaasi uchun bolaga +50 XP bonus bering.',
              impact: 'HIGH',
              actionText: 'Chellenj qo‘shish',
            },
            {
              id: 'rec_2',
              title: 'Kechki ko‘k nur (Blue Light) filtrini yoqing',
              description: 'Soat 20:00 dan boshlab qurilmada tungi rejim ranglarini avtomatik yoqish uyqu sifatini yaxshilaydi.',
              impact: 'MEDIUM',
              actionText: 'Filtrni sozlash',
            },
          ],
          historicalScores: [
            { date: '2026-02-12', score: 88 },
            { date: '2026-02-13', score: 90 },
            { date: '2026-02-14', score: 95 },
            { date: '2026-02-15', score: 86 },
            { date: '2026-02-16', score: 92 },
            { date: '2026-02-17', score: 89 },
            { date: '2026-02-18', score: 92 },
          ],
        },
      };
    }
    return httpClient.get<ApiResponse<WellbeingAnalysis>>(`/api/wellbeing/${childId}`);
  },
};
