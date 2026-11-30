import type { CoverLayout, ProductKind, ShopProduct } from './shop';

// Mockup only: fake products to preview /shop with a full catalog.
// Shown on /shop?demo=1 in development, never in production builds.
type Seed = [kind: ProductKind, title: string, subtitle: string, category: string, exams: string[], price: number, lines: string[], layout: CoverLayout, tint: string, note?: string, badge?: ShopProduct['badge']];

const GREEN = '#3d8c6c';
const TEAL = '#2b7f8f';
const AMBER = '#c98a1b';
const SLATE = '#4a5a6a';
const ROSE = '#b8574f';

const SEEDS: Seed[] = [
  ['sheet', 'สรุป พ.ร.บ.ระเบียบข้าราชการพลเรือน 2551', 'ครบทุกมาตราที่ออกสอบ พร้อมแก้ไขล่าสุด', 'กฎหมายและระเบียบ', ['kp', 'onwr', 'nesdc'], 89, ['พ.ร.บ.', 'ข้าราชการพลเรือน'], 'table', GREEN, 'ฉบับแก้ไขล่าสุด', 'bestseller'],
  ['sheet', 'สรุป พ.ร.บ.วิธีปฏิบัติราชการทางปกครอง', 'คำสั่งทางปกครอง อุทธรณ์ ระยะเวลา ในตารางเดียว', 'กฎหมายและระเบียบ', ['kp', 'police', 'onwr'], 89, ['วิธีปฏิบัติราชการ', 'ทางปกครอง'], 'diagram', TEAL],
  ['sheet', 'สรุป พ.ร.ฎ.บริหารกิจการบ้านเมืองที่ดี 2546', '9 หมวดจำง่าย พร้อมตัวเลขที่ชอบออก', 'กฎหมายและระเบียบ', ['kp', 'onwr', 'nesdc', 'pat'], 79, ['พ.ร.ฎ.', 'Good Governance'], 'table', GREEN, '9 หมวด', 'new'],
  ['sheet', 'สรุป พ.ร.บ.ระเบียบบริหารราชการแผ่นดิน', 'ส่วนกลาง ภูมิภาค ท้องถิ่น ด้วยแผนภาพเดียว', 'กฎหมายและระเบียบ', ['kp', 'police'], 89, ['ระเบียบบริหาร', 'ราชการแผ่นดิน'], 'diagram', SLATE],
  ['sheet', 'อนุกรมครบทุกแบบ ฉบับสูตรลัด', 'ผลต่าง 2 ชั้น อนุกรมซ้อน อนุกรมตัวอักษร', 'คณิตและคิดวิเคราะห์', ['kp', 'police'], 79, ['อนุกรม', 'ครบทุกแบบ'], 'table', AMBER, 'สูตรลัด', 'bestseller'],
  ['sheet', 'ร้อยละ กำไรขาดทุน ดอกเบี้ย', 'สูตรเดียวใช้ได้ทุกโจทย์ พร้อมตัวอย่างทีละขั้น', 'คณิตและคิดวิเคราะห์', ['kp', 'police'], 69, ['ร้อยละ', 'กำไรขาดทุน'], 'diagram', AMBER],
  ['sheet', 'เงื่อนไขสัญลักษณ์และภาษา', 'ตารางสรุปทุกรูปแบบที่ ก.พ. ใช้', 'คณิตและคิดวิเคราะห์', ['kp'], 69, ['เงื่อนไข', 'สัญลักษณ์'], 'table', TEAL, undefined, 'new'],
  ['sheet', 'English Grammar ที่ออกสอบราชการ', 'Tense, Conditional, Passive ใน 30 หน้า', 'ภาษาอังกฤษ', ['kp', 'police', 'pat'], 79, ['English', 'Grammar'], 'table', ROSE],
  ['sheet', 'สรุป พ.ร.บ.ทรัพยากรน้ำ 2561', 'ประเภทการใช้น้ำ องค์กรลุ่มน้ำ บทลงโทษ', 'เฉพาะตำแหน่ง', ['onwr'], 99, ['พ.ร.บ.', 'ทรัพยากรน้ำ'], 'timeline', TEAL],
  ['sheet', 'กฎหมายที่ประชาชนควรรู้ ฉบับนายสิบ', 'อาญา แพ่ง จราจร ที่ออกสอบบ่อย', 'เฉพาะตำแหน่ง', ['police'], 99, ['กฎหมาย', 'ฉบับนายสิบ'], 'table', ROSE, undefined, 'bestseller'],
  ['template', 'ตารางอ่านหนังสือ 30 วันก่อนสอบ', 'วางแผนรายวัน ติ๊กเช็ก และสรุปคะแนนรายสัปดาห์', 'Template วางแผนอ่าน', [], 49, ['แพลนอ่าน', '30 วัน'], 'planner', GREEN, 'พิมพ์ได้ · iPad', 'new'],
  ['template', 'สมุดจดข้อผิด (Error Log)', 'จดข้อที่ทำผิด หาสาเหตุ และนัดวันทวน', 'Template วางแผนอ่าน', [], 39, ['สมุด', 'จดข้อผิด'], 'checklist', SLATE],
  ['template', 'Template วางแผนสอบใน Notion', 'รวมตารางอ่าน คลังโน้ต และนับถอยหลังวันสอบ', 'Template วางแผนอ่าน', [], 59, ['Notion', 'วางแผนสอบ'], 'planner', TEAL, 'Notion'],
  ['template', 'สไลด์แนะนำตัวสอบสัมภาษณ์', 'โครงสไลด์ 8 หน้า พร้อมตัวอย่างคำพูด', 'Template สอบสัมภาษณ์', ['onwr', 'nesdc', 'pat'], 69, ['สไลด์', 'สอบสัมภาษณ์'], 'slides', AMBER, 'Canva · PowerPoint']
];

export const DEMO_PRODUCTS: ShopProduct[] = SEEDS.map(([kind, title, subtitle, category, exams, priceThb, lines, layout, tint, note, badge], index) => ({
  slug: `demo-${index + 1}`,
  kind,
  productId: `demo-${index + 1}`,
  status: 'on_sale',
  badge,
  category,
  exams,
  title,
  shortTitle: title,
  subtitle,
  priceThb,
  pages: '',
  updated: '',
  file: '',
  downloadName: '',
  cover: { lines, layout, tint, note },
  pitch: subtitle,
  highlights: [],
  toc: [],
  forWho: [],
  faqs: []
}));
