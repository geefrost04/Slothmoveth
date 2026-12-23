/**
 * CDD (กรมการพัฒนาชุมชน): นักวิชาการพัฒนาชุมชนปฏิบัติการ (พัฒนากร), ประกาศ 18 ธ.ค. 2569, 181 อัตรา.
 * Exam sets only (cdd-<subject>-set-01, built by scripts/cdd/build-sets.mjs). There are no free notes:
 * the course and subject pages go to the set picker, and reading material is the paid sheet.
 */

import type { CourseConfig } from '@/lib/course-types';

const subject = (id: string, title: string, titleEn: string, desc: string) => ({ id, title, titleEn, icon: '📘', desc, count: 0, games: [] });

export const cddConfig: CourseConfig = {
  id: 'cdd',
  title: 'พัฒนากร กรมการพัฒนาชุมชน',
  tagline: 'นักวิชาการพัฒนาชุมชนปฏิบัติการ',
  subtitle: 'ข้อสอบแยกตามหัวข้อในประกาศรับสมัคร พร้อมเฉลยทุกข้อ',
  category: 'กรมการพัฒนาชุมชน',
  type: 'ข้าราชการพลเรือน',
  theme: {
    primary: '#17653a',
    primaryDark: '#0e4627',
    accent: '#2f8f57',
    accentSoft: '#e2f3e7',
    surface: '#ffffff',
    logo: '/prakat/cdd-logo.png'
  },
  subjects: [
    subject('concept', 'แนวคิดและหลักการพัฒนาชุมชน', 'Community Development', 'กระบวนการพัฒนาชุมชน อช. ศอช. แผนชุมชน และปรัชญาของเศรษฐกิจพอเพียง'),
    subject('dept', 'ความรู้เกี่ยวกับกรมการพัฒนาชุมชน', 'About CDD', 'ประวัติ วิสัยทัศน์ โครงสร้าง จปฐ. กชช. 2ค และ OTOP'),
    subject('constitution', 'รัฐธรรมนูญ พ.ศ. 2560', 'Constitution', 'สิทธิชุมชน หน้าที่ของรัฐ รัฐสภา คณะรัฐมนตรี และองค์กรอิสระ'),
    subject('stateadmin', 'ระเบียบบริหารราชการแผ่นดิน', 'State Administration', 'พ.ร.บ.ระเบียบบริหารราชการแผ่นดิน พ.ศ. 2534 และที่แก้ไข'),
    subject('info', 'ข้อมูลข่าวสารของราชการ', 'Official Information', 'พ.ร.บ.ข้อมูลข่าวสารของราชการ พ.ศ. 2540'),
    subject('civil', 'ระเบียบข้าราชการพลเรือน', 'Civil Service', 'พ.ร.บ.ระเบียบข้าราชการพลเรือน พ.ศ. 2551'),
    subject('pdpa', 'คุ้มครองข้อมูลส่วนบุคคล (PDPA)', 'PDPA', 'พ.ร.บ.คุ้มครองข้อมูลส่วนบุคคล พ.ศ. 2562'),
    subject('procact', 'พ.ร.บ.จัดซื้อจัดจ้าง พ.ศ. 2560', 'Procurement Act', 'หลักการ วิธีจัดซื้อจัดจ้าง อุทธรณ์ และบทกำหนดโทษ'),
    subject('procreg', 'ระเบียบจัดซื้อจัดจ้าง พ.ศ. 2560', 'Procurement Regulation', 'คณะกรรมการ วงเงิน ตรวจรับ ยืม และจำหน่ายพัสดุ'),
    subject('goodgov', 'บริหารกิจการบ้านเมืองที่ดี', 'Good Governance', 'พ.ร.ฎ. พ.ศ. 2546 และฉบับที่ 2 พ.ศ. 2562'),
    subject('secrecy', 'การรักษาความลับของทางราชการ', 'Official Secrets', 'ระเบียบว่าด้วยการรักษาความลับของทางราชการ พ.ศ. 2544 และที่แก้ไข'),
    subject('saraban', 'งานสารบรรณ', 'Official Documents', 'ระเบียบสำนักนายกฯ ว่าด้วยงานสารบรรณ พ.ศ. 2526 และที่แก้ไข'),
    subject('ethics', 'ประมวลจริยธรรมข้าราชการพลเรือน', 'Code of Ethics', 'ประมวลจริยธรรม พ.ศ. 2564 และ พ.ร.บ.มาตรฐานทางจริยธรรม พ.ศ. 2562'),
    subject('cddethics', 'จริยธรรมกรมการพัฒนาชุมชน', 'CDD Ethics', 'ข้อกำหนดจริยธรรมข้าราชการกรมการพัฒนาชุมชน พ.ศ. 2564'),
    subject('strategy', 'ยุทธศาสตร์ชาติ แผน และนโยบายรัฐบาล', 'Strategy and Policy', 'ยุทธศาสตร์ชาติ แผนแม่บท แผนพัฒนาฯ ฉบับที่ 13 แผน มท. และนโยบายรัฐบาล'),
    subject('current', 'เศรษฐกิจ สังคม และการเมือง', 'Current Affairs', 'ตัวเลขและเหตุการณ์สำคัญ ระบุวันที่ของข้อมูลทุกข้อ')
  ],
  games: [],
  meta: {
    description: 'ข้อสอบพัฒนากร กรมการพัฒนาชุมชน (นักวิชาการพัฒนาชุมชนปฏิบัติการ) 16 ชุด 255 ข้อ แยกตามหัวข้อในประกาศ พร้อมเฉลยและเลขมาตรา ทำฟรี',
    keywords: ['ข้อสอบพัฒนากร', 'นักวิชาการพัฒนาชุมชนปฏิบัติการ', 'กรมการพัฒนาชุมชน', 'สอบพัฒนาชุมชน', 'พช.'],
    updated: '22/12/69',
    totalSubjects: 16,
    totalQuestions: 255,
    hideQuestionCounts: true,
    migrated: true
  }
};
