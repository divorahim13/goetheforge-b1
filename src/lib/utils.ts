import { type Article } from '@/data/types';

/**
 * Merge class names conditionally (lightweight clsx alternative)
 */
export function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(' ');
}

/**
 * Get the color class for a German article
 */
export function getArticleColor(article: Article): string {
  switch (article) {
    case 'der': return 'text-der';
    case 'die': return 'text-die';
    case 'das': return 'text-das';
    default: return '';
  }
}

/**
 * Get the background color class for a German article
 */
export function getArticleBgColor(article: Article): string {
  switch (article) {
    case 'der': return 'bg-der/10';
    case 'die': return 'bg-die/10';
    case 'das': return 'bg-das/10';
    default: return '';
  }
}

/**
 * Get article hex color
 */
export function getArticleHex(article: Article): string {
  switch (article) {
    case 'der': return '#185FA5';
    case 'die': return '#993556';
    case 'das': return '#3B6D11';
    default: return '#8a8680';
  }
}

/**
 * Format a date string to a readable format
 */
export function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  return date.toLocaleDateString('de-DE', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });
}

/**
 * Get days until a date
 */
export function daysUntil(dateStr: string): number {
  const now = new Date();
  now.setHours(0, 0, 0, 0);
  const target = new Date(dateStr);
  target.setHours(0, 0, 0, 0);
  return Math.ceil((target.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
}

/**
 * Check if a date is today
 */
export function isToday(dateStr: string): boolean {
  const today = new Date();
  const date = new Date(dateStr);
  return (
    date.getFullYear() === today.getFullYear() &&
    date.getMonth() === today.getMonth() &&
    date.getDate() === today.getDate()
  );
}

/**
 * Check if a date is yesterday
 */
export function isYesterday(dateStr: string): boolean {
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const date = new Date(dateStr);
  return (
    date.getFullYear() === yesterday.getFullYear() &&
    date.getMonth() === yesterday.getMonth() &&
    date.getDate() === yesterday.getDate()
  );
}

/**
 * Add days to today and return ISO string
 */
export function addDaysFromNow(days: number): string {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date.toISOString().split('T')[0];
}

/**
 * Get today as ISO date string
 */
export function todayISO(): string {
  return new Date().toISOString().split('T')[0];
}

/**
 * Simple fuzzy search - checks if query terms appear in text
 */
export function fuzzyMatch(text: string, query: string): boolean {
  const normalizedText = text.toLowerCase().replace(/[äöüß]/g, (char) => {
    const map: Record<string, string> = { 'ä': 'ae', 'ö': 'oe', 'ü': 'ue', 'ß': 'ss' };
    return map[char] || char;
  });
  const normalizedQuery = query.toLowerCase().replace(/[äöüß]/g, (char) => {
    const map: Record<string, string> = { 'ä': 'ae', 'ö': 'oe', 'ü': 'ue', 'ß': 'ss' };
    return map[char] || char;
  });
  
  const terms = normalizedQuery.split(/\s+/);
  return terms.every(term => normalizedText.includes(term));
}

/**
 * Debounce a function
 */
export function debounce<T extends (...args: unknown[]) => void>(
  fn: T,
  delay: number
): (...args: Parameters<T>) => void {
  let timeoutId: ReturnType<typeof setTimeout>;
  return (...args: Parameters<T>) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => fn(...args), delay);
  };
}

/**
 * Category display names
 */
export const categoryLabels: Record<string, string> = {
  ernaehrung: 'Ernahrung',
  technologie: 'Technologie',
  umwelt: 'Umwelt',
  bildung: 'Bildung',
  familie: 'Familie',
  sport: 'Sport',
  kleidung: 'Kleidung',
  gesellschaft: 'Gesellschaft',
  gesundheit: 'Gesundheit',
  reisen: 'Reisen',
  arbeit: 'Arbeit',
};

/**
 * Category colors for badges
 */
export const categoryColors: Record<string, string> = {
  ernaehrung: 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-300',
  technologie: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300',
  umwelt: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300',
  bildung: 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300',
  familie: 'bg-pink-100 text-pink-800 dark:bg-pink-900/30 dark:text-pink-300',
  sport: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300',
  kleidung: 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300',
  gesellschaft: 'bg-teal-100 text-teal-800 dark:bg-teal-900/30 dark:text-teal-300',
  gesundheit: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-300',
  reisen: 'bg-cyan-100 text-cyan-800 dark:bg-cyan-900/30 dark:text-cyan-300',
  arbeit: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900/30 dark:text-indigo-300',
};

/**
 * SM-2 Algorithm implementation
 */
export function sm2Algorithm(
  quality: number, // 0-3 (Again=0, Hard=1, Good=2, Easy=3)
  repetitions: number,
  easeFactor: number,
  interval: number
): { repetitions: number; easeFactor: number; interval: number } {
  // Map 0-3 to 0-5 scale for SM-2
  const q = quality + 2; // 2-5

  let newEF = easeFactor + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02));
  if (newEF < 1.3) newEF = 1.3;

  let newInterval: number;
  let newReps: number;

  if (quality === 0) {
    // Again - reset
    newReps = 0;
    newInterval = 1;
  } else if (quality === 1) {
    // Hard
    newReps = repetitions + 1;
    newInterval = Math.max(1, Math.ceil(interval * 1.2));
  } else {
    // Good or Easy
    newReps = repetitions + 1;
    if (repetitions === 0) {
      newInterval = 1;
    } else if (repetitions === 1) {
      newInterval = 3;
    } else if (repetitions === 2) {
      newInterval = 7;
    } else {
      newInterval = Math.ceil(interval * newEF);
    }
    
    if (quality === 3) {
      // Easy bonus
      newInterval = Math.ceil(newInterval * 1.3);
    }
  }

  return {
    repetitions: newReps,
    easeFactor: Math.round(newEF * 100) / 100,
    interval: newInterval,
  };
}

/**
 * Format timer seconds to MM:SS
 */
export function formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}
