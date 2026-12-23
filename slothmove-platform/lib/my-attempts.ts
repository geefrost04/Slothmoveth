import { EXAM_FIELDS } from './exam-fields';
import { readPendingAttempts, removePendingAttempts } from './pending-attempts';
import { getSupabase } from './supabase';

// Exam history of the signed-in member, as shown on /dashboard ("ของฉัน").
export type AttemptAnswer = { question_id: string; selected_choice_index: number | null; correct_choice_index: number; is_correct: boolean };
export type Attempt = { id: string; quiz_id: string; score: number; total_questions: number; created_at: string; answers: AttemptAnswer[] | null };
export type SetInfo = { title: string; questions: number; minutes: number };
export type OpenSession = { setId: string; answered: number; startedAt: number };

const SESSION_PREFIX = 'slothmove:exam-session:';
const CLOSED_FIELD = { id: 'police', name: 'นายสิบตำรวจ', color: '#7a1822', tint: '#fdebed' };

export const percentOf = (score: number, total: number) => (total > 0 ? Math.round((score / total) * 100) : 0);

/** Exam field of a set id. Anything that is not an open field is an older police set. */
export function fieldOfSet(setId: string): { id: string; name: string; color: string; tint: string } {
  return EXAM_FIELDS.find((field) => setId.startsWith(`${field.id}-`)) ?? CLOSED_FIELD;
}

/** Page of a set, or null when its field is closed. */
export function setHref(setId: string): string | null {
  const match = setId.match(/^([a-z]+)-([a-z_]+)-(?:set|drill)-\d{2}$/);
  if (!match || !EXAM_FIELDS.some((field) => field.id === match[1])) return null;
  const [, field, subject] = match;
  return subject.startsWith('mini_') ? `/courses/${field}/${subject.replace('_', '-')}/${setId}` : `/courses/${field}/${subject}/exams/${setId}`;
}

/** Exams started on this device and not submitted yet, newest first. */
export function readOpenSessions(): OpenSession[] {
  const found: OpenSession[] = [];
  try {
    for (const key of Object.keys(window.localStorage)) {
      if (!key.startsWith(SESSION_PREFIX)) continue;
      try {
        const session = JSON.parse(window.localStorage.getItem(key) ?? 'null');
        if (session?.startedAt) found.push({ setId: key.slice(SESSION_PREFIX.length), answered: Object.keys(session.answers ?? {}).length, startedAt: session.startedAt });
      } catch { /* one broken session must not hide the others */ }
    }
  } catch { /* storage blocked */ }
  return found.sort((a, b) => b.startedAt - a.startedAt);
}

/** Attempts arrive newest first; answering a question right later removes the earlier mistake. */
export function latestWrongAnswers(attempts: Attempt[]) {
  const seen = new Set<string>();
  const wrong: { answer: AttemptAnswer; setId: string }[] = [];
  for (const attempt of attempts) {
    for (const answer of Array.isArray(attempt.answers) ? attempt.answers : []) {
      if (!answer?.question_id || seen.has(answer.question_id)) continue;
      seen.add(answer.question_id);
      if (!answer.is_correct) wrong.push({ answer, setId: attempt.quiz_id });
    }
  }
  return wrong;
}

/** Saves results kept on this device (done before signing in) to the account. */
export async function syncPendingAttempts(userId: string) {
  const client = getSupabase();
  const pending = readPendingAttempts();
  if (!client || pending.length === 0) return { synced: 0, error: false };

  const quizIds = [...new Set(pending.map((attempt) => attempt.quiz_id))];
  const { data: existing, error: existingError } = await client.from('attempts').select('quiz_id,created_at').eq('user_id', userId).in('quiz_id', quizIds);
  if (existingError) return { synced: 0, error: true };

  const keyOf = (quizId: string, createdAt: string) => `${quizId}:${new Date(createdAt).toISOString()}`;
  const existingKeys = new Set((existing ?? []).map((attempt) => keyOf(attempt.quiz_id, attempt.created_at)));
  const doneIds: string[] = [];
  let synced = 0;
  let failed = false;
  for (const { id, ...attempt } of pending) {
    if (!existingKeys.has(keyOf(attempt.quiz_id, attempt.created_at))) {
      const { error } = await client.from('attempts').insert({ user_id: userId, ...attempt });
      if (error) { failed = true; continue; }
      synced += 1;
    }
    doneIds.push(id);
  }
  removePendingAttempts(doneIds);
  return { synced, error: failed };
}
