"use client";

import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { useUser } from "@clerk/nextjs";
import { deriveXp, deriveBadges, trackProgress } from "@/lib/xp";
import { levelFor } from "@/content/tracks";
import type { Track } from "@/content/types";

const LS_KEY = "gm.triads.progress.v1";
const MERGED_KEY = "gm.triads.merged.v1";

export interface ProgressFacts {
  completedLessons: string[];
  passedQuizTopics: string[];
  approvedKatas: string[];
  arenaCorrect: number;
}

const emptyFacts: ProgressFacts = { completedLessons: [], passedQuizTopics: [], approvedKatas: [], arenaCorrect: 0 };

interface ProgressState {
  facts: ProgressFacts;
  loaded: boolean;
  authed: boolean;
  handle: string | null;
  guestMode: boolean;
  xp: number;
  levelName: string;
  levelPct: number;
  levelNext: number | null;
  badges: string[];
  trackProgress: (t: Track) => { done: number; total: number; pct: number };
  markLesson: (slug: string) => Promise<void>;
  recordQuiz: (topic: string, mode: "lesson" | "arena", score: number, total: number) => Promise<void>;
  submitKata: (slug: string, artifacts: { id: string; label: string; done: boolean }[]) => Promise<boolean>;
  isLessonDone: (slug: string) => boolean;
  isQuizPassed: (slug: string) => boolean;
  isKataApproved: (slug: string) => boolean;
}

const Ctx = createContext<ProgressState | null>(null);

function readLocal(): ProgressFacts & { [k: string]: unknown } {
  if (typeof window === "undefined") return { ...emptyFacts };
  try {
    const raw = window.localStorage.getItem(LS_KEY);
    if (!raw) return { ...emptyFacts };
    const parsed = JSON.parse(raw) as Partial<ProgressFacts>;
    return {
      completedLessons: Array.isArray(parsed.completedLessons) ? parsed.completedLessons : [],
      passedQuizTopics: Array.isArray(parsed.passedQuizTopics) ? parsed.passedQuizTopics : [],
      approvedKatas: Array.isArray(parsed.approvedKatas) ? parsed.approvedKatas : [],
      arenaCorrect: typeof parsed.arenaCorrect === "number" ? parsed.arenaCorrect : 0,
    };
  } catch {
    return { ...emptyFacts };
  }
}

function writeLocal(facts: ProgressFacts) {
  try {
    window.localStorage.setItem(LS_KEY, JSON.stringify(facts));
  } catch {
    /* private mode — mirror is best-effort */
  }
}

const union = (a: string[], b: string[]) => [...new Set([...a, ...b])];
const maxMerge = (a: number, b: number) => Math.max(a, b);

