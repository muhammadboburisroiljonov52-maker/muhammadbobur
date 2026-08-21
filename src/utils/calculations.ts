/**
 * YOSH AVLOD v15.0 — Centralized Calculation & Deterministic Gaming Rule Engine
 * Guarantees mathematical accuracy, zero division prevention, and transparent scoring.
 */

import { ChildProfile, GamingRules, OperatingMode, RuleStatus } from '../types';
import { clamp, safeDivide, safeNumber } from './formatters';

export interface GamingEvaluationResult {
  status: RuleStatus;
  warningLevel: 'NONE' | 'WARNING_45' | 'FINAL_WARNING_55' | 'LIMIT_REACHED' | 'MODE_RESTRICTED';
  message: string;
  reason: string;
  activeRule: string;
  currentGamingMinutes: number;
  dailyLimitMinutes: number;
  remainingMinutes: number;
  gamingPercentage: number;
  canLaunchGame: boolean;
}

export interface WellbeingBreakdown {
  totalScore: number;
  rating: 'A’LO' | 'YAXSHI' | 'O‘RTA' | 'E’TIBOR_TALAB';
  gamingBalanceScore: number; // Max 35
  learningScore: number;      // Max 30
  activityScore: number;      // Max 20
  streakDisciplineScore: number; // Max 15
  explanation: {
    gaming: string;
    learning: string;
    activity: string;
    discipline: string;
  };
}

/**
 * Deterministic Gaming Rule Engine
 * Strict Priority hierarchy:
 * 1. EMERGENCY / PARENT RESTRICTION (Highest)
 * 2. SLEEP MODE (Schedule or Active)
 * 3. SCHOOL MODE (Schedule or Active)
 * 4. EXAM / STUDY MODE (Active Mode)
 * 5. DAILY GAMING LIMIT (>= 60m / custom limit)
 * 6. FINAL WARNING THRESHOLD (>= 55m)
 * 7. WARNING THRESHOLD (>= 45m)
 * 8. NORMAL ALLOWED (Lowest)
 */
