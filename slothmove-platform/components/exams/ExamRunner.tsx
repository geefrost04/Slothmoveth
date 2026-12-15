'use client';

import { localCourse } from '@/lib/localCourses';
import Link from 'next/link';
import { thaiWrap } from '@/lib/thaiText';
import { recordExamCompletedAndMaybePrompt } from '@/lib/donate-prompt';
import { ProductPitch } from '@/components/shop/ProductPitch';
import { pitchProductFor } from '@/lib/shop';
import { CoffeeNudge } from '@/components/CoffeeNudge';
import { useEffect, useRef, useState } from 'react';
import { queuePendingAttempt, type PendingAttempt } from '@/lib/pending-attempts';
import { getSupabase } from '@/lib/supabase';
import { trackAnalyticsEvent } from '@/lib/analytics';
import type { ExamBundle, ExamQuestionData, ExamSetData } from '@/lib/exam-data';
import { evaluatePoliceBenchmark } from '@/lib/police-exam-benchmark';
import styles from './ExamRunner.module.css';

type ExamSet = ExamSetData;
type ExamQuestion = ExamQuestionData;

type StoredSession = {
  answers: Record<string, number>;
  flaggedIds: string[];
  startedAt: number;
  questionIds?: string[];
};

type ExamResult = {
  score: number;
  total: number;
  answered: number;
  reason: 'submitted' | 'timeout';
  durationSeconds: number;
  categoryResults: CategoryResult[];
};

type CategoryResult = {
  category: string;
  total: number;
  answered: number;
  correct: number;
};

type ReviewFilter = 'wrong' | 'correct' | 'all';

type NextMockOffer = {
  examSetId: string;
  title: string;
  productId: string;
  price: number;
};

type FreeCompletionOffer = {
  catalogHref: string;
  catalogLabel: string;
  nextSet?: {
    href: string;
    title: string;
    totalQuestions: number;
    durationMinutes: number | null;
  };
};

const CHOICE_KEYS = ['ก', 'ข', 'ค', 'ง', 'จ'];
const SECONDS_PER_QUESTION = 90;
const SUBJECT_LABELS: Record<string, string> = {
  math: 'ความรู้ทั่วไป',
  thai: 'ภาษาไทย',
  english: 'ภาษาอังกฤษ',
  computer: 'คอมพิวเตอร์',
  law: 'กฎหมาย',
  saraban: 'งานสารบรรณ',
  mock_test: 'Mock Test',
  mini_mock: 'Mini Mock'
};
const RICH_TEXT_PATTERN = /(https?:\/\/[^\s]+|\^\{[^}]+\}|\^[+-]?\d+|[⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻⁼⁽⁾ⁿ]+)/g;
const SUPERSCRIPT_CHARACTERS: Record<string, string> = {
  '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4',
  '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9',
  '⁺': '+', '⁻': '−', '⁼': '=', '⁽': '(', '⁾': ')', 'ⁿ': 'n'
};

// Score reveal timing, taken from the Lighthouse score gauge (captured with reanimate):
// the ring starts after 250 ms and fills over 1000 ms with CSS `ease`.
const SCORE_REVEAL_DELAY_MS = 250;
const SCORE_REVEAL_DURATION_MS = 1000;

// CSS `ease` = cubic-bezier(0.25, 0.1, 0.25, 1), so the number lands with the ring.
function cssEase(t: number) {
  let lo = 0;
  let hi = 1;
  let x = t;
  for (let i = 0; i < 20; i += 1) {
    x = (lo + hi) / 2;
    const bx = 3 * 0.25 * x * (1 - x) ** 2 + 3 * 0.25 * x * x * (1 - x) + x ** 3;
    if (bx < t) lo = x; else hi = x;
  }
  return 3 * 0.1 * x * (1 - x) ** 2 + 3 * 1 * x * x * (1 - x) + x ** 3;
}

function CountUp({ value, animate, suffix = '' }: { value: number; animate: boolean; suffix?: string }) {
  const [shown, setShown] = useState(animate ? 0 : value);
  useEffect(() => {
    if (!animate || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setShown(value);
      return;
    }
    let frame = 0;
    const start = performance.now() + SCORE_REVEAL_DELAY_MS;
    const tick = (now: number) => {
      const t = Math.min(1, Math.max(0, (now - start) / SCORE_REVEAL_DURATION_MS));
      setShown(Math.round(value * cssEase(t)));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [animate, value]);
  return <>{shown}{suffix}</>;
}

function formatTime(totalSeconds: number) {
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return [hours, minutes, seconds].map((part) => String(part).padStart(2, '0')).join(':');
}

function splitExplanation(explanation: string) {
  return explanation
    .replace(/\s+(?=(?:ดังนั้น|อีกวิธีหนึ่ง|สามารถตรวจสอบ|จุดสำคัญ))/g, '\n')
    .split('\n')
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);
}

function MathText({ text, linkUrls = false }: { text: string; linkUrls?: boolean }) {
  const parts = text.split(RICH_TEXT_PATTERN).filter(Boolean);
  return (
    <span className={styles.mathText}>
      {parts.map((part, index) => {
        if (linkUrls && (part.startsWith('http://') || part.startsWith('https://'))) {
          return (
            <a key={`${part}-${index}`} href={part} target="_blank" rel="noreferrer">
              ดูวิดีโอประกอบ
            </a>
          );
        }

        const isCaretExponent = part.startsWith('^');
        const isUnicodeExponent = [...part].every((character) => character in SUPERSCRIPT_CHARACTERS);
        if (!isCaretExponent && !isUnicodeExponent) return thaiWrap(part);

        const exponent = isCaretExponent
          ? part.slice(1).replace(/^\{(.+)\}$/, '$1')
          : [...part].map((character) => SUPERSCRIPT_CHARACTERS[character]).join('');
        return <sup key={`${part}-${index}`}>{exponent}</sup>;
      })}
    </span>
  );
}

function ClockIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="13" r="8" />
      <path d="M12 9v4l2.6 1.8M9 2h6M12 2v3" />
    </svg>
  );
}

function FlagIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M6 21V4m0 0c4-3 8 3 12 0v10c-4 3-8-3-12 0" />
    </svg>
  );
}

function ExitIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M9 5H5v14h4M13 8l4 4-4 4m4-4H8" />
    </svg>
  );
}

function DocumentIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M7 3h7l4 4v14H7z" />
      <path d="M14 3v5h5M10 12h5M10 16h5" />
    </svg>
  );
}

// Local-content courses (ONWR, NESDC) recolour the runner with their own palette.
function localExamTheme(courseId?: string) {
  const meta = localCourse(courseId);
  return meta
    ? ({ '--exam-red': meta.accent, '--exam-red-dark': meta.accentDark, '--exam-red-soft': meta.soft, '--exam-accent': meta.accentLight, ...(meta.fill ? { '--exam-fill': meta.fill, '--exam-on-fill': meta.onFill, '--exam-fill-hover': meta.accentLight, '--exam-accent-text': meta.accent } : {}) } as React.CSSProperties)
    : undefined;
}

