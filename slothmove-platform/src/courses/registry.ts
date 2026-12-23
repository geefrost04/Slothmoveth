/**
 * Course Registry
 *
 * Single source of truth for which courses exist on the platform.
 * Routes and components consume this list at build/render time.
 *
 * Adding a new course:
 *   1. Create `src/courses/<id>/config.ts` exporting a `CourseConfig`
 *   2. Add it to the COURSES array below
 *   3. That's it — the dynamic routes will pick it up automatically.
 */

import type { CourseConfig } from '@/lib/course-types';

import { policeAdminConfig } from './police_admin/config';
import { ocscConfig } from './ocsc/config';
import { onwrConfig } from './onwr/config';
import { nesdcConfig } from './nesdc/config';
import { patConfig } from './pat/config';
import { kpConfig } from './kp/config';
import { cddConfig } from './cdd/config';

export const COURSES: CourseConfig[] = [
  policeAdminConfig,
  ocscConfig,
  onwrConfig,
  nesdcConfig,
  patConfig,
  kpConfig,
  cddConfig,
];

// The MVP launches with the police preparation track first. Keep OCSC in the
// registry so its content can be reopened later without deleting it.
export const OPEN_COURSE_IDS = new Set(['onwr', 'nesdc', 'pat', 'kp', 'cdd']);
// Closed for revision (shown greyed out as "ปิดปรับปรุง"). นายสิบตำรวจ closed 15 ธ.ค. 2569; middleware.ts serves the closed page for all its URLs.
export const REVISION_COURSE_IDS = new Set(['police_admin']);
export function isCourseUnderRevision(courseId: string) {
  return REVISION_COURSE_IDS.has(courseId);
}

/** Only show courses that aren't hidden from the platform index */
export const VISIBLE_COURSES = COURSES.filter((c) => !c.hidden && c.id !== 'ocsc'); // ocsc = old game-based ก.พ., replaced by kp

export function isCourseOpen(courseId: string) {
  return OPEN_COURSE_IDS.has(courseId);
}

/** Look up a course by id (used by dynamic routes) */
export function getCourse(id: string): CourseConfig | null {
  return COURSES.find((c) => c.id === id) ?? null;
}

/** Look up a subject within a course */
export function getSubject(courseId: string, subjectId: string) {
  const course = getCourse(courseId);
  if (!course) return null;
  const normalizedSubjectId = subjectId === 'sarabum' ? 'saraban' : subjectId;
  const subject = course.subjects.find((s) => s.id === normalizedSubjectId);
  return subject ? { course, subject } : null;
}

/** Look up a game within a course */
export function getGame(courseId: string, gameId: string) {
  const course = getCourse(courseId);
  if (!course) return null;
  const game = course.games.find((g) => g.id === gameId);
  return game ? { course, game } : null;
}

/** Resolve the final triple (course, subject, game) for nested routes */
export function resolveTriple(courseId: string, subjectId: string, gameId: string) {
  const course = getCourse(courseId);
  if (!course) return null;
  const normalizedSubjectId = subjectId === 'sarabum' ? 'saraban' : subjectId;
  const subject = course.subjects.find((s) => s.id === normalizedSubjectId);
  const game = course.games.find((g) => g.id === gameId);
  if (!subject || !game) return null;
  return { course, subject, game };
}
