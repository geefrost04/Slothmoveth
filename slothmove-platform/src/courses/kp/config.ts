/**
 * ก.พ. ภาค ก (สอบวัดความรู้ความสามารถทั่วไป ระดับปริญญาตรี) โดยสำนักงาน ก.พ.
 * 3 วิชา: ความสามารถในการคิดวิเคราะห์ 100 · ภาษาอังกฤษ 50 · ความรู้และลักษณะการเป็นข้าราชการที่ดี 50 · ผ่าน 60%.
 * Content: note lessons (components/study-sheets/kpLessonData.ts) + exam sets in Supabase (kp-<topic>-set-NN, kp-mini_mock-set-NN).
 * Replaces the old game-based `ocsc` course, which stays hidden in the registry.
 */

import type { CourseConfig } from '@/lib/course-types';

export const kpConfig: CourseConfig = {
  id: 'kp',
  title: 'สอบ ก.พ. ภาค ก',
  tagline: 'สำนักงานคณะกรรมการข้าราชการพลเรือน',
  subtitle: 'ครบ 3 วิชา · คิดวิเคราะห์ ภาษาอังกฤษ และความรู้การเป็นข้าราชการที่ดี',
  category: 'ก.พ. (ภาค ก)',
  type: 'สอบภาค ก. (ก.พ.)',
  theme: {
    primary: '#0f5e55',
    primaryDark: '#0a443d',
    accent: '#2b9488',
    accentSoft: '#e5f3f0',
    surface: '#ffffff',
    logo: '/pic/logo_ocsc.png'
  },
  subjects: [
    { id: 'analytical', title: 'ความสามารถในการคิดวิเคราะห์', titleEn: 'Analytical Thinking', icon: '🧠', desc: '100 คะแนน: อนุกรม โอเปอเรชัน โจทย์ปัญหา ตารางข้อมูล เงื่อนไขสัญลักษณ์ เงื่อนไขภาษา อุปมาอุปไมย และบทความ', count: 0, games: [] },
    { id: 'english', title: 'ภาษาอังกฤษ', titleEn: 'English', icon: '🔤', desc: '50 คะแนน: Grammar · Vocabulary · Conversation · Reading', count: 0, games: [] },
    { id: 'civil', title: 'ความรู้และลักษณะการเป็นข้าราชการที่ดี', titleEn: 'Good Civil Servant', icon: '📜', desc: '50 คะแนน: ระเบียบบริหารราชการแผ่นดิน บริหารกิจการบ้านเมืองที่ดี วิธีปฏิบัติราชการทางปกครอง ละเมิด จริยธรรม และความผิดต่อตำแหน่ง', count: 0, games: [] }
  ],
  games: [],
  meta: {
    description: 'เตรียมสอบ ก.พ. ภาค ก ระดับปริญญาตรี ฟรี ครบ 3 วิชา: ความสามารถในการคิดวิเคราะห์ ภาษาอังกฤษ และความรู้และลักษณะการเป็นข้าราชการที่ดี พร้อมโน้ตสรุปและข้อสอบเฉลยละเอียด',
    keywords: ['ก.พ.', 'สอบ ก.พ.', 'ภาค ก', 'ข้อสอบ ก.พ.', 'อนุกรม', 'เงื่อนไขสัญลักษณ์', 'ข้าราชการที่ดี', 'พ.ร.บ.ระเบียบบริหารราชการแผ่นดิน'],
    updated: '28/11/69',
    totalSubjects: 3,
    totalQuestions: 0,
    hideQuestionCounts: true,
    migrated: true,
    landing: {
      heroBadge: 'ก.พ. ภาค ก · ฝึกฟรีทุกชุด',
      heroTitleLead: 'เตรียมสอบ ก.พ.',
      heroTitleLines: ['ภาค ก', 'ระดับปริญญาตรี'],
      heroTitleAccent: 'SlothMove',
      heroDescription: 'โน้ตสรุปและข้อสอบครบ 3 วิชา',
      primaryCtaLabel: 'เริ่มเรียน',
      primaryCtaHref: '#subjects',
      secondaryCtaLabel: 'ดูสนามสอบทั้งหมด',
      secondaryCtaHref: '/courses',
      mascotLabel: 'ก.พ.',
      scrollLabel: 'เลื่อนลง',
      stats: [],
      sections: []
    }
  }
};
