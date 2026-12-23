import fs from 'node:fs';
import path from 'node:path';
import type { CourseExamSet, ExamBundle } from './exam-data';

// `next dev` only: read content/exams/*.json for sets that are not in Supabase yet, so new sets can be
// tried before they are imported. Always empty in production builds.
type LocalSet = {
  examSet: { id: string; title: string; description: string; durationMinutes: number; totalQuestions: number };
  questions: { position: number; category: string; prompt: string; choices: string[]; correctChoiceIndex: number; explanation: string; tip: string }[];
};

const DIR = path.join(process.cwd(), 'content/exams');

function read(id: string): LocalSet | null {
  if (process.env.NODE_ENV !== 'development' || !/^[a-z]+-[a-z_]+-[a-z]+-\d{2}$/.test(id)) return null;
  const file = path.join(DIR, `${id}.json`);
  return fs.existsSync(file) ? (JSON.parse(fs.readFileSync(file, 'utf8')) as LocalSet) : null;
}

export function localCourseSets(courseId: string): CourseExamSet[] {
  if (process.env.NODE_ENV !== 'development') return [];
  return fs.readdirSync(DIR).filter((name) => name.startsWith(`${courseId}-`)).flatMap((name) => {
    const set = read(name.replace(/\.json$/, ''))?.examSet;
    return set ? [{ id: set.id, subject_id: set.id.split('-')[1], title: set.title, duration_minutes: set.durationMinutes, total_questions: set.totalQuestions }] : [];
  });
}

export function localExamBundle(id: string): ExamBundle | null {
  const local = read(id);
  if (!local) return null;
  const { examSet, questions } = local;
  return {
    examSet: { id, title: examSet.title, description: examSet.description, duration_minutes: examSet.durationMinutes, total_questions: examSet.totalQuestions },
    questions: questions.map((q) => ({
      id: `${id}-q${String(q.position).padStart(2, '0')}`, position: q.position, subjectId: id.split('-')[1], category: q.category,
      prompt: q.prompt, choices: q.choices, media: null, correctChoiceIndex: q.correctChoiceIndex, explanation: q.explanation, tip: q.tip
    }))
  };
}
