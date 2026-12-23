// ประกาศสอบ: one entry per announcement we have summarised. The home page, /prakat-sob, the sitemap
// and the matching shop page all read from here. Facts must match the official announcement; the
// clause references are on the announcement page itself (app/prakat-sob/<slug>/page.tsx).

const DAY = 86_400_000;

export type PrakatDate = { until: string; day: string; month: string; title: string; note: string; anchor: string };

export type Prakat = {
  slug: string;
  short: string; // breadcrumb and link text
  agency: string;
  title: string;
  position: string;
  seats: string;
  salary: string;
  degree: string;
  highlight: string; // the one thing readers ask first
  opens: string; // ISO with +07:00
  closes: string;
  openLabel: string;
  closeLabel: string;
  logo: { src: string; alt: string };
  dates: PrakatDate[];
  sheetSlug?: string; // product in lib/shop.ts
};

export const PRAKATS: Prakat[] = [
  {
    slug: 'cdd-pattanakorn-2570',
    short: 'พัฒนากร 2570',
    agency: 'กรมการพัฒนาชุมชน',
    title: 'เปิดสอบพัฒนากร 2570',
    position: 'นักวิชาการพัฒนาชุมชนปฏิบัติการ',
    seats: '181',
    salary: '18,150 ถึง 19,970 บาท',
    degree: 'ป.ตรี ทุกสาขา',
    highlight: 'ยังไม่มีภาค ก. ก็สมัครได้ แต่ต้องผ่านภายในวันสัมภาษณ์',
    opens: '2026-12-28T08:30:00+07:00',
    closes: '2027-01-19T16:30:00+07:00',
    openLabel: '28 ธ.ค. 69',
    closeLabel: '19 ม.ค. 70',
    logo: { src: '/prakat/cdd-logo.png', alt: 'ตรากรมการพัฒนาชุมชน' },
    dates: [
      { until: '2026-12-28T23:59:59+07:00', day: '28', month: 'ธ.ค.', title: 'เปิดรับสมัคร', note: 'เริ่ม 08.30 น. ค่าสมัคร 430 บาท', anchor: '#dates' },
      { until: '2027-01-06T23:59:59+07:00', day: '6', month: 'ม.ค.', title: 'ภาค ก. e-Exam เปิดรับ', note: 'สำหรับคนที่ยังไม่มีภาค ก. ค่าสมัคร 330 บาท', anchor: '#pak-k' },
      { until: '2027-01-19T16:30:00+07:00', day: '19', month: 'ม.ค.', title: 'ปิดรับสมัคร', note: 'ถึง 16.30 น.', anchor: '#dates' }
    ],
    sheetSlug: 'cdd-pattanakorn'
  }
];

export const prakatHref = (prakat: Prakat) => `/prakat-sob/${prakat.slug}`;
export const getPrakat = (slug: string) => PRAKATS.find((p) => p.slug === slug) ?? null;
export const prakatForSheet = (sheetSlug: string) => PRAKATS.find((p) => p.sheetSlug === sheetSlug) ?? null;

export function applyStatus(prakat: Prakat, now: number): { tone: 'soon' | 'open' | 'closed'; text: string } {
  const opens = Date.parse(prakat.opens);
  const closes = Date.parse(prakat.closes);
  if (now < opens) return { tone: 'soon', text: `เปิดรับสมัครอีก ${Math.ceil((opens - now) / DAY)} วัน` };
  if (now <= closes) return { tone: 'open', text: `เปิดรับสมัครอยู่ · เหลือ ${Math.ceil((closes - now) / DAY)} วัน` };
  return { tone: 'closed', text: 'ปิดรับสมัครแล้ว' };
}