export function ProgressProvider({ children }: { children: React.ReactNode }) {
  const clerkEnabled = !!process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY;
  const { isLoaded, isSignedIn, user } = clerkEnabled ? useUser() : { isLoaded: true, isSignedIn: false, user: null };
  const [facts, setFacts] = useState<ProgressFacts>(emptyFacts);
  const [loaded, setLoaded] = useState(false);
  const [authed, setAuthed] = useState(false);
  const [handle, setHandle] = useState<string | null>(null);
  const factsRef = useRef(facts);
  factsRef.current = facts;

  // Initial load: local mirror, then server (signed-in) + one-time merge.
  useEffect(() => {
    let cancelled = false;
    const local = readLocal();
    setFacts(local);
    setLoaded(true);

    if (!clerkEnabled || !isLoaded || !isSignedIn || !user) return () => {};
    (async () => {
      try {
        const mergedFlag = window.localStorage.getItem(MERGED_KEY);
        const hasGuest = local.completedLessons.length || local.passedQuizTopics.length || local.approvedKatas.length;
        if (!mergedFlag && hasGuest) {
          await fetch("/api/progress/merge", {
            method: "POST",
            headers: { "content-type": "application/json" },
            body: JSON.stringify({
              completedLessons: local.completedLessons,
              passedQuizTopics: local.passedQuizTopics,
              approvedKatas: local.approvedKatas,
            }),
          });
          window.localStorage.setItem(MERGED_KEY, "1");
        }
        const res = await fetch("/api/progress");
        const data = await res.json();
        if (!cancelled && data.authed) {
          setAuthed(true);
          setHandle(data.handle ?? null);
          setFacts({
            completedLessons: data.completedLessons ?? [],
            passedQuizTopics: data.passedQuizTopics ?? [],
            approvedKatas: data.approvedKatas ?? [],
            arenaCorrect: data.arenaCorrect ?? 0,
          });
        }
      } catch {
        /* offline / demo — local mirror remains the source of truth */
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [clerkEnabled, isLoaded, isSignedIn, user]);

  const applyLocal = useCallback((next: ProgressFacts) => {
    setFacts(next);
    writeLocal(next);
  }, []);

  const markLesson = useCallback(
    async (slug: string) => {
      const cur = factsRef.current;
      if (!cur.completedLessons.includes(slug)) {
        applyLocal({ ...cur, completedLessons: [...cur.completedLessons, slug] });
      }
      if (clerkEnabled && isSignedIn) {
        try {
          await fetch("/api/progress", {
            method: "POST",
            headers: { "content-type": "application/json" },
            body: JSON.stringify({ slug }),
          });
        } catch {
          /* optimistic local state stands */
        }
      }
    },
    [applyLocal, clerkEnabled, isSignedIn],
  );

  const recordQuiz = useCallback(
    async (topic: string, mode: "lesson" | "arena", score: number, total: number) => {
      const cur = factsRef.current;
      const ratio = total > 0 ? score / total : 0;
      const next: ProgressFacts = { ...cur, arenaCorrect: maxMerge(cur.arenaCorrect + (mode === "arena" ? score : 0), cur.arenaCorrect) };
      if (mode === "lesson" && ratio >= 0.8 && !next.passedQuizTopics.includes(topic)) {
        next.passedQuizTopics = [...next.passedQuizTopics, topic];
      }
      applyLocal(next);
      if (clerkEnabled && isSignedIn) {
        try {
          await fetch("/api/quiz", {
            method: "POST",
            headers: { "content-type": "application/json" },
            body: JSON.stringify({ topic, mode, score, total }),
          });
        } catch {
          /* local state stands */
        }
      }
    },
    [applyLocal, clerkEnabled, isSignedIn],
  );

  const submitKata = useCallback(
    async (slug: string, artifacts: { id: string; label: string; done: boolean }[]) => {
      const approved = artifacts.every((a) => a.done);
      const cur = factsRef.current;
      if (approved && !cur.approvedKatas.includes(slug)) {
        applyLocal({ ...cur, approvedKatas: [...cur.approvedKatas, slug] });
      }
      if (clerkEnabled && isSignedIn) {
        try {
          await fetch("/api/kata", {
            method: "POST",
            headers: { "content-type": "application/json" },
            body: JSON.stringify({ slug, artifacts }),
          });
        } catch {
          /* local state stands */
        }
      }
      return approved;
    },
    [applyLocal, clerkEnabled, isSignedIn],
  );

  const value = useMemo<ProgressState>(() => {
    const xp = deriveXp(facts);
    const lvl = levelFor(xp);
    return {
      facts,
      loaded,
      authed,
      handle,
      guestMode: !authed,
      xp,
      levelName: lvl.name,
      levelPct: lvl.pct,
      levelNext: lvl.next,
      badges: deriveBadges(facts),
      trackProgress: (t) => trackProgress(facts, t),
      markLesson,
      recordQuiz,
      submitKata,
      isLessonDone: (slug) => facts.completedLessons.includes(slug),
      isQuizPassed: (slug) => facts.passedQuizTopics.includes(slug),
      isKataApproved: (slug) => facts.approvedKatas.includes(slug),
    };
  }, [facts, loaded, authed, handle, markLesson, recordQuiz, submitKata]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useProgress(): ProgressState {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useProgress must be used inside ProgressProvider");
  return ctx;
}