export function evaluateDeterministicGamingRules(
  currentMinutes: number,
  rules?: GamingRules | null,
  activeMode?: OperatingMode | null,
  currentTimeHour = new Date().getHours()
): GamingEvaluationResult {
  const gaming = Math.max(0, safeNumber(currentMinutes, 0));
  const dailyLimit = Math.max(1, safeNumber(rules?.dailyGamingLimitMinutes, 60));
  const warningThreshold = Math.max(1, safeNumber(rules?.warningThresholdMinutes, 45));
  const finalWarningThreshold = Math.max(warningThreshold, safeNumber(rules?.finalWarningThresholdMinutes, 55));
  const remaining = Math.max(0, dailyLimit - gaming);
  const percentage = clamp(Math.round(safeDivide(gaming, dailyLimit, 0) * 100), 0, 100);

  // 1. Emergency / Parent Restriction Override
  if (activeMode === 'RESTRICTED' as any) {
    return {
      status: 'RESTRICTED',
      warningLevel: 'MODE_RESTRICTED',
      message: 'Ota-ona tomonidan favqulodda cheklov faollashtirilgan!',
      reason: 'Ota-ona cheklovi (Emergency Lockdown)',
      activeRule: '1-darajali: Ota-ona Favqulodda Cheklovi',
      currentGamingMinutes: gaming,
      dailyLimitMinutes: dailyLimit,
      remainingMinutes: 0,
      gamingPercentage: 100,
      canLaunchGame: false,
    };
  }

  // 2. Sleep Mode
  const isSleepSchedule =
    rules?.sleepModeSchedule?.enabled &&
    (currentTimeHour >= 22 || currentTimeHour < 7);
  if (activeMode === 'SLEEP_MODE' || isSleepSchedule) {
    return {
      status: 'RESTRICTED',
      warningLevel: 'MODE_RESTRICTED',
      message: 'Uyqu vaqti (Sleep Mode)! Tungi soatlarda o‘yinlar bloklanadi.',
      reason: 'Tungi uyqu jadvali (22:00 - 07:00)',
      activeRule: '2-darajali: Uyqu Rejimi (Sleep Mode)',
      currentGamingMinutes: gaming,
      dailyLimitMinutes: dailyLimit,
      remainingMinutes: 0,
      gamingPercentage: percentage,
      canLaunchGame: false,
    };
  }

  // 3. School Mode
  const isSchoolSchedule =
    rules?.schoolModeSchedule?.enabled &&
    (currentTimeHour >= 8 && currentTimeHour < 14);
  if (activeMode === 'SCHOOL_MODE' || isSchoolSchedule) {
    return {
      status: 'RESTRICTED',
      warningLevel: 'MODE_RESTRICTED',
      message: 'Maktab dars vaqti faol (08:00 - 13:30). O‘yinlar taqiqlangan.',
      reason: 'Maktab ta’lim jadvali',
      activeRule: '3-darajali: Maktab Dars Rejimi',
      currentGamingMinutes: gaming,
      dailyLimitMinutes: dailyLimit,
      remainingMinutes: 0,
      gamingPercentage: percentage,
      canLaunchGame: false,
    };
  }

  // 4. Study / Exam Mode
  if (activeMode === 'STUDY_MODE' || activeMode === 'EXAM_MODE' || activeMode === 'FOCUS_MODE') {
    return {
      status: 'RESTRICTED',
      warningLevel: 'MODE_RESTRICTED',
      message: `${activeMode === 'EXAM_MODE' ? 'Imtihon' : 'Dars'} rejimi faol. Barcha e’tibor ta’limga qaratilgan.`,
      reason: 'Faol ta’lim rejimi',
      activeRule: '4-darajali: Ta’lim & Imtihon Rejimi',
      currentGamingMinutes: gaming,
      dailyLimitMinutes: dailyLimit,
      remainingMinutes: 0,
      gamingPercentage: percentage,
      canLaunchGame: false,
    };
  }

  // 5. Daily Gaming Limit Reached
  if (gaming >= dailyLimit) {
    return {
      status: 'RESTRICTED',
      warningLevel: 'LIMIT_REACHED',
      message: `Kunlik ${dailyLimit} daqiqalik o‘yin chegarasi tugadi. Qurilma ta’lim rejimiga o‘tdi.`,
      reason: `Kunlik limit (${dailyLimit} daqiqa) to‘ldi`,
      activeRule: '5-darajali: Kunlik O‘yin Limiti',
      currentGamingMinutes: gaming,
      dailyLimitMinutes: dailyLimit,
      remainingMinutes: 0,
      gamingPercentage: 100,
      canLaunchGame: false,
    };
  }

  // 6. Final Warning Threshold (>= 55m)
  if (gaming >= finalWarningThreshold) {
    return {
      status: 'FINAL_WARNING',
      warningLevel: 'FINAL_WARNING_55',
      message: `Diqqat! O‘yin tugashiga faqat ${remaining} daqiqa qoldi.`,
      reason: `55 daqiqalik so‘nggi ogohlantirish bosqichi`,
      activeRule: '6-darajali: So‘nggi Ogohlantirish (55m)',
      currentGamingMinutes: gaming,
      dailyLimitMinutes: dailyLimit,
      remainingMinutes: remaining,
      gamingPercentage: percentage,
      canLaunchGame: true,
    };
  }

  // 7. Warning Threshold (>= 45m)
  if (gaming >= warningThreshold) {
    return {
      status: 'WARNING',
      warningLevel: 'WARNING_45',
      message: `Ogohlantirish: ${gaming} daqiqa o‘ynaldi. Ko‘zlarga dam berish vaqti!`,
      reason: `45 daqiqalik me’yoriy ogohlantirish bosqichi`,
      activeRule: '7-darajali: Dastlabki Ogohlantirish (45m)',
      currentGamingMinutes: gaming,
      dailyLimitMinutes: dailyLimit,
      remainingMinutes: remaining,
      gamingPercentage: percentage,
      canLaunchGame: true,
    };
  }

  // 8. Normal Allowed State (< 45m)
  return {
    status: 'ALLOWED',
    warningLevel: 'NONE',
    message: `O‘yin vaqti me’yorda. Qolgan vaqt: ${remaining} daqiqa.`,
    reason: `Normal rejim (${gaming} / ${dailyLimit} daqiqa)`,
    activeRule: '8-darajali: Normal Me’yor',
    currentGamingMinutes: gaming,
    dailyLimitMinutes: dailyLimit,
    remainingMinutes: remaining,
    gamingPercentage: percentage,
    canLaunchGame: true,
  };
}

