"use client";

import { useCallback, useSyncExternalStore } from "react";
import type { LessonProgress, UserProgressState } from "@/types/curriculum";
import {
  PROGRESS_STORAGE_KEY,
  exportProgressJson,
  importProgressJson,
  loadProgress,
  resetAllProgress,
  updateLessonProgress,
} from "./storage";

const INITIAL_SSR_STATE: UserProgressState = {
  version: 1,
  lessons: {},
  streakDays: 1,
  lastActiveDate: "",
};

let cachedRaw: string | null | undefined;
let cachedSnapshot: UserProgressState = INITIAL_SSR_STATE;

function getClientSnapshot(): UserProgressState {
  if (typeof window === "undefined") return INITIAL_SSR_STATE;
  const raw = window.localStorage.getItem(PROGRESS_STORAGE_KEY);
  if (raw === cachedRaw) {
    return cachedSnapshot;
  }
  cachedRaw = raw;
  cachedSnapshot = loadProgress();
  return cachedSnapshot;
}

function getServerSnapshot(): UserProgressState {
  return INITIAL_SSR_STATE;
}

function subscribeProgress(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  const onChange = () => {
    cachedRaw = undefined;
    callback();
  };
  window.addEventListener("gotodev-progress-updated", onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener("gotodev-progress-updated", onChange);
    window.removeEventListener("storage", onChange);
  };
}

export function useProgress() {
  const progress = useSyncExternalStore(
    subscribeProgress,
    getClientSnapshot,
    getServerSnapshot
  );
  const hydrated = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );

  const updateLesson = useCallback(
    (
      lessonId: string,
      patch: Partial<LessonProgress>,
      meta?: { lastVisitedPath?: string }
    ) => {
      return updateLessonProgress(lessonId, patch, meta);
    },
    []
  );

  const exportJson = useCallback(() => exportProgressJson(), []);

  const importJson = useCallback((jsonText: string) => {
    return importProgressJson(jsonText);
  }, []);

  const resetProgress = useCallback(() => {
    return resetAllProgress();
  }, []);

  return {
    progress,
    hydrated,
    updateLesson,
    exportJson,
    importJson,
    resetProgress,
  };
}
