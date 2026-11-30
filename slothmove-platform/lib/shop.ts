// ร้านค้า SlothMove: catalog of downloadable products (summary sheets, templates, ...).
// Each product is sold through the existing Stripe checkout (app/api/stripe/checkout) as a
// `products` row (type = kind). Buying it adds an `entitlements` row, and the download route
// (app/api/shop/download/[slug]) hands out a short-lived signed link to the file in the
// private Supabase Storage bucket SHOP_BUCKET. Files never sit in /public.
//
// To open a product for sale:
//   1. upload the file to the private bucket at `file`
//   2. insert the products row (scripts/seed-shop-products.sql) with is_published = true
//   3. set status: 'on_sale' below

export const SHOP_BUCKET = 'shop-files';

export type ProductKind = 'sheet' | 'template';
export const PRODUCT_KINDS: { id: ProductKind; label: string }[] = [
  { id: 'sheet', label: 'ชีทสรุป' },
  { id: 'template', label: 'Template' }
];
export const kindLabel = (kind: ProductKind) => PRODUCT_KINDS.find((k) => k.id === kind)?.label ?? kind;

// How the drawn product thumbnail fills its page (components/shop/ProductThumb.tsx).
export type CoverLayout = 'table' | 'timeline' | 'diagram' | 'planner' | 'checklist' | 'slides' | 'letter';

export type ShopImage = { src: string; width: number; height: number };

export type ProductStatus = 'coming_soon' | 'on_sale';

export type ShopProduct = {
  slug: string;
  kind: ProductKind;
  productId: string; // products.id in Supabase
  status: ProductStatus;
  badge?: 'new' | 'bestseller';
  category: string; // shelf on /shop, e.g. 'กฎหมายและระเบียบ'
  exams: string[]; // exam filter chips (SHOP_EXAMS ids); [] = ใช้ได้ทุกสนาม
  title: string;
  shortTitle: string;
  subtitle: string;
  priceThb: number; // shown on the page; the charged amount comes from products.price
  pages: string; // e.g. 'ราว 40 หน้า'
  updated: string;
  file: string; // object path inside SHOP_BUCKET
  downloadName: string;
  cover: { lines: string[]; layout: CoverLayout; tint?: string; note?: string; tabs?: string[]; stamp?: string };
  // Real product mockups in public/shop/ (marketing images only, never the file itself).
  // Products without one fall back to the drawn thumbnail above.
  mockup?: { thumb: ShopImage; hero: ShopImage; pages: { src: string; label: string }[] };
  pitch: string;
  highlights: { title: string; desc: string }[];
  versions?: { year: string; name: string; change: string }[];
  toc: { title: string; points: string[] }[];
  forWho: string[];
  faqs: { q: string; a: string }[];
  freeSample?: { label: string; href: string };
};