/**
 * Calculate Transparent Digital Wellbeing Score (0 - 100)
 * Mathematical breakdown:
 * - Gaming Balance: 35 points (100% score if gaming <= 45m, decreases to 0 if > 90m)
 * - Learning Time: 30 points (Full score if learning >= 60m)
 * - Physical Activity: 20 points (Full score if activity >= 30m)
 * - Streak & Discipline: 15 points (Based on streak consistency)
 */
export function calculateDigitalWellbeingScore(
  child: ChildProfile,
  rules?: GamingRules | null
): WellbeingBreakdown {
  const gaming = safeNumber(child?.todayStats?.gamingMinutes, 0);
  const learning = safeNumber(child?.todayStats?.learningMinutes, 0);
  const activity = safeNumber(child?.todayStats?.activityMinutes, 0);
  const streak = safeNumber(child?.streakDays, 1);
  const limit = safeNumber(rules?.dailyGamingLimitMinutes, 60);

  // 1. Gaming Balance (Max 35)
  let gamingScore = 35;
  if (gaming <= 45) {
    gamingScore = 35;
  } else if (gaming <= limit) {
    gamingScore = Math.round(35 - ((gaming - 45) / (limit - 45 || 15)) * 15);
  } else {
    gamingScore = Math.max(0, Math.round(20 - ((gaming - limit) / 30) * 20));
  }

  // 2. Learning Score (Max 30)
  // 60 minutes learning = full 30 pts
  const learningScore = clamp(Math.round((learning / 60) * 30), 0, 30);

  // 3. Activity Score (Max 20)
  // 30 minutes physical activity = full 20 pts
  const activityScore = clamp(Math.round((activity / 30) * 20), 0, 20);

  // 4. Streak Discipline (Max 15)
  const streakScore = clamp(Math.round(Math.min(15, streak * 2.5)), 5, 15);

  const total = clamp(gamingScore + learningScore + activityScore + streakScore, 0, 100);

  let rating: 'A’LO' | 'YAXSHI' | 'O‘RTA' | 'E’TIBOR_TALAB' = 'YAXSHI';
  if (total >= 85) rating = 'A’LO';
  else if (total >= 70) rating = 'YAXSHI';
  else if (total >= 50) rating = 'O‘RTA';
  else rating = 'E’TIBOR_TALAB';

  return {
    totalScore: total,
    rating,
    gamingBalanceScore: gamingScore,
    learningScore,
    activityScore,
    streakDisciplineScore: streakScore,
    explanation: {
      gaming: `O‘yin vaqti: ${gaming} daq (Limit: ${limit} daq) — ${gamingScore}/35 ball`,
      learning: `Foydali ta’lim: ${learning} daqiqa — ${learningScore}/30 ball`,
      activity: `Jismoniy harakat: ${activity} daqiqa — ${activityScore}/20 ball`,
      discipline: `Doimiylik va ${streak} kunlik streak — ${streakScore}/15 ball`,
    },
  };
}
