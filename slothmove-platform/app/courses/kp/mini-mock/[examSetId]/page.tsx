import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ExamRunner } from '@/components/exams/ExamRunner';
import { getExamAccessSummary, getPublishedExamBundle, getPublishedExamCatalog } from '@/lib/exam-data';
import { buildMetadata } from '@/lib/seo';

// ก.พ. Mini Mock: 40 mixed questions (20 คิดวิเคราะห์ · 10 อังกฤษ · 10 ข้าราชการที่ดี).
export const dynamic = 'force-dynamic';

const ID_PATTERN = /^kp-mini_mock-set-\d{2}$/;

export async function generateMetadata({ params }: { params: Promise<{ examSetId: string }> }): Promise<Metadata> {
  const { examSetId } = await params;
  const access = ID_PATTERN.test(examSetId) ? await getExamAccessSummary(examSetId).catch(() => null) : null;
  return buildMetadata({
    title: `${access?.title ?? 'Mini Mock'} - สอบ ก.พ. ภาค ก`,
    description: 'Mini Mock ก.พ. ภาค ก 40 ข้อ คละครบ 3 วิชา จับเวลา พร้อมเฉลยละเอียด',
    path: `/courses/kp/mini-mock/${examSetId}`,
    noIndex: true
  });
}

export default async function KpMiniMockPage({ params }: { params: Promise<{ examSetId: string }> }) {
  const { examSetId } = await params;
  if (!ID_PATTERN.test(examSetId)) notFound();

  const access = await getExamAccessSummary(examSetId);
  if (!access?.canAccess) notFound();
  const initialData = await getPublishedExamBundle(examSetId);
  if (!initialData) notFound();

  const catalog = await getPublishedExamCatalog('kp', 'mini_mock').catch(() => []);
  const sets = [...catalog].sort((a, b) => a.id.localeCompare(b.id));
  const index = sets.findIndex((examSet) => examSet.id === examSetId);
  const next = sets.length > 1 ? sets[(index + 1) % sets.length] : undefined;

  return (
    <ExamRunner
      examSetId={examSetId}
      initialData={initialData}
      course={{ id: 'kp', subjectId: 'mini_mock', subjectTitle: 'Mini Mock' }}
      freeCompletionOffer={{
        catalogHref: '/courses/kp/exams',
        catalogLabel: 'กลับไปเลือกชุด',
        nextSet: next && next.id !== examSetId ? {
          href: `/courses/kp/mini-mock/${next.id}`,
          title: next.title,
          totalQuestions: next.total_questions,
          durationMinutes: next.duration_minutes
        } : undefined
      }}
    />
  );
}
