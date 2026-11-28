import type { SarabanLesson as NoteLesson } from './sarabanLessonData';
import { LESSONS as ANALYTICAL } from './kp/analytical';
import { LESSONS as ENGLISH } from './kp/english';
import { LESSONS as CIVIL } from './kp/civil';
import { thaiWrapDeep } from '@/lib/thaiText';

// ก.พ. ภาค ก (course id kp): one lesson file per subject in kp/<topic>.ts. kpTopics.json holds the sheet titles.
const SOURCES: Record<string, NoteLesson[]> = { analytical: ANALYTICAL, english: ENGLISH, civil: CIVIL };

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
