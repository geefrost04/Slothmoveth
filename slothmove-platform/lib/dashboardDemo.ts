// Sample member for previewing /dashboard locally (/dashboard?demo=1, development only).
// Question ids are real, so the wrong-answer list shows real questions.
import type { Attempt, OpenSession } from './my-attempts';

const HOUR = 3600 * 1000;
const attempt = (id: number, hoursAgo: number, setId: string, score: number, total: number): Attempt => ({
  id: `demo-${id}`, quiz_id: setId, score, total_questions: total,
  created_at: new Date(Date.now() - hoursAgo * HOUR).toISOString(),
  answers: Array.from({ length: total }, (_, i) => ({
    question_id: `${setId}-q${String(i + 1).padStart(2, '0')}`,
    selected_choice_index: i === 1 ? null : 0,
    correct_choice_index: 1,
    is_correct: i >= total - score
  }))
});

export const demoAttempts = () => [
  attempt(1, 2, 'cdd-concept-set-01', 16, 20),
  attempt(2, 27, 'cdd-constitution-set-01', 9, 15),
  attempt(3, 50, 'kp-english-set-01', 18, 25),
  attempt(4, 74, 'onwr-wateract-set-01', 12, 24),
  attempt(5, 98, 'nesdc-org-set-01', 14, 21),
  attempt(6, 122, 'kp-mini_mock-set-01', 27, 40),
  attempt(7, 170, 'police-saraban-set-01', 16, 20)
];
export const demoSessions = (): OpenSession[] => [{ setId: 'cdd-strategy-set-01', answered: 7, startedAt: Date.now() - 4 * 60_000 }];
export const demoProductIds = (all: { slug: string; productId: string }[]) => all.filter((item) => ['cdd-pattanakorn', 'kp-vocab'].includes(item.slug)).map((item) => item.productId);
