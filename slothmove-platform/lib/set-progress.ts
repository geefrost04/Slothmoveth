'use client';

import { useEffect, useState } from 'react';
import { getSupabase } from '@/lib/supabase';
import { readPendingAttempts } from '@/lib/pending-attempts';

export type SetProgress =
  | { state: 'done'; percent: number }
  | { state: 'doing'; answered: number; expired: boolean; doneBefore?: boolean };

// 'loading' until we know whether someone is signed in; guests get no marks.
export type ProgressStatus = 'loading' | 'guest' | 'member' | 'error';

type SetInfo = { id: string; minutes: number };

/** An exam the visitor started on this device and has not submitted (ExamRunner keeps it in localStorage). */
function readOpenSession({ id, minutes }: SetInfo): SetProgress | null {
  try {
    const session = JSON.parse(window.localStorage.getItem(`slothmove:exam-session:${id}`) ?? 'null');
    if (!session?.startedAt) return null;
    const answered = Object.keys(session.answers ?? {}).length;
    const expired = Date.now() - session.startedAt >= minutes * 60_000;
    // ExamRunner drops a session that ran out with nothing answered.
    return expired && !answered ? null : { state: 'doing', answered, expired };
  } catch {
    return null;
  }
}

/** Marks for a signed-in member: finished sets come from the account, unfinished ones from this device. */
export function useSetProgress(courseId: string, sets: SetInfo[]) {
  const [status, setStatus] = useState<ProgressStatus>('loading');
  const [progress, setProgress] = useState<Record<string, SetProgress>>({});
  const key = sets.map((set) => `${set.id}:${set.minutes}`).join('|');

  useEffect(() => {
    let cancelled = false;
    const infos = key.split('|').filter(Boolean).map((item) => {
      const at = item.lastIndexOf(':');
      return { id: item.slice(0, at), minutes: Number(item.slice(at + 1)) };
    });

    async function load() {
      const supabase = getSupabase();
      const user = supabase ? (await supabase.auth.getSession()).data.session?.user : null;
      if (cancelled) return;
      if (!supabase || !user) {
        setStatus('guest');
        setProgress({});
        return;
      }

      const { data, error } = await supabase
        .from('attempts')
        .select('quiz_id,score,total_questions')
        .eq('user_id', user.id)
        .in('quiz_id', infos.map((set) => set.id))
        .order('created_at', { ascending: false });
      if (cancelled) return;

      const next: Record<string, SetProgress> = {};
      const known = new Set(infos.map((set) => set.id));
      // Results still waiting to sync are newer than the ones already in the account.
      const pending = readPendingAttempts().sort((a, b) => b.created_at.localeCompare(a.created_at));
      for (const attempt of [...pending, ...(data ?? [])]) {
        if (!known.has(attempt.quiz_id) || next[attempt.quiz_id] || !attempt.total_questions) continue;
        next[attempt.quiz_id] = { state: 'done', percent: Math.round((attempt.score / attempt.total_questions) * 100) };
      }
      for (const set of infos) {
        const open = readOpenSession(set);
        if (open?.state === 'doing') next[set.id] = { ...open, doneBefore: Boolean(next[set.id]) };
      }
      setProgress(next);
      setStatus(error ? 'error' : 'member');
    }

    void load();
    const refresh = () => { if (document.visibilityState === 'visible') void load(); };
    window.addEventListener('pageshow', refresh);
    document.addEventListener('visibilitychange', refresh);
    const listener = getSupabase()?.auth.onAuthStateChange((event) => {
      // Never await Supabase inside its own auth callback (it can deadlock).
      if (event === 'SIGNED_IN' || event === 'SIGNED_OUT') window.setTimeout(refresh, 0);
    });
    return () => {
      cancelled = true;
      window.removeEventListener('pageshow', refresh);
      document.removeEventListener('visibilitychange', refresh);
      listener?.data.subscription.unsubscribe();
    };
  }, [courseId, key]);

  return { status, progress };
}
