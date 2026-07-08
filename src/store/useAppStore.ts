'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface ReviewItem {
  id: string;
  type: 'theme' | 'redemittel' | 'vocab' | 'presentation';
  itemId: string;
  easeFactor: number;
  interval: number;
  repetitions: number;
  nextReview: string;
  lastReview?: string;
}

interface PresentationDraft {
  themeId: number;
  folien: Record<number, string>;
  completedAt?: string;
}

interface AppState {
  // UI State
  darkMode: boolean;
  showTranslations: boolean;
  searchQuery: string;

  // Progress
  themesLearned: string[];
  redemittelMastered: string[];
  vocabMastered: string[];
  presentationsCompleted: number[];
  streak: number;
  lastStudyDate: string;
  totalReviews: number;

  // Spaced Repetition
  reviewItems: ReviewItem[];

  // Presentation Drafts
  presentationDrafts: Record<number, PresentationDraft>;

  // Last activity
  lastActivity: { type: string; id: string; route: string } | null;

  // Actions
  toggleDarkMode: () => void;
  toggleTranslations: () => void;
  setSearchQuery: (query: string) => void;

  markThemeLearned: (themeId: string) => void;
  markRedemittelMastered: (id: string) => void;
  markVocabMastered: (id: string) => void;
  markPresentationCompleted: (themeId: number) => void;

  addReviewItem: (item: Omit<ReviewItem, 'easeFactor' | 'interval' | 'repetitions' | 'nextReview'>) => void;
  reviewItem: (id: string, quality: 0 | 1 | 2 | 3) => void;
  getDueItems: () => ReviewItem[];

  savePresentationDraft: (themeId: number, folien: Record<number, string>) => void;

  setLastActivity: (activity: { type: string; id: string; route: string }) => void;

  updateStreak: () => void;

  getOverallProgress: () => number;
}

function getToday(): string {
  return new Date().toISOString().split('T')[0];
}

function getYesterday(): string {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return d.toISOString().split('T')[0];
}

