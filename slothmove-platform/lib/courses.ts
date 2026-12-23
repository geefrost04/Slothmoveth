export interface Course {
  id: string;
  category: string;
  /** ISO date (YYYY-MM-DD). Used for automatic newest-first sorting. */
  updatedAt: string;
  /** Optional manual pin. Higher values appear first; defaults to 0. */
  priority?: number;
  title: string;
  subtitle: string;
  type: string;
  desc: string;
  image: string;
  /** Relative URL to the course landing page on slothmove-platform. */
  fullLink: string;
  tags: string[];
  moreTags?: string;
  subjects?: number;
  questions?: number;
  updatedBy?: string;
  /** Course availability on the platform.
   *  - ready: fully open on platform
   *  - partial: platform is live, but only some subjects are migrated
   *  - coming-soon: not open yet, keep the card disabled
   */
  status?: 'ready' | 'partial' | 'coming-soon';
  hidden?: boolean;
}

/**
 * Build a relative link to a course on the SlothMove platform.
 */
function platformCourseUrl(courseId: string): string {
  return `/courses/${courseId}`;
}

/** Relative URL to the platform home (course index). */
export const PLATFORM_HOME_URL = '/';

export const COURSES: Course[] = [
  {
    id: 'police_admin',
    category: 'สำนักงานตำรวจแห่งชาติ',
    updatedAt: '2026-06-26',
    priority: 100,
    title: 'ตำรวจสายอำนวยการและสนับสนุน',
    subtitle: 'สำนักงานตำรวจแห่งชาติ',
    type: 'ข้าราชการตำรวจชั้นประทวน',
    desc: 'สรุปแบบ Visual แยกรายวิชา · ชุดข้อสอบใหม่กำลังจัดทำ',
    image: '/pic/logo_police.png',
    fullLink: platformCourseUrl('police_admin'),
    tags: ['คอมพิวเตอร์', 'งานสารบรรณ', 'ภาษาอังกฤษ', 'กฎหมายประชาชน'],
    moreTags: '+2 วิชา',
    subjects: 6,
    questions: 0,
    status: 'ready'
  },
  {
    id: 'onwr',
    category: 'สำนักงานทรัพยากรน้ำแห่งชาติ',
    updatedAt: '2026-11-09',
    priority: 98,
    title: 'สทนช. นักวิเคราะห์นโยบายและแผน',
    subtitle: 'สำนักงานทรัพยากรน้ำแห่งชาติ',
    type: 'พนักงานราชการทั่วไป · ป.ตรีทุกสาขา',
    desc: 'โน้ตสรุปและข้อสอบตามประกาศรับสมัคร 22 ต.ค. 2569 · สอบข้อเขียน 200 คะแนน',
    image: '/pic/logo_onwr.png',
    fullLink: platformCourseUrl('onwr'),
    tags: ['พ.ร.บ.ทรัพยากรน้ำ', 'แผนแม่บทน้ำ', 'นโยบายและแผน', 'พนักงานราชการ'],
    subjects: 9,
    questions: 0,
    status: 'ready'
  },
  {
    id: 'nesdc',
    category: 'สำนักงานสภาพัฒนาการเศรษฐกิจและสังคมแห่งชาติ',
    updatedAt: '2026-11-09',
    priority: 99,
    title: 'สศช. งานวิเคราะห์นโยบายและแผน',
    subtitle: 'สำนักงานสภาพัฒนาการเศรษฐกิจและสังคมแห่งชาติ',
    type: 'พนักงานราชการทั่วไป · ป.ตรีทุกสาขา',
    desc: 'โน้ตสรุปและข้อสอบตามประกาศรับสมัคร 9 พ.ย. 2569 · 10 อัตรา · สมัคร 16–20 พ.ย.',
    image: '/pic/logo_nesdc.png',
    fullLink: platformCourseUrl('nesdc'),
    tags: ['สารบรรณ', 'ภาษาอังกฤษ', 'แผนพัฒนาฯ ฉบับที่ 13', 'วิเคราะห์งาน'],
    subjects: 7,
    questions: 0,
    status: 'ready'
  },
  {
    id: 'pat',
    category: 'การท่าเรือแห่งประเทศไทย',
    updatedAt: '2026-11-11',
    priority: 97,
    title: 'กทท. นักวิชาการ 6 กองแผนวิสาหกิจ',
    subtitle: 'การท่าเรือแห่งประเทศไทย',
    type: 'รัฐวิสาหกิจ · ป.ตรีเศรษฐศาสตร์ การเงิน การจัดการ โลจิสติกส์ ฯลฯ',
    desc: 'โน้ตสรุปและข้อสอบตามประกาศรับสมัคร 25 ก.ย. 2569 · ภาคทั่วไป ภาควิชาการ ภาคปฏิบัติการ สัมภาษณ์',
    image: '/pic/logo_pat.png',
    fullLink: platformCourseUrl('pat'),
    tags: ['พ.ร.บ.ร่วมลงทุน 2562', 'แผนวิสาหกิจ', 'วิเคราะห์โครงการลงทุน', 'รัฐวิสาหกิจ'],
    subjects: 7,
    questions: 0,
    status: 'ready'
  },
  {
    id: 'kp',
    category: 'ภาค ก. ก.พ.',
    updatedAt: '2026-11-28',
    priority: 98,
    title: 'สอบ ก.พ. ภาค ก',
    subtitle: 'สำนักงานคณะกรรมการข้าราชการพลเรือน',
    type: 'ข้าราชการพลเรือน · ระดับปริญญาตรี · ทุกสายงาน',
    desc: 'โน้ตสรุปและข้อสอบพร้อมเฉลยครบ 3 วิชา · คิดวิเคราะห์ ภาษาอังกฤษ และความรู้การเป็นข้าราชการที่ดี',
    image: '/pic/logo_ocsc.png',
    fullLink: platformCourseUrl('kp'),
    tags: ['อนุกรม', 'เงื่อนไขสัญลักษณ์', 'ภาษาอังกฤษ', 'ข้าราชการที่ดี'],
    subjects: 3,
    questions: 0,
    status: 'ready'
  },
  {
    id: 'cdd',
    category: 'กรมการพัฒนาชุมชน',
    updatedAt: '2026-12-22',
    priority: 100,
    title: 'พัฒนากร กรมการพัฒนาชุมชน',
    subtitle: 'กรมการพัฒนาชุมชน',
    type: 'ข้าราชการพลเรือน · ป.ตรีทุกสาขา',
    desc: 'ข้อสอบแยกตามหัวข้อในประกาศ 16 ชุด พร้อมเฉลยทุกข้อ',
    image: '/prakat/cdd-logo.png',
    fullLink: platformCourseUrl('cdd'),
    tags: ['พัฒนาชุมชน', 'กฎหมายราชการ', 'จริยธรรม', 'ยุทธศาสตร์ชาติ'],
    subjects: 16,
    questions: 255,
    status: 'ready'
  }
];

/**
 * Homepage order:
 * 1. Pinned courses (`priority`, highest first)
 * 2. Most recently updated course
 *
 * Adding a course only requires one object above. Leave `priority` empty
 * for automatic date ordering, or set it when a course must stay on top.
 */
export const VISIBLE_COURSES = COURSES
  .filter((course) => !course.hidden)
  .sort((a, b) => {
    const priorityDifference = (b.priority ?? 0) - (a.priority ?? 0);
    if (priorityDifference !== 0) return priorityDifference;
    return Date.parse(b.updatedAt) - Date.parse(a.updatedAt);
  });
