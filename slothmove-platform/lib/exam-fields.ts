// The open exam fields, as shown on the home page, /courses and each field's "เลือกชุดข้อสอบ" page.
// `sets` = published exam sets for the course (subject sets + mini mocks and drills). Update when sets are added.
// `sheet` = we sell a sheet made for this field; without it the "อ่านชีท" button is hidden.
// `prakat` = our announcement page; the picker links there instead of to free notes (the field has none).
export type ExamField = { id: string; name: string; note: string; sets: number; logo: string; thin?: boolean; color: string; tint: string; sheet?: boolean; prakat?: string };

export const EXAM_FIELDS: ExamField[] = [
  { id: 'cdd', name: 'พัฒนากร', note: 'กรมการพัฒนาชุมชน', sets: 16, logo: '/home/seal-cdd.webp', color: '#17653a', tint: '#dcf1e2', sheet: true, prakat: '/prakat-sob/cdd-pattanakorn-2570' },
  { id: 'kp', name: 'ก.พ. ภาค ก', note: 'คิดวิเคราะห์ อังกฤษ ข้าราชการที่ดี', sets: 15, logo: '/home/seal-ocsc.webp', thin: true, color: '#8a5a00', tint: '#fdf0c8', sheet: true },
  { id: 'onwr', name: 'สทนช.', note: 'นักวิเคราะห์นโยบายและแผน', sets: 39, logo: '/home/seal-onwr.webp', color: '#0a6288', tint: '#d9eef8', sheet: true },
  { id: 'nesdc', name: 'สศช.', note: 'งานวิเคราะห์นโยบายและแผน', sets: 34, logo: '/home/seal-nesdc.webp', thin: true, color: '#a34a12', tint: '#fde6d3' },
  { id: 'pat', name: 'กทท.', note: 'นักวิชาการ 6 การท่าเรือฯ', sets: 16, logo: '/home/seal-pat.webp', color: '#24387f', tint: '#e1e6f8' }
];

export const getExamField = (id: string) => EXAM_FIELDS.find((field) => field.id === id) ?? null;
export const examPickerHref = (id: string) => `/courses/${id}/exams`;
export const examShopHref = (id: string) => `/shop?exam=${id}`;
