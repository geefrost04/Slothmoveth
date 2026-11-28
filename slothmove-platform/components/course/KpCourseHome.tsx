import type { CourseConfig } from '@/lib/course-types';
import { getPublishedExamCatalog, type CatalogExamSet } from '@/lib/exam-data';
import { KP_LESSONS } from '@/components/study-sheets/kpLessonData';
import { KpCourseHomeClient, type KpSet, type KpSubjectCard } from './KpCourseHomeClient';

async function safeCatalog(courseId: string, subjectId: string): Promise<CatalogExamSet[]> {
  try {
    return await getPublishedExamCatalog(courseId, subjectId);
  } catch {
    return [];
  }
}

// Landing for the ก.พ. ภาค ก course: exam format, Mini Mock, and the 3 subjects with notes and sets.
export async function KpCourseHome({ course }: { course: CourseConfig }) {
  const [miniCatalog, ...catalogs] = await Promise.all([
    safeCatalog(course.id, 'mini_mock'),
    ...course.subjects.map((subject) => safeCatalog(course.id, subject.id))
  ]);
  const toSet = (examSet: CatalogExamSet, href: string): KpSet => ({
    id: examSet.id,
    title: examSet.title,
    href,
    questions: examSet.total_questions,
    minutes: examSet.duration_minutes ?? Math.ceil(examSet.total_questions * 1.2)
  });
  const byId = (a: CatalogExamSet, b: CatalogExamSet) => a.id.localeCompare(b.id);
  const lessons = (id: string) => KP_LESSONS[id] ?? [];

  const miniMocks = [...miniCatalog].sort(byId).map((examSet) => toSet(examSet, `/courses/${course.id}/mini-mock/${examSet.id}`));
  const subjects: KpSubjectCard[] = course.subjects.map((subject, index) => ({
    id: subject.id,
    title: subject.title,
    desc: subject.desc,
    href: `/courses/${course.id}/${subject.id}`,
    notesHref: lessons(subject.id)[0] ? `/courses/${course.id}/${subject.id}/summary/${lessons(subject.id)[0].slug}` : null,
    lessonCount: lessons(subject.id).filter((lesson) => lesson.sectionType === 'chapter').length,
    sets: [...catalogs[index]].sort(byId).map((examSet) => toSet(examSet, `/courses/${course.id}/${subject.id}/exams/${examSet.id}`))
  }));
  return <KpCourseHomeClient miniMocks={miniMocks} subjects={subjects} />;
}
