'use client';

import { useState, useEffect, useCallback, createContext, useContext, ReactNode } from 'react';

export type ProblemStatus = 'unsolved' | 'attempted' | 'solved';

export interface ProgressData {
  [problemSlug: string]: {
    status: ProblemStatus;
    lastAttempted?: string; // ISO date string
    solvedAt?: string; // ISO date string
    attempts: number;
  };
}

const STORAGE_KEY = 'goblin-progress';

// Get initial state from localStorage (client-side only)
const getInitialProgress = (): ProgressData => {
  if (typeof window === 'undefined') return {};
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : {};
  } catch {
    return {};
  }
};

export function useProgress() {
  const [progress, setProgress] = useState<ProgressData>({});
  const [isLoaded, setIsLoaded] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    setProgress(getInitialProgress());
    setIsLoaded(true);
  }, []);

  // Persist to localStorage whenever progress changes
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    }
  }, [progress, isLoaded]);

  const getStatus = useCallback((slug: string): ProblemStatus => {
    return progress[slug]?.status || 'unsolved';
  }, [progress]);

  const markAsSolved = useCallback((slug: string) => {
    setProgress(prev => ({
      ...prev,
      [slug]: {
        ...prev[slug],
        status: 'solved',
        solvedAt: new Date().toISOString(),
        lastAttempted: new Date().toISOString(),
        attempts: (prev[slug]?.attempts || 0) + 1,
      },
    }));
  }, []);

  const markAsAttempted = useCallback((slug: string) => {
    setProgress(prev => ({
      ...prev,
      [slug]: {
        ...prev[slug],
        status: 'attempted',
        lastAttempted: new Date().toISOString(),
        attempts: (prev[slug]?.attempts || 0) + 1,
      },
    }));
  }, []);

  const resetProgress = useCallback((slug: string) => {
    setProgress(prev => {
      const newProgress = { ...prev };
      delete newProgress[slug];
      return newProgress;
    });
  }, []);

  const resetAllProgress = useCallback(() => {
    setProgress({});
  }, []);

  const getStats = useCallback(() => {
    const values = Object.values(progress);
    return {
      solved: values.filter(p => p.status === 'solved').length,
      attempted: values.filter(p => p.status === 'attempted').length,
      total: values.length,
    };
  }, [progress]);

  const getStatsForSlugs = useCallback((slugs: string[]) => {
    const solved = slugs.filter(slug => progress[slug]?.status === 'solved').length;
    const attempted = slugs.filter(slug => progress[slug]?.status === 'attempted').length;
    return {
      solved,
      attempted,
      total: slugs.length,
      percentage: slugs.length > 0 ? Math.round((solved / slugs.length) * 100) : 0,
    };
  }, [progress]);

  return {
    progress,
    isLoaded,
    getStatus,
    markAsSolved,
    markAsAttempted,
    resetProgress,
    resetAllProgress,
    getStats,
    getStatsForSlugs,
  };
}

// Export a context provider for sharing progress across components
interface ProgressContextType {
  progress: ProgressData;
  isLoaded: boolean;
  getStatus: (slug: string) => ProblemStatus;
  markAsSolved: (slug: string) => void;
  markAsAttempted: (slug: string) => void;
  resetProgress: (slug: string) => void;
  resetAllProgress: () => void;
  getStats: () => { solved: number; attempted: number; total: number };
  getStatsForSlugs: (slugs: string[]) => { solved: number; attempted: number; total: number; percentage: number };
}

const ProgressContext = createContext<ProgressContextType | null>(null);

export function ProgressProvider({ children }: { children: ReactNode }) {
  const progressHook = useProgress();
  
  return (
    <ProgressContext.Provider value={progressHook}>
      {children}
    </ProgressContext.Provider>
  );
}

export function useProgressContext() {
  const context = useContext(ProgressContext);
  if (!context) {
    throw new Error('useProgressContext must be used within a ProgressProvider');
  }
  return context;
}
