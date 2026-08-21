/**
 * YOSH AVLOD v15.0 — Production Calculation and Rule Engine Test Suite
 * Validates deterministic rules, boundary checks, zero division, and edge cases.
 */

import { evaluateDeterministicGamingRules, calculateDigitalWellbeingScore } from './calculations';
import { safeDivide, clamp, formatMinutes, formatPercentage } from './formatters';
import { ChildProfile, GamingRules } from '../types';

export interface TestResult {
  testName: string;
  category: string;
  passed: boolean;
  expected: unknown;
  actual: unknown;
  notes?: string;
}

export function runAllAppTests(): { passedCount: number; totalCount: number; results: TestResult[] } {
  const results: TestResult[] = [];

  const defaultRules: GamingRules = {
    id: 'rule_1',
    childId: 'child_1',
    dailyGamingLimitMinutes: 60,
    weeklyGamingLimitMinutes: 300,
    warningThresholdMinutes: 45,
    finalWarningThresholdMinutes: 55,
    restrictedAfterMinutes: 60,
    sleepModeSchedule: { enabled: false, start: '22:00', end: '07:00' },
    schoolModeSchedule: { enabled: false, start: '08:00', end: '13:30' },
  };

  const sampleChild: ChildProfile = {
    id: 'child_test',
    userId: 'user_test',
    name: 'Jasur Test',
    age: 12,
    grade: 6,
    avatar: '🚀',
    familyId: 'fam_1',
    currentLevel: 5,
    levelTitle: 'Kiber Izlanuvchi',
    currentXP: 2400,
    nextLevelXP: 3000,
    streakDays: 7,
    lastActive: 'Hozir',
    interests: ['IT', 'Robot'],
    todayStats: {
      gamingMinutes: 48,
      screenTimeMinutes: 120,
      learningMinutes: 60,
      activityMinutes: 30,
    },
    pairedDevicesCount: 1,
    activeMode: 'NORMAL',
  };

  // Test 1: Zero minutes (0m)
  const res0 = evaluateDeterministicGamingRules(0, defaultRules, 'NORMAL', 14);
  results.push({
    testName: 'Edge Case: 0 minutes gaming',
    category: 'Gaming Rules',
    passed: res0.status === 'ALLOWED' && res0.canLaunchGame === true && res0.remainingMinutes === 60,
    expected: { status: 'ALLOWED', remaining: 60 },
    actual: { status: res0.status, remaining: res0.remainingMinutes },
  });

  // Test 2: 1 minute (1m)
  const res1 = evaluateDeterministicGamingRules(1, defaultRules, 'NORMAL', 14);
  results.push({
    testName: 'Edge Case: 1 minute gaming',
    category: 'Gaming Rules',
    passed: res1.status === 'ALLOWED' && res1.remainingMinutes === 59,
    expected: { status: 'ALLOWED', remaining: 59 },
    actual: { status: res1.status, remaining: res1.remainingMinutes },
  });

  // Test 3: 45 minutes warning threshold
  const res45 = evaluateDeterministicGamingRules(45, defaultRules, 'NORMAL', 14);
  results.push({
    testName: 'Threshold: 45 minutes warning',
    category: 'Gaming Rules',
    passed: res45.status === 'WARNING' && res45.warningLevel === 'WARNING_45',
    expected: { status: 'WARNING', level: 'WARNING_45' },
    actual: { status: res45.status, level: res45.warningLevel },
  });

  // Test 4: 55 minutes final warning threshold
  const res55 = evaluateDeterministicGamingRules(55, defaultRules, 'NORMAL', 14);
  results.push({
    testName: 'Threshold: 55 minutes final warning',
    category: 'Gaming Rules',
    passed: res55.status === 'FINAL_WARNING' && res55.warningLevel === 'FINAL_WARNING_55' && res55.remainingMinutes === 5,
    expected: { status: 'FINAL_WARNING', remaining: 5 },
    actual: { status: res55.status, remaining: res55.remainingMinutes },
  });

  // Test 5: 60 minutes exact limit reached
  const res60 = evaluateDeterministicGamingRules(60, defaultRules, 'NORMAL', 14);
  results.push({
    testName: 'Threshold: 60 minutes limit reached (lockdown)',
    category: 'Gaming Rules',
    passed: res60.status === 'RESTRICTED' && res60.canLaunchGame === false && res60.remainingMinutes === 0,
    expected: { status: 'RESTRICTED', canLaunchGame: false },
    actual: { status: res60.status, canLaunchGame: res60.canLaunchGame },
  });

  // Test 6: 61 minutes limit exceeded
  const res61 = evaluateDeterministicGamingRules(61, defaultRules, 'NORMAL', 14);
  results.push({
    testName: 'Threshold: 61 minutes limit exceeded',
    category: 'Gaming Rules',
    passed: res61.status === 'RESTRICTED' && res61.remainingMinutes === 0,
    expected: { status: 'RESTRICTED', remaining: 0 },
    actual: { status: res61.status, remaining: res61.remainingMinutes },
  });

  // Test 7: Divide by zero prevention
  const divZero = safeDivide(100, 0, 0);
  results.push({
    testName: 'Math Safety: safeDivide(100, 0)',
    category: 'Safe Arithmetic',
    passed: divZero === 0 && !isNaN(divZero) && Number.isFinite(divZero),
    expected: 0,
    actual: divZero,
  });

  // Test 8: Percentage Clamping
  const pctOver = clamp(150, 0, 100);
  const pctUnder = clamp(-20, 0, 100);
  results.push({
    testName: 'Math Safety: Clamp percentages (0 - 100)',
    category: 'Safe Arithmetic',
    passed: pctOver === 100 && pctUnder === 0,
    expected: { over: 100, under: 0 },
    actual: { over: pctOver, under: pctUnder },
  });

  // Test 9: Format percentage with zero denominator
  const formattedPct = formatPercentage(0, 0);
  results.push({
    testName: 'Formatter Safety: formatPercentage(0, 0)',
    category: 'Formatters',
    passed: formattedPct === '0%' && !formattedPct.includes('NaN'),
    expected: '0%',
    actual: formattedPct,
  });

  // Test 10: Format null/undefined minutes
  const formattedMins = formatMinutes(null);
  results.push({
    testName: 'Formatter Safety: formatMinutes(null)',
    category: 'Formatters',
    passed: formattedMins === '0 daqiqa',
    expected: '0 daqiqa',
    actual: formattedMins,
  });

  // Test 11: Digital Wellbeing Score Calculation Transparency
  const scoreResult = calculateDigitalWellbeingScore(sampleChild, defaultRules);
  results.push({
    testName: 'Analytics: Digital Wellbeing Score Range (0 - 100)',
    category: 'Scoring Engine',
    passed: scoreResult.totalScore >= 0 && scoreResult.totalScore <= 100 && !isNaN(scoreResult.totalScore),
    expected: 'Score between 0 and 100',
    actual: scoreResult.totalScore,
    notes: `Breakdown: Gaming ${scoreResult.gamingBalanceScore}/35, Learn ${scoreResult.learningScore}/30, Act ${scoreResult.activityScore}/20, Strk ${scoreResult.streakDisciplineScore}/15`,
  });

  // Test 12: School Mode Priority over Gaming Time
  const schoolModeRes = evaluateDeterministicGamingRules(10, defaultRules, 'SCHOOL_MODE', 10);
  results.push({
    testName: 'Priority: School Mode blocks game even if 10 mins used',
    category: 'Rule Priority',
    passed: schoolModeRes.status === 'RESTRICTED' && schoolModeRes.canLaunchGame === false,
    expected: { status: 'RESTRICTED', canLaunchGame: false },
    actual: { status: schoolModeRes.status, canLaunchGame: schoolModeRes.canLaunchGame },
  });

  const passedCount = results.filter((r) => r.passed).length;
  return {
    passedCount,
    totalCount: results.length,
    results,
  };
}
