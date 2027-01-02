import type { Track, Lesson } from "./types";
import { redLessons } from "./lessons/red";
import { blueLessons } from "./lessons/blue";
import { purpleLessons } from "./lessons/purple";
import { extensionLessons } from "./lessons/extensions";
import { huntLessons } from "./lessons/hunts";
import { frontierLessons } from "./lessons/frontier";

export const allLessons: Lesson[] = [...redLessons, ...blueLessons, ...purpleLessons, ...extensionLessons, ...huntLessons, ...frontierLessons];

export const lessonBySlug: Record<string, Lesson> = Object.fromEntries(
  allLessons.map((l) => [l.slug, l]),
);

export const lessonsByTrack = (track: Track) => allLessons.filter((l) => l.track === track);

export const lessonsByStage = (track: Track, stage: number) =>
  allLessons.filter((l) => l.track === track && l.stage === stage);

export const lessonHref = (l: Lesson) => `/learn/${l.slug}`;

export const totalMinutes = allLessons.reduce((s, l) => s + l.minutes, 0);

export const objectivesCount = allLessons.reduce((s, l) => s + l.objectives.length, 0);
