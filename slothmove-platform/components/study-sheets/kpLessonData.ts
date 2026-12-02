import type { SarabanLesson as NoteLesson } from './sarabanLessonData';
import { PAGES as ANALYTICAL_SHORT } from './kpGuide/analyticalShort';
import { GRAMMAR_PAGES } from './kpGuide/englishGrammar';
import { PAGES as CIVIL_SHORT } from './kpGuide/civilShort';
import { INTRO_PAGE, CONVERSATION_PAGES, VOCAB_NOTE_PAGE, READING_PAGES, REVIEW_PAGE } from './kpGuide/englishParts';
import { thaiWrapDeep } from '@/lib/thaiText';

// ก.พ. ภาค ก (course id kp). All three subjects use the short web notes (*Short.ts, englishParts, englishGrammar);
// the long analyticalA/B, civil, civilGG and englishA/B/C stay on disk as PDF source.
// Beginner-layout lessons in kpGuide/*.ts (the older notes stay in kp/<topic>.ts). kpTopics.json holds the sheet titles.
const SOURCES: Record<string, NoteLesson[]> = { analytical: ANALYTICAL_SHORT, english: [INTRO_PAGE, ...CONVERSATION_PAGES, VOCAB_NOTE_PAGE, ...GRAMMAR_PAGES, ...READING_PAGES, REVIEW_PAGE], civil: CIVIL_SHORT };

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