function addDays(dateStr: string, days: number): string {
  const d = new Date(dateStr);
  d.setDate(d.getDate() + days);
  return d.toISOString().split('T')[0];
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      // UI State
      darkMode: false,
      showTranslations: true,
      searchQuery: '',

      // Progress
      themesLearned: [],
      redemittelMastered: [],
      vocabMastered: [],
      presentationsCompleted: [],
      streak: 0,
      lastStudyDate: '',
      totalReviews: 0,

      // Spaced Repetition
      reviewItems: [],

      // Presentation Drafts
      presentationDrafts: {},

      // Last activity
      lastActivity: null,

      // Actions
      toggleDarkMode: () => set((state) => ({ darkMode: !state.darkMode })),

      toggleTranslations: () => set((state) => ({ showTranslations: !state.showTranslations })),

      setSearchQuery: (query: string) => set({ searchQuery: query }),

      markThemeLearned: (themeId: string) =>
        set((state) => ({
          themesLearned: state.themesLearned.includes(themeId)
            ? state.themesLearned
            : [...state.themesLearned, themeId],
        })),

      markRedemittelMastered: (id: string) =>
        set((state) => ({
          redemittelMastered: state.redemittelMastered.includes(id)
            ? state.redemittelMastered
            : [...state.redemittelMastered, id],
        })),

      markVocabMastered: (id: string) =>
        set((state) => ({
          vocabMastered: state.vocabMastered.includes(id)
            ? state.vocabMastered
            : [...state.vocabMastered, id],
        })),

      markPresentationCompleted: (themeId: number) =>
        set((state) => ({
          presentationsCompleted: state.presentationsCompleted.includes(themeId)
            ? state.presentationsCompleted
            : [...state.presentationsCompleted, themeId],
        })),

      addReviewItem: (item) =>
        set((state) => {
          const existing = state.reviewItems.find((r) => r.id === item.id);
          if (existing) return state;
          const today = getToday();
          return {
            reviewItems: [
              ...state.reviewItems,
              {
                ...item,
                easeFactor: 2.5,
                interval: 1,
                repetitions: 0,
                nextReview: today,
              },
            ],
          };
        }),

      reviewItem: (id: string, quality: 0 | 1 | 2 | 3) =>
        set((state) => {
          const today = getToday();
          const updatedItems = state.reviewItems.map((item) => {
            if (item.id !== id) return item;

            let { easeFactor, interval, repetitions } = item;

            // SM-2 algorithm adapted for 0-3 scale
            const q = quality;

            if (q === 0) {
              // Again: reset
              repetitions = 0;
              interval = 1;
            } else if (q === 1) {
              // Hard
              interval = Math.max(1, Math.round(interval * 1.2));
              repetitions += 1;
            } else if (q === 2) {
              // Good: SM-2 standard
              repetitions += 1;
              if (repetitions === 1) {
                interval = 1;
              } else if (repetitions === 2) {
                interval = 6;
              } else {
                interval = Math.round(interval * easeFactor);
              }
            } else {
              // Easy
              repetitions += 1;
              interval = Math.round(interval * easeFactor * 1.3);
              if (interval < 1) interval = 1;
            }

            // Adjust ease factor: ef = ef + (0.1 - (3 - q) * (0.08 + (3 - q) * 0.02))
            easeFactor = easeFactor + (0.1 - (3 - q) * (0.08 + (3 - q) * 0.02));
            if (easeFactor < 1.3) easeFactor = 1.3;

            const nextReview = addDays(today, interval);

            return {
              ...item,
              easeFactor,
              interval,
              repetitions,
              nextReview,
              lastReview: today,
            };
          });

          return {
            reviewItems: updatedItems,
            totalReviews: state.totalReviews + 1,
          };
        }),

      getDueItems: () => {
        const today = getToday();
        return get().reviewItems.filter((item) => item.nextReview <= today);
      },

      savePresentationDraft: (themeId: number, folien: Record<number, string>) =>
        set((state) => ({
          presentationDrafts: {
            ...state.presentationDrafts,
            [themeId]: { themeId, folien },
          },
        })),

      setLastActivity: (activity) => set({ lastActivity: activity }),

      updateStreak: () =>
        set((state) => {
          const today = getToday();
          const yesterday = getYesterday();

          if (state.lastStudyDate === today) {
            return state; // Already studied today
          }

          let newStreak: number;
          if (state.lastStudyDate === yesterday) {
            newStreak = state.streak + 1;
          } else if (state.lastStudyDate === '') {
            newStreak = 1;
          } else {
            newStreak = 1; // Reset streak
          }

          return {
            streak: newStreak,
            lastStudyDate: today,
          };
        }),

      getOverallProgress: () => {
        const state = get();
        // Weighted progress: themes=40%, redemittel=25%, vocab=25%, presentations=10%
        const themeProgress = (state.themesLearned.length / 67) * 40;
        const redemittelProgress = (state.redemittelMastered.length / 150) * 25;
        const vocabProgress = (state.vocabMastered.length / 200) * 25;
        const presentationProgress = (state.presentationsCompleted.length / 67) * 10;
        return Math.min(100, Math.round(themeProgress + redemittelProgress + vocabProgress + presentationProgress));
      },
    }),
    {
      name: 'goetheforge-storage',
      partialize: (state) => ({
        darkMode: state.darkMode,
        showTranslations: state.showTranslations,
        themesLearned: state.themesLearned,
        redemittelMastered: state.redemittelMastered,
        vocabMastered: state.vocabMastered,
        presentationsCompleted: state.presentationsCompleted,
        streak: state.streak,
        lastStudyDate: state.lastStudyDate,
        totalReviews: state.totalReviews,
        reviewItems: state.reviewItems,
        presentationDrafts: state.presentationDrafts,
        lastActivity: state.lastActivity,
      }),
    }
  )
);
