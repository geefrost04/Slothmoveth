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
  downloadName: string; // ASCII only: Thai names arrive %-encoded from the storage download link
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
  // Slug of the paid product this one comes free with. Gift products are left off /shop and the sitemap,
  // cannot be bought (products.is_published = false), and are unlocked by entitlements we add ourselves.
  giftFor?: string;
  ogImage?: string; // 1200x630 share image in public/og
  // Extra files in the same purchase (e.g. a long book split into phone-sized volumes).
  // Downloaded through /api/shop/download/[slug]?part=N (N = 1-based index here).
  parts?: { label: string; file: string; downloadName: string }[];
};

export const PRODUCTS: ShopProduct[] = [
  {
    slug: 'saraban-all-in-one',
    kind: 'sheet',
    productId: 'sheet_saraban_all_in_one',
    status: 'on_sale',
    category: 'กฎหมายและระเบียบ',
    exams: ['kp', 'police', 'nesdc', 'pat'],
    title: 'สรุประเบียบงานสารบรรณ ครบทุกฉบับ ในไฟล์เดียว',
    shortTitle: 'สรุประเบียบสารบรรณ ครบทุกฉบับ',
    subtitle: 'ฉบับหลัก พ.ศ. 2526 รวมแก้ไข 2548 · 2560 · 2564',
    priceThb: 99,
    pages: 'PDF 69 หน้า A4 · สรุปแบบอินโฟกราฟิก · 9 บท · ข้อสอบ 160 ข้อพร้อมเฉลยและเหตุผล',
    updated: 'ตามระเบียบฉบับล่าสุด พ.ศ. 2564',
    file: 'saraban-all-in-one.pdf',
    downloadName: 'SlothMove-Saraban-All-in-One.pdf',
    cover: { lines: ['ระเบียบ', 'งานสารบรรณ'], layout: 'letter', note: 'ครบทุกฉบับ ในไฟล์เดียว', tabs: ['2526', '2548', '2560', '2564'], stamp: 'ด่วนที่สุด' },
    mockup: {
      thumb: { src: '/shop/saraban/thumb-v2.webp', width: 438, height: 584 },
      hero: { src: '/shop/saraban/hero-v2.webp', width: 1200, height: 853 },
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
    freeSample: { label: 'ลองอ่านโน้ตสารบรรณบนเว็บฟรีก่อน', href: '/courses/nesdc/saraban/summary' },
    ogImage: '/og/shop-saraban-v2.png'
  },
  {
    slug: 'onwr-full',
    kind: 'sheet',
    productId: 'sheet_onwr_full',
    status: 'on_sale',
    badge: 'new',
    category: 'สรุปเตรียมสอบรายสนาม',
    exams: ['onwr'],
    title: 'สรุปเตรียมสอบ สทนช. นักวิเคราะห์นโยบายและแผน ฉบับเต็ม',
    shortTitle: 'สรุป สทนช. ฉบับเต็ม',
    subtitle: 'ครบ 9 หัวข้อตามประกาศรับสมัคร และสอบสัมภาษณ์',
    priceThb: 149,
    pages: 'PDF 222 หน้า · หนึ่งหน้า หนึ่งเรื่อง · 10 บท · แบบฝึก 90 ข้อพร้อมเฉลยและเหตุผล',
    updated: 'ตรวจกับตัวบทและเอกสารทางการ ธ.ค. 2569',
    file: 'onwr-full.pdf',
    downloadName: 'SlothMove-ONWR-Full-Book.pdf',
    cover: { lines: ['สรุปเตรียมสอบ', 'สทนช.'], layout: 'diagram', tint: '#0b6f9c', note: 'ฉบับเต็ม 222 หน้า' },
    mockup: {
      thumb: { src: '/shop/onwr/thumb-v2.webp', width: 438, height: 584 },
      hero: { src: '/shop/onwr/hero-v2.webp', width: 1200, height: 853 },
      pages: [
        { src: '/shop/onwr/p177.webp', label: 'เทียบคู่ กนช. กับคณะกรรมการลุ่มน้ำ' },
        { src: '/shop/onwr/p138.webp', label: 'NPV คิดทีละขั้น พร้อมตาราง' },
        { src: '/shop/onwr/p193.webp', label: 'ตัวลวงที่ต้องตัดให้ได้' },
        { src: '/shop/onwr/p196.webp', label: 'สรุปคืนก่อนสอบ บทละหน้า' }
      ]
    },
    pitch:
      'เล่มเดียวครบทุกหัวข้อที่ประกาศรับสมัคร สทนช. ระบุไว้ แต่ละหน้าเล่าเรื่องเดียวจบ เริ่มจากภาพหรือตาราง แล้วตามด้วยคำอธิบายสั้นที่เข้าใจได้แม้ไม่เคยเรียนมา ข้อเท็จจริงตรวจกับตัวบทกฎหมายและเอกสารทางการ',
    highlights: [
      { title: 'หนึ่งหน้า หนึ่งเรื่อง', desc: 'ทุกหน้าเริ่มจากตาราง ผัง หรือกล่องสี อ่านจบแล้วปิดหน้า ลองเล่าเป็นภาษาตัวเองได้' },
      { title: 'คำนวณทีละขั้น', desc: 'NPV BCR IRR ระยะคืนทุน CPM PERT Earned Value องค์ประชุม และค่าใช้น้ำ มีตัวอย่างทำให้ดูทุกสูตร' },
      { title: 'แบบฝึก 90 ข้อ', desc: 'ท้ายบทละ 10 ข้อ เขียนใหม่ไม่ซ้ำข้อสอบบนเว็บ เฉลยท้ายเล่มบอกเหตุผลและแหล่งที่มาทุกข้อ' },
      { title: 'ทบทวนก่อนสอบ', desc: 'หน้าสรุปคืนก่อนสอบทุกบท ตัวเลขต้องจำ สูตรรวม และคู่ที่สลับกันง่ายทั้งเล่ม' }
    ],
    toc: [
      { title: 'ความรู้เกี่ยวกับ สทนช.', points: ['ประวัติ สถานะ วิสัยทัศน์ ค่านิยม', 'โครงสร้าง 12 ส่วนราชการ', 'กนช. กอนช. และบันไดรับมือน้ำ'] },
      { title: 'การบริหารจัดการองค์กรภาครัฐ', points: ['ระเบียบบริหารราชการแผ่นดิน', 'แผน 3 ระดับและยุทธศาสตร์ชาติ', 'พ.ร.ฎ.บ้านเมืองที่ดี PMQA ITA'] },
      { title: 'ระเบียบพนักงานราชการและการปฏิบัติราชการ', points: ['สิทธิ การลา วินัย คพร.', 'วิธีปฏิบัติราชการทางปกครอง', 'ข้อมูลข่าวสาร ละเมิด อำนวยความสะดวก'] },
      { title: 'การจัดทำนโยบายและแผน', points: ['วงจรและตัวแบบนโยบาย', 'SWOT TOWS BSC', 'คิดเลข 5 แบบ'] },
      { title: 'นโยบายและแผนแม่บทน้ำ', points: ['ฉบับแรกและฉบับปรับปรุง', 'ตัวเลขเป้าหมายรายด้าน', 'การขับเคลื่อนและมาตรการ'] },
      { title: 'การติดตามและประเมินผลโครงการ', points: ['CIPP Kirkpatrick Logic Model', 'เกณฑ์ OECD DAC', 'สูตรตัวชี้วัด DiD Earned Value'] },
      { title: 'การวิเคราะห์แผนงานโครงการ', points: ['วงจรโครงการและ Logframe', 'NPV BCR IRR ระยะคืนทุน', 'ความเสี่ยง CEA CPM PERT'] },
      { title: 'การบริหารจัดการประชุมและการมีส่วนร่วม', points: ['องค์ประชุมและมติ', 'รายงานการประชุม', 'IAP2 และกฎหมายรับฟังความเห็น'] },
      { title: 'พ.ร.บ.ทรัพยากรน้ำ พ.ศ. 2561', points: ['กนช. คณะกรรมการลุ่มน้ำ ผู้ใช้น้ำ', 'ใช้น้ำ 3 ประเภทและใบอนุญาต', 'แล้ง ท่วม และบทกำหนดโทษ'] },
      { title: 'เตรียมสอบสัมภาษณ์', points: ['แนะนำตัว 1 นาที', 'คำถามสถานการณ์', 'ซ้อมตอบพร้อมกรอบคำตอบ'] }
    ],
    forWho: [
      'คนเตรียมสอบพนักงานราชการ สทนช. ตำแหน่งนักวิเคราะห์นโยบายและแผน',
      'คนที่อยากได้เล่มเดียวอ่านทวนครบทุกหัวข้อ ก่อนเข้าห้องสอบ',
      'คนเตรียมสอบสายนโยบายและแผน ที่ต้องใช้เรื่องการประเมินโครงการและการคำนวณ'
    ],
    faqs: [
      { q: 'ซื้อแล้วได้อะไร', a: 'ได้ไฟล์ PDF 222 หน้า ดาวน์โหลดจากหน้านี้ได้ทันทีหลังชำระเงิน และกลับมาโหลดซ้ำได้ตลอด' },
      { q: 'ต่างจากโน้ตฟรีบนเว็บยังไง', a: 'โน้ตบนเว็บเป็นฉบับย่อ เล่มนี้เป็นฉบับเต็ม มีรายละเอียดที่ตัดออกจากเว็บ หน้าคำนวณทีละขั้น แบบฝึก 90 ข้อ และหน้าทบทวนท้ายเล่ม' },
      { q: 'จ่ายเงินช่องทางไหนได้บ้าง', a: 'จ่ายผ่านหน้าชำระเงินของ Stripe รองรับบัตรและ PromptPay' },
      { q: 'ต้องสมัครสมาชิกไหม', a: 'ต้องเข้าสู่ระบบก่อนซื้อ เพื่อผูกสิทธิ์ดาวน์โหลดไว้กับบัญชีของคุณ' },
      { q: 'ส่งต่อไฟล์ให้เพื่อนได้ไหม', a: 'ขอให้ใช้ส่วนตัว ถ้าเพื่อนอยากได้ ชวนมาซื้อในราคาเดียวกันได้' }
    ],
    freeSample: { label: 'ลองอ่านโน้ตและทำข้อสอบ สทนช. บนเว็บฟรีก่อน', href: '/courses/onwr' },
    ogImage: '/og/shop-onwr-full-v2.png'
  },
  {
    slug: 'kp-full',
    kind: 'sheet',
    productId: 'sheet_kp_full',
    status: 'on_sale',
    badge: 'new',
    category: 'สรุปเตรียมสอบรายสนาม',
    exams: ['kp'],
    title: 'ชุดเตรียมสอบ ก.พ. ภาค ก ฉบับเต็ม 3+1 เล่ม',
    shortTitle: 'ก.พ. ภาค ก ชุด 3+1 เล่ม',
    subtitle: '3 เล่มหลัก คิดวิเคราะห์ · ภาษาอังกฤษ · ข้าราชการที่ดี + 1 เล่มคำศัพท์ 3,000 คำ',
    priceThb: 199,
    pages: 'PDF 575 หน้า · 3+1 เล่มในไฟล์เดียว · แบบฝึก 190 ข้อพร้อมเฉลยและเหตุผล',
    updated: 'ตามหลักสูตรภาค ก ปัจจุบัน ธ.ค. 2569',
    file: 'kp-full.pdf',
    downloadName: 'SlothMove-KP-Phak-Kor-3plus1.pdf',
    cover: { lines: ['ก.พ.', 'ภาค ก'], layout: 'diagram', tint: '#0b6f9c', note: 'ชุด 3+1 เล่ม' },
    mockup: {
      thumb: { src: '/shop/kp/thumb-v2.webp', width: 438, height: 584 },
      hero: { src: '/shop/kp/hero-v2.webp', width: 1200, height: 853 },
      pages: [
        { src: '/shop/kp/p1.webp', label: 'จัดที่นั่ง ใส่เงื่อนไขทีละข้อ' },
        { src: '/shop/kp/p2.webp', label: 'บทสนทนา ดูว่าใครเป็นคนทำ' },
        { src: '/shop/kp/p3.webp', label: 'อนุกรมเศษส่วน ดูบนกับล่างแยกกัน' },
        { src: '/shop/kp/p4.webp', label: 'กฎหมายเป็นผัง ไล่ถามทีละข้อ' },
        { src: '/shop/kp/p5.webp', label: '+1 เล่มคำศัพท์ ทุกคำมีประโยคตัวอย่าง' }
      ]
    },
    pitch:
      'ครบทั้ง 3 วิชาของภาค ก ในไฟล์เดียว ทุกหน้าเริ่มจากโจทย์หรือภาพ แล้วตามด้วยวิธีคิดทีละขั้นและคำตอบ เห็นแบบนี้ ตอบแบบนี้ อ่านหน้าละเรื่อง ไม่ยาวจนเบื่อ อังกฤษมีคำแปลไทยทุกตัวอย่าง กฎหมายย่อเป็นผัง และ +1 เล่มคำศัพท์ 3,000 คำ แปลไทยและมีประโยคตัวอย่างทุกคำ',
    highlights: [
      { title: 'โจทย์มาก่อน', desc: 'หน้าคิดวิเคราะห์และอังกฤษเปิดด้วยโจทย์ แล้วสอนวิธีคิดที่ใช้ตอบโจทย์นั้น จบด้วยคำตอบในแถบเหลือง' },
      { title: 'คณิตเขียนเศษส่วนแบบตั้ง', desc: 'อนุกรม ร้อยละ อัตราส่วน โจทย์ปัญหา เงื่อนไข ตาราง ทำให้ดูทีละขั้นเหมือนเขียนบนกระดาษ' },
      { title: 'อังกฤษอธิบายเป็นไทย', desc: 'สนทนา ศัพท์ ไวยากรณ์ 5 หมวด การอ่าน ทุกตัวอย่างมีคำแปล บอกคำสังเกตที่ชี้คำตอบ' },
      { title: 'แบบฝึก 190 ข้อ', desc: 'ท้ายทุกบท เฉลยอยู่หน้าถัดไปทันที บอกเหตุผลและหน้าที่ให้ย้อนอ่านทุกข้อ พร้อมหน้าสรุปคืนก่อนสอบทุกบท' },
      { title: '+1 เล่มคำศัพท์', desc: '3,000 คำ จัด 18 หมวด เริ่มจากงานและราชการ มีคำอ่าน ความหมาย ประโยคตัวอย่าง และดัชนี A ถึง Z' }
    ],
    toc: [
      { title: 'เล่ม 1 คิดวิเคราะห์ (7 บท)', points: ['อนุกรมทุกแบบ', 'คณิตพื้นฐาน ร้อยละ อัตราส่วน', 'โจทย์ปัญหาและตาราง', 'เงื่อนไขสัญลักษณ์ ภาษา จัดที่นั่ง', 'ความสัมพันธ์และรูปภาพ', 'การใช้ภาษาไทย', 'การอ่านภาษาไทย'] },
      { title: 'เล่ม 2 ภาษาอังกฤษ (4 บท)', points: ['บทสนทนา', 'คำศัพท์', 'ไวยากรณ์ 5 หมวด', 'การอ่าน'] },
      { title: 'เล่ม 3 ข้าราชการที่ดี (4 บท)', points: ['พ.ร.บ.ระเบียบบริหารราชการแผ่นดิน', 'พ.ร.ฎ.บ้านเมืองที่ดี', 'วิธีปฏิบัติราชการทางปกครองและละเมิด', 'มาตรฐานจริยธรรมและความผิดต่อตำแหน่ง'] },
      { title: '+1 เล่ม 4 คำศัพท์ 3,000 คำ', points: ['18 หมวด เช่น งาน เงิน ราชการ ข่าว การศึกษา', 'คำอ่าน ความหมาย ประโยคตัวอย่างพร้อมคำแปล', 'ดัชนี A ถึง Z ท้ายเล่ม'] }
    ],
    forWho: [
      'คนเตรียมสอบ ก.พ. ภาค ก ที่อยากได้เล่มเดียวครบทุกวิชา',
      'คนที่ไม่ถนัดคณิต อยากได้วิธีคิดที่ทำตามได้ทีละขั้น',
      'คนที่ต้องการหน้าสรุปไว้อ่านทวนคืนก่อนเข้าห้องสอบ'
    ],
    faqs: [
      { q: 'ซื้อแล้วได้อะไร', a: 'ได้ไฟล์ PDF 575 หน้า รวมชุด 3+1 เล่มในไฟล์เดียว ดาวน์โหลดจากหน้านี้ได้ทันทีหลังชำระเงิน และกลับมาโหลดซ้ำได้ตลอด' },
      { q: 'ต่างจากโน้ตฟรีบนเว็บยังไง', a: 'โน้ตบนเว็บเป็นฉบับย่อ เล่มนี้เป็นฉบับเต็ม เปิดด้วยโจทย์ทุกหน้า มีวิธีคิดทีละขั้น แบบฝึก 190 ข้อ หน้าสรุปคืนก่อนสอบ และเล่มคำศัพท์' },
      { q: 'จ่ายเงินช่องทางไหนได้บ้าง', a: 'จ่ายผ่านหน้าชำระเงินของ Stripe รองรับบัตรและ PromptPay' },
      { q: 'ต้องสมัครสมาชิกไหม', a: 'ต้องเข้าสู่ระบบก่อนซื้อ เพื่อผูกสิทธิ์ดาวน์โหลดไว้กับบัญชีของคุณ' },
      { q: 'ส่งต่อไฟล์ให้เพื่อนได้ไหม', a: 'ขอให้ใช้ส่วนตัว ถ้าเพื่อนอยากได้ ชวนมาซื้อในราคาเดียวกันได้' }
    ],
    freeSample: { label: 'ลองอ่านโน้ตและทำข้อสอบ ก.พ. บนเว็บฟรีก่อน', href: '/courses/kp' },
    ogImage: '/og/shop-kp-full-v2.png'
  },
  {
    slug: 'cdd-pattanakorn',
    kind: 'sheet',
    productId: 'sheet_cdd_pattanakorn',
    status: 'on_sale',
    badge: 'new',
    category: 'สรุปเตรียมสอบรายสนาม',
    exams: ['cdd'],
    title: 'สรุปสอบพัฒนากร กรมการพัฒนาชุมชน ชุด 4 เล่ม',
    shortTitle: 'สรุปสอบพัฒนากร ชุด 4 เล่ม',
    subtitle: 'นักวิชาการพัฒนาชุมชนปฏิบัติการ · ครบ 5 หมวดตามประกาศ 18 ธ.ค. 2569 และสอบสัมภาษณ์',
    priceThb: 149,
    pages: 'PDF 435 หน้า · ชุด 4 เล่ม 4 ไฟล์ · แบบฝึก 566 ข้อพร้อมเฉลยและเหตุผล',
    updated: 'ตรวจกับตัวบทและเอกสารทางการ ณ 21 ธ.ค. 2569',
    file: 'cdd-pattanakorn-1.pdf', // the set is sold as 4 files (parts); a single 60 MB file is over the bucket's size limit
    downloadName: 'SlothMove-CDD-Book1-Community-Development.pdf',
    parts: [
      { label: 'เล่ม 1 หัวใจพัฒนากร', file: 'cdd-pattanakorn-1.pdf', downloadName: 'SlothMove-CDD-Book1-Community-Development.pdf' },
      { label: 'เล่ม 2 รากฐานรัฐไทย', file: 'cdd-pattanakorn-2.pdf', downloadName: 'SlothMove-CDD-Book2-State-and-Civil-Service.pdf' },
      { label: 'เล่ม 3 กติกางานราชการ', file: 'cdd-pattanakorn-3.pdf', downloadName: 'SlothMove-CDD-Book3-Office-Rules.pdf' },
      { label: 'เล่ม 4 มองไกลถึงวันสอบ', file: 'cdd-pattanakorn-4.pdf', downloadName: 'SlothMove-CDD-Book4-Strategy-and-Interview.pdf' }
    ],
    cover: { lines: ['สอบพัฒนากร', 'ชุด 4 เล่ม'], layout: 'diagram', tint: '#1f6b4a', note: '435 หน้า' },
    mockup: {
      thumb: { src: '/shop/cdd/thumb-v2.webp', width: 438, height: 584 },
      hero: { src: '/shop/cdd/hero-v2.webp', width: 1200, height: 853 },
      pages: [
        { src: '/shop/cdd/p1.webp', label: 'กฎหมายทั้งฉบับในหน้าเดียว ก่อนอ่านรายมาตรา' },
        { src: '/shop/cdd/p2.webp', label: 'รัฐธรรมนูญเป็นผัง เห็นทุกหมวดในภาพเดียว' },
        { src: '/shop/cdd/p3.webp', label: 'ขั้นตอนวินัย ไล่ทีละขั้นพร้อมเลขมาตรา' },
        { src: '/shop/cdd/p4.webp', label: 'องค์กรอิสระ 5 องค์กร เทียบในตารางเดียว' },
        { src: '/shop/cdd/p5.webp', label: 'แบบฝึกท้ายบท เฉลยบอกเหตุผลและมาตรา' }
      ]
    },
    pitch:
      'ครบทุกหมวดที่ประกาศรับสมัครพัฒนากร 18 ธ.ค. 2569 ระบุไว้ เรียงบทตามประกาศ แบ่งเป็น 4 เล่มให้เปิดในมือถือได้สบาย กฎหมาย 12 ฉบับสรุปครบทุกหมวดของตัวบท รวมฉบับแก้ไขล่าสุด ทุกตัวเลขบอกเลขมาตราหรือข้อไว้ข้าง ๆ และทุกบทกฎหมายเปิดด้วยภาพรวมทั้งฉบับในหน้าเดียว',
    highlights: [
      { title: 'ครบ 5 หมวดตามประกาศ', desc: 'แนวคิดพัฒนาชุมชน เรื่องของกรม กฎหมาย 12 ฉบับ ยุทธศาสตร์ชาติและนโยบาย เศรษฐกิจ สังคม การเมือง และเตรียมสัมภาษณ์' },
      { title: 'กฎหมาย 12 ฉบับ ครบทุกหมวด', desc: 'รัฐธรรมนูญ ข้าราชการพลเรือน จัดซื้อจัดจ้าง ระเบียบพัสดุ สารบรรณ และอีก 7 ฉบับ รวมฉบับแก้ไขล่าสุด ทุกตัวเลขบอกเลขมาตรา' },
      { title: 'ภาพรวมก่อนรายละเอียด', desc: 'ทุกบทกฎหมายเปิดด้วยผังความคิด ผังตัดสินใจ หรือบันได ให้เห็นทั้งฉบับก่อนอ่านทีละมาตรา' },
      { title: 'แบบฝึก 566 ข้อ', desc: 'ท้ายทุกบท เขียนเองทุกข้อ มีคำตอบถูกข้อเดียว เฉลยบอกเหตุผลและมาตรา ตรวจกับตัวบทอีกรอบโดยผู้ตรวจแยก' },
      { title: 'แยก 4 เล่ม เปิดในมือถือได้', desc: 'ซื้อครั้งเดียวได้ครบ 4 ไฟล์ ไฟล์ละไม่เกิน 26 MB แต่ละเล่มมีปกและสารบัญของตัวเอง' }
    ],
    toc: [
      { title: 'เล่ม 1 หัวใจพัฒนากร (หมวด 5.1–5.2)', points: ['แนวคิด ปรัชญา หลักการ กระบวนการพัฒนาชุมชน', 'เวทีประชาคม แผนชุมชน อช. ศอช.', 'ประวัติ ภารกิจ โครงสร้างกรม วิสัยทัศน์ ค่านิยม', 'จปฐ. กชช. 2ค OTOP ทุนชุมชน หมู่บ้านเศรษฐกิจพอเพียง'] },
      { title: 'เล่ม 2 รากฐานรัฐไทย (หมวด 5.3 บท 3–7)', points: ['รัฐธรรมนูญ 2560 ครบ 16 หมวดและบทเฉพาะกาล', 'พ.ร.บ.ระเบียบบริหารราชการแผ่นดิน', 'พ.ร.บ.ข้อมูลข่าวสารของราชการ', 'พ.ร.บ.ระเบียบข้าราชการพลเรือน', 'พ.ร.บ.คุ้มครองข้อมูลส่วนบุคคล'] },
      { title: 'เล่ม 3 กติกางานราชการ (หมวด 5.3 บท 8–14)', points: ['พ.ร.บ.จัดซื้อจัดจ้าง และระเบียบกระทรวงการคลังว่าด้วยพัสดุ', 'พ.ร.ฎ.บริหารกิจการบ้านเมืองที่ดี', 'ระเบียบรักษาความลับ และระเบียบงานสารบรรณ', 'ประมวลจริยธรรม และข้อกำหนดจริยธรรม พช.'] },
      { title: 'เล่ม 4 มองไกลถึงวันสอบ (หมวด 5.4–5.5 และสัมภาษณ์)', points: ['ยุทธศาสตร์ชาติ 20 ปี และแผน 3 ระดับ', 'นโยบายรัฐบาล และแผนปฏิบัติราชการมหาดไทย', 'เศรษฐกิจ สังคม การเมือง และเหตุการณ์ปัจจุบัน', 'สัมภาษณ์ 100 คะแนน และหน้าทบทวนก่อนสอบ'] }
    ],
    forWho: [
      'คนเตรียมสอบนักวิชาการพัฒนาชุมชนปฏิบัติการ (พัฒนากร) กรมการพัฒนาชุมชน รอบประกาศ 18 ธ.ค. 2569',
      'คนที่อยากได้ชุดเดียวครบทุกหมวดตามประกาศ ไม่ต้องหาเอกสารเอง',
      'คนที่อ่านกฎหมายไม่ไหว อยากเห็นภาพรวมทั้งฉบับก่อนลงรายมาตรา'
    ],
    faqs: [
      { q: 'ซื้อแล้วได้อะไร', a: 'ได้ไฟล์ PDF 4 เล่ม รวม 435 หน้า ดาวน์โหลดแยกทีละเล่มจากหน้านี้ได้ทันทีหลังชำระเงิน และกลับมาโหลดซ้ำได้ตลอด' },
      { q: 'ทำไมแบ่ง 4 เล่ม', a: 'ถ้ารวมเป็นไฟล์เดียวจะใหญ่ราว 60 MB เปิดในมือถือช้า แยกเป็น 4 ไฟล์ ไฟล์ละไม่เกิน 26 MB เลขหน้าต่อกันทั้งชุด' },
      { q: 'ข้อมูลเป็นปัจจุบันไหม', a: 'กฎหมายตรวจกับตัวบทฉบับรวมแก้ไขล่าสุด ส่วนตัวเลขเศรษฐกิจ การเมือง และผู้บริหาร เป็นข้อมูล ณ 21 ธ.ค. 2569 ทุกตัวเลขบอกวันที่ไว้ ถ้ามีการแก้ไข เราอัปเดตไฟล์ในหน้านี้ คนที่ซื้อแล้วโหลดฉบับใหม่ได้ฟรี' },
      { q: 'จ่ายเงินช่องทางไหนได้บ้าง', a: 'จ่ายผ่านหน้าชำระเงินของ Stripe รองรับบัตรและ PromptPay' },
      { q: 'ต้องสมัครสมาชิกไหม', a: 'ต้องเข้าสู่ระบบก่อนซื้อ เพื่อผูกสิทธิ์ดาวน์โหลดไว้กับบัญชีของคุณ' },
      { q: 'ส่งต่อไฟล์ให้เพื่อนได้ไหม', a: 'ขอให้ใช้ส่วนตัว ถ้าเพื่อนอยากได้ ชวนมาซื้อในราคาเดียวกันได้' }
    ],
    freeSample: { label: 'ลองทำข้อสอบพัฒนากรบนเว็บฟรีก่อน', href: '/courses/cdd/exams' },
    ogImage: '/og/shop-cdd-pattanakorn-v2.png'
  },
  {
    slug: 'kp-vocab',
    kind: 'sheet',
    productId: 'sheet_kp_vocab',
    status: 'on_sale',
    giftFor: 'kp-full',
    category: 'สรุปเตรียมสอบรายสนาม',
    exams: ['kp'],
    title: 'เล่มคำศัพท์ ก.พ. 3,000 คำ (ของขวัญสมาชิก)',
    shortTitle: 'เล่มคำศัพท์ 3,000 คำ',
    subtitle: 'เล่ม 4 ของชุดเตรียมสอบ ก.พ. ภาค ก 3+1 เล่ม',
    priceThb: 0,
    pages: 'PDF 215 หน้า · 18 หมวด · ดัชนี A ถึง Z',
    updated: 'ธ.ค. 2569',
    file: 'kp-vocab.pdf',
    downloadName: 'SlothMove-KP-Vocab-3000.pdf',
    cover: { lines: ['คำศัพท์', '3,000 คำ'], layout: 'table', tint: '#c2410c', note: 'ของขวัญสมาชิก' },
    mockup: {
      thumb: { src: '/shop/kp/vocab-thumb-v2.webp', width: 438, height: 584 },
      hero: { src: '/shop/kp/vocab-hero-v2.webp', width: 1200, height: 853 },
      pages: [{ src: '/shop/kp/p5.webp', label: 'ทุกคำมีคำอ่าน ความหมาย และประโยคตัวอย่าง' }]
    },
    pitch:
      'ของขวัญสำหรับสมาชิกรุ่นแรกของ SlothMove คำศัพท์ 3,000 คำ จัด 18 หมวด เริ่มจากงานและราชการ ทุกคำมีคำอ่าน ความหมาย และประโยคตัวอย่างพร้อมคำแปล ท้ายเล่มมีดัชนี A ถึง Z',
    highlights: [
      { title: '3,000 คำ แปลไทยทุกคำ', desc: 'มีคำอ่าน ชนิดคำ และประโยคตัวอย่างพร้อมคำแปลทุกคำ' },
      { title: '18 หมวด', desc: 'เริ่มจากงาน เงิน รัฐบาลและกฎหมาย ข่าว การศึกษา' },
      { title: 'ดัชนี A ถึง Z', desc: 'เจอคำไม่รู้ เปิดดัชนีแล้วไปหน้านั้นได้เลย' }
    ],
    toc: [{ title: 'เล่มคำศัพท์', points: ['18 หมวดคำศัพท์', 'ดัชนี A ถึง Z'] }],
    forWho: ['สมาชิก SlothMove ที่สมัครถึงวันที่ 15 ธ.ค. 2569'],
    faqs: [
      { q: 'ใครดาวน์โหลดได้', a: 'สมาชิกที่สมัครถึงวันที่ 15 ธ.ค. 2569 เข้าสู่ระบบด้วยบัญชีเดิมแล้วกดดาวน์โหลดได้เลย' },
      { q: 'ไม่ใช่สมาชิกรุ่นแรก ได้เล่มนี้ไหม', a: 'ได้ เล่มนี้อยู่ในชุดเตรียมสอบ ก.พ. ภาค ก 3+1 เล่ม' }
    ],
    ogImage: '/og/shop-kp-full-v2.png'
  }
];

// Filter chips on /shop, in display order.
export const SHOP_EXAMS: { id: string; label: string }[] = [
  { id: 'kp', label: 'ก.พ.' },
  { id: 'police', label: 'นายสิบตำรวจ' },
  { id: 'onwr', label: 'สทนช.' },
  { id: 'nesdc', label: 'สศช.' },
  { id: 'pat', label: 'กทท.' },
  { id: 'cdd', label: 'พัฒนากร' }
];

// Products shown on /shop and in the sitemap.
export const LISTED_PRODUCTS = PRODUCTS.filter((product) => !product.giftFor);

export function getProduct(slug: string) {
  return PRODUCTS.find((product) => product.slug === slug) ?? null;
}

// Paid book for each course that has one (shown under its notes and exam results). Other courses keep the coffee popup.
const COURSE_PRODUCT: Record<string, string> = { onwr: 'onwr-full' };
export function pitchProductFor(courseId?: string): ShopProduct | undefined {
  const slug = courseId ? COURSE_PRODUCT[courseId] : undefined;
  const product = slug ? getProduct(slug) : undefined;
  return product?.status === 'on_sale' ? product : undefined;
}

export function getProductByProductId(productId: string) {
  return PRODUCTS.find((product) => product.productId === productId) ?? null;
}

export const formatThb = (value: number) => `${value.toLocaleString('th-TH')} บาท`;
