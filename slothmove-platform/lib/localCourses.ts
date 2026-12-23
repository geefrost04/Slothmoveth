// Courses whose notes and exam files live in this repo (content/study-sheets/<course>-<topic>-summary.json,
// content/exams/<course>-<topic>-set-NN.json) and share the police page template in their own colour.
export type LocalCourseMeta = {
  id: string;
  short: string; // e.g. 'สทนช.' (breadcrumbs, chips)
  readerLabel: string; // breadcrumb label in the notes reader
  accent: string;
  accentDark: string;
  accentLight: string;
  soft: string;
  line: string;
  ink: string;
  accentRgb: string; // "r, g, b" of accent, for translucent fills
  // Optional light fill (kp yellow): filled cards/chips use fill + onFill text instead of accent + white.
  fill?: string;
  onFill?: string;
  onFillMuted?: string;
};

export const LOCAL_COURSES: Record<string, LocalCourseMeta> = {
  onwr: {
    id: 'onwr',
    short: 'สทนช.',
    readerLabel: 'สทนช. นักวิเคราะห์นโยบายฯ',
    accent: '#0b5f86',
    accentDark: '#07425e',
    accentLight: '#2a9bc9',
    soft: '#e3f3fa',
    line: '#cfe5ef',
    ink: '#0f2733',
    accentRgb: '11, 95, 134'
  },
  nesdc: {
    id: 'nesdc',
    short: 'สศช.',
    readerLabel: 'สศช. งานวิเคราะห์นโยบายและแผน',
    accent: '#5b3fa6',
    accentDark: '#3f2a7a',
    accentLight: '#8b6fd6',
    soft: '#f1ecfb',
    line: '#dcd0f3',
    ink: '#221a33',
    accentRgb: '91, 63, 166'
  },
  pat: {
    id: 'pat',
    short: 'กทท.',
    readerLabel: 'กทท. นักวิชาการ 6',
    accent: '#163e7a',
    accentDark: '#0e2a55',
    accentLight: '#3d6fc4',
    soft: '#e8eef8',
    line: '#d2dcec',
    ink: '#15202f',
    accentRgb: '22, 62, 122'
  },
  kp: {
    id: 'kp',
    short: 'ก.พ.',
    readerLabel: 'ก.พ. ภาค ก',
    accent: '#1c1917',
    accentDark: '#000000',
    accentLight: '#ffc72c',
    soft: '#fff6d1',
    line: '#f2e2a4',
    ink: '#1c1917',
    accentRgb: '245, 184, 0',
    fill: '#f5b800',
    onFill: '#1c1917',
    onFillMuted: '#4a3b00'
  },
  cdd: {
    id: 'cdd',
    short: 'พัฒนากร',
    readerLabel: 'พัฒนากร กรมการพัฒนาชุมชน',
    accent: '#17653a',
    accentDark: '#0e4627',
    accentLight: '#2f8f57',
    soft: '#e2f3e7',
    line: '#cbe5d3',
    ink: '#14281c',
    accentRgb: '23, 101, 58'
  }
};

export function localCourse(courseId?: string | null): LocalCourseMeta | null {
  return (courseId && LOCAL_COURSES[courseId]) || null;
}
