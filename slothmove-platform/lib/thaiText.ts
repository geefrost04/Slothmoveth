// Thai line-break helpers. Browsers split Thai with a dictionary, which often breaks compounds
// ("ไม่|เกิน", "ภาค|รัฐ", "ยุทธศาสตร์|ชาติ") and separates numbers from their units ("4 | ปี").
// thaiWrap() keeps those together: a no-break space after numbers and word joiners (U+2060)
// inside common compounds. Word joiners are invisible and never placed before a Thai combining mark.

const WJ = '⁠';
const NBSP = ' ';

// Compounds that read badly when split across lines. Longer entries first so they win over parts.
const COMPOUNDS = [
  'ผู้มีส่วนได้ส่วนเสีย', 'เลขานุการ', 'สำนักงาน', 'กฎหมาย', 'วัตถุประสงค์', 'กระบวนการ', 'ราชกิจจานุเบกษา', 'สำนักนายกรัฐมนตรี', 'ผู้ว่าราชการจังหวัด', 'ยุทธศาสตร์ชาติ',
  'นายกรัฐมนตรี', 'พนักงานราชการ', 'ทรัพยากรน้ำ', 'ไม่น้อยกว่า', 'คณะกรรมการ', 'ลูกบาศก์เมตร', 'ไม่ต่ำกว่า',
  'ออกใบอนุญาต', 'กฎกระทรวง', 'อุตสาหกรรม', 'สาธารณภัย', 'ผลประโยชน์', 'อนุกรรมการ', 'บริหารจัดการ', 'ระยะคืนทุน', 'ระยะเวลา', 'ยุทธศาสตร์', 'เป้าประสงค์', 'ใบอนุญาต', 'สารสนเทศ', 'ความคิดเห็น', 'ระบบนิเวศ', 'ดำเนินการ', 'รับผิดชอบ', 'ท่องเที่ยว', 'กลั่นกรอง', 'ผู้ใช้น้ำ', 'ครัวเรือน', 'เห็นชอบ', 'หน่วยงาน', 'แผนงาน', 'โครงการ', 'สาธารณะ', 'จัดสรร', 'กำหนด', 'รายงาน', 'คืนทุน', 'คุ้มค่า', 'คู่สมรส', 'แม่น้ำ', 'ป่าต้นน้ำ', 'กลยุทธ์', 'เป้าหมาย', 'ผู้บังคับบัญชา', 'ยุติธรรม', 'ธรรมาภิบาล', 'ตัวบท', 'วรรคสอง', 'วรรคหนึ่ง', 'วรรคสาม', 'ห้ามทำลาย', 'น้ำประปา', 'ประชาชน', 'กรรมการ', 'ข้าราชการ', 'ส่วนราชการ', 'มีส่วนร่วม', 'องค์ประชุม', 'ภาวะน้ำแล้ง', 'แผนแม่บท', 'ประเมินผล',
  'ติดตามผล', 'งบประมาณ', 'ใบอนุญาต', 'น้ำบาดาล', 'วิสัยทัศน์', 'เลขาธิการ', 'วันทำการ', 'ตัวชี้วัด', 'รัฐมนตรี',
  'ผู้รักษาการ', 'สัญญาจ้าง', 'การสรรหา', 'การประชุม', 'ว่าด้วย', 'ข้อเขียน', 'ไม่เกิน', 'ภาครัฐ', 'ลุ่มน้ำ', 'น้ำท่วม', 'น้ำแล้ง', 'ล้านบาท', 'ล้านไร่', 'วันสอบ', 'สัมภาษณ์'
];

// Thai marks that combine with the previous letter; a joiner must not split them off.
const COMBINING = /[ัำ-ฺ็-๎]/;

function glue(word: string) {
  let out = '';
  for (let i = 0; i < word.length; i += 1) {
    out += word[i];
    const next = word[i + 1];
    if (next && !COMBINING.test(next)) out += WJ;
  }
  return out;
}

const GLUED = [...new Set(COMPOUNDS)].sort((a, b) => b.length - a.length).map((word) => [word, glue(word)] as const);

const ZWSP = '\u200B';
const THAI = /[ก-๎]/;

// A glued compound makes the browser's Thai dictionary mis-split its neighbours ("สำนักงา|น"), so each one is
// fenced with zero-width spaces. Pure string matching (no Intl.Segmenter) so server and browser render the same text.
export function thaiWrap(text: string): string {
  // "V-ing", "V-s" and endings such as "-ing" stay in one piece.
  return wrapThai(text)?.replace(/(^|[^A-Za-z0-9])(V?)-(?=(?:ing|ed|s|es|er|est|ly)(?![A-Za-z]))/g, `$1$2-${WJ}`);
}

function wrapThai(text: string): string {
  if (!text || !/[฀-๿\d]/.test(text)) return text;
  const out = text.replace(/(\d)[ \t]+(?=[^\s·|/–—\-+=×÷<>(])/g, `$1${NBSP}`);
  if (out.includes(WJ) || !GLUED.some(([word]) => out.includes(word))) return out;
  let result = '';
  let at = 0;
  while (at < out.length) {
    const hit = GLUED.find(([word]) => out.startsWith(word, at) && !COMBINING.test(out[at + word.length] ?? ''));
    if (!hit) {
      result += out[at];
      at += 1;
      continue;
    }
    if (at > 0 && THAI.test(out[at - 1]) && !/[เแโใไ]/.test(out[at - 1]) && !result.endsWith(ZWSP)) result += ZWSP;
    result += hit[1];
    at += hit[0].length;
    if (at < out.length && THAI.test(out[at])) result += ZWSP;
  }
  return result;
}

/** Applies thaiWrap to every string in a plain data object, skipping identifier-like keys. */
export function thaiWrapDeep<T>(value: T, skipKeys: ReadonlySet<string> = DEFAULT_SKIP): T {
  if (typeof value === 'string') return thaiWrap(value) as T;
  if (Array.isArray(value)) return value.map((item) => thaiWrapDeep(item, skipKeys)) as T;
  if (value && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value as Record<string, unknown>).map(([key, item]) => [key, skipKeys.has(key) ? item : thaiWrapDeep(item, skipKeys)])
    ) as T;
  }
  return value;
}

const DEFAULT_SKIP = new Set(['slug', 'sectionType', 'type', 'tone', 'id', 'href', 'icon']);
