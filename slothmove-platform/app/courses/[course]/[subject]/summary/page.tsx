import type { Metadata } from 'next';
import { notFound, redirect } from 'next/navigation';
import { absoluteUrl } from '@/lib/seo';
import { getCourse, getSubject } from '@/courses/registry';
import { CourseLayout } from '@/components/course/CourseLayout';
import { getPublishedStudySheet } from '@/lib/study-sheets';
import type { StudySheetBundle } from '@/lib/study-sheet-types';

// This index only forwards to the first chapter. Because a parent loading.tsx streams the page, the redirect
// arrives as a 200 with a meta refresh, so the page also says where the real content is (canonical) and asks
// search engines not to index this hop.
export async function generateMetadata({ params }: { params: Promise<{ course: string; subject: string }> }): Promise<Metadata> {
  const { course: courseId, subject: subjectId } = await params;
  const subject = getSubject(courseId, subjectId);
  const first = (await loadBundle(courseId, subjectId))?.sections[0];
  return {
    title: subject ? `โน้ตสรุป ${subject.subject.title}` : 'โน้ตสรุป',
    robots: { index: false, follow: true },
    alternates: first ? { canonical: absoluteUrl(`/courses/${courseId}/${subjectId}/summary/${first.slug}`) } : undefined
  };
}

export default async function StudySheetIndex({ params }: { params: Promise<{ course: string; subject: string }> }) {
  const { course: courseId, subject: subjectId } = await params;
  const course = getCourse(courseId);
  const subject = getSubject(courseId, subjectId);
  if (!course || !subject) notFound();

  const bundle = await loadBundle(courseId, subjectId);
  const firstSection = bundle?.sections[0];
  if (!firstSection) {
    return <CourseLayout course={course}><div className="study-sheet-empty"><h1>ยังไม่มีชีทสรุปที่เผยแพร่</h1><p>กรุณากลับมาตรวจสอบอีกครั้งภายหลัง</p></div></CourseLayout>;
  }
  redirect(`/courses/${courseId}/${subjectId}/summary/${firstSection.slug}`);
}

async function loadBundle(courseId: string, subjectId: string): Promise<StudySheetBundle | null> {
  let bundle: StudySheetBundle | null = null;
  const normalizedSubjectId = subjectId === 'sarabum' ? 'saraban' : subjectId;

  if (courseId === 'police_admin' && normalizedSubjectId === 'math') {
    const localData = require('@/content/study-sheets/police-general-ability-summary.json');
    bundle = {
      sheet: localData.sheet,
      sections: localData.sections,
      assets: localData.assets
    } as StudySheetBundle;
  } else if (courseId === 'police_admin' && normalizedSubjectId === 'computer') {
    const localData = require('@/content/study-sheets/police-computer-summary.json');
    bundle = {
      sheet: localData.sheet,
      sections: localData.sections,
      assets: localData.assets
    } as StudySheetBundle;
  } else if (courseId === 'police_admin' && normalizedSubjectId === 'saraban') {
    const localData = require('@/content/study-sheets/police-saraban-summary.json');
    bundle = {
      sheet: localData.sheet,
      sections: localData.sections,
      assets: localData.assets
    } as StudySheetBundle;
  } else if (courseId === 'police_admin' && (normalizedSubjectId === 'law' || normalizedSubjectId === 'police_law')) {
    const localData = require('@/content/study-sheets/police-law-summary.json');
    bundle = {
      sheet: localData.sheet,
      sections: localData.sections,
      assets: localData.assets
    } as StudySheetBundle;
  } else if (courseId === 'police_admin' && (normalizedSubjectId === 'thai' || normalizedSubjectId === 'english')) {
    const localData = require(`@/content/study-sheets/police-${normalizedSubjectId}-summary.json`);
    bundle = { sheet: localData.sheet, sections: localData.sections, assets: localData.assets } as StudySheetBundle;
  } else if (courseId === 'onwr' || courseId === 'nesdc' || courseId === 'pat' || courseId === 'kp') {
    // Local-content courses: content/study-sheets/<course>-<subject>-summary.json
    try {
      const localData = require(`@/content/study-sheets/${courseId}-${normalizedSubjectId}-summary.json`);
      bundle = { sheet: localData.sheet, sections: localData.sections, assets: localData.assets } as StudySheetBundle;
    } catch {
      bundle = null;
    }
  } else {
    bundle = await getPublishedStudySheet(courseId, normalizedSubjectId);
  }

  return bundle;
}
