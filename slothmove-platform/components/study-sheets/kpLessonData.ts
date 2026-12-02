import type { SarabanLesson as NoteLesson } from './sarabanLessonData';
import { LESSONS as ANALYTICAL_A } from './kpGuide/analyticalA';
import { LESSONS as ANALYTICAL_B } from './kpGuide/analyticalB';
import { GRAMMAR_PAGES } from './kpGuide/englishGrammar';
import { INTRO_PAGE, CONVERSATION_PAGES, VOCAB_NOTE_PAGE, READING_PAGES, REVIEW_PAGE } from './kpGuide/englishParts';
import { LESSONS as CIVIL } from './kpGuide/civil';
import { GG_LESSONS } from './kpGuide/civilGG';
import { thaiWrapDeep } from '@/lib/thaiText';

// ก.พ. ภาค ก (course id kp). English uses the short web notes (englishParts + grammar); the long englishA/B/C stay on disk as PDF source.
// Beginner-layout lessons in kpGuide/*.ts (the older notes stay in kp/<topic>.ts). kpTopics.json holds the sheet titles.
const SOURCES: Record<string, NoteLesson[]> = { analytical: [...ANALYTICAL_A, ...ANALYTICAL_B], english: [INTRO_PAGE, ...CONVERSATION_PAGES, VOCAB_NOTE_PAGE, ...GRAMMAR_PAGES, ...READING_PAGES, REVIEW_PAGE], civil: [...CIVIL.slice(0, 2), ...GG_LESSONS, ...CIVIL.slice(2)] };

// Chapters are renumbered lesson-01, lesson-02 …; a quick review becomes "review".
function buildTopic(lessons: NoteLesson[]): NoteLesson[] {
  let chapter = 0;
  return lessons.map((lesson, index) => {
    if (lesson.sectionType === 'quick_review') return { ...lesson, slug: 'review', chapterNo: index + 1 };
    chapter += 1;
    return {
      ...lesson,
      slug: `lesson-${String(chapter).padStart(2, '0')}`,
      chapterNo: chapter,
      kicker: lesson.kicker?.replace(/^บทที่ \d+/, `บทที่ ${chapter}`) ?? lesson.kicker
    };
  });
}

export const KP_LESSONS_RAW: Record<string, NoteLesson[]> = Object.fromEntries(
  Object.entries(SOURCES).map(([topic, lessons]) => [topic, buildTopic(lessons)])
);

export const KP_LESSONS: Record<string, NoteLesson[]> = Object.fromEntries(
  Object.entries(KP_LESSONS_RAW).map(([topic, lessons]) => [topic, thaiWrapDeep(lessons)])
);
