// Flashcard types and topics. The word list follows the Oxford 3000 as a checklist only; every meaning, phonetic,
// example, translation and note is written by SlothMove (never copied from a dictionary). Levels are the list's CEFR levels.
export type VocabLevel = 'A1' | 'A2' | 'B1' | 'B2';
export type VocabTheme =
  | 'people' | 'body' | 'food' | 'home' | 'work' | 'money' | 'travel' | 'education' | 'society'
  | 'news' | 'nature' | 'tech' | 'feelings' | 'time' | 'leisure' | 'actions' | 'describe' | 'grammar';

export type VocabWord = {
  id: string;
  word: string;
  pos: string;
  level: VocabLevel;
  theme: VocabTheme;
  emoji: string;
  ipa: string;
  th: string;
  ex: { en: string; th: string };
  /** One-line memory aid: word parts first, a Thai sound link only when it fits naturally. */
  tip?: string;
  /** How Thai speakers already use the word, e.g. "รถไฟดีเลย์". */
  loan?: string;
  /** Verb forms, e.g. "apply → applied → applied → applying". */
  forms?: string;
  formsNote?: string;
  irregular?: boolean;
  family?: { w: string; pos: string; th: string }[];
  pairs?: { p: string; ex: string }[];
  confuse?: string;
  more?: { en: string; th: string };
};

/** Small per-word record for the topic picker and round building (public/vocab/index.json). */
export type VocabIndexItem = Pick<VocabWord, 'id' | 'word' | 'level' | 'theme' | 'emoji'>;

export const VOCAB_TOTAL = 3000;

export const THEME_ORDER: VocabTheme[] = ['work', 'money', 'society', 'news', 'education', 'travel', 'body', 'food', 'home', 'people', 'feelings', 'nature', 'tech', 'leisure', 'time', 'actions', 'describe', 'grammar'];

export const THEMES: Record<VocabTheme, string> = {
  people: 'คนและครอบครัว',
  body: 'ร่างกายและสุขภาพ',
  food: 'อาหาร',
  home: 'บ้านและชีวิตประจำวัน',
  work: 'งานและที่ทำงาน',
  money: 'เงินและการซื้อขาย',
  travel: 'การเดินทางและสถานที่',
  education: 'การศึกษา',
  society: 'รัฐบาล กฎหมาย สังคม',
  news: 'ข่าวและเหตุการณ์',
  nature: 'ธรรมชาติและสิ่งแวดล้อม',
  tech: 'เทคโนโลยีและสื่อ',
  feelings: 'ความรู้สึกและนิสัย',
  time: 'เวลา ตัวเลข ปริมาณ',
  leisure: 'กีฬา ศิลปะ งานอดิเรก',
  actions: 'กริยาที่ใช้บ่อย',
  describe: 'คำบรรยายลักษณะ',
  grammar: 'คำเล็กที่ใช้บ่อย'
};

type Meta = { emoji: string; color: string; deep: string; soft: string; blurb: string };
export const THEME_META: Record<VocabTheme, Meta> = {
  work: { emoji: '💼', color: '#4263eb', deep: '#2f44b4', soft: '#edf2ff', blurb: 'สมัครงาน ประชุม เงินเดือน' },
  money: { emoji: '💰', color: '#e8590c', deep: '#b8440a', soft: '#fff4e6', blurb: 'ซื้อ จ่าย ยืม ราคา' },
  society: { emoji: '🏛️', color: '#5f3dc4', deep: '#462c96', soft: '#f3f0ff', blurb: 'รัฐบาล กฎหมาย สิทธิ' },
  news: { emoji: '📰', color: '#7048e8', deep: '#5235b5', soft: '#f3f0ff', blurb: 'ข่าว เหตุการณ์ ภัยพิบัติ' },
  education: { emoji: '🎓', color: '#1971c2', deep: '#135692', soft: '#e7f5ff', blurb: 'เรียน สอบ มหาวิทยาลัย' },
  travel: { emoji: '✈️', color: '#0c8599', deep: '#0a6574', soft: '#e3fafc', blurb: 'เดินทาง จอง สถานที่' },
  body: { emoji: '🩺', color: '#d6336c', deep: '#a61e4d', soft: '#fff0f6', blurb: 'ร่างกาย ป่วย ยา หมอ' },
  food: { emoji: '🍜', color: '#f08c00', deep: '#b86b00', soft: '#fff9db', blurb: 'อาหาร ทำครัว ร้านอาหาร' },
  home: { emoji: '🏠', color: '#2b8a3e', deep: '#1e6b2f', soft: '#ebfbee', blurb: 'บ้าน ของใช้ กิจวัตร' },
  people: { emoji: '👨‍👩‍👧', color: '#c2255c', deep: '#931c46', soft: '#fff0f6', blurb: 'ครอบครัว เพื่อน คนรอบตัว' },
  feelings: { emoji: '😊', color: '#e64980', deep: '#b0365f', soft: '#fff0f6', blurb: 'อารมณ์ นิสัย ความคิด' },
  nature: { emoji: '🌿', color: '#2f9e44', deep: '#237a34', soft: '#ebfbee', blurb: 'อากาศ สัตว์ สิ่งแวดล้อม' },
  tech: { emoji: '💻', color: '#1c7ed6', deep: '#1562a8', soft: '#e7f5ff', blurb: 'คอมพิวเตอร์ อินเทอร์เน็ต สื่อ' },
  leisure: { emoji: '⚽', color: '#0ca678', deep: '#08805c', soft: '#e6fcf5', blurb: 'กีฬา ดนตรี ศิลปะ' },
  time: { emoji: '⏰', color: '#495057', deep: '#343a40', soft: '#f1f3f5', blurb: 'วัน เวลา จำนวน' },
  actions: { emoji: '🏃', color: '#d9480f', deep: '#a8380b', soft: '#fff4e6', blurb: 'กริยาทั่วไปในชีวิตประจำวัน' },
  describe: { emoji: '🎨', color: '#9c36b5', deep: '#76288a', soft: '#f8f0fc', blurb: 'คุณศัพท์ กริยาวิเศษณ์' },
  grammar: { emoji: '🔗', color: '#3b5bdb', deep: '#2c44a6', soft: '#edf2ff', blurb: 'บุพบท สรรพนาม คำเชื่อม' }
};