export function ExamRunner({
  examSetId,
  initialData,
  nextMockOffer,
  freeCompletionOffer,
  course
}: {
  examSetId: string;
  initialData?: ExamBundle;
  nextMockOffer?: NextMockOffer;
  freeCompletionOffer?: FreeCompletionOffer;
  // Non-police courses pass their own subject so links and labels point back to that course.
  course?: { id: string; subjectId: string; subjectTitle: string };
}) {
  const subjectId = course?.subjectId ?? examSetId.match(/^police-([a-z_]+)-(?:set|quick|p54)-/)?.[1] ?? 'math';
  const subjectTitle = course?.subjectTitle ?? SUBJECT_LABELS[subjectId] ?? 'รายวิชา';
  const subjectHref = course
    ? course.subjectId === 'mini_mock' || course.subjectId === 'mini_drill' ? `/courses/${course.id}` : `/courses/${course.id}/${course.subjectId}`
    : subjectId === 'mock_test' || subjectId === 'mini_mock'
      ? '/courses/police_admin'
      : `/courses/police_admin/${subjectId}`;
  const backLabel = ['mini_mock', 'mini_drill', 'mock_test'].includes(subjectId) ? 'กลับหน้าคอร์ส' : course ? 'กลับหน้าหัวข้อ' : `กลับหน้าวิชา${subjectTitle}`;
  const dailyPracticeSubjectId = subjectId === 'mock_test' || subjectId === 'mini_mock'
    ? 'math'
    : subjectId;
  const dailyPracticeHref = course ? subjectHref : `/daily-practice/${dailyPracticeSubjectId}`;
  const isMiniMock02 = examSetId === 'police-mini_mock-set-02';
  // ONWR uses its water-blue palette instead of the police maroon.
  const themeStyle = localExamTheme(course?.id);
  // Course id for analytics: police_admin, onwr, nesdc … (exam set ids start with the course prefix).
  const analyticsCourseId = course?.id ?? (examSetId.startsWith('police-') ? 'police_admin' : examSetId.split('-')[0]);
  // Courses with a paid book show it under the result instead of the automatic coffee popup.
  const pitchProduct = pitchProductFor(analyticsCourseId);
  const [examSet, setExamSet] = useState<ExamSet | null>(initialData?.examSet ?? null);
  const [questions, setQuestions] = useState<ExamQuestion[]>(initialData?.questions ?? []);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [flaggedIds, setFlaggedIds] = useState<Set<string>>(new Set());
  const [startedAt, setStartedAt] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [sessionReady, setSessionReady] = useState(false);
  // New attempts wait on a start screen so the clock never runs before the candidate is ready.
  const [awaitingStart, setAwaitingStart] = useState(false);
  const [result, setResult] = useState<ExamResult | null>(null);
  // The score reveal plays once per result, not again when coming back from the answer review.
  const [revealPlayed, setRevealPlayed] = useState(false);
  useEffect(() => {
    if (!result) { setRevealPlayed(false); return; }
    const timer = window.setTimeout(() => setRevealPlayed(true), 2000);
    return () => window.clearTimeout(timer);
  }, [result]);
  const [showReview, setShowReview] = useState(false);
  const [reviewFilter, setReviewFilter] = useState<ReviewFilter>('wrong');
  const [expandedReviewIds, setExpandedReviewIds] = useState<Set<string>>(new Set());
  const [showSubmitConfirm, setShowSubmitConfirm] = useState(false);
  const [showAllCategoryResults, setShowAllCategoryResults] = useState(false);
  const [progressSaveState, setProgressSaveState] = useState<'idle' | 'account' | 'guest' | 'error'>('idle');
  const [showLoginPrompt, setShowLoginPrompt] = useState(false);
  const hasTrackedPracticeStart = useRef(false);
  const hasTrackedFirstAnswer = useRef(false);
  const lastProgressMilestone = useRef(0);
  const [loading, setLoading] = useState(!initialData);
  const [error, setError] = useState('');

  const storageKey = `slothmove:exam-session:${examSetId}`;
  const durationSeconds = examSet?.duration_minutes
    ? examSet.duration_minutes * 60
    : questions.length > 0
      ? questions.length * SECONDS_PER_QUESTION
      : 30 * 60;

  useEffect(() => {
    if (initialData) return;
    let cancelled = false;

    async function loadExam() {
      const supabase = getSupabase();
      if (!supabase) {
        setError('ยังไม่ได้ตั้งค่าการเชื่อมต่อ Supabase');
        setLoading(false);
        return;
      }

      const { data: examData, error: examError } = await supabase
        .from('exam_sets')
        .select('id,title,description,duration_minutes,total_questions')
        .eq('id', examSetId)
        .eq('is_published', true)
        .single();

      if (examError || !examData) {
        if (!cancelled) {
          setError('ไม่พบชุดข้อสอบนี้ หรือชุดข้อสอบยังไม่เปิดใช้งาน');
          setLoading(false);
        }
        return;
      }

      const { data: mappings, error: mappingError } = await supabase
        .from('exam_set_questions')
        .select('question_id,position')
        .eq('exam_set_id', examSetId)
        .order('position');

      if (mappingError || !mappings?.length) {
        if (!cancelled) {
          setError('ชุดข้อสอบนี้ยังไม่มีคำถาม');
          setLoading(false);
        }
        return;
      }

      const questionIds = mappings.map((mapping) => mapping.question_id);
      const [questionResponse, solutionResponse] = await Promise.all([
        supabase
          .from('questions')
          .select('id,category,prompt,choices,media,metadata')
          .in('id', questionIds),
        supabase
          .from('question_solutions')
          .select('question_id,correct_choice_index,explanation,tip')
          .in('question_id', questionIds)
      ]);

      if (questionResponse.error || solutionResponse.error) {
        if (!cancelled) {
          setError('โหลดคำถามไม่สำเร็จ กรุณาลองใหม่อีกครั้ง');
          setLoading(false);
        }
        return;
      }

      const questionById = new Map((questionResponse.data ?? []).map((item) => [item.id, item]));
      const solutionById = new Map((solutionResponse.data ?? []).map((item) => [item.question_id, item]));
      const loadedQuestions = mappings.flatMap((mapping) => {
        const question = questionById.get(mapping.question_id);
        const solution = solutionById.get(mapping.question_id);
        if (!question || !solution || !Array.isArray(question.choices)) return [];

        const metadata = question.metadata as { source_subject_id?: unknown } | null;
        return [{
          id: question.id,
          position: mapping.position,
          subjectId: typeof metadata?.source_subject_id === 'string' ? metadata.source_subject_id : 'mock_test',
          category: question.category,
          prompt: question.prompt,
          choices: question.choices.map(String),
          media: question.media && typeof question.media === 'object' ? question.media : null,
          correctChoiceIndex: solution.correct_choice_index,
          explanation: solution.explanation,
          tip: solution.tip
        } satisfies ExamQuestion];
      });

      if (!cancelled) {
        setExamSet(examData as ExamSet);
        setQuestions(loadedQuestions);
        setLoading(false);
      }
    }

    loadExam();
    return () => {
      cancelled = true;
    };
  }, [examSetId, initialData]);

  useEffect(() => {
    if (!examSet || questions.length === 0 || sessionReady) return;

    let stored: StoredSession | null = null;
    try {
      const raw = window.localStorage.getItem(storageKey);
      stored = raw ? JSON.parse(raw) as StoredSession : null;
    } catch {
      stored = null;
    }

    const validQuestionIds = new Set(questions.map((question) => question.id));
    const currentQuestionSignature = questions.map((question) => question.id).join('|');
    const storedQuestionSignature = (stored?.questionIds ?? []).join('|');
    if (stored && (!stored.questionIds || storedQuestionSignature !== currentQuestionSignature)) {
      stored = null;
      try {
        window.localStorage.removeItem(storageKey);
      } catch {
        // Session reset is best-effort when storage is unavailable.
      }
    }
    const restoredAnswers = Object.fromEntries(
      Object.entries(stored?.answers ?? {}).filter(([questionId]) => validQuestionIds.has(questionId))
    );
    const storedExpired = Boolean(stored?.startedAt) && Date.now() - (stored?.startedAt ?? 0) >= durationSeconds * 1000;
    if (stored && storedExpired && Object.keys(restoredAnswers).length === 0) {
      // A session left open until time ran out without any answer is not a real attempt.
      stored = null;
      try {
        window.localStorage.removeItem(storageKey);
      } catch {
        // Best-effort cleanup.
      }
    }
    if (!stored?.startedAt) {
      setAwaitingStart(true);
      return;
    }
    const restoredFlags = (stored?.flaggedIds ?? []).filter((questionId) => validQuestionIds.has(questionId));
    const sessionStartedAt = Number.isFinite(stored.startedAt) ? stored.startedAt : Date.now();

    setAnswers(restoredAnswers);
    setFlaggedIds(new Set(restoredFlags));
    hasTrackedFirstAnswer.current = Object.keys(restoredAnswers).length > 0;
    setStartedAt(sessionStartedAt);
    setSecondsLeft(Math.max(0, durationSeconds - Math.floor((Date.now() - sessionStartedAt) / 1000)));
    setSessionReady(true);
  }, [durationSeconds, examSet, questions, sessionReady, storageKey]);

  function startExam() {
    setAnswers({});
    setFlaggedIds(new Set());
    setCurrentIndex(0);
    setStartedAt(Date.now());
    setSecondsLeft(durationSeconds);
    setAwaitingStart(false);
    setSessionReady(true);
    if (!hasTrackedPracticeStart.current) {
      hasTrackedPracticeStart.current = true;
      trackAnalyticsEvent('practice_started', { practice_type: 'exam_set', course_id: analyticsCourseId, subject_id: subjectId, question_count: questions.length, exam_set_id: examSetId });
    }
  }

  useEffect(() => {
    if (!sessionReady || result) return;

    const session: StoredSession = {
      answers,
      flaggedIds: Array.from(flaggedIds),
      startedAt,
      questionIds: questions.map((question) => question.id)
    };

    try {
      window.localStorage.setItem(storageKey, JSON.stringify(session));
    } catch {
      // The exam remains usable when browser storage is unavailable.
    }
  }, [answers, flaggedIds, result, sessionReady, startedAt, storageKey]);

  useEffect(() => {
    if (!sessionReady || result || !startedAt) return;

    const updateTimer = () => {
      const elapsed = Math.floor((Date.now() - startedAt) / 1000);
      setSecondsLeft(Math.max(0, durationSeconds - elapsed));
    };

    updateTimer();
    const timerId = window.setInterval(updateTimer, 1000);
    return () => window.clearInterval(timerId);
  }, [durationSeconds, result, sessionReady, startedAt]);

  useEffect(() => {
    if (!sessionReady || result || questions.length === 0) return;

    const answeredCount = Object.keys(answers).length;
    const progressPercent = Math.round((answeredCount / questions.length) * 100);
    const milestone = progressPercent >= 75 ? 75 : progressPercent >= 50 ? 50 : progressPercent >= 25 ? 25 : 0;
    if (milestone === 0 || milestone <= lastProgressMilestone.current) return;

    const trackingKey = `slothmove:analytics:exam-progress:${examSetId}:${startedAt}`;
    try {
      const trackedMilestone = Number(window.sessionStorage.getItem(trackingKey) ?? 0);
      if (milestone <= trackedMilestone) {
        lastProgressMilestone.current = trackedMilestone;
        return;
      }
      window.sessionStorage.setItem(trackingKey, String(milestone));
    } catch {
      // The event is still useful when session storage is unavailable.
    }

    lastProgressMilestone.current = milestone;
    trackAnalyticsEvent('exam_progress_checkpoint', {
      exam_set_id: examSetId,
      subject_id: subjectId,
      question_count: questions.length,
      answered_count: answeredCount,
      progress_percent: milestone
    });
  }, [answers, examSetId, questions.length, result, sessionReady, subjectId]);

  useEffect(() => {
    if (!sessionReady || result || secondsLeft > 0 || questions.length === 0) return;
    finishExam('timeout');
    // finishExam intentionally reads the latest answer state when time reaches zero.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [questions.length, result, secondsLeft, sessionReady]);

  useEffect(() => {
    if (!showLoginPrompt && !showSubmitConfirm) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setShowLoginPrompt(false);
      setShowSubmitConfirm(false);
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [showLoginPrompt, showSubmitConfirm]);

  // Keyboard: 1–4 or ก–ง picks a choice, ← → moves between questions.
  useEffect(() => {
    if (!sessionReady || result || showSubmitConfirm || showLoginPrompt || questions.length === 0) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      const target = event.target as HTMLElement | null;
      if (target && (target.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName))) return;
      const choice = ['1', '2', '3', '4'].indexOf(event.key) >= 0 ? Number(event.key) - 1 : ['ก', 'ข', 'ค', 'ง'].indexOf(event.key);
      const question = questions[currentIndex];
      if (choice >= 0 && question && choice < question.choices.length) {
        event.preventDefault();
        selectAnswer(choice);
      } else if (event.key === 'ArrowRight') {
        setCurrentIndex((index) => Math.min(questions.length - 1, index + 1));
      } else if (event.key === 'ArrowLeft') {
        setCurrentIndex((index) => Math.max(0, index - 1));
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
    // selectAnswer reads the latest state through the deps below.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [answers, currentIndex, questions, result, sessionReady, showLoginPrompt, showSubmitConfirm]);

  function finishExam(reason: ExamResult['reason']) {
    const score = questions.reduce(
      (total, question) => total + (answers[question.id] === question.correctChoiceIndex ? 1 : 0),
      0
    );
    const categoryMap = new Map<string, CategoryResult>();
    for (const question of questions) {
      const categoryResult = categoryMap.get(question.category) ?? {
        category: question.category,
        total: 0,
        answered: 0,
        correct: 0
      };
      categoryResult.total += 1;
      if (answers[question.id] !== undefined) categoryResult.answered += 1;
      if (answers[question.id] === question.correctChoiceIndex) categoryResult.correct += 1;
      categoryMap.set(question.category, categoryResult);
    }

    const completedResult: ExamResult = {
      score,
      total: questions.length,
      answered: Object.keys(answers).length,
      reason,
      durationSeconds: Math.min(durationSeconds, Math.max(0, Math.floor((Date.now() - startedAt) / 1000))),
      categoryResults: Array.from(categoryMap.values())
    };

    setResult(completedResult);
    if (!pitchProduct) recordExamCompletedAndMaybePrompt();
    trackAnalyticsEvent('practice_completed', {
      practice_type: 'exam_set', course_id: analyticsCourseId, subject_id: subjectId, question_count: completedResult.total,
      score: completedResult.score, score_pct: Math.round((completedResult.score / Math.max(1, completedResult.total)) * 100),
      completion_reason: reason, exam_set_id: examSetId
    });
    void saveProgress(completedResult);
    try {
      window.localStorage.removeItem(storageKey);
    } catch {
      // No-op when browser storage is unavailable.
    }
  }

  async function saveProgress(completedResult: ExamResult) {
    const completedAt = new Date().toISOString();
    const localEntry = {
      ...completedResult,
      examSetId,
      completedAt
    };

    try {
      const historyKey = `slothmove:exam-history:${examSetId}`;
      const raw = window.localStorage.getItem(historyKey);
      const history = raw ? JSON.parse(raw) : [];
      const nextHistory = [localEntry, ...(Array.isArray(history) ? history : [])].slice(0, 10);
      window.localStorage.setItem(historyKey, JSON.stringify(nextHistory));
    } catch {
      // Remote account progress can still be saved when local storage fails.
    }

    const answerDetails = questions.map((question) => ({
      question_id: question.id,
      category: question.category,
      selected_choice_index: answers[question.id] ?? null,
      correct_choice_index: question.correctChoiceIndex,
      is_correct: answers[question.id] === question.correctChoiceIndex
    }));

    const pendingAttempt: PendingAttempt = {
      id: `${examSetId}:${completedAt}`,
      subject_id: subjectId,
      quiz_id: examSetId,
      exam_set_id: examSetId,
      score: completedResult.score,
      total_questions: completedResult.total,
      answers: answerDetails,
      category_results: completedResult.categoryResults,
      duration_seconds: completedResult.durationSeconds,
      completion_reason: completedResult.reason,
      created_at: completedAt
    };

    const supabase = getSupabase();
    if (!supabase) {
      queuePendingAttempt(pendingAttempt);
      setProgressSaveState('guest');
      return;
    }

    const { data: authData } = await supabase.auth.getUser();
    if (!authData.user) {
      queuePendingAttempt(pendingAttempt);
      setProgressSaveState('guest');
      return;
    }

    const { id: _pendingId, ...attemptRow } = pendingAttempt;
    const { error: saveError } = await supabase.from('attempts').insert({
      user_id: authData.user.id,
      ...attemptRow
    });

    if (saveError) queuePendingAttempt(pendingAttempt);
    setProgressSaveState(saveError ? 'error' : 'account');
  }

  function submitExam() {
    const unanswered = questions.length - Object.keys(answers).length;
    if (unanswered > 0) {
      setShowSubmitConfirm(true);
      return;
    }
    finishExam('submitted');
  }

  function confirmSubmitExam() {
    setShowSubmitConfirm(false);
    finishExam('submitted');
  }

  function restartExam() {
    const now = Date.now();
    setAnswers({});
    setFlaggedIds(new Set());
    setCurrentIndex(0);
    setStartedAt(now);
    setSecondsLeft(durationSeconds);
    setResult(null);
    setShowReview(false);
    setReviewFilter('wrong');
    setExpandedReviewIds(new Set());
    setShowSubmitConfirm(false);
    setShowAllCategoryResults(false);
    setProgressSaveState('idle');
    setShowLoginPrompt(false);
    hasTrackedPracticeStart.current = true;
    hasTrackedFirstAnswer.current = false;
    lastProgressMilestone.current = 0;
    trackAnalyticsEvent('practice_started', { practice_type: 'exam_set', course_id: analyticsCourseId, subject_id: subjectId, question_count: questions.length, exam_set_id: examSetId, restarted: true });
  }

  function selectAnswer(choiceIndex: number) {
    const isFirstAnswer = Object.keys(answers).length === 0;
    setAnswers((current) => ({ ...current, [currentQuestion.id]: choiceIndex }));

    if (isFirstAnswer && !hasTrackedFirstAnswer.current) {
      hasTrackedFirstAnswer.current = true;
      trackAnalyticsEvent('practice_first_answer', {
        practice_type: 'exam_set',
        exam_set_id: examSetId,
        subject_id: subjectId,
        question_count: questions.length,
        question_position: currentIndex + 1
      });
    }
  }

  function openReview() {
    const firstWrongQuestion = questions.find(
      (question) => answers[question.id] !== question.correctChoiceIndex
    );
    const firstQuestion = firstWrongQuestion ?? questions[0];

    setReviewFilter(firstWrongQuestion ? 'wrong' : 'all');
    setExpandedReviewIds(new Set(firstQuestion ? [firstQuestion.id] : []));
    setShowReview(true);
  }

  function toggleReviewQuestion(questionId: string) {
    setExpandedReviewIds((current) => {
      const next = new Set(current);
      if (next.has(questionId)) next.delete(questionId);
      else next.add(questionId);
      return next;
    });
  }

  function toggleFlag(questionId: string) {
    setFlaggedIds((current) => {
      const next = new Set(current);
      if (next.has(questionId)) next.delete(questionId);
      else next.add(questionId);
      return next;
    });
  }

  if (loading) {
    return (
      <main className={styles.statePage}>
        <div className={styles.loader} aria-hidden="true" />
        <h1>กำลังเตรียมชุดข้อสอบ</h1>
        <p>กำลังโหลดคำถามจากคลังข้อสอบ...</p>
      </main>
    );
  }

  if (error || !examSet || questions.length === 0) {
    return (
      <main className={styles.statePage}>
        <span className={styles.stateIcon}>!</span>
        <h1>เปิดชุดข้อสอบไม่ได้</h1>
        <p>{error || 'ไม่พบข้อมูลคำถาม'}</p>
        <Link href={subjectHref} className={styles.primaryButton}>{backLabel}</Link>
      </main>
    );
  }

  if (result) {
    const percent = Math.round((result.score / result.total) * 100);
    const benchmark = evaluatePoliceBenchmark(result.score, result.total, result.categoryResults);
    const missedCategories = result.categoryResults.filter((item) => item.correct < item.total).map((item) => item.category);
    // Admission estimates only make sense for full / mini mock exams that mix all six subjects.
    const showBenchmark = subjectId === 'mock_test' || subjectId === 'mini_mock';
    const subjectPerformance = Array.from(
      questions.reduce((bySubject, question) => {
        const current = bySubject.get(question.subjectId) ?? { subjectId: question.subjectId, total: 0, correct: 0 };
        current.total += 1;
        if (answers[question.id] === question.correctChoiceIndex) current.correct += 1;
        bySubject.set(question.subjectId, current);
        return bySubject;
      }, new Map<string, { subjectId: string; total: number; correct: number }>()).values()
    )
      .map((item) => ({ ...item, percentage: Math.round((item.correct / item.total) * 100) }))
      .sort((left, right) => left.percentage - right.percentage || left.correct - right.correct);
    const nextSubjects = subjectPerformance.slice(0, 3);
    const passMark = Math.ceil(result.total * 0.6);
    const unansweredCount = Math.max(0, result.total - result.answered);
    const wrongCount = Math.max(0, result.answered - result.score);

    if (showReview) {
      const reviewItems = questions
        .map((question, questionIndex) => ({ question, questionIndex }))
        .filter(({ question }) => {
          const isCorrect = answers[question.id] === question.correctChoiceIndex;
          if (reviewFilter === 'wrong') return !isCorrect;
          if (reviewFilter === 'correct') return isCorrect;
          return true;
        });
      const allVisibleExpanded = reviewItems.length > 0
        && reviewItems.every(({ question }) => expandedReviewIds.has(question.id));

      return (
        <div className={styles.examPage} style={themeStyle}>
          <ExamHeader completedSeconds={result.durationSeconds} exitHref={subjectHref} />
          <main className={styles.reviewPage}>
            <div className={styles.reviewHeader}>
              <div>
                <span className={styles.resultEyebrow}>เฉลยพร้อมคำอธิบาย</span>
                <h1>{examSet.title}</h1>
                <p>ตอบถูก {result.score} จาก {result.total} ข้อ · {percent}%</p>
              </div>
              <button type="button" className={styles.secondaryButton} onClick={() => setShowReview(false)}>
                ← กลับหน้าผลคะแนน
              </button>
            </div>

            <div className={styles.reviewToolbar}>
              <div className={styles.reviewFilters} aria-label="กรองเฉลย">
                <button
                  type="button"
                  className={reviewFilter === 'wrong' ? styles.activeReviewFilter : ''}
                  onClick={() => setReviewFilter('wrong')}
                >
                  ข้อผิด/ไม่ได้ตอบ <strong>{result.total - result.score}</strong>
                </button>
                <button
                  type="button"
                  className={reviewFilter === 'correct' ? styles.activeReviewFilter : ''}
                  onClick={() => setReviewFilter('correct')}
                >
                  ตอบถูก <strong>{result.score}</strong>
                </button>
                <button
                  type="button"
                  className={reviewFilter === 'all' ? styles.activeReviewFilter : ''}
                  onClick={() => setReviewFilter('all')}
                >
                  ทั้งหมด <strong>{result.total}</strong>
                </button>
              </div>
              <button
                type="button"
                className={styles.expandAllButton}
                onClick={() => setExpandedReviewIds(
                  allVisibleExpanded ? new Set() : new Set(reviewItems.map(({ question }) => question.id))
                )}
              >
                {allVisibleExpanded ? 'ย่อทั้งหมด' : 'ขยายทั้งหมด'}
              </button>
            </div>

            <div className={styles.reviewList}>
              {reviewItems.map(({ question, questionIndex }) => {
                const selectedChoice = answers[question.id];
                const isCorrect = selectedChoice === question.correctChoiceIndex;
                const isExpanded = expandedReviewIds.has(question.id);
                return (
                  <article className={styles.reviewCard} key={question.id}>
                    <button
                      type="button"
                      className={styles.reviewCardSummary}
                      aria-expanded={isExpanded}
                      onClick={() => toggleReviewQuestion(question.id)}
                    >
                      <span className={styles.reviewCardHead}>
                        <strong>ข้อ {questionIndex + 1}</strong>
                        <span>{question.category}</span>
                        <em className={isCorrect ? styles.correctStatus : styles.wrongStatus}>
                          {selectedChoice === undefined ? 'ไม่ได้ตอบ' : isCorrect ? 'ถูก' : 'ผิด'}
                        </em>
                      </span>
                      <span className={styles.reviewQuestionPreview}><MathText text={question.prompt} /></span>
                      <span className={styles.reviewAnswerPreview}>
                        <small>คำตอบที่ถูก</small>
                        <strong>
                          {CHOICE_KEYS[question.correctChoiceIndex]}. <MathText text={question.choices[question.correctChoiceIndex]} />
                        </strong>
                      </span>
                      <span className={`${styles.reviewChevron} ${isExpanded ? styles.reviewChevronOpen : ''}`} aria-hidden="true">⌄</span>
                    </button>

                    {isExpanded ? (
                      <div className={styles.reviewCardBody}>
                        {question.media?.src ? (
                          <figure className={styles.reviewMedia}>
                            <img src={question.media.src} alt={question.media.alt || `ภาพประกอบข้อ ${questionIndex + 1}`} />
                          </figure>
                        ) : null}
                        <div className={styles.reviewChoices}>
                          {question.choices.map((choice, choiceIndex) => {
                            const isAnswer = choiceIndex === question.correctChoiceIndex;
                            const isSelected = choiceIndex === selectedChoice;
                            const choiceImage = question.media?.choiceImages?.[choiceIndex];
                            return (
                              <div
                                key={`${question.id}-review-${choiceIndex}`}
                                className={`${styles.reviewChoice} ${isAnswer ? styles.correctReviewChoice : ''} ${isSelected && !isAnswer ? styles.wrongReviewChoice : ''}`}
                              >
                                <strong>{CHOICE_KEYS[choiceIndex]}</strong>
                                <span className={styles.reviewChoiceContent}>
                                  {choiceImage ? <img src={choiceImage.src} alt={choiceImage.alt} /> : null}
                                  <span><MathText text={choice} /></span>
                                </span>
                                {isAnswer ? <em>คำตอบที่ถูก</em> : isSelected ? <em>คำตอบของคุณ</em> : null}
                              </div>
                            );
                          })}
                        </div>
                        <div className={styles.explanationBox}>
                          <strong>วิธีคิดทีละขั้น</strong>
                          <div className={styles.explanationText}>
                            {splitExplanation(question.explanation).map((paragraph, paragraphIndex) => (
                              <p key={`${question.id}-explanation-${paragraphIndex}`}><MathText text={paragraph} linkUrls /></p>
                            ))}
                          </div>
                          {question.tip ? (
                            <div className={styles.tipCallout}>
                              <span>เทคนิคจำ</span>
                              <p><MathText text={question.tip} linkUrls /></p>
                            </div>
                          ) : null}
                        </div>
                      </div>
                    ) : null}
                  </article>
                );
              })}
            </div>
            <button
              type="button"
              className={styles.reviewBackToTop}
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              aria-label="กลับด้านบน"
            >
              <span aria-hidden="true">↑</span>
              ด้านบน
            </button>
          </main>
        </div>
      );
    }

    return (
      <div className={styles.examPage} style={themeStyle}>
        <ExamHeader completedSeconds={result.durationSeconds} exitHref={subjectHref} />
        <main className={`${styles.resultPage} ${revealPlayed ? '' : styles.resultReveal}`}>
          <section className={styles.resultCard}>
            <div className={styles.resultSummary}>
              <div className={`${styles.scoreRing} ${percent >= 60 ? styles.ringPass : percent >= 40 ? styles.ringNear : styles.ringLow}`} style={{ '--score': `${percent * 3.6}deg` } as React.CSSProperties}>
                <div><strong><CountUp value={percent} animate={!revealPlayed} suffix="%" /></strong><span>{result.score}/{result.total}</span></div>
              </div>
              <div className={styles.resultHeadline}>
                <span className={styles.resultEyebrow}>{result.reason === 'timeout' ? 'หมดเวลา · ส่งอัตโนมัติ' : 'ส่งข้อสอบแล้ว'}</span>
                <h1>
                  {benchmark.isDualPart && showBenchmark
                    ? benchmark.isOfficialPassed
                      ? (benchmark.zone === 'safe' ? 'ผ่านเกณฑ์ระดับตัวจริง!' : 'ผ่านเกณฑ์สนามจริงทั้งสองภาค!')
                      : (percent >= 60 ? 'คะแนนรวมผ่าน แต่ติดเกณฑ์รายภาค' : 'ยังไม่ถึงเกณฑ์ 60%')
                    : percent >= 80 ? 'เยี่ยมมาก พร้อมลุยสนามจริง' : percent >= 60 ? 'ผ่านเกณฑ์ 60%' : 'ยังไม่ถึงเกณฑ์ 60%'}
                </h1>
                <p className={styles.resultSetTitle}>{thaiWrap(examSet.title)}</p>
                <p className={`${styles.resultTarget} ${result.score >= passMark ? styles.targetPass : ''}`}>
                  {result.score >= passMark
                    ? `เกินเกณฑ์ 60% มา ${result.score - passMark} ข้อ`
                    : `ขาดอีก ${passMark - result.score} ข้อ จะถึงเกณฑ์ 60% (${passMark}/${result.total} ข้อ)`}
                </p>
              </div>
            </div>
            <div className={styles.resultStats}>
              <div className={styles.statCorrect}><span>ตอบถูก</span><strong>{result.score}</strong></div>
              <div className={styles.statWrong}><span>ตอบผิด</span><strong>{wrongCount}</strong></div>
              <div><span>ไม่ได้ตอบ</span><strong>{unansweredCount}</strong></div>
              <div><span>ใช้เวลา</span><strong>{formatTime(result.durationSeconds).replace(/^00:/, '')}</strong></div>
            </div>
            <div className={styles.resultActions}>
              <button type="button" onClick={openReview} className={`${styles.primaryButton} ${styles.reviewCta}`}>
                <span className={styles.reviewCtaIcon} aria-hidden="true">✓</span>
                <span className={styles.reviewCtaCopy}>
                  <strong>ดูเฉลยพร้อมวิธีคิด</strong>
                  <small>เช็กข้อผิดและเทคนิคจำทุกข้อ</small>
                </span>
                <span className={styles.reviewCtaArrow} aria-hidden="true">→</span>
              </button>
              {freeCompletionOffer?.nextSet ? (
                <Link
                  href={freeCompletionOffer.nextSet.href}
                  className={styles.nextSetCta}
                  onClick={() => trackAnalyticsEvent('free_completion_next_set_click', {
                    exam_set_id: examSetId,
                    subject_id: subjectId,
                    destination: freeCompletionOffer.nextSet?.href ?? ''
                  })}
                >
                  <span>ทำชุดถัดไป</span>
                  <strong>{freeCompletionOffer.nextSet.title}</strong>
                  <small>{freeCompletionOffer.nextSet.totalQuestions} ข้อ{freeCompletionOffer.nextSet.durationMinutes ? ` · ${freeCompletionOffer.nextSet.durationMinutes} นาที` : ''}</small>
                  <b aria-hidden="true">→</b>
                </Link>
              ) : nextMockOffer ? (
                <Link
                  href={`/courses/police_admin/mock-test/${nextMockOffer.examSetId}`}
                  className={styles.nextSetCta}
                  onClick={() => trackAnalyticsEvent('mock_next_click', { source: 'free_mock_completion', exam_set_id: nextMockOffer.examSetId })}
                >
                  <span>{isMiniMock02 ? 'ทำต่อให้ครบ 150 ข้อ' : 'ฝึกต่อให้เหมือนสนามจริง'}</span>
                  <strong>{nextMockOffer.title}</strong>
                  <small>150 ข้อ ครบ 6 วิชา พร้อมเฉลยละเอียด · ฟรี</small>
                  <b aria-hidden="true">→</b>
                </Link>
              ) : subjectId === 'mock_test' ? (
                <Link href="/courses/police_admin/mini-mock/police-mini_mock-set-03" className={styles.secondaryButton} onClick={() => trackAnalyticsEvent('mini_drill_start_click', { exam_set_id: 'police-mini_mock-set-03', source: 'mock_test_result' })}>ต่อด้วย Mini Drill 20 ข้อ</Link>
              ) : null}
              {analyticsCourseId === 'police_admin' && (subjectId === 'mock_test' || subjectId === 'mini_mock') ? (
                <Link href="/courses/police_admin/score-plan" className={styles.secondaryButton} onClick={() => trackAnalyticsEvent('score_plan_open', { source: 'exam_result', exam_set_id: examSetId })}>🎯 วางแผนคะแนน ต้องได้กี่ข้อถึงติด</Link>
              ) : null}
              <button type="button" onClick={restartExam} className={styles.secondaryButton}>ทำชุดนี้อีกครั้ง</button>
              <Link href={subjectHref} className={styles.secondaryButton}>{backLabel}</Link>
            </div>
            <div className={styles.coffeeSlot}>
              <CoffeeNudge source="result_card" title="ชอบข้อสอบชุดนี้ไหม?" text="ทุกชุดเปิดฟรี ค่ากาแฟช่วยให้มีชุดใหม่ออกมาเรื่อย ๆ" />
            </div>
          </section>

          <section className={styles.resultDetails}>
            {showBenchmark && benchmark.isDualPart ? (
              <div className={styles.benchmarkCutoffSection}>
                <div className={styles.benchmarkSectionHead}>
                  <div>
                    <span className={styles.benchmarkSectionKicker}>OFFICIAL CRITERIA SIMULATION</span>
                    <h3>เกณฑ์ตัดผ่านสนามจริง (ภาค ก &amp; ภาค ข)</h3>
                  </div>
                  <span className={`${styles.benchmarkOverallBadge} ${benchmark.isOfficialPassed ? styles.badgePass : styles.badgeFail}`}>
                    {benchmark.isOfficialPassed ? '✓ ผ่านเกณฑ์ทั้งสองภาค' : '✕ ยังไม่ผ่านเกณฑ์สนามจริง'}
                  </span>
                </div>
                <p className={styles.benchmarkCriteriaNote}>
                  ตามเกณฑ์สำนักงานตำรวจแห่งชาติ ผู้สอบต้องได้คะแนนไม่น้อยกว่า 60% ทั้งใน ภาค ก (ความรู้ทั่วไป+ภาษาไทย) และ ภาค ข (วิชาเฉพาะตำแหน่ง)
                </p>
                <div className={styles.benchmarkPartsGrid}>
                  <div className={`${styles.benchmarkPartCard} ${benchmark.partA.isPassed ? styles.cardPass : styles.cardFail}`}>
                    <div className={styles.benchmarkPartTop}>
                      <span className={styles.benchmarkPartBadge}>ภาค ก</span>
                      <span className={`${styles.benchmarkPartStatus} ${benchmark.partA.isPassed ? styles.statusPass : styles.statusFail}`}>
                        {benchmark.partA.isPassed ? '✓ ผ่านเกณฑ์ 60%' : '✕ ต่ำกว่า 60%'}
                      </span>
                    </div>
                    <strong>ความรู้ความสามารถทั่วไป</strong>
                    <div className={styles.benchmarkPartScoreRow}>
                      <span>{benchmark.partA.correct} / {benchmark.partA.total} ข้อ</span>
                      <em>{benchmark.partA.percentage}%</em>
                    </div>
                    <div className={styles.benchmarkPartBar}>
                      <i style={{ width: `${Math.min(100, benchmark.partA.percentage)}%` }} />
                      <span className={styles.benchmarkTargetMarker} style={{ left: '60%' }} title="เกณฑ์ผ่าน 60%" />
                    </div>
                    <small>
                      {benchmark.partA.isPassed
                        ? `เกินเกณฑ์ผ่าน +${benchmark.partA.scoreDiff} ข้อ (เกณฑ์ ${benchmark.partA.passingScore} ข้อ)`
                        : `ขาดอีก ${Math.abs(benchmark.partA.scoreDiff)} ข้อ เพื่อผ่านเกณฑ์ (${benchmark.partA.passingScore} ข้อ)`}
                    </small>
                  </div>

                  <div className={`${styles.benchmarkPartCard} ${benchmark.partB.isPassed ? styles.cardPass : styles.cardFail}`}>
                    <div className={styles.benchmarkPartTop}>
                      <span className={styles.benchmarkPartBadge}>ภาค ข</span>
                      <span className={`${styles.benchmarkPartStatus} ${benchmark.partB.isPassed ? styles.statusPass : styles.statusFail}`}>
                        {benchmark.partB.isPassed ? '✓ ผ่านเกณฑ์ 60%' : '✕ ต่ำกว่า 60%'}
                      </span>
                    </div>
                    <strong>ความรู้ความสามารถเฉพาะตำแหน่ง</strong>
                    <div className={styles.benchmarkPartScoreRow}>
                      <span>{benchmark.partB.correct} / {benchmark.partB.total} ข้อ</span>
                      <em>{benchmark.partB.percentage}%</em>
                    </div>
                    <div className={styles.benchmarkPartBar}>
                      <i style={{ width: `${Math.min(100, benchmark.partB.percentage)}%` }} />
                      <span className={styles.benchmarkTargetMarker} style={{ left: '60%' }} title="เกณฑ์ผ่าน 60%" />
                    </div>
                    <small>
                      {benchmark.partB.isPassed
                        ? `เกินเกณฑ์ผ่าน +${benchmark.partB.scoreDiff} ข้อ (เกณฑ์ ${benchmark.partB.passingScore} ข้อ)`
                        : `ขาดอีก ${Math.abs(benchmark.partB.scoreDiff)} ข้อ เพื่อผ่านเกณฑ์ (${benchmark.partB.passingScore} ข้อ)`}
                    </small>
                  </div>
                </div>
              </div>
            ) : null}

            {showBenchmark ? (
            <div className={`${styles.historicalRankSection} ${styles[`rankZone_${benchmark.zone}`]}`}>
              <div className={styles.historicalRankHead}>
                <div>
                  <span className={styles.benchmarkSectionKicker}>ADMISSION BENCHMARK</span>
                  <h3>จำลองโอกาสสอบติด (เทียบสถิติจริงสายอำนวยการ)</h3>
                </div>
                <span className={styles.rankZoneBadge}>{benchmark.zoneBadge}</span>
              </div>

              <div className={styles.rankHighlightRow}>
                <div className={styles.rankPercentileBox}>
                  <span>อันดับจำลองโดยประมาณ</span>
                  <strong>{benchmark.percentileText}</strong>
                  <small>{benchmark.estimatedRankText}</small>
                </div>
                <div className={styles.rankCutoffSummary}>
                  <div className={styles.rankCutoffItem}>
                    <span>สถิติต่ำสุดปี 62</span>
                    <strong>{benchmark.historicalCutoffs.year2562} คะแนน</strong>
                    <small>อัตรารับ 350 / สมัคร 9.5 หมื่น</small>
                  </div>
                  <div className={styles.rankCutoffDivider} />
                  <div className={styles.rankCutoffItem}>
                    <span>สถิติต่ำสุดปี 65 (ล่าสุด)</span>
                    <strong>{benchmark.historicalCutoffs.year2565} คะแนน</strong>
                    <small>อัตรารับ 725 / สมัคร 1.35 แสน</small>
                  </div>
                </div>
              </div>

              <div className={styles.benchmarkScaleWrap}>
                <div className={styles.benchmarkScaleTrack}>
                  <div className={styles.scaleMarker} style={{ left: '60%' }}>
                    <span>60% ({benchmark.historicalCutoffs.minimum60} ข้อ)</span>
                    <i>|</i>
                  </div>
                  <div className={styles.scaleMarker} style={{ left: '71.3%' }}>
                    <span>ปี 62 ({benchmark.historicalCutoffs.year2562})</span>
                    <i>|</i>
                  </div>
                  <div className={`${styles.scaleMarker} ${styles.markerCutoffYear65}`} style={{ left: '78%' }}>
                    <span>ปี 65 ({benchmark.historicalCutoffs.year2565})</span>
                    <i>|</i>
                  </div>
                  <div className={styles.userScorePin} style={{ left: `${Math.min(98, Math.max(2, benchmark.percentage))}%` }}>
                    <span className={styles.userPinBubble}>คุณได้ {benchmark.score} ข้อ ({benchmark.percentage}%)</span>
                    <div className={styles.userPinNeedle} />
                  </div>
                </div>
              </div>

              <div className={styles.rankAdviceBox}>
                <p>💡 <strong>บทวิเคราะห์:</strong> {benchmark.advice}</p>
              </div>
            </div>
            ) : null}
            {result.total / Math.max(1, result.categoryResults.length) < 2 ? (
              // Mixed short sets have ~1 question per topic, so bars would all read 0% or 100%. List missed topics instead.
              <div className={`${styles.categoryResults} ${styles.missedPanel}`}>
                <div className={styles.categoryResultsHead}>
                  <h2>{missedCategories.length ? 'หัวข้อที่ตอบผิด' : 'ตอบถูกทุกหัวข้อ'}</h2>
                  <span>{missedCategories.length ? `${missedCategories.length} หัวข้อ` : 'เยี่ยมมาก'}</span>
                </div>
                {missedCategories.length ? (
                  <ul className={styles.missedTopics}>
                    {missedCategories.map((category) => <li key={category}>{category}</li>)}
                  </ul>
                ) : null}
              </div>
            ) : (
            <div className={styles.categoryResults}>
                <div className={styles.categoryResultsHead}>
                  <h2>จุดที่ควรฝึกก่อน</h2>
                  <span>{result.categoryResults.length} หมวด</span>
                </div>
                {[...result.categoryResults]
                  .sort((a, b) => (a.correct / a.total) - (b.correct / b.total))
                  .slice(0, showAllCategoryResults ? undefined : 6)
                  .map((categoryResult) => {
                  const categoryPercent = Math.round((categoryResult.correct / categoryResult.total) * 100);
                  return (
                    <div className={styles.categoryResultRow} key={categoryResult.category}>
                      <div><strong>{categoryResult.category}</strong><span>{categoryResult.correct}/{categoryResult.total} ข้อ</span></div>
                      <i><span style={{ width: `${categoryPercent}%` }} /></i>
                      <em>{categoryPercent}%</em>
                    </div>
                  );
                })}
                {result.categoryResults.length > 6 ? (
                  <button
                    type="button"
                    className={styles.categoryToggleButton}
                    onClick={() => setShowAllCategoryResults((current) => !current)}
                  >
                    {showAllCategoryResults ? 'แสดงเฉพาะจุดที่ควรฝึก' : `ดูครบทั้ง ${result.categoryResults.length} หมวด`}
                    <span aria-hidden="true">{showAllCategoryResults ? '↑' : '↓'}</span>
                  </button>
                ) : null}
              </div>
            )}
            {pitchProduct ? <ProductPitch product={pitchProduct} placement="exam_result" missed={missedCategories} /> : null}
            {subjectId === 'mock_test' && nextSubjects.length > 0 ? (
              <section className={styles.nextStudyPlan} aria-labelledby="next-study-plan-title">
                <div className={styles.nextStudyPlanHead}>
                  <div>
                    <span>YOUR NEXT STUDY PLAN</span>
                    <h2 id="next-study-plan-title">เริ่มฝึกต่อจากวิชาที่พลาดมากสุด</h2>
                  </div>
                  <small>เรียงจากผลชุดนี้</small>
                </div>
                <div className={styles.nextStudyPlanList}>
                  {nextSubjects.map((item, index) => {
                    const title = SUBJECT_LABELS[item.subjectId] ?? item.subjectId;
                    const targetText = item.percentage >= 60
                      ? `เกินเกณฑ์ 60% แล้ว ${item.percentage - 60}%`
                      : `ขาดอีก ${60 - item.percentage}% ถึงเกณฑ์ 60%`;
                    return (
                      <Link
                        href={`/courses/police_admin/${item.subjectId}`}
                        className={styles.nextStudyPlanItem}
                        key={item.subjectId}
                        onClick={() => trackAnalyticsEvent('result_subject_practice_click', {
                          exam_set_id: examSetId,
                          subject_id: item.subjectId,
                          rank: index + 1,
                          percentage: item.percentage
                        })}
                      >
                        <span className={styles.nextStudyPlanRank}>{index + 1}</span>
                        <span className={styles.nextStudyPlanCopy}>
                          <strong>{title}</strong>
                          <small>ทำถูก {item.correct}/{item.total} ข้อ · {targetText}</small>
                        </span>
                        <span className={styles.nextStudyPlanScore}>{item.percentage}%</span>
                        <span className={styles.nextStudyPlanAction}>เริ่มฝึก <span aria-hidden="true">→</span></span>
                      </Link>
                    );
                  })}
                </div>
              </section>
            ) : null}
            <p className={styles.progressSaveMessage}>
              {progressSaveState === 'account' && 'บันทึกผลและความก้าวหน้ารายหมวดในบัญชีแล้ว'}
              {progressSaveState === 'guest' ? (
                <>บันทึกผลไว้ในเครื่องนี้แล้ว · <button type="button" className={styles.inlineLink} onClick={() => setShowLoginPrompt(true)}>สมัครฟรีเพื่อเก็บผลข้ามเครื่อง</button></>
              ) : null}
              {progressSaveState === 'error' && 'บันทึกในอุปกรณ์แล้ว แต่ซิงก์บัญชีไม่สำเร็จ'}
              {progressSaveState === 'idle' && 'กำลังบันทึกความก้าวหน้า...'}
            </p>
          </section>
        </main>
        {showLoginPrompt ? (
          <div
            className={styles.loginPromptBackdrop}
            role="presentation"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) setShowLoginPrompt(false);
            }}
          >
            <section
              className={styles.loginPrompt}
              role="dialog"
              aria-modal="true"
              aria-labelledby="save-result-title"
              aria-describedby="save-result-description"
            >
              <button
                type="button"
                className={styles.loginPromptClose}
                onClick={() => setShowLoginPrompt(false)}
                aria-label="ปิดหน้าต่าง"
              >
                ×
              </button>
              <span className={styles.loginPromptIcon} aria-hidden="true">✓</span>
              <span className={styles.loginPromptEyebrow}>เก็บความก้าวหน้าของคุณ</span>
              <h2 id="save-result-title">เข้าสู่ระบบเพื่อบันทึกผลสอบ</h2>
              <p id="save-result-description">
                ผลสอบครั้งนี้พักไว้ในอุปกรณ์แล้ว เมื่อเข้าสู่ระบบ ระบบจะนำคะแนนเข้าสู่ Dashboard ให้อัตโนมัติ
              </p>
              <div className={styles.loginPromptScore}>
                <span>คะแนนครั้งนี้</span>
                <strong>{result.score} / {result.total}</strong>
              </div>
              <div className={styles.loginPromptActions}>
                <Link
                  href="/register"
                  className={styles.loginPromptPrimary}
                  onClick={() => trackAnalyticsEvent('exam_save_prompt_register_click', { exam_set_id: examSetId })}
                >
                  สมัครฟรีและบันทึกผล
                </Link>
                <button type="button" onClick={() => setShowLoginPrompt(false)}>ไว้ทีหลัง</button>
              </div>
              <small>ไม่บังคับสมัครสมาชิก คุณยังดูเฉลยและใช้งานต่อได้ตามปกติ</small>
            </section>
          </div>
        ) : null}
      </div>
    );
  }

  if (awaitingStart && !sessionReady) {
    const categories = Array.from(new Set(questions.map((question) => question.category))).slice(0, 6);
    return (
      <div className={styles.examPage} style={themeStyle}>
        <ExamHeader secondsLeft={durationSeconds} exitHref={subjectHref} />
        <main className={styles.startPage}>
          <section className={styles.startCard}>
            <span className={styles.freeBadge}>จับเวลาจริง · พร้อมเฉลย</span>
            <h1>{examSet.title}</h1>
            {examSet.description ? <p>{examSet.description}</p> : null}
            <div className={styles.startStats}>
              <div><strong>{questions.length}</strong><span>ข้อ</span></div>
              <div><strong>{Math.round(durationSeconds / 60)}</strong><span>นาที</span></div>
              <div><strong>4</strong><span>ตัวเลือก</span></div>
            </div>
            {categories.length ? <p className={styles.startTopics}>หัวข้อ: {categories.join(' · ')}{questions.length > categories.length ? ' ฯลฯ' : ''}</p> : null}
            <ul className={styles.startRules}>
              <li>เวลาเริ่มนับเมื่อกดปุ่มด้านล่าง</li>
              <li>ปักหมุดข้อที่ไม่แน่ใจ แล้วกลับมาตอบทีหลังได้</li>
              <li>ออกกลางคันได้ ระบบจำคำตอบไว้ให้ทำต่อ</li>
            </ul>
            <button type="button" className={styles.primaryButton} onClick={startExam}>
              เริ่มทำข้อสอบ <span aria-hidden="true">→</span>
            </button>
          </section>
        </main>
      </div>
    );
  }

  const currentQuestion = questions[currentIndex];
  const answeredCount = Object.keys(answers).length;
  const progress = Math.round((answeredCount / questions.length) * 100);
  const isFlagged = flaggedIds.has(currentQuestion.id);

  return (
    <div className={styles.examPage} style={themeStyle}>
      <ExamHeader secondsLeft={sessionReady ? secondsLeft : durationSeconds} exitHref={subjectHref} />

      <main className={styles.examMain}>
        <section className={styles.questionPanel}>
          <div className={styles.examSummary}>
            <span className={styles.documentBadge}><DocumentIcon /></span>
            <div className={styles.summaryCopy}>
              <span className={styles.freeBadge}>จับเวลาจริง · พร้อมเฉลย</span>
              <h1>{examSet.title}</h1>
              <p>ข้อ {currentIndex + 1} / {questions.length}</p>
              <div className={styles.progressRow}>
                <span className={styles.progressTrack}><i style={{ width: `${progress}%` }} /></span>
                <strong>{progress}%</strong>
              </div>
            </div>
            <button
              type="button"
              className={`${styles.flagTopButton} ${isFlagged ? styles.flagged : ''}`}
              onClick={() => toggleFlag(currentQuestion.id)}
            >
              <FlagIcon />
              {isFlagged ? 'ยกเลิกปักหมุด' : 'ปักหมุดข้อนี้'}
            </button>
          </div>

          {isMiniMock02 ? (
            <aside className={styles.sampleDisclosureBanner} role="note" aria-label="แจ้งความสัมพันธ์ของชุดข้อสอบ">
              <span className={styles.sampleDisclosureBadge}>ตัวอย่างข้อสอบ</span>
              <p>Mini Mock ชุดนี้เป็นตัวอย่าง 30 ข้อจาก Mock Test ชุด 4</p>
            </aside>
          ) : null}

          <article className={styles.questionCard} key={currentQuestion.id}>
            <div className={styles.questionMeta}>
              <strong>ข้อ {currentIndex + 1}</strong>
            </div>
            <h2><MathText text={currentQuestion.prompt} /></h2>
            {currentQuestion.media?.src ? (
              <figure className={styles.questionMedia}>
                <img src={currentQuestion.media.src} alt={currentQuestion.media.alt || `ภาพประกอบข้อ ${currentIndex + 1}`} />
              </figure>
            ) : null}

            <div
              className={`${styles.choiceList} ${currentQuestion.media?.choiceImages?.length ? styles.visualChoiceList : ''}`}
              role="radiogroup"
              aria-label={`ตัวเลือกข้อ ${currentIndex + 1}`}
            >
              {currentQuestion.choices.map((choice, choiceIndex) => {
                const selected = answers[currentQuestion.id] === choiceIndex;
                const choiceImage = currentQuestion.media?.choiceImages?.[choiceIndex];
                return (
                  <button
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    className={`${styles.choiceButton} ${selected ? styles.selectedChoice : ''}`}
                    key={`${currentQuestion.id}-${choiceIndex}`}
                    onClick={() => selectAnswer(choiceIndex)}
                  >
                    <span className={styles.radioMark}><i /></span>
                    <span className={styles.choiceKey}>{CHOICE_KEYS[choiceIndex] ?? choiceIndex + 1}</span>
                    <span className={styles.choiceContent}>
                      {choiceImage ? <img src={choiceImage.src} alt={choiceImage.alt} /> : null}
                      <span><MathText text={choice} /></span>
                    </span>
                  </button>
                );
              })}
            </div>
          </article>

          <div className={styles.questionActions}>
            <button
              type="button"
              className={styles.secondaryButton}
              disabled={currentIndex === 0}
              onClick={() => setCurrentIndex((index) => Math.max(0, index - 1))}
            >
              <span aria-hidden="true">←</span> ข้อก่อนหน้า
            </button>
            {currentIndex === questions.length - 1 ? (
              <button type="button" className={styles.primaryButton} onClick={submitExam}>
                ส่งข้อสอบ <span aria-hidden="true">✓</span>
              </button>
            ) : (
              <button
                type="button"
                className={styles.primaryButton}
                onClick={() => setCurrentIndex((index) => Math.min(questions.length - 1, index + 1))}
              >
                {answers[currentQuestion.id] === undefined ? 'ข้ามไปข้อถัดไป' : 'บันทึกและไปข้อถัดไป'}
                <span aria-hidden="true">→</span>
              </button>
            )}
          </div>
        </section>

        <aside className={styles.navigatorPanel}>
          <div className={styles.navigatorHead}>
            <div><span>กระดาษคำตอบ</span><h2>ข้อสอบ {questions.length} ข้อ</h2></div>
            <span className={styles.answeredPill}>{answeredCount}/{questions.length}</span>
          </div>
          <div className={styles.questionGrid}>
            {questions.map((question, index) => {
              const answered = answers[question.id] !== undefined;
              const flagged = flaggedIds.has(question.id);
              return (
                <button
                  type="button"
                  key={question.id}
                  aria-label={`ไปข้อ ${index + 1}`}
                  className={`${styles.numberButton} ${answered ? styles.answeredNumber : ''} ${flagged ? styles.flaggedNumber : ''} ${index === currentIndex ? styles.currentNumber : ''}`}
                  onClick={() => setCurrentIndex(index)}
                >
                  {index + 1}
                </button>
              );
            })}
          </div>
          <div className={styles.legend}>
            <div><span className={styles.answeredDot} />ตอบแล้ว <strong>{answeredCount} ข้อ</strong></div>
            <div><span className={styles.flaggedDot} />ปักหมุด <strong>{flaggedIds.size} ข้อ</strong></div>
            <div><span className={styles.emptyDot} />ยังไม่ได้ตอบ <strong>{questions.length - answeredCount} ข้อ</strong></div>
          </div>
          <button type="button" className={styles.flagAsideButton} onClick={() => toggleFlag(currentQuestion.id)}>
            <FlagIcon /> {isFlagged ? 'ยกเลิกปักหมุดข้อนี้' : 'ปักหมุดข้อนี้'}
          </button>
          <button type="button" className={styles.submitAsideButton} onClick={submitExam}>ส่งข้อสอบ</button>
          <p className={styles.keyHint}><kbd>1</kbd>–<kbd>4</kbd> เลือกคำตอบ · <kbd>←</kbd> <kbd>→</kbd> เปลี่ยนข้อ</p>
        </aside>
      </main>

      <div className={styles.autoSaveNote}>
        <span>i</span> ระบบบันทึกคำตอบและเวลาที่เหลือไว้ในอุปกรณ์นี้โดยอัตโนมัติ
      </div>

      {showSubmitConfirm ? (
        <div
          className={styles.submitConfirmBackdrop}
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setShowSubmitConfirm(false);
          }}
        >
          <section
            className={styles.submitConfirm}
            role="dialog"
            aria-modal="true"
            aria-labelledby="submit-confirm-title"
            aria-describedby="submit-confirm-description"
          >
            <button
              type="button"
              className={styles.submitConfirmClose}
              onClick={() => setShowSubmitConfirm(false)}
              aria-label="ปิดหน้าต่าง"
            >
              ×
            </button>
            <span className={styles.submitConfirmIcon} aria-hidden="true">!</span>
            <span className={styles.submitConfirmEyebrow}>ตรวจคำตอบก่อนส่ง</span>
            <h2 id="submit-confirm-title">ยังไม่ได้ตอบ {questions.length - answeredCount} ข้อ</h2>
            <p id="submit-confirm-description">
              ข้อที่เว้นว่างจะนับเป็นคำตอบผิด คุณสามารถกลับไปทำต่อ หรือส่งข้อสอบตอนนี้ได้
            </p>
            <div className={styles.submitConfirmSummary}>
              <div><span>ตอบแล้ว</span><strong>{answeredCount}</strong></div>
              <div><span>ยังไม่ตอบ</span><strong>{questions.length - answeredCount}</strong></div>
              <div><span>ปักหมุด</span><strong>{flaggedIds.size}</strong></div>
            </div>
            <div className={styles.submitConfirmActions}>
              <button type="button" onClick={() => setShowSubmitConfirm(false)}>กลับไปทำต่อ</button>
              <button type="button" onClick={confirmSubmitExam}>ยืนยันส่งข้อสอบ</button>
            </div>
          </section>
        </div>
      ) : null}
    </div>
  );
}

function ExamHeader({ secondsLeft, completedSeconds, exitHref }: { secondsLeft?: number; completedSeconds?: number; exitHref: string }) {
  const isCompleted = completedSeconds !== undefined;
  const displayedSeconds = isCompleted ? completedSeconds : secondsLeft ?? 0;
  return (
    <header className={styles.examHeaderOuter}>
      <div className={styles.examHeaderInner}>
        <Link href="/" className={styles.wordmark} aria-label="SlothMove หน้าแรก">
          SLOTH<span>MOVE</span>
        </Link>
        <div className={`${styles.timer} ${!isCompleted && displayedSeconds <= 300 ? styles.timerWarning : ''}`}>
          <ClockIcon />
          <span>{isCompleted ? 'เวลาที่ใช้' : 'เวลาคงเหลือ'}</span>
          <strong>{formatTime(displayedSeconds)}</strong>
        </div>
        <Link href={exitHref} className={styles.exitButton}>
          <ExitIcon /> ออกจากข้อสอบ
        </Link>
      </div>
    </header>
  );
}
