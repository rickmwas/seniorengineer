"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { buildGuidedTour, queryGuide } from "@/lib/guide/adapter";
import type { GuideResponse } from "@/lib/guide/types";

export type GuideEntry = {
  id: string;
  query: string;
  response: GuideResponse;
};

type GuideContextValue = {
  isOpen: boolean;
  isLoading: boolean;
  error: string | null;
  entries: GuideEntry[];
  activeTourIndex: number;
  openGuide: (initialPrompt?: string) => void;
  closeGuide: () => void;
  submitQuery: (query: string) => void;
  startTour: (topic: string) => void;
  setActiveTourIndex: (index: number) => void;
  resetGuide: () => void;
};

const GuideContext = createContext<GuideContextValue | null>(null);

export function GuideProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [entries, setEntries] = useState<GuideEntry[]>([]);
  const [activeTourIndex, setActiveTourIndex] = useState(0);
  const lastTriggerRef = useRef<HTMLElement | null>(null);
  const timerRef = useRef<number | null>(null);

  const runWithFeedback = useCallback((label: string, fn: () => GuideResponse) => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    setError(null);
    setIsLoading(true);

    const reducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const delay = reducedMotion ? 0 : 90;

    timerRef.current = window.setTimeout(() => {
      try {
        const response = fn();
        setEntries((prev) => [
          ...prev,
          {
            id: `${Date.now()}-${prev.length}`,
            query: label,
            response,
          },
        ]);
        if (response.tour) {
          setActiveTourIndex(0);
        }
      } catch {
        setError("Unable to resolve that request right now. Please try again.");
      } finally {
        setIsLoading(false);
        timerRef.current = null;
      }
    }, delay);
  }, []);

  const submitQuery = useCallback(
    (query: string) => {
      const trimmed = query.trim();
      if (!trimmed) return;
      runWithFeedback(trimmed, () => queryGuide(trimmed));
    },
    [runWithFeedback],
  );

  const startTour = useCallback(
    (topic: string) => {
      runWithFeedback(`Tour: ${topic}`, () => buildGuidedTour(topic));
    },
    [runWithFeedback],
  );

  const openGuide = useCallback(
    (initialPrompt?: string) => {
      if (typeof document !== "undefined" && document.activeElement instanceof HTMLElement) {
        lastTriggerRef.current = document.activeElement;
      }
      setIsOpen(true);
      if (initialPrompt) {
        submitQuery(initialPrompt);
      }
    },
    [submitQuery],
  );

  const closeGuide = useCallback(() => {
    setIsOpen(false);
    const trigger = lastTriggerRef.current;
    if (trigger && trigger.isConnected) {
      window.requestAnimationFrame(() => trigger.focus());
    }
  }, []);

  const resetGuide = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    setIsLoading(false);
    setError(null);
    setEntries([]);
    setActiveTourIndex(0);
  }, []);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  return (
    <GuideContext.Provider
      value={{
        isOpen,
        isLoading,
        error,
        entries,
        activeTourIndex,
        openGuide,
        closeGuide,
        submitQuery,
        startTour,
        setActiveTourIndex,
        resetGuide,
      }}
    >
      {children}
    </GuideContext.Provider>
  );
}

export function useGuide(): GuideContextValue {
  const ctx = useContext(GuideContext);
  if (!ctx) {
    throw new Error("useGuide must be used within a GuideProvider");
  }
  return ctx;
}
