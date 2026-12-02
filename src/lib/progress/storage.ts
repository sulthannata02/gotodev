"use client";

import type { LessonProgress, UserProgressState } from "@/types/curriculum";

export const PROGRESS_STORAGE_KEY = "gotodev_php_laravel_progress_v1";

const DEFAULT_STATE: UserProgressState = {
  version: 1,
  lessons: {},
  streakDays: 1,
  lastActiveDate: new Date().toISOString().slice(0, 10),
};

export function loadProgress(): UserProgressState {
  if (typeof window === "undefined") return DEFAULT_STATE;
  try {
    const raw = window.localStorage.getItem(PROGRESS_STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<UserProgressState>;
    if (!parsed || typeof parsed !== "object" || !parsed.lessons) {
      return DEFAULT_STATE;
    }
    return {
      version: 1,
      lastVisitedLessonId: parsed.lastVisitedLessonId,
      lastVisitedPath: parsed.lastVisitedPath,
      lessons: parsed.lessons,
      streakDays: parsed.streakDays ?? 1,
      lastActiveDate: parsed.lastActiveDate ?? new Date().toISOString().slice(0, 10),
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export function saveProgress(state: UserProgressState): UserProgressState {
  if (typeof window === "undefined") return state;
  const today = new Date().toISOString().slice(0, 10);
  let nextStreak = state.streakDays || 1;
  if (state.lastActiveDate && state.lastActiveDate !== today) {
    const prev = new Date(state.lastActiveDate);
    const curr = new Date(today);
    const diffDays = Math.round((curr.getTime() - prev.getTime()) / (1000 * 60 * 60 * 24));
    if (diffDays === 1) {
      nextStreak += 1;
    } else if (diffDays > 1) {
      nextStreak = 1;
    }
  }
  const updated: UserProgressState = {
    ...state,
    streakDays: nextStreak,
    lastActiveDate: today,
  };
  try {
    window.localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(updated));
    window.dispatchEvent(new CustomEvent("gotodev-progress-updated", { detail: updated }));
  } catch {
    // Ignore storage quota errors gracefully
  }
  return updated;
}

export function getOrCreateLessonProgress(
  state: UserProgressState,
  lessonId: string,
  quizTotal = 0
): LessonProgress {
  const existing = state.lessons[lessonId];
  if (existing) return existing;
  return {
    lessonId,
    completed: false,
    challengeSolved: false,
    quizScore: 0,
    quizTotal,
    quizPassed: false,
    notes: "",
    updatedAt: new Date().toISOString(),
  };
}

export function updateLessonProgress(
  lessonId: string,
  patch: Partial<LessonProgress>,
  meta?: { lastVisitedPath?: string }
): UserProgressState {
  const state = loadProgress();
  const prev = getOrCreateLessonProgress(state, lessonId, patch.quizTotal ?? 0);
  const nextLesson: LessonProgress = {
    ...prev,
    ...patch,
    lessonId,
    updatedAt: new Date().toISOString(),
  };
  const nextState: UserProgressState = {
    ...state,
    lastVisitedLessonId: lessonId,
    lastVisitedPath: meta?.lastVisitedPath ?? state.lastVisitedPath,
    lessons: {
      ...state.lessons,
      [lessonId]: nextLesson,
    },
  };
  return saveProgress(nextState);
}

export function exportProgressJson(): string {
  const state = loadProgress();
  return JSON.stringify(state, null, 2);
}

export function importProgressJson(jsonText: string): { ok: boolean; error?: string } {
  try {
    const parsed = JSON.parse(jsonText) as Partial<UserProgressState>;
    if (!parsed || typeof parsed !== "object" || typeof parsed.lessons !== "object") {
      return { ok: false, error: "Format file progres JSON tidak valid." };
    }
    const normalized: UserProgressState = {
      version: 1,
      lastVisitedLessonId: parsed.lastVisitedLessonId,
      lastVisitedPath: parsed.lastVisitedPath,
      lessons: parsed.lessons,
      streakDays: typeof parsed.streakDays === "number" ? parsed.streakDays : 1,
      lastActiveDate: parsed.lastActiveDate ?? new Date().toISOString().slice(0, 10),
    };
    saveProgress(normalized);
    return { ok: true };
  } catch {
    return { ok: false, error: "Gagal membaca JSON. Pastikan isi file tidak terpotong." };
  }
}

export function resetAllProgress(): UserProgressState {
  if (typeof window !== "undefined") {
    window.localStorage.removeItem(PROGRESS_STORAGE_KEY);
    window.dispatchEvent(new CustomEvent("gotodev-progress-updated", { detail: DEFAULT_STATE }));
  }
  return DEFAULT_STATE;
}
