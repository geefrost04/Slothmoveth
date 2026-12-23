import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getCourse, isCourseOpen } from '@/courses/registry';
import { CourseLayout } from '@/components/course/CourseLayout';
import { ExamPicker, type PickerGroup, type PickerSet } from '@/components/exam-picker/ExamPicker';
import { getPublishedCourseSets, type CourseExamSet } from '@/lib/exam-data';
import { examPickerHref, getExamField } from '@/lib/exam-fields';
import { buildMetadata } from '@/lib/seo';

// One page per exam field listing every published set, so choosing a set is the same everywhere.
export const dynamic = 'force-dynamic';

const setNumber = (id: string) => Number(id.split('-').at(-1));

// พัฒนากร has one set per topic, so the topics are the choices and they sit under four headings.
const CDD_GROUPS = [
  { id: 'work', title: 'งานพัฒนาชุมชน', ids: ['concept', 'dept'] },
  { id: 'law', title: 'กฎหมายและระเบียบราชการ', ids: ['constitution', 'stateadmin', 'info', 'civil', 'pdpa', 'procact', 'procreg', 'goodgov', 'secrecy', 'saraban'] },
  { id: 'ethics', title: 'จริยธรรม', ids: ['ethics', 'cddethics'] },
  { id: 'policy', title: 'แผน นโยบาย และเหตุการณ์ปัจจุบัน', ids: ['strategy', 'current'] }
];
function cddGroups(subjects: { id: string; title: string }[], sets: (id: string, title: string) => PickerSet[]): PickerGroup[] {
  const title = (id: string) => subjects.find((subject) => subject.id === id)?.title ?? id;
  return CDD_GROUPS
    .map((group) => ({ id: group.id, title: group.title, wide: true, sets: group.ids.flatMap((id) => sets(id, title(id))) }))
    .filter((group) => group.sets.length);
}

function groupSets(courseId: string, subjects: { id: string; title: string }[], catalog: CourseExamSet[]): PickerGroup[] {
  const of = (subjectId: string, base: string, label: (set: CourseExamSet) => string): PickerSet[] =>
    catalog
      .filter((set) => set.subject_id === subjectId)
      .sort((a, b) => a.id.localeCompare(b.id))
      .map((set) => ({
        id: set.id,
        label: label(set),
        href: `${base}/${set.id}`,
        questions: set.total_questions,
        minutes: set.duration_minutes ?? Math.ceil(set.total_questions * 1.2)
      }));
  if (courseId === 'cdd') return cddGroups(subjects, (id, title) => of(id, `/courses/cdd/${id}/exams`, () => title));
  const numbered = (set: CourseExamSet) => `ชุดที่ ${setNumber(set.id)}`;
  return [
    { id: 'mini_mock', title: 'ข้อสอบรวมทุกวิชา', note: 'คละทุกวิชาและจับเวลา เหมาะกับการลองก่อนว่าอ่อนตรงไหน', sets: of('mini_mock', `/courses/${courseId}/mini-mock`, numbered) },
    ...subjects.map((subject) => ({ id: subject.id, title: subject.title, sets: of(subject.id, `/courses/${courseId}/${subject.id}/exams`, numbered) })),
    { id: 'mini_drill', title: 'ทวนสั้น ชุดละ 10 ข้อ', wide: true, sets: of('mini_drill', `/courses/${courseId}/mini-drill`, (set) => set.title.replace(/^Mini Drill\s*/, '')) }
  ].filter((group) => group.sets.length);
}

export default async function CourseExamsPage({ params }: { params: Promise<{ course: string }> }) {
  const { course: courseId } = await params;
  const course = getCourse(courseId);
  const field = getExamField(courseId);
  if (!course || !field || !isCourseOpen(courseId)) notFound();
  const catalog = await getPublishedCourseSets(courseId).catch(() => []);
  return (
    <CourseLayout course={course}>
      <ExamPicker field={field} groups={groupSets(courseId, course.subjects, catalog)} />
    </CourseLayout>
  );
}

export async function generateMetadata({ params }: { params: Promise<{ course: string }> }): Promise<Metadata> {
  const { course: courseId } = await params;
  const field = getExamField(courseId);
  return buildMetadata({
    title: field ? `ข้อสอบ ${field.name} เลือกชุดได้ ทำฟรี พร้อมเฉลย` : 'ข้อสอบ',
    description: field ? `รวมข้อสอบ ${field.name} ${field.sets} ชุด ${field.note} จับเวลา พร้อมเฉลยทุกข้อ ทำฟรี` : 'เลือกชุดข้อสอบ',
    path: examPickerHref(courseId),
    noIndex: !field
  });
}