export const PRODUCTS: ShopProduct[] = [
  {
    slug: 'saraban-all-in-one',
    kind: 'sheet',
    productId: 'sheet_saraban_all_in_one',
    status: 'on_sale',
    category: 'กฎหมายและระเบียบ',
    exams: ['kp', 'police', 'onwr', 'nesdc', 'pat'],
    title: 'สรุประเบียบงานสารบรรณ ครบทุกฉบับ ในไฟล์เดียว',
    shortTitle: 'สรุประเบียบสารบรรณ ครบทุกฉบับ',
    subtitle: 'ฉบับหลัก พ.ศ. 2526 รวมแก้ไข 2548 · 2560 · 2564',
    priceThb: 99,
    pages: 'PDF 69 หน้า A4 · สรุปแบบอินโฟกราฟิก · 9 บท · ข้อสอบ 160 ข้อพร้อมเฉลยและเหตุผล',
    updated: 'ตามระเบียบฉบับล่าสุด พ.ศ. 2564',
    file: 'saraban-all-in-one.pdf',
    downloadName: 'SlothMove-สรุประเบียบสารบรรณ-ครบทุกฉบับ.pdf',
    cover: { lines: ['ระเบียบ', 'งานสารบรรณ'], layout: 'letter', note: 'ครบทุกฉบับ ในไฟล์เดียว', tabs: ['2526', '2548', '2560', '2564'], stamp: 'ด่วนที่สุด' },
    mockup: {
      thumb: { src: '/shop/saraban/thumb-info.webp', width: 438, height: 567 },
      hero: { src: '/shop/saraban/hero-info.webp', width: 1200, height: 853 },
      pages: [
        { src: '/shop/saraban/info-08.webp', label: 'ชี้บนภาพ แล้วจำเป็นคำสั้น ๆ' },
        { src: '/shop/saraban/info-39.webp', label: 'อายุการเก็บ ไล่ถามทีละข้อ' },
        { src: '/shop/saraban/info-03.webp', label: 'ภาพรวมทั้ง 4 ฉบับในแผ่นเดียว' },
        { src: '/shop/saraban/info-46.webp', label: 'อีเมลราชการ ตั้งชื่อไฟล์จนส่ง' }
      ]
    },
    pitch:
      'อ่านไฟล์เดียวจบ ไม่ต้องเปิดสลับ 4 ฉบับเอง เราเอาฉบับหลักกับฉบับแก้ไขทุกฉบับมารวมเป็นเรื่องเดียว บอกชัดว่าข้อไหนแก้เมื่อไร แล้วเล่าเป็นอินโฟกราฟิก ทุกกล่องเนื้อหาบอกที่มา พร้อมจุดที่ชวนสับสน',
    highlights: [
      { title: 'รวมทุกฉบับเป็นเรื่องเดียว', desc: 'อ่านตามหัวข้อ ไม่ต้องไล่อ่านทีละฉบับ มีป้ายบอกว่าแก้ในฉบับไหน' },
      { title: 'แผ่นหลักดูง่าย แผ่นละเอียดเก็บครบ', desc: 'อ่านแผ่นหลักให้เห็นภาพก่อน แล้วรอบสองค่อยอ่านแผ่นเก็บละเอียด' },
      { title: 'จุดหลอกที่ต้องระวัง', desc: 'แยกคำที่คล้ายกัน ตัวเลขที่สับสนง่าย พร้อมวิธีจำสั้น ๆ' },
      { title: 'อ่านได้ทุกอุปกรณ์', desc: 'PDF ไฟล์เดียว เปิดบนมือถือ แท็บเล็ต หรือพิมพ์ออกมาอ่านก็ได้' }
    ],
    versions: [
      { year: '2526', name: 'ฉบับหลัก', change: 'วางกติกางานสารบรรณทั้งหมด' },
      { year: '2548', name: 'ฉบับที่ 2', change: 'เริ่มมีระบบอิเล็กทรอนิกส์ ปรับอายุส่งหอจดหมายเหตุเป็น 20 ปี' },
      { year: '2560', name: 'ฉบับที่ 3', change: 'ปรับระดับผู้รับรองสำเนาและกรรมการทำลาย' },
      { year: '2564', name: 'ฉบับที่ 4', change: 'ใช้ระบบอิเล็กทรอนิกส์เป็นหลัก มีอีเมลกลางของส่วนราชการ' }
    ],
    toc: [
      { title: 'ภาพรวมงานสารบรรณ', points: ['นิยามสำคัญ', 'ผู้รักษาการและอำนาจ', 'ไทม์ไลน์ 4 ฉบับ'] },
      { title: 'หนังสือราชการ 6 ชนิด', points: ['ภายนอก ภายใน ประทับตรา', 'สั่งการ ประชาสัมพันธ์', 'หนังสือที่เจ้าหน้าที่ทำขึ้น', 'แบบท้ายระเบียบและหนังสือราชการจริง มีเลขชี้', 'หน้าจับผิด 10 จุด'] },
      { title: 'รูปแบบหนังสือ คำขึ้นต้น คำลงท้าย', points: ['ส่วนประกอบของหนังสือ', 'คำขึ้นต้น สรรพนาม คำลงท้าย ทุกกลุ่ม', 'การลงชื่อและจ่าหน้าซอง', 'เลขที่หนังสือส่วนกลาง จังหวัด อำเภอ'] },
      { title: 'ชั้นความเร็ว ความลับ หนังสือเวียน สำเนา', points: ['ด่วนที่สุด ด่วนมาก ด่วน', 'การรับรองสำเนา'] },
      { title: 'การรับและการส่งหนังสือ', points: ['ทะเบียนรับ ทะเบียนส่ง', 'ส่งทางอิเล็กทรอนิกส์'] },
      { title: 'การเก็บรักษา ยืม และทำลาย', points: ['อายุการเก็บแต่ละประเภท', 'บัญชีหนังสือขอทำลาย', 'คณะกรรมการทำลาย'] },
      { title: 'สารบรรณอิเล็กทรอนิกส์ (2564)', points: ['ระบบสารบรรณอิเล็กทรอนิกส์', 'อีเมลกลางของส่วนราชการ'] },
      { title: 'ตรา กระดาษ และแบบพิมพ์', points: ['ตราครุฑ ตราชื่อส่วนราชการ', 'ขนาดกระดาษและซอง', 'แบบพิมพ์ทุกชนิด'] },
      { title: 'ร่าง พิมพ์ และเสนอหนังสือ', points: ['เนื้อความ 3 ท่อน', 'ระยะขอบและเลขหน้า', 'บันทึกเสนอเรื่อง'] },
      { title: 'ระเบียบทั้งฉบับและแผนอ่าน', points: ['ข้อ 1 ถึง 90 ทีละข้อ', 'แผนอ่าน 3 วัน 7 วัน'] },
      { title: 'ทบทวนและฝึกทำ', points: ['ข้อสอบท้ายบท 90 ข้อ', 'สถานการณ์ 20 · วิเคราะห์ 20', 'ข้อสอบรวม 30 ข้อ'] }
    ],
    forWho: [
      'คนเตรียมสอบ ก.พ. ภาค ข และสอบเข้าหน่วยงานรัฐที่ออกระเบียบสารบรรณ',
      'คนเตรียมสอบนายสิบตำรวจ สายอำนวยการ',
      'เจ้าหน้าที่ธุรการที่อยากได้คู่มือฉบับย่อไว้เปิดดูตอนทำงาน'
    ],
    faqs: [
      { q: 'ซื้อแล้วได้อะไร', a: 'ได้ไฟล์ PDF สรุปทั้งเล่ม ดาวน์โหลดจากหน้านี้ได้ทันทีหลังจ่ายเงิน และกลับมาดาวน์โหลดซ้ำได้ตลอดด้วยบัญชีเดิม' },
      { q: 'จ่ายเงินช่องทางไหนได้บ้าง', a: 'จ่ายผ่านหน้าชำระเงินของ Stripe รองรับบัตรและ PromptPay (ตามที่หน้าชำระเงินแสดง)' },
      { q: 'ต้องสมัครสมาชิกไหม', a: 'ต้องเข้าสู่ระบบก่อนซื้อ เพื่อผูกสิทธิ์ดาวน์โหลดไว้กับบัญชีของคุณ สมัครฟรี' },
      { q: 'ถ้าระเบียบแก้อีก จะได้ไฟล์ใหม่ไหม', a: 'ได้ เราอัปเดตไฟล์ในหน้านี้ คนที่ซื้อแล้วกลับมาดาวน์โหลดฉบับใหม่ได้โดยไม่เสียเงินเพิ่ม' },
      { q: 'ส่งต่อไฟล์ให้เพื่อนได้ไหม', a: 'ขอให้ใช้ส่วนตัว ถ้าเพื่อนอยากได้ ชวนมาซื้อในราคาเดียวกัน เพื่อให้เรามีแรงทำของชิ้นต่อไป' }
    ],
    freeSample: { label: 'ลองอ่านโน้ตสารบรรณบนเว็บฟรีก่อน', href: '/courses/police_admin/saraban/summary' }
  }
];

// Filter chips on /shop, in display order.
export const SHOP_EXAMS: { id: string; label: string }[] = [
  { id: 'kp', label: 'ก.พ.' },
  { id: 'police', label: 'นายสิบตำรวจ' },
  { id: 'onwr', label: 'สทนช.' },
  { id: 'nesdc', label: 'สศช.' },
  { id: 'pat', label: 'กทท.' }
];

export function getProduct(slug: string) {
  return PRODUCTS.find((product) => product.slug === slug) ?? null;
}

export function getProductByProductId(productId: string) {
  return PRODUCTS.find((product) => product.productId === productId) ?? null;
}

export const formatThb = (value: number) => `${value.toLocaleString('th-TH')} บาท`;
