/**
 * YOSH AVLOD v15.0 — Safe Formatting Utilities
 * Prevents NaN, null, undefined, Infinity, and -Infinity across all dashboards.
 */

/**
 * Safely parse any input to a valid finite number.
 */
export function safeNumber(val: unknown, fallback = 0): number {
  if (val === null || val === undefined) return fallback;
  const num = typeof val === 'number' ? val : Number(val);
  return Number.isFinite(num) ? num : fallback;
}

/**
 * Clamp a number between min and max bounds.
 */
export function clamp(val: number, min = 0, max = 100): number {
  const safe = safeNumber(val, min);
  return Math.min(Math.max(safe, min), max);
}

/**
 * Safe division preventing Divide by Zero and NaN.
 */
export function safeDivide(numerator: unknown, denominator: unknown, fallback = 0): number {
  const num = safeNumber(numerator, 0);
  const den = safeNumber(denominator, 0);
  if (den === 0) return fallback;
  const result = num / den;
  return Number.isFinite(result) ? result : fallback;
}

/**
 * Format minutes into readable Uzbek text (e.g., "48 daqiqa", "0 daqiqa").
 */
export function formatMinutes(minutes: unknown, emptyFallback = "0 daqiqa"): string {
  if (minutes === null || minutes === undefined) return emptyFallback;
  const val = safeNumber(minutes, -1);
  if (val < 0) return "Ma'lumot yo'q";
  return `${Math.round(val)} daqiqa`;
}

/**
 * Format duration into compound hours and minutes (e.g., "2 soat 15 daqiqa", "45 daqiqa").
 */
export function formatDuration(minutes: unknown): string {
  const val = safeNumber(minutes, 0);
  if (val <= 0) return '0 daqiqa';
  const hours = Math.floor(val / 60);
  const remainingMins = Math.round(val % 60);

  if (hours > 0 && remainingMins > 0) {
    return `${hours} soat ${remainingMins} daq`;
  }
  if (hours > 0) {
    return `${hours} soat`;
  }
  return `${remainingMins} daqiqa`;
}

/**
 * Format percentages safely, clamped 0-100%.
 */
export function formatPercentage(numerator: unknown, denominator?: unknown): string {
  if (denominator !== undefined) {
    const ratio = safeDivide(numerator, denominator, 0);
    const pct = clamp(Math.round(ratio * 100), 0, 100);
    return `${pct}%`;
  }
  const pct = clamp(Math.round(safeNumber(numerator, 0)), 0, 100);
  return `${pct}%`;
}

/**
 * Format XP numbers with thousands separators (e.g., "2,450 XP").
 */
export function formatXP(xp: unknown): string {
  const safe = Math.max(0, Math.round(safeNumber(xp, 0)));
  return `${safe.toLocaleString('uz-UZ')} XP`;
}

/**
 * Format date string safely.
 */
export function formatDate(dateString: unknown, fallback = '—'): string {
  if (!dateString || typeof dateString !== 'string') return fallback;
  try {
    const d = new Date(dateString);
    if (isNaN(d.getTime())) return String(dateString);
    return d.toLocaleDateString('uz-UZ', { year: 'numeric', month: 'short', day: 'numeric' });
  } catch {
    return fallback;
  }
}
