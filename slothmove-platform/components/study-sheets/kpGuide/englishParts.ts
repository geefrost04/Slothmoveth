import type { SarabanLesson } from '../sarabanLessonData';

// ก.พ. ภาค ก ภาษาอังกฤษ ฉบับย่อ: ภาพรวม, Conversation, Vocabulary, Reading และทบทวนก่อนสอบ.
// ใช้คู่กับ Grammar ใน englishShort.ts. แต่ละหน้าอ่านจบในราว 5 นาทีบนมือถือ.
// All names, organisations, passages and questions are invented (ข้อมูลสมมติ).

type Page = Omit<SarabanLesson, 'slug' | 'chapterNo' | 'sectionType'>;

const RULE = ['เห็นแบบนี้', 'ตอบ', 'ตัวอย่าง'];
const WORKED = ['ระดับ', 'โจทย์', 'ตอบ', 'คิดแบบนี้'];

const CV_METHOD = { label: 'วิธีทำทุกข้อ', value: 'อ่านประโยคหลังช่อง → ดูว่าอีกฝ่ายทำอะไร (ขอบคุณ ขอโทษ ขอร้อง ชวน ถาม) → เลือกคำตอบที่เข้าคู่', note: 'ถ้าหลังช่องไม่มีประโยค ให้ดูประโยคก่อนช่องแทน' };
const VOCAB_METHOD = { label: 'วิธีทำทุกข้อ', value: 'อ่านทั้งประโยค → หาคำสัญญาณ (that is, such as, but, and) → ลองแทนคำตอบในประโยค', note: 'ไม่รู้ศัพท์ก็เดาได้ ถ้าใช้คำรอบ ๆ ช่วย' };
const RD_METHOD = { label: 'วิธีทำทุกข้อ', value: 'อ่านคำถามก่อน → สแกนหาคำสำคัญ → อ่านประโยครอบ ๆ → เลือกตัวที่ความหมายตรง', note: 'ตัวเลือกที่ถูกมักใช้คำต่างจากในเรื่อง แต่ความหมายเท่ากัน' };

const page = (slug: string, chapterNo: number, p: Page, sectionType: SarabanLesson['sectionType'] = 'chapter'): SarabanLesson => ({ slug, chapterNo, sectionType, ...p });

// ─────────────────────────────── ภาพรวม ───────────────────────────────

export const INTRO_PAGE: SarabanLesson = page('kp-english-intro', 1, {
  title: 'ภาพรวมข้อสอบอังกฤษ ก.พ.',
  kicker: 'ภาษาอังกฤษ · เริ่มที่นี่',
  heroTitle: 'ข้อสอบอังกฤษมี 4 ส่วน',
  lead: 'รู้ก่อนว่าแต่ละส่วนหน้าตาเป็นอย่างไร แล้วอ่านตามลำดับที่แนะนำ',
  goals: ['บอกได้ว่าข้อสอบมี 4 ส่วนอะไรบ้าง', 'ดูโจทย์แล้วรู้ว่าเป็นส่วนไหน', 'มีลำดับอ่านและวิธีใช้โน้ตชุดนี้'],
  story: [
    'ข้อสอบอังกฤษ ก.พ. ภาค ก มีราว **25 ข้อ** แบ่งเป็น 4 ส่วน คือ **Conversation** (บทสนทนา) **Vocabulary** (คำศัพท์) **Grammar/Structure** (ไวยากรณ์) และ **Reading** (อ่านจับใจความ) จำนวนข้อแต่ละส่วนเป็น**ตัวเลขโดยประมาณจากแนวข้อสอบที่ผ่านมา** ไม่ใช่ประกาศทางการ',
    'แต่ละส่วนใช้วิธีคิดต่างกัน ถ้าดูตัวเลือกแล้วรู้ทันทีว่าเป็นส่วนไหน จะตอบได้เร็วขึ้นมาก โน้ตชุดนี้จึงแยกหน้าตามส่วน และทุกหน้ามี**วิธีทำทุกข้อ**สั้น ๆ ไว้ด้านบน'
  ],
  check: [
    { q: 'ข้อสอบอังกฤษมีกี่ส่วน', a: '**4 ส่วน** Conversation, Vocabulary, Grammar, Reading' },
    { q: 'โจทย์เป็น A: ... B: ___ คือส่วนไหน', a: '**Conversation**' },
    { q: 'ตัวเลือกเป็น go, goes, went, gone คือส่วนไหน', a: '**Grammar** เพราะเป็นคำเดียวกันคนละรูป' }
  ],
  quick: [
    'ทั้งหมดราว **25 ข้อ** (ประมาณจากแนวข้อสอบที่ผ่านมา)',
    '**Conversation** บทสนทนา A กับ B เลือกประโยคที่ตอบเข้าคู่',
    '**Vocabulary** เลือกความหมายหรือคำที่เข้ากับประโยค',
    '**Grammar** ตัวเลือกเป็นคำเดียวกันคนละรูป ดูโครงสร้าง',
    '**Reading** อ่านเรื่องสั้นหรือยาว แล้วตอบคำถาม',
    'ลำดับอ่าน: Conversation → Vocabulary → Grammar → Reading และฝึกศัพท์ทุกวัน'
  ],
  formula: { label: 'วิธีทำทุกข้อ', value: 'ดูตัวเลือกก่อน → รู้ว่าเป็นส่วนไหน → ใช้วิธีของส่วนนั้น', note: 'ไม่ต้องแปลทุกคำ ดูแค่สิ่งที่โจทย์ถาม' },
  recall: [
    { label: 'Conversation', value: 'A: ... B: ___ ดู**ประโยคหลังช่อง**' },
    { label: 'Vocabulary', value: 'ใช้**คำรอบ ๆ** เดาความหมาย' },
    { label: 'Grammar', value: 'ตัวเลือก**คำเดียวกันคนละรูป**' },
    { label: 'Reading', value: 'อ่าน**คำถามก่อน**เรื่อง' }
  ],
  blocks: [
    {
      type: 'table',
      title: 'เห็นแบบนี้ ตอบแบบนี้',
      intro: 'จำนวนข้อเป็นตัวเลขประมาณจากแนวข้อสอบที่ผ่านมา ไม่ใช่ประกาศทางการ',
      columns: RULE,
      rows: [
        ['บทสนทนา **A: ... B: ___** (ราว 5 ข้อ)', '**Conversation** ดูว่าอีกฝ่ายพูดอะไร แล้วเลือกคำตอบที่เข้าคู่', 'A: Thank you. B: **You’re welcome.** ขอบคุณ / ด้วยความยินดี · A: I’m sorry I’m late. B: **That’s all right.** ขอโทษที่มาสาย / ไม่เป็นไร'],
        ['คำ**ตัวหนา**หรือขีดเส้นใต้ ถามความหมาย (ราว 5 ข้อ)', '**Vocabulary** ใช้คำรอบ ๆ ช่วยเดา', 'The fee is **mandatory**; everyone must pay. ค่าธรรมเนียมเป็นภาคบังคับ ทุกคนต้องจ่าย · The room was **spacious**, not small at all. ห้องกว้างขวาง ไม่เล็กเลย'],
        ['ตัวเลือกเป็น**คำเดียวกันคนละรูป** (ราว 5 ถึง 10 ข้อ)', '**Grammar** ดูคำหน้าและหลังช่อง', 'She ___ here since 2020. (work, works, has worked) เธอทำงานที่นี่ตั้งแต่ปี 2020 · The man ___ called you is my boss. (who, which) ผู้ชายที่โทรหาคุณคือหัวหน้าฉัน'],
        ['มีเรื่องให้อ่าน แล้วมีคำถามหลายข้อ (ราว 5 ถึง 10 ข้อ)', '**Reading** อ่านคำถามก่อน แล้วสแกนหาคำตอบ', 'What is the memo mainly about? บันทึกนี้เกี่ยวกับอะไรเป็นหลัก · When will the office close? สำนักงานจะปิดเมื่อไร']
      ]
    },
    {
      type: 'steps',
      title: 'ลำดับอ่านและวิธีใช้โน้ตชุดนี้',
      items: [
        { title: '1. Conversation', desc: 'สำนวนมีชุดจำกัด จำคู่ถามตอบได้ไว เก็บคะแนนได้เร็ว' },
        { title: '2. Vocabulary', desc: 'เรียนวิธีเดาศัพท์ แล้วฝึกการ์ดคำศัพท์ทุกวันวันละนิด' },
        { title: '3. Grammar', desc: 'อ่านหน้า Grammar ทีละเรื่อง ทำตัวอย่างและลองทำให้ครบ' },
        { title: '4. Reading', desc: 'ฝึกอ่านคำถามก่อน และสแกนหาชื่อ วันที่ ตัวเลข' },
        { title: 'ในแต่ละหน้า', desc: 'อ่าน **อ่านแค่นี้ก่อน** → ดูตาราง → ปิดเฉลยแล้วลองทำ → ทวนกล่องจำก่อนนอน' }
      ]
    }
  ],
  traps: [
    { wrong: 'คิดว่าจำนวนข้อแต่ละส่วนตายตัว', right: 'เป็นตัวเลข**โดยประมาณ**จากแนวข้อสอบที่ผ่านมา อาจต่างไปในแต่ละปี' },
    { wrong: 'อ่าน Reading ทุกคำตั้งแต่ต้นจนจบก่อนดูคำถาม', right: 'อ่าน**คำถามก่อน** แล้วค่อยหาคำตอบในเรื่อง' }
  ],
  quiz: [
    { q: 'ข้อสอบอังกฤษ ก.พ. ภาค ก มีราวกี่ข้อ (จากแนวข้อสอบที่ผ่านมา)', choices: ['10 ข้อ', '25 ข้อ', '50 ข้อ', '100 ข้อ'], answer: 1, why: 'ราว **25 ข้อ** เป็นตัวเลขประมาณ ไม่ใช่ประกาศทางการ' },
    { q: 'โจทย์เป็น A: Thank you for your help. B: ___ อยู่ส่วนไหน', choices: ['Reading', 'Grammar', 'Conversation', 'Vocabulary'], answer: 2, why: 'เป็นบทสนทนา A กับ B → **Conversation**' },
    { q: 'ตัวเลือกเป็น go, goes, went, gone อยู่ส่วนไหน', choices: ['Conversation', 'Reading', 'Vocabulary', 'Grammar'], answer: 3, why: 'คำเดียวกันคนละรูป → **Grammar**' }
  ],
  summary: 'ข้อสอบมี 4 ส่วน รวมราว 25 ข้อ ดูตัวเลือกก่อนเพื่อรู้ว่าเป็นส่วนไหน แล้วใช้วิธีของส่วนนั้น'
});

// ─────────────────────────────── Conversation ───────────────────────────────

export const CONVERSATION_PAGES: SarabanLesson[] = [
  page('kp-english-cv1', 1, {
    title: 'Conversation · ทักทายและสำนวนสุภาพ',
    kicker: 'Conversation · เรื่องที่ 1',
    heroTitle: 'ทักทาย ขอบคุณ ขอโทษ ขอร้อง',
    lead: 'อีกฝ่ายพูดแบบไหน ก็มีคำตอบคู่ของมัน จำเป็นคู่แล้วตอบได้ทันที',
    goals: ['ตอบคำทักทายและ How are you? ได้', 'แยกคำตอบของ ขอบคุณ กับ ขอโทษ', 'รับและปฏิเสธคำเสนอหรือคำชวนอย่างสุภาพ'],
    story: [
      'คนไทยตอบทั้ง ขอบคุณ และ ขอโทษ ด้วยคำว่า **ไม่เป็นไร** ได้ แต่ภาษาอังกฤษแยกกัน ขอบคุณ → **You’re welcome / Not at all** ส่วนขอโทษ → **That’s all right / Never mind**',
      'ส่วนคำเสนอ (Would you like...?) ตอบ **Yes, please** หรือ **No, thank you** และคำชวนตอบ **I’d love to** ถ้าปฏิเสธให้บอกเหตุผลสั้น ๆ ต่อท้าย'
    ],
    check: [
      { q: 'A: Thank you. ตอบอะไร', a: '**You’re welcome.** หรือ **Not at all.**' },
      { q: 'A: I’m sorry. ตอบอะไร', a: '**That’s all right.** หรือ **Never mind.**' },
      { q: 'A: Would you like some tea? อยากได้ ตอบอะไร', a: '**Yes, please.**' }
    ],
    quick: [
      'How are you? → **Fine, thanks. And you?** · Not bad, thanks.',
      'Long time no see. → **Yes, it’s been ages.** How have you been?',
      'ขอบคุณ → **You’re welcome · Not at all · My pleasure**',
      'ขอโทษ → **That’s all right · Never mind · Don’t worry about it**',
      'Could you...? → **Sure · Certainly** · ปฏิเสธ I’m afraid I can’t...',
      'Would you like...? → **Yes, please · No, thank you** · ชวน → **I’d love to**'
    ],
    formula: CV_METHOD,
    recall: [
      { label: 'ขอบคุณ', value: '**You’re welcome · Not at all**' },
      { label: 'ขอโทษ', value: '**That’s all right · Never mind**' },
      { label: 'เสนอ', value: '**Yes, please · No, thank you**' },
      { label: 'ชวน', value: '**I’d love to** (but...)' }
    ],
    blocks: [
      {
        type: 'table',
        title: 'เห็นแบบนี้ ตอบแบบนี้',
        columns: RULE,
        rows: [
          ['**How are you? · How’s it going?**', '**Fine, thanks. And you?** · Not bad.', 'A: How are you today? B: **I’m fine, thank you. And you?** วันนี้สบายดีไหม / สบายดี ขอบคุณ แล้วคุณล่ะ · A: How’s it going? B: **Not bad, thanks.** เป็นอย่างไรบ้าง / ก็ดี ขอบคุณ'],
          ['**Long time no see.**', '**Yes, it’s been ages.** · How have you been?', 'A: Long time no see, Dao! B: **Yes, it’s been ages!** ไม่ได้เจอกันนานเลยดาว / ใช่ นานมากแล้ว · A: Long time no see. B: **I know! How have you been?** ไม่ได้เจอกันนาน / ใช่ แล้วเป็นอย่างไรบ้าง'],
          ['**Nice to meet you. · How do you do?**', '**Nice to meet you, too. · How do you do?**', 'A: Nice to meet you, Mr Chai. B: **Nice to meet you, too.** ยินดีที่ได้รู้จักคุณชัย / ยินดีที่ได้รู้จักเช่นกัน · A: How do you do? B: **How do you do?** ยินดีที่ได้รู้จัก (ตอบด้วยประโยคเดิม)'],
          ['**ขอบคุณ** Thank you. · Thanks a lot.', '**You’re welcome · Not at all · My pleasure · No problem**', 'A: Thanks for the ride. B: **No problem.** ขอบคุณที่ไปส่ง / ไม่เป็นไร · A: Thank you for your help. B: **My pleasure.** ขอบคุณที่ช่วย / ยินดีค่ะ'],
          ['**ขอโทษ** I’m sorry... · I apologise...', '**That’s all right · Never mind · Don’t worry about it**', 'A: Sorry I’m late. B: **That’s all right.** ขอโทษที่มาสาย / ไม่เป็นไร · A: I’m sorry I forgot your book. B: **Never mind.** ขอโทษที่ลืมหนังสือของคุณ / ช่างเถอะ'],
          ['**ขอร้อง** Could you...? · Can you...?', '**Sure · Certainly · Of course** · ปฏิเสธ **I’m afraid I can’t...**', 'A: Could you open the window? B: **Sure.** ช่วยเปิดหน้าต่างได้ไหม / ได้เลย · A: Can you help me tomorrow? B: **I’m afraid I can’t. I’m on leave.** พรุ่งนี้ช่วยฉันได้ไหม / เกรงว่าไม่ได้ ฉันลาหยุด'],
          ['**เสนอ** Would you like...? · Shall I...?', '**Yes, please · No, thank you · That’s very kind of you**', 'A: Would you like some coffee? B: **Yes, please.** รับกาแฟไหม / ค่ะ ขอบคุณ · A: Shall I carry your bag? B: **That’s very kind of you.** ให้ฉันถือกระเป๋าให้ไหม / ใจดีจังเลย'],
          ['**ชวน** Would you like to...? · Do you want to join us?', '**I’d love to.** · ปฏิเสธ **I’d love to, but...**', 'A: Would you like to join us for dinner? B: **I’d love to.** ไปกินข้าวเย็นด้วยกันไหม / อยากไปมาก · A: Do you want to come to the party? B: **I’d love to, but I have to work.** มางานเลี้ยงไหม / อยากไปนะ แต่ต้องทำงาน'],
          ['**อวยพร** Have a nice weekend. · Congratulations!', '**Thanks, you too. · Same to you. · Thank you.**', 'A: Have a nice weekend. B: **Thanks, you too.** ขอให้สุดสัปดาห์นี้ดีนะ / ขอบคุณ คุณก็เช่นกัน · A: Congratulations on your new job! B: **Thank you very much.** ยินดีกับงานใหม่ด้วย / ขอบคุณมาก']
        ]
      },
      {
        type: 'table',
        title: 'ตัวอย่างทำให้ดู 5 ข้อ',
        columns: WORKED,
        rows: [
          ['ง่าย', 'A: Thank you for your help. B: ___', '**You’re welcome.**', 'อีกฝ่ายขอบคุณ → ตอบรับคำขอบคุณ'],
          ['ง่าย', 'A: Nice to meet you. B: ___', '**Nice to meet you, too.**', 'ตอบด้วยประโยคเดิม + too'],
          ['กลาง', 'A: I’m sorry I’m late. B: ___', '**That’s all right.**', 'อีกฝ่ายขอโทษ ไม่ใช่ขอบคุณ จึงไม่ตอบ You’re welcome'],
          ['ระดับสอบ', 'A: Would you like some more rice? B: ___', '**No, thank you. I’m full.**', 'คำเสนอ ปฏิเสธด้วย No, thank you แล้วบอกเหตุผล'],
          ['ระดับสอบ', 'A: Have a nice weekend, Somchai. B: ___', '**Thanks, you too.**', 'คำอวยพร → ขอบคุณและอวยพรกลับ']
        ]
      },
      {
        type: 'drill',
        title: 'ลองทำ 5 ข้อ',
        intro: 'ดูว่า A กำลังทำอะไร แล้วค่อยเปิดเฉลย',
        items: [
          { tag: 'ทักทาย', q: 'A: Hi, Nida! Long time no see. B: ___', th: 'หวัดดีนิดา ไม่ได้เจอกันนานเลย', choices: ['You’re welcome.', 'Nice to meet you.', 'Yes, it’s been ages. How are you?', 'See you later.'], answer: 2, why: 'ไม่ได้เจอกันนาน → **Yes, it’s been ages.** · Nice to meet you ใช้ตอนพบกันครั้งแรก' },
          { tag: 'ขอบคุณ', q: 'A: Thank you so much for driving me home. B: ___', th: 'ขอบคุณมากที่ขับรถไปส่งที่บ้าน', choices: ['Not at all.', 'That’s too bad.', 'Never mind.', 'Yes, please.'], answer: 0, why: 'ตอบคำขอบคุณ → **Not at all.** · Never mind ใช้ตอบคำขอโทษ' },
          { tag: 'ขอโทษ', q: 'A: I’m sorry, I broke your pen. B: ___', th: 'ขอโทษนะ ฉันทำปากกาของคุณหัก', choices: ['You’re welcome.', 'My pleasure.', 'Congratulations.', 'Never mind. I have another one.'], answer: 3, why: 'ตอบคำขอโทษ → **Never mind.** · You’re welcome และ My pleasure ใช้ตอบคำขอบคุณ' },
          { tag: 'ขอร้อง', q: 'A: Could you pass me the salt, please? B: ___', th: 'ช่วยส่งเกลือให้หน่อยได้ไหม', choices: ['Yes, I could.', 'Sure. Here you are.', 'No, thanks.', 'I’m fine.'], answer: 1, why: 'ตอบรับคำขอร้อง → **Sure. Here you are.** (นี่ค่ะ) · Yes, I could ไม่ใช้ตอบคำขอร้อง' },
          { tag: 'ชวน', q: 'A: Would you like to join us for lunch? B: ___', th: 'ไปกินข้าวเที่ยงด้วยกันไหม', choices: ['Yes, I’d like.', 'No, I don’t.', 'I’d love to, but I have a meeting.', 'You’re welcome.'], answer: 2, why: 'ปฏิเสธคำชวนอย่างสุภาพ → **I’d love to, but...** · Yes, I’d like ผิดไวยากรณ์ ต้องเป็น Yes, I’d like to' }
        ]
      }
    ],
    traps: [
      { wrong: 'ตอบคำขอบคุณด้วย Never mind', right: 'Never mind ตอบคำ**ขอโทษ** · คำขอบคุณตอบ **You’re welcome / Not at all**' },
      { wrong: 'Could you help me? ตอบ Yes, I could.', right: 'Could you...? เป็นคำขอร้อง ตอบ **Sure / Certainly / Of course**' },
      { wrong: 'How do you do? ตอบ I’m fine.', right: 'ตอบด้วยประโยคเดิม **How do you do?**' }
    ],
    quiz: [
      { q: 'A: How do you do? B: ___', choices: ['How do you do?', 'I’m fine, thanks.', 'I do my work.', 'Well done.'], answer: 0, why: 'How do you do? ตอบด้วย**ประโยคเดิม**' },
      { q: 'A: Congratulations on your promotion! B: ___', choices: ['Never mind.', 'Thank you very much.', 'Not at all.', 'Same to you.'], answer: 1, why: 'มีคนแสดงความยินดี → **Thank you very much.**' },
      { q: 'A: Shall I carry that bag for you? B: ___', choices: ['Yes, you shall.', 'You’re welcome.', 'That’s very kind of you. Thanks.', 'I’m sorry.'], answer: 2, why: 'รับคำเสนอ → **That’s very kind of you.**' }
    ],
    summary: 'ขอบคุณตอบ You’re welcome, ขอโทษตอบ That’s all right, ขอร้องตอบ Sure, เสนอตอบ Yes, please และชวนตอบ I’d love to'
  }),

  page('kp-english-cv2', 2, {
    title: 'Conversation · ถามแบบนี้ ตอบแบบนี้',
    kicker: 'Conversation · เรื่องที่ 2',
    heroTitle: 'คำถามแบบไหน ตอบแบบไหน',
    lead: 'ดูคำแรกของคำถาม แล้วรู้ทันทีว่าคำตอบต้องเป็นข้อมูลชนิดไหน',
    goals: ['แยกคำถาม Yes/No กับคำถาม Wh- ได้', 'ตอบ How long, How often, How far, How much, How many ได้ถูก', 'ตอบ Would you mind...? และคำชวน Shall we...? ได้'],
    story: [
      'คำถามที่ขึ้นต้นด้วย **Do, Is, Can, Have, Did** ตอบด้วย Yes หรือ No ได้ แต่คำถามที่ขึ้นต้นด้วย **What, Where, When, Who, Why, How** ต้องตอบเป็น**ข้อมูล** ห้ามขึ้นต้นด้วย Yes หรือ No',
      'คำถามที่หลอกคนบ่อยคือ **Would you mind...?** แปลว่า คุณรังเกียจไหมถ้า... ถ้ายินดีต้องตอบ **No / Not at all / Of course not** (ไม่รังเกียจ) ไม่ใช่ Yes'
    ],
    check: [
      { q: 'Where do you work? ตอบ Yes, I do. ได้ไหม', a: '**ไม่ได้** ต้องตอบสถานที่ เช่น At the bank.' },
      { q: 'How often ถามอะไร', a: '**ความถี่** เช่น twice a week' },
      { q: 'Would you mind closing the door? ยินดีทำ ตอบอะไร', a: '**Not at all.** หรือ **Of course not.**' }
    ],
    quick: [
      '**Do/Is/Can/Did...?** → Yes/No + ประโยคสั้น',
      '**Wh-** → ข้อมูล ห้ามขึ้นด้วย Yes/No',
      '**How long** ระยะเวลา · **How often** ความถี่ · **How far** ระยะทาง',
      '**How much** ราคา/ของนับไม่ได้ · **How many** จำนวนนับได้',
      '**Would you mind...?** ยินดี → **Not at all / Of course not / No, go ahead**',
      '**Shall we / Why don’t we / How about** → **Good idea / Sounds great**'
    ],
    formula: CV_METHOD,
    recall: [
      { label: 'Wh-', value: 'ตอบ**ข้อมูล** ไม่ใช่ Yes/No' },
      { label: 'How long', value: '**ระยะเวลา** for, since' },
      { label: 'How often', value: '**ความถี่** once, twice, every' },
      { label: 'Would you mind', value: 'ยินดี = **Not at all**' }
    ],
    blocks: [
      {
        type: 'table',
        title: 'เห็นแบบนี้ ตอบแบบนี้',
        columns: RULE,
        rows: [
          ['**Do, Is, Can, Have, Did** + ...?', '**Yes/No** + ประโยคสั้น', 'A: Are you new here? B: **Yes, I am.** คุณมาใหม่หรือ / ใช่ · A: Did you call Ms Ploy? B: **No, not yet.** โทรหาคุณพลอยหรือยัง / ยังเลย'],
          ['**What, Where, When, Who, Why**', '**ข้อมูล** ตรงกับคำถาม', 'A: Where is the meeting? B: **In Room 3.** ประชุมที่ไหน / ห้อง 3 · A: Who signed the letter? B: **The director did.** ใครเซ็นจดหมาย / ผู้อำนวยการ'],
          ['**How long**', '**ระยะเวลา** for, since, about...', 'A: How long have you worked here? B: **For five years.** ทำงานที่นี่มานานเท่าไร / ห้าปี · A: How long does it take to get there? B: **About 20 minutes.** ไปถึงนั่นใช้เวลานานเท่าไร / ประมาณ 20 นาที'],
          ['**How often**', '**ความถี่** once, twice, every...', 'A: How often do you go to the gym? B: **Twice a week.** ไปยิมบ่อยแค่ไหน / สัปดาห์ละสองครั้ง · A: How often does the bus come? B: **Every ten minutes.** รถเมล์มาบ่อยแค่ไหน / ทุกสิบนาที'],
          ['**How far**', '**ระยะทาง** kilometres, metres', 'A: How far is the station? B: **About two kilometres.** สถานีอยู่ไกลแค่ไหน / ราวสองกิโลเมตร · A: How far is it to Ayutthaya? B: **It’s about 80 kilometres.** ไปอยุธยาไกลแค่ไหน / ราว 80 กิโลเมตร'],
          ['**How much / How many**', '**much** ราคา ของนับไม่ได้ · **many** จำนวนนับได้', 'A: How much is this shirt? B: **It’s 350 baht.** เสื้อตัวนี้ราคาเท่าไร / 350 บาท · A: How many people came? B: **About forty.** มากี่คน / ราวสี่สิบคน'],
          ['**Would you mind** + V-ing / if I...?', 'ยินดี **Not at all · Of course not · No, go ahead** · ไม่ยินดี **Sorry, but...**', 'A: Would you mind closing the door? B: **Not at all.** ช่วยปิดประตูได้ไหม / ได้เลย · A: Would you mind if I sat here? B: **No, please do.** ขอนั่งตรงนี้ได้ไหม / นั่งได้เลย'],
          ['**Could you / Can you** + V1...?', '**Sure · Certainly** · ไม่ได้ **I’m afraid...**', 'A: Could you send me the file? B: **Sure, I’ll do it now.** ส่งไฟล์ให้หน่อยได้ไหม / ได้ เดี๋ยวส่งเลย · A: Can you help me lift this box? B: **Sorry, my back hurts.** ช่วยยกกล่องนี้ได้ไหม / ขอโทษ ฉันปวดหลัง'],
          ['**Shall we / Why don’t we / How about** + V-ing / **Let’s**', '**Good idea · That sounds great · Sorry, I can’t**', 'A: Shall we take a break? B: **Good idea.** พักกันหน่อยไหม / ดีเลย · A: How about eating out tonight? B: **That sounds great.** คืนนี้ไปกินข้าวนอกบ้านไหม / ฟังดูดีมาก']
        ]
      },
      {
        type: 'table',
        title: 'ตัวอย่างทำให้ดู 5 ข้อ',
        columns: WORKED,
        rows: [
          ['ง่าย', 'A: Where do you work? B: ___', '**At the district office.**', 'Where ถามสถานที่ ตอบสถานที่'],
          ['ง่าย', 'A: Is this seat free? B: ___', '**Yes, it is. Please sit down.**', 'ขึ้นด้วย Is → ตอบ Yes/No ได้'],
          ['กลาง', 'A: How often do you visit your parents? B: ___', '**Once a month.**', 'How often ถามความถี่ ไม่ใช่ For a month'],
          ['ระดับสอบ', 'A: Would you mind waiting for a moment? B: ___', '**Not at all.**', 'ไม่รังเกียจ = ยินดีรอ'],
          ['ระดับสอบ', 'A: Why don’t we meet at the café after work? B: ___', '**That’s a good idea.**', 'Why don’t we เป็นคำชวน ไม่ได้ถามเหตุผล จึงไม่ตอบ Because...']
        ]
      },
      {
        type: 'drill',
        title: 'ลองทำ 5 ข้อ',
        intro: 'ดูคำแรกของคำถามก่อน แล้วค่อยเปิดเฉลย',
        items: [
          { tag: 'How long', q: 'A: How long have you lived in Phitsanulok? B: ___', th: 'คุณอยู่พิษณุโลกมานานเท่าไรแล้ว', choices: ['Every year.', 'Since 2019.', 'By bus.', 'Twice a week.'], answer: 1, why: 'How long ถามระยะเวลา → **Since 2019.** · Twice a week ตอบ How often' },
          { tag: 'Would you mind', q: 'A: Would you mind turning down the music? B: ___', th: 'ช่วยเบาเพลงลงหน่อยได้ไหม', choices: ['Yes, please.', 'Thank you.', 'You’re welcome.', 'Of course not.'], answer: 3, why: 'ยินดีทำ = ไม่รังเกียจ → **Of course not.**' },
          { tag: 'How far', q: 'A: How far is the hospital from here? B: ___', th: 'โรงพยาบาลอยู่ไกลจากที่นี่แค่ไหน', choices: ['About three kilometres.', 'About three hours ago.', 'Three times a day.', 'It costs 30 baht.'], answer: 0, why: 'How far ถามระยะทาง → **About three kilometres.**' },
          { tag: 'Yes/No', q: 'A: Did you finish the report? B: ___', th: 'คุณทำรายงานเสร็จหรือยัง', choices: ['In my office.', 'Tomorrow morning.', 'Yes, I sent it an hour ago.', 'Because I was busy.'], answer: 2, why: 'ขึ้นด้วย Did → ตอบ Yes/No → **Yes, I sent it an hour ago.**' },
          { tag: 'ชวน', q: 'A: How about going to the market this evening? B: ___', th: 'เย็นนี้ไปตลาดกันไหม', choices: ['Yes, I am.', 'That sounds good.', 'At six o’clock.', 'No, it isn’t.'], answer: 1, why: 'How about + V-ing เป็นคำชวน → **That sounds good.**' }
        ]
      }
    ],
    traps: [
      { wrong: 'Would you mind...? ยินดีทำ ตอบ Yes', right: 'Yes แปลว่า**รังเกียจ** ถ้ายินดีตอบ **Not at all / Of course not**' },
      { wrong: 'คำถาม Wh- ตอบ Yes/No', right: 'Wh- ต้องตอบเป็น**ข้อมูล** เช่น สถานที่ เวลา คน' },
      { wrong: 'สับสน How long กับ How often', right: 'How long = **นานเท่าไร** · How often = **บ่อยแค่ไหน**' }
    ],
    quiz: [
      { q: 'A: How many brothers do you have? B: ___', choices: ['Very much.', 'Twenty baht.', 'Twice.', 'Two.'], answer: 3, why: 'How many ถามจำนวนนับได้ → **Two.**' },
      { q: 'A: Could you lend me your stapler? B: ___', choices: ['Sure, here you are.', 'Yes, I could.', 'No, I don’t.', 'It’s mine.'], answer: 0, why: 'ตอบรับคำขอร้อง → **Sure, here you are.**' },
      { q: 'A: Shall we start the meeting now? B: ___', choices: ['Yes, we shall be.', 'Let’s wait for Mr Anan. He’s on his way.', 'I’m fine, thank you.', 'In the meeting room.'], answer: 1, why: 'คำชวนให้เริ่ม ตอบว่ารอคุณอนันต์ก่อน → **Let’s wait for Mr Anan.**' }
    ],
    summary: 'ดูคำแรกของคำถาม Yes/No ตอบ Yes หรือ No, Wh- ตอบข้อมูล และ Would you mind ถ้ายินดีให้ตอบ Not at all'
  }),

  page('kp-english-cv3', 3, {
    title: 'Conversation · บทสนทนาตามสถานการณ์',
    kicker: 'Conversation · เรื่องที่ 3',
    heroTitle: 'โทรศัพท์ นัดหมาย โรงแรม ร้านค้า',
    lead: 'แต่ละสถานการณ์มีประโยคประจำ รู้จักไว้ก่อนแล้วเดาช่องว่างได้ง่าย',
    goals: ['ใช้ประโยคประจำเวลาโทรศัพท์และนัดหมาย', 'รู้ประโยคที่ใช้ในโรงแรม ร้านค้า สนามบิน และการถามทาง', 'เติมบทสนทนาต่อเนื่อง 5 ช่องได้'],
    story: [
      'บทสนทนาในข้อสอบเกิดในที่ที่เราพบทุกวัน เช่น **โทรศัพท์** **นัดหมาย** **โรงแรม** **ร้านค้า** **สนามบิน** **ที่ทำงาน** และ**สัมภาษณ์งาน** แต่ละที่มีประโยคที่พนักงานพูดซ้ำ ๆ',
      'บทสนทนายาวต้องอ่านทั้งก่อนและหลังช่อง ประโยคถัดไปมักบอกว่าช่องนั้นถามหรือเสนออะไร เช่น ถ้าคำตอบคือชื่อและการสะกด ช่องนั้นต้องเป็นการขอชื่อ'
    ],
    check: [
      { q: 'รับโทรศัพท์แล้วคนที่เขาขอสายคือตัวเรา ตอบอะไร', a: '**Speaking.**' },
      { q: 'คนที่ขอสายไม่อยู่ เสนอฝากข้อความว่าอย่างไร', a: '**Can I take a message?**' },
      { q: 'พนักงานร้านถาม Can I help you? แค่ดูเฉย ๆ ตอบอะไร', a: '**I’m just looking, thanks.**' }
    ],
    quick: [
      'โทรศัพท์ **May I speak to...? · Speaking · Hold on, please · Can I take a message?**',
      'นัดหมาย **Are you free on...? · Does Friday suit you? · How about...?**',
      'โรงแรม **I’d like to book a room · I have a reservation under the name...**',
      'ร้านค้า **I’m just looking · Can I try it on? · How much is it?**',
      'ถามทาง **How do I get to...? · Go straight and turn left · It’s next to...**',
      'สนามบิน **May I see your passport? · Window or aisle seat?**'
    ],
    formula: CV_METHOD,
    recall: [
      { label: 'โทรศัพท์', value: '**Speaking · Hold on · take a message**' },
      { label: 'นัดหมาย', value: '**Are you free...? · suit you?**' },
      { label: 'ร้านค้า', value: '**I’m just looking**' },
      { label: 'ถามทาง', value: '**How do I get to...?**' }
    ],
    blocks: [
      {
        type: 'table',
        title: 'เห็นแบบนี้ ตอบแบบนี้',
        columns: RULE,
        rows: [
          ['**โทรศัพท์** May I speak to...?', '**Speaking · Hold on, please · Can I take a message?**', 'A: May I speak to Khun Dao? B: **Speaking.** ขอสายคุณดาวค่ะ / พูดอยู่ค่ะ · A: Is Mr Krit there? B: **I’m afraid he’s out. Can I take a message?** คุณกฤตอยู่ไหม / ไม่อยู่ค่ะ ฝากข้อความไว้ไหมคะ'],
          ['**นัดหมาย** Are you free...? · Does ... suit you?', '**That suits me. · How about...instead?**', 'A: Does Monday suit you? B: **Yes, that suits me.** วันจันทร์สะดวกไหม / สะดวกค่ะ · A: Are you free at two? B: **Sorry, how about three instead?** บ่ายสองว่างไหม / ขอโทษ เป็นบ่ายสามแทนได้ไหม'],
          ['**โรงแรม การจอง**', '**I’d like to book... · I have a reservation...**', 'Guest: **I’d like to book a single room for two nights.** ขอจองห้องเดี่ยวสองคืน · Guest: **I have a reservation under the name Wanchai.** ฉันจองไว้ในชื่อวันชัย'],
          ['**ร้านค้า** Can I help you?', '**I’m just looking. · Can I try it on? · How much is it?**', 'A: Can I help you? B: **I’m just looking, thanks.** ให้ช่วยอะไรไหม / แค่ดูเฉย ๆ ค่ะ ขอบคุณ · A: This one is on sale. B: **Can I try it on?** ตัวนี้ลดราคาค่ะ / ขอลองได้ไหม'],
          ['**ถามทาง** How do I get to...?', '**Go straight · Turn left/right · It’s next to / opposite...**', 'A: How do I get to the post office? B: **Go straight and turn left at the lights.** ไปไปรษณีย์อย่างไร / ตรงไปแล้วเลี้ยวซ้ายที่ไฟแดง · A: Where is the bank? B: **It’s opposite the market.** ธนาคารอยู่ที่ไหน / อยู่ตรงข้ามตลาด'],
          ['**สนามบิน** passport, seat, baggage', '**Here you are. · Aisle, please. · Just one bag.**', 'A: May I see your passport? B: **Here you are.** ขอดูหนังสือเดินทางค่ะ / นี่ค่ะ · A: Window or aisle seat? B: **Aisle, please.** ริมหน้าต่างหรือติดทางเดิน / ติดทางเดินค่ะ'],
          ['**สัมภาษณ์งาน** Tell me about yourself. · Why...?', 'ตอบเรื่อง**การเรียน ประสบการณ์ เหตุผล**', 'A: Tell me about yourself. B: **I graduated in accounting and worked at a bank for two years.** เล่าเรื่องตัวเองหน่อย / ฉันจบบัญชีและทำงานที่ธนาคารสองปี · A: Why do you want this job? B: **I’d like to use my skills to serve the public.** ทำไมอยากได้งานนี้ / อยากใช้ความสามารถรับใช้ประชาชน'],
          ['**ที่ทำงาน** deadline, copy, meeting', '**By Friday. · Sure, how many copies?**', 'A: When is the deadline? B: **By Friday.** ส่งเมื่อไร / ภายในวันศุกร์ · A: Could you copy this for me? B: **Sure, how many copies?** ช่วยถ่ายเอกสารนี้ได้ไหม / ได้ กี่ชุดคะ']
        ]
      },
      {
        type: 'dialogue',
        title: 'บทสนทนาต่อเนื่อง 5 ช่อง: โทรนัดพบเจ้าหน้าที่',
        intro: 'อ่านทั้งก่อนและหลังช่อง แล้วลองเลือกเองก่อนดูเฉลย',
        situation: 'Ploy calls the provincial office to make an appointment with Mr Krit. (พลอยโทรไปสำนักงานจังหวัดเพื่อนัดพบคุณกฤต ข้อมูลสมมติ)',
        lines: [
          { who: 'Officer', text: 'Good afternoon, Nakhon Sawan Provincial Office. How may I help you?', th: 'สวัสดีค่ะ สำนักงานจังหวัดนครสวรรค์ ให้ช่วยอะไรคะ' },
          { who: 'Ploy', text: 'Good afternoon. (1) ___', th: 'สวัสดีค่ะ ...' },
          { who: 'Officer', text: 'I’m sorry, he’s in a meeting right now. (2) ___', th: 'ขอโทษค่ะ ตอนนี้ท่านประชุมอยู่ ...' },
          { who: 'Ploy', text: 'Yes, please. I’d like to make an appointment with him this week.', th: 'ค่ะ ฉันอยากนัดพบท่านในสัปดาห์นี้' },
          { who: 'Officer', text: 'Let me check his schedule. (3) ___', th: 'ขอดูตารางของท่านก่อนนะคะ ...' },
          { who: 'Ploy', text: 'I’m afraid I have a training course on Thursday. (4) ___', th: 'เกรงว่าวันพฤหัสฉันมีอบรมค่ะ ...' },
          { who: 'Officer', text: 'Yes, Friday at nine is fine. May I have your name, please?', th: 'ได้ค่ะ วันศุกร์เก้าโมงสะดวก ขอทราบชื่อด้วยค่ะ' },
          { who: 'Ploy', text: 'Ploy Chaiyasit, from Green Farm Cooperative.', th: 'พลอย ชัยสิทธิ์ จากสหกรณ์กรีนฟาร์มค่ะ' },
          { who: 'Officer', text: 'Thank you, Khun Ploy. We’ll see you on Friday.', th: 'ขอบคุณค่ะคุณพลอย แล้วพบกันวันศุกร์นะคะ' },
          { who: 'Ploy', text: '(5) ___', th: '...' },
          { who: 'Officer', text: 'You’re welcome. Goodbye.', th: 'ยินดีค่ะ สวัสดีค่ะ' }
        ],
        blanks: [
          { choices: ['Who are you?', 'I’m speaking.', 'May I speak to Mr Krit, please?', 'Where is Mr Krit going?'], answer: 2, why: 'แปล: ขอสายคุณกฤตค่ะ · หลังช่องเจ้าหน้าที่ตอบว่า **he’s in a meeting** แปลว่าเพิ่งมีคนขอสายคุณกฤต · Who are you? ห้วนและไม่ตรง · I’m speaking. ไม่ใช่สำนวนโทรศัพท์ · Where is Mr Krit going? ถามว่าจะไปไหน ไม่เข้ากับคำตอบ' },
          { choices: ['Would you like to leave a message?', 'Would you like to come in?', 'Did you have a meeting?', 'Can you speak louder?'], answer: 0, why: 'แปล: ฝากข้อความไว้ไหมคะ · หลังช่องพลอยตอบ **Yes, please** แล้วบอกเรื่องที่ต้องการ · Would you like to come in? ใช้ตอนอยู่หน้าห้อง · Did you have a meeting? ถามผิดเรื่อง · Can you speak louder? ไม่เข้ากับ Yes, please แล้วเล่าธุระ' },
          { choices: ['Did he call you on Thursday?', 'Why do you want to see him?', 'How long is the meeting?', 'Is Thursday at 10 a.m. convenient for you?'], answer: 3, why: 'แปล: วันพฤหัส 10 โมงสะดวกไหมคะ · หลังช่องพลอยบอกว่า**วันพฤหัสไม่ว่าง** ช่องจึงเสนอวันพฤหัส · ตัวเลือกอื่นไม่ได้เสนอวันนัด' },
          { choices: ['I’m free on Thursday.', 'Would Friday morning be possible?', 'Thursday is fine with me.', 'I can’t come this week.'], answer: 1, why: 'แปล: เช้าวันศุกร์ได้ไหมคะ · หลังช่องเจ้าหน้าที่ตอบ **Friday at nine is fine** · I’m free on Thursday. และ Thursday is fine ขัดกับที่เพิ่งบอกว่าไม่ว่าง · I can’t come this week. ขัดกับการนัดวันศุกร์' },
          { choices: ['Same to you.', 'Not at all.', 'Thank you for your help.', 'Here you are.'], answer: 2, why: 'แปล: ขอบคุณที่ช่วยค่ะ · หลังช่องเจ้าหน้าที่ตอบ **You’re welcome** ช่องจึงต้องเป็นคำขอบคุณ · Not at all ใช้ตอบคำขอบคุณ ไม่ใช่ขอบคุณเอง · Same to you ใช้ตอบคำอวยพร' }
        ]
      },
      {
        type: 'drill',
        title: 'ลองทำ 5 ข้อ',
        intro: 'นึกภาพสถานที่ก่อน แล้วค่อยเปิดเฉลย',
        items: [
          { tag: 'โรงแรม', q: 'Receptionist: Good evening. How can I help you? Guest: ___', th: 'พนักงานต้อนรับ: สวัสดีค่ะ ให้ช่วยอะไรคะ', choices: ['Here you are.', 'I have a reservation under the name Wanchai.', 'Yes, I can.', 'Good night.'], answer: 1, why: 'แขกมาเช็กอิน → **I have a reservation under the name...** ฉันจองไว้ในชื่อ...' },
          { tag: 'ร้านค้า', q: 'Staff: Can I help you? Customer: ___', th: 'พนักงาน: ให้ช่วยอะไรไหมคะ', choices: ['Yes, you can’t.', 'No, I can’t.', 'You’re welcome.', 'I’m just looking, thanks.'], answer: 3, why: 'แค่ดูเฉย ๆ → **I’m just looking, thanks.**' },
          { tag: 'ถามทาง', q: 'A: Excuse me, how do I get to the post office? B: ___', th: 'ขอโทษค่ะ ไปไปรษณีย์อย่างไรคะ', choices: ['Go straight and turn right at the lights.', 'By post.', 'It opens at 8.30.', 'I posted it yesterday.'], answer: 0, why: 'ถามทาง → บอกเส้นทาง **Go straight and turn right...**' },
          { tag: 'สนามบิน', q: 'Officer: Window or aisle seat? Passenger: ___', th: 'เจ้าหน้าที่: ที่นั่งริมหน้าต่างหรือติดทางเดิน', choices: ['Yes, please.', 'At gate 5.', 'Aisle, please.', 'One way.'], answer: 2, why: 'ถามให้เลือก ตอบสิ่งที่เลือก → **Aisle, please.** · คำถามแบบ A or B ตอบ Yes ไม่ได้' },
          { tag: 'สัมภาษณ์', q: 'Interviewer: Why do you want to work here? Applicant: ___', th: 'ผู้สัมภาษณ์: ทำไมคุณอยากทำงานที่นี่', choices: ['Since last year.', 'By car, usually.', 'Yes, I do.', 'I’d like to use my IT skills to serve the public.'], answer: 3, why: 'Why ถามเหตุผล → **I’d like to use my IT skills...**' }
        ]
      }
    ],
    traps: [
      { wrong: 'คำถาม Window or aisle? ตอบ Yes, please.', right: 'คำถามแบบ **A or B** ต้องตอบตัวที่เลือก' },
      { wrong: 'อ่านแค่ประโยคก่อนช่อง', right: 'ดู**ประโยคหลังช่อง**ด้วย เพราะมักบอกว่าช่องถามหรือเสนออะไร' }
    ],
    quiz: [
      { q: 'A: Hello, may I speak to Khun Somsri? B (Somsri): ___', choices: ['Speaking.', 'I’m Somsri speaking you.', 'Hold on.', 'She’s not here.'], answer: 0, why: 'คนที่เขาขอสายคือตัวเอง → **Speaking.**' },
      { q: 'A: Does Tuesday afternoon suit you? B: ___', choices: ['Yes, it suits me well dressed.', 'I’m afraid I’m busy then. How about Wednesday?', 'No, I don’t wear it.', 'At the office.'], answer: 1, why: 'suit ตรงนี้แปลว่า**สะดวก** ปฏิเสธแล้วเสนอวันใหม่' },
      { q: 'A: Could you tell me where the toilet is? B: ___', choices: ['Yes, I could.', 'It’s 20 baht.', 'It’s at the end of the corridor.', 'Never mind.'], answer: 2, why: 'ถามตำแหน่ง → **It’s at the end of the corridor.** อยู่สุดทางเดิน' }
    ],
    summary: 'จำประโยคประจำของแต่ละสถานที่ และอ่านประโยคหลังช่องเสมอ เพราะมักบอกว่าช่องนั้นต้องเป็นอะไร'
  })
];

// ─────────────────────────────── Vocabulary ───────────────────────────────

export const VOCAB_NOTE_PAGE: SarabanLesson = page('kp-english-vocab', 1, {
  title: 'Vocabulary · เดาศัพท์และคำที่ใช้คู่กัน',
  kicker: 'Vocabulary · เรื่องที่ 1',
  heroTitle: 'เดาศัพท์จากบริบท ส่วนของคำ และคำคู่',
  lead: 'ไม่รู้ศัพท์ก็ยังตอบได้ ถ้ารู้วิธีใช้คำรอบ ๆ และส่วนของคำช่วยเดา',
  goals: ['ใช้คำสัญญาณเดาความหมายศัพท์ได้', 'รู้ความหมายของคำเติมหน้าและท้ายที่ใช้มาก', 'เลือกคำคู่ เช่น make/do, take/have และคำบุพบทที่ตามหลังได้'],
  story: [
    'ศัพท์ในข้อสอบมักอยู่ในประโยคที่มี**คำใบ้** เช่น that is (คือ), such as (เช่น), but (แต่), and (และ) คำเหล่านี้บอกว่าศัพท์นั้นมีความหมาย**เท่ากับ** หรือ**ตรงข้ามกับ**คำที่อยู่ใกล้ ๆ',
    'ส่วนของคำก็ช่วยได้ เช่น **un-** แปลว่าไม่ **re-** แปลว่าอีกครั้ง **-less** แปลว่าไม่มี และบางคำต้องจำเป็น**คู่** เช่น make a decision, apply for a job'
  ],
  check: [
    { q: 'คำว่า but บอกอะไรเกี่ยวกับความหมาย', a: '**ตรงข้าม**กับอีกส่วนของประโยค' },
    { q: 'careless แปลว่าอะไร', a: '**สะเพร่า** (care + less = ไม่มีความระวัง)' },
    { q: '___ a decision ใช้ make หรือ do', a: '**make**' }
  ],
  quick: [
    '**that is, or, means** → ความหมายอยู่ถัดไป',
    '**such as, for example** → ตัวอย่างช่วยเดา',
    '**but, however, although** → ความหมาย**ตรงข้าม**',
    '**and, also** → ความหมาย**คล้ายกัน**',
    '**un-, dis-, in-** ไม่ · **re-** อีก · **pre-** ก่อน · **-less** ไม่มี · **-ful** เต็มไปด้วย · **-able** ทำได้',
    '**make** a decision · **do** homework · **take** a break · **have** a meeting · apply **for** · responsible **for**'
  ],
  formula: VOCAB_METHOD,
  recall: [
    { label: 'but', value: 'ความหมาย**ตรงข้าม**' },
    { label: 'and', value: 'ความหมาย**คล้าย**' },
    { label: '-less', value: '**ไม่มี** careless, useless' },
    { label: 'make', value: '**a decision, a mistake, a plan**' }
  ],
  blocks: [
    {
      type: 'table',
      title: 'เห็นแบบนี้ ตอบแบบนี้',
      columns: RULE,
      rows: [
        ['**that is, or, means** (นิยาม)', 'ความหมายอยู่**ถัดไป**', 'A **pension**, that is, money paid after you retire, is important. บำนาญ คือเงินที่ได้หลังเกษียณ เป็นเรื่องสำคัญ · The **fee**, or the money you pay to apply, is 300 baht. ค่าธรรมเนียม หรือเงินที่จ่ายเพื่อสมัคร คือ 300 บาท'],
        ['**such as, for example, including** (ตัวอย่าง)', 'ดู**ตัวอย่าง**แล้วหาคำที่ครอบคลุม', 'Bring **documents** such as your ID card and house registration. นำเอกสาร เช่น บัตรประชาชนและทะเบียนบ้านมาด้วย · **Natural disasters**, for example floods and storms, damage farms. ภัยธรรมชาติ เช่น น้ำท่วมและพายุ ทำลายไร่นา'],
        ['**but, however, although** (ตรงข้าม)', 'ความหมาย**ตรงข้าม**กับอีกส่วน', 'Somchai is **talkative**, but his brother is quiet. สมชายช่างพูด แต่น้องชายเงียบ · The old system was slow; however, the new one is **rapid**. ระบบเก่าช้า แต่ระบบใหม่รวดเร็ว'],
        ['**and, also, similarly** (คล้ายกัน)', 'ความหมาย**คล้าย**คำที่อยู่คู่กัน', 'The task was **tedious** and boring. งานนั้นน่าเบื่อและจืดชืด (tedious = boring) · The staff were **courteous** and polite. พนักงานมีมารยาทและสุภาพ (courteous = polite)'],
        ['**un-, dis-, in-, im-** หน้าคำ', '**ไม่**', 'He was **unhappy** with the result. เขาไม่พอใจผลที่ได้ · It is **dishonest** to copy others’ work. การลอกงานคนอื่นเป็นเรื่องไม่ซื่อสัตย์'],
        ['**re-, pre-** หน้าคำ', '**re-** อีกครั้ง · **pre-** ก่อน', 'Please **rewrite** this letter. กรุณาเขียนจดหมายนี้ใหม่ · We watched a **preview** of the film. เราดูตัวอย่างหนังล่วงหน้า'],
        ['**-tion, -ful, -less, -able** ท้ายคำ', '**-tion** คำนาม · **-ful** เต็มไปด้วย · **-less** ไม่มี · **-able** ทำได้', 'Be **careful**; the floor is wet. ระวังนะ พื้นเปียก · The tap water here is **drinkable**. น้ำประปาที่นี่ดื่มได้'],
        ['**make / do**', '**make** สร้าง ตัดสินใจ · **do** งาน หน้าที่', 'We must **make a decision** today. วันนี้เราต้องตัดสินใจ · Please **do your best** in the test. ทำข้อสอบให้ดีที่สุดนะ'],
        ['**take / have**', '**take** a break, part in · **have** a meeting, lunch', 'Let’s **take a break** for ten minutes. พักสิบนาทีกันเถอะ · We **have a meeting** at two. เรามีประชุมตอนบ่ายสอง'],
        ['**คำ + บุพบท**', 'apply **for** · responsible **for** · interested **in** · depend **on**', 'She **applied for** a job at the district office. เธอสมัครงานที่อำเภอ · Who is **responsible for** this project? ใครรับผิดชอบโครงการนี้']
      ]
    },
    {
      type: 'table',
      title: 'ตัวอย่างทำให้ดู 5 ข้อ',
      columns: WORKED,
      rows: [
        ['ง่าย', 'The form is **mandatory**; everyone must fill it in. mandatory = ?', '**compulsory** (ภาคบังคับ)', 'must บอกว่าทุกคนต้องทำ'],
        ['ง่าย', 'She has to ___ a decision by Friday.', '**make**', 'make a decision เป็นคำคู่'],
        ['กลาง', 'The old bridge was **fragile**, but the new one is very strong. fragile = ?', '**easily broken** (เปราะ)', 'but → ตรงข้ามกับ strong'],
        ['ระดับสอบ', 'The instructions were **unclear**, so many people made mistakes. unclear = ?', '**not easy to understand**', 'un- = ไม่ + clear = ชัดเจน'],
        ['ระดับสอบ', 'Who is responsible ___ the budget?', '**for**', 'responsible for เป็นคำคู่']
      ]
    },
    {
      type: 'callout',
      tone: 'tip',
      title: 'ฝึกศัพท์ทุกวัน',
      body: 'ฝึกศัพท์ทุกวันด้วยการ์ดคำศัพท์ 3,000 คำ ที่หน้า **การ์ดคำศัพท์** (slothmoveth.com/vocab)'
    },
    {
      type: 'drill',
      title: 'ลองทำ 5 ข้อ',
      intro: 'หาคำสัญญาณในประโยคก่อน แล้วค่อยเปิดเฉลย',
      items: [
        { tag: 'บริบท', q: 'The meeting was **postponed** until next week because the director was ill. postponed = ?', th: 'การประชุมถูกเลื่อนไปสัปดาห์หน้าเพราะผู้อำนวยการป่วย', choices: ['cancelled for ever', 'held early', 'delayed', 'finished'], answer: 2, why: 'until next week บอกว่ายังจัด แต่ช้าลง → **delayed**' },
        { tag: 'ตรงข้าม', q: 'Many residents were **reluctant** to move, but they finally agreed. reluctant = ?', th: 'ชาวบ้านหลายคนไม่เต็มใจย้าย แต่สุดท้ายก็ยอม', choices: ['unwilling', 'excited', 'proud', 'quick'], answer: 0, why: 'but they finally agreed → ตอนแรก**ไม่ยอม** → **unwilling**' },
        { tag: 'บริบท', q: 'The new printer is **reliable**; it has never broken down. reliable = ?', th: 'เครื่องพิมพ์ใหม่ไว้ใจได้ ไม่เคยเสียเลย', choices: ['cheap', 'heavy', 'old', 'dependable'], answer: 3, why: 'ไม่เคยเสีย → ไว้ใจได้ → **dependable**' },
        { tag: 'make/do', q: 'Could you ___ me a favour?', th: 'ช่วยฉันหน่อยได้ไหม', choices: ['make', 'do', 'take', 'have'], answer: 1, why: '**do** someone a favour ช่วยใครสักเรื่อง เป็นคำคู่' },
        { tag: 'บุพบท', q: 'She applied ___ the position of clerk at the district office.', th: 'เธอสมัครตำแหน่งเสมียนที่อำเภอ', choices: ['to', 'in', 'for', 'on'], answer: 2, why: 'apply **for** + ตำแหน่งหรืองาน' }
      ]
    }
  ],
  traps: [
    { wrong: 'เจอคำยากแล้วข้ามข้อทันที', right: 'อ่าน**ทั้งประโยค** หาคำสัญญาณ เช่น but, that is, such as' },
    { wrong: 'คิดว่า in- แปลว่า ไม่ เสมอ', right: 'บางคำไม่ใช่ เช่น **invaluable** แปลว่า มีค่ามาก' },
    { wrong: 'ใช้ do a decision, make homework', right: '**make** a decision · **do** homework' }
  ],
  quiz: [
    { q: 'The hotel staff were **hospitable**; they welcomed us warmly. hospitable = ?', choices: ['sick', 'expensive', 'friendly and welcoming', 'strict'], answer: 2, why: 'welcomed us warmly ต้อนรับอบอุ่น → **friendly and welcoming**' },
    { q: 'Everyone can ___ mistakes.', choices: ['do', 'make', 'take', 'have'], answer: 1, why: '**make** a mistake เป็นคำคู่' },
    { q: 'คำว่า careless แปลว่าอะไร', choices: ['full of care', 'care again', 'able to care', 'not careful'], answer: 3, why: '-less = ไม่มี → **not careful** สะเพร่า' }
  ],
  summary: 'ใช้คำสัญญาณ ส่วนของคำ และคำคู่ช่วยเดาศัพท์ แล้วฝึกการ์ดคำศัพท์ทุกวันเพื่อให้รู้คำมากขึ้น'
});

// ─────────────────────────────── Reading ───────────────────────────────

export const READING_PAGES: SarabanLesson[] = [
  page('kp-english-rd1', 1, {
    title: 'Reading · เอกสารสั้น',
    kicker: 'Reading · เรื่องที่ 1',
    heroTitle: 'ประกาศ อีเมล บันทึก และประกาศรับสมัครงาน',
    lead: 'เอกสารสั้นมีหัวข้อบอกเรื่องอยู่แล้ว อ่านคำถามก่อนแล้วสแกนหาคำตอบ',
    goals: ['รู้ว่าเอกสารแต่ละแบบบอกข้อมูลไว้ตรงไหน', 'อ่านคำถามก่อนแล้วสแกนหาชื่อ วันที่ ตัวเลข', 'ตอบคำถามจุดประสงค์และรายละเอียดของเอกสารสั้นได้'],
    story: [
      'เอกสารสั้น เช่น **ประกาศ (notice)** **อีเมล** **บันทึก (memo)** **จดหมาย** และ**ประกาศรับสมัครงาน** มีรูปแบบตายตัว หัวเรื่องและบรรทัดแรกบอกว่าเรื่องอะไร ส่วนท้ายบอกว่าใครเขียนหรือให้ติดต่อใคร',
      'อย่าเริ่มจากการอ่านทุกคำ ให้อ่าน**คำถามก่อน** ขีดคำสำคัญ แล้ว**สแกน**หาสิ่งที่เด่นในเอกสาร เช่น ชื่อคน วันที่ ตัวเลข ตัวพิมพ์ใหญ่'
    ],
    check: [
      { q: 'อีเมลหรือบันทึก ดูตรงไหนก่อนเพื่อรู้ว่าเรื่องอะไร', a: '**Subject** (เรื่อง)' },
      { q: 'คำถาม When...? สแกนหาอะไร', a: '**วันที่หรือเวลา**' },
      { q: 'จดหมายบอกจุดประสงค์ไว้ตรงไหน', a: '**ย่อหน้าแรก** เช่น I am writing to...' }
    ],
    quick: [
      'อ่าน**คำถามก่อน** แล้วค่อยอ่านเอกสาร',
      'อีเมล/บันทึก ดู **To, From, Subject** ก่อน',
      'ประกาศ ดู**หัวเรื่อง**และประโยคแรก',
      'จดหมาย ดู **I am writing to...** บอกจุดประสงค์',
      'รับสมัครงาน ดู **must have, required, deadline**',
      'When/How much/How many → สแกน**ตัวเลข**'
    ],
    formula: RD_METHOD,
    recall: [
      { label: 'อีเมล/บันทึก', value: '**To · From · Subject**' },
      { label: 'จดหมาย', value: '**I am writing to...**' },
      { label: 'รับสมัครงาน', value: '**must have · deadline**' },
      { label: 'วิธีอ่าน', value: '**คำถามก่อน** แล้วสแกน' }
    ],
    blocks: [
      {
        type: 'table',
        title: 'เห็นแบบนี้ ตอบแบบนี้',
        columns: RULE,
        rows: [
          ['**NOTICE / ANNOUNCEMENT**', 'หัวเรื่องและประโยคแรก**บอกเรื่อง**', 'NOTICE: The canteen will close at 2 p.m. today. ประกาศ โรงอาหารปิดบ่ายสองวันนี้ · ANNOUNCEMENT: The office will be closed on 5 December. ประกาศ สำนักงานปิดวันที่ 5 ธันวาคม'],
          ['**อีเมล บันทึก** To / From / Subject', 'บอก**ใครถึงใคร เรื่องอะไร**', 'Subject: Change of meeting time เรื่อง เปลี่ยนเวลาประชุม · From: HR Section, To: All staff จาก ฝ่ายบุคคล ถึง พนักงานทุกคน'],
          ['**จดหมาย** ย่อหน้าแรก', '**I am writing to...** = จุดประสงค์', 'I am writing to apply for the post of clerk. ฉันเขียนมาเพื่อสมัครตำแหน่งเสมียน · I am writing to complain about the late delivery. ฉันเขียนมาเพื่อร้องเรียนเรื่องส่งของล่าช้า'],
          ['**ประกาศรับสมัครงาน**', 'ดู**คุณสมบัติ**และ**วันปิดรับ**', 'Applicants must have a bachelor’s degree. ผู้สมัครต้องจบปริญญาตรี · Applications close on 30 June. ปิดรับสมัครวันที่ 30 มิถุนายน'],
          ['คำถาม **When, How much, How many**', '**สแกนตัวเลข** วันที่ ราคา จำนวน', 'When will the work start? → หา 8 a.m. งานเริ่มเมื่อไร · How much is the fee? → หา 200 baht ค่าธรรมเนียมเท่าไร'],
          ['คำถาม **purpose** (จุดประสงค์)', 'หา **Please..., We would like to..., I am writing to...**', 'Please submit your form by Friday. กรุณาส่งแบบฟอร์มภายในวันศุกร์ · We would like to invite you to the opening. ขอเชิญท่านร่วมพิธีเปิด']
        ]
      },
      {
        type: 'passage',
        title: 'ลองอ่าน: บันทึกภายใน',
        intro: 'อ่านคำถามก่อน แล้วสแกนหาคำตอบ ทุกชื่อและตัวเลขแต่งขึ้นเพื่อฝึก',
        kind: 'บันทึก',
        head: [
          { label: 'To', text: 'All staff, Finance Division' },
          { label: 'From', text: 'Kanya Srisuk, Office Manager' },
          { label: 'Date', text: '14 January' },
          { label: 'Subject', text: 'Air-conditioning maintenance' }
        ],
        lines: [
          { en: 'Technicians will clean the air-conditioners on the third floor on Saturday, 18 January.', th: 'ช่างจะล้างเครื่องปรับอากาศที่ชั้นสามในวันเสาร์ที่ 18 มกราคม' },
          { en: 'The work will start at 8 a.m. and should finish by 4 p.m.', th: 'งานจะเริ่ม 8 โมงเช้าและน่าจะเสร็จภายใน 4 โมงเย็น' },
          { en: 'Please remove all papers and personal items from your desks by Friday evening.', th: 'กรุณาเก็บเอกสารและของส่วนตัวทั้งหมดออกจากโต๊ะภายในเย็นวันศุกร์' },
          { en: 'Staff who need to work on Saturday may use Meeting Room 2 on the first floor.', th: 'พนักงานที่ต้องทำงานวันเสาร์ใช้ห้องประชุม 2 ที่ชั้นหนึ่งได้', newPara: true },
          { en: 'If you have any questions, please contact me at extension 215.', th: 'หากมีคำถาม กรุณาติดต่อฉันที่เบอร์ภายใน 215' }
        ],
        sign: 'Kanya Srisuk',
        questions: [
          { skill: 'จุดประสงค์', q: 'What is the purpose of the memo?', th: 'บันทึกนี้มีจุดประสงค์อะไร', choices: ['To announce a staff party', 'To inform staff about maintenance work', 'To ask staff to work on Saturday', 'To introduce a new manager'], answer: 1, why: 'Subject: Air-conditioning maintenance และประโยคแรกบอกว่าช่างจะมาล้างแอร์ → **To inform staff about maintenance work** · เรื่องทำงานวันเสาร์เป็นแค่ทางเลือก ไม่ได้ขอให้มา' },
          { skill: 'วันที่', q: 'When will the work take place?', th: 'งานจะทำเมื่อไร', choices: ['On Friday evening', 'On 14 January', 'On Saturday, 18 January', 'On Monday morning'], answer: 2, why: 'ประโยคแรก **on Saturday, 18 January** · 14 January เป็นวันที่ของบันทึก · Friday evening เป็นเวลาเก็บโต๊ะ' },
          { skill: 'รายละเอียด', q: 'What should staff do by Friday evening?', th: 'พนักงานควรทำอะไรภายในเย็นวันศุกร์', choices: ['Clean the air-conditioners', 'Book Meeting Room 2', 'Call the technicians', 'Clear their desks'], answer: 3, why: 'remove all papers and personal items from your desks = **Clear their desks** (คำต่างกัน ความหมายเท่ากัน)' },
          { skill: 'สถานที่', q: 'Where can staff work on Saturday?', th: 'วันเสาร์พนักงานทำงานที่ไหนได้', choices: ['In Meeting Room 2', 'On the third floor', 'At home', 'In the manager’s office'], answer: 0, why: '**Meeting Room 2 on the first floor** · ชั้นสามคือที่ที่ช่างทำงาน · ทำงานที่บ้านไม่ได้กล่าวถึง' },
          { skill: 'ติดต่อ', q: 'How can staff ask questions?', th: 'พนักงานถามคำถามได้อย่างไร', choices: ['By email', 'By phone at extension 215', 'At a meeting', 'By letter'], answer: 1, why: 'contact me at **extension 215** = เบอร์โทรภายใน → **By phone**' }
        ]
      }
    ],
    traps: [
      { wrong: 'เห็นวันที่แล้วตอบทันที', right: 'เอกสารมี**หลายวันที่** เช่น วันที่ของบันทึก กับวันที่ทำงาน ดูว่าคำถามถามวันไหน' },
      { wrong: 'เลือกตัวเลือกที่มีคำซ้ำกับเรื่อง', right: 'ตัวเลือกที่ถูกมัก**ใช้คำอื่น**แต่ความหมายเท่ากัน เช่น remove items from desks = clear desks' }
    ],
    quiz: [
      { q: 'ประโยค I am writing to request a copy of my certificate. บอกอะไร', choices: ['ผู้เขียน', 'จุดประสงค์', 'วันที่', 'ที่อยู่'], answer: 1, why: 'I am writing to... บอก**จุดประสงค์** (ขอสำเนาใบรับรอง)' },
      { q: 'คำถาม How much is the registration fee? ควรสแกนหาอะไร', choices: ['ชื่อคน', 'ชื่อสถานที่', 'วันที่', 'จำนวนเงิน'], answer: 3, why: 'How much ถามราคา → สแกน**จำนวนเงิน** เช่น 200 baht' },
      { q: 'ในอีเมล ส่วนไหนบอกว่าเรื่องอะไร', choices: ['Subject', 'From', 'Date', 'To'], answer: 0, why: '**Subject** = เรื่อง' }
    ],
    summary: 'เอกสารสั้นมีหัวเรื่องบอกเรื่องไว้แล้ว อ่านคำถามก่อน แล้วสแกนหาชื่อ วันที่ และตัวเลข'
  }),

  page('kp-english-rd2', 2, {
    title: 'Reading · ใจความ ชื่อเรื่อง และรายละเอียด',
    kicker: 'Reading · เรื่องที่ 2',
    heroTitle: 'ใจความ ชื่อเรื่อง จุดประสงค์ รายละเอียด',
    lead: 'คำถามแต่ละแบบมีวิธีหาคำตอบต่างกัน รู้ชนิดคำถามก่อนแล้วไปถูกที่',
    goals: ['หาใจความหลักและชื่อเรื่องที่เหมาะที่สุดได้', 'ตอบคำถามรายละเอียดและ NOT TRUE ได้', 'จับได้ว่าตัวเลือกพูดเรื่องเดียวกันด้วยคำอื่น'],
    story: [
      'คำถาม**ใจความหลัก**และ**ชื่อเรื่อง**ถามภาพรวม ให้อ่านประโยคแรกของแต่ละย่อหน้า แล้วเลือกตัวที่ครอบคลุมทั้งเรื่อง ไม่แคบไปและไม่กว้างไป',
      'คำถาม**รายละเอียด**ถามจุดเล็ก ให้หาคำสำคัญในคำถามแล้วสแกนไปตรงนั้น ส่วนคำถาม **NOT TRUE** ให้ตรวจทีละตัวเลือก ตัวที่เจอในเรื่องตัดทิ้ง'
    ],
    check: [
      { q: 'ชื่อเรื่องที่ดีต้องเป็นอย่างไร', a: '**ครอบคลุมทั้งเรื่อง** ไม่แคบหรือกว้างเกิน' },
      { q: 'According to the passage... เป็นคำถามแบบไหน', a: '**รายละเอียด**' },
      { q: 'free of charge ในตัวเลือกอาจเขียนว่าอะไร', a: '**at no cost** หรือ **for free**' }
    ],
    quick: [
      '**main idea / best title** → ประโยคแรกของแต่ละย่อหน้า เลือกตัวที่ครอบคลุม',
      'ตัดตัวเลือกที่**แคบเกิน** (พูดแค่ย่อหน้าเดียว) และ**กว้างเกิน**',
      '**purpose** → inform บอกข้อมูล · persuade ชักชวน · complain ร้องเรียน',
      '**According to...** → หาคำสำคัญแล้วสแกน',
      '**NOT TRUE / NOT mentioned** → ตรวจทีละตัวเลือก',
      'ตัวเลือกที่ถูก**เปลี่ยนคำ** เช่น fell = decreased'
    ],
    formula: RD_METHOD,
    recall: [
      { label: 'main idea', value: 'ประโยค**แรก**ของย่อหน้า' },
      { label: 'best title', value: '**ไม่แคบ ไม่กว้าง**' },
      { label: 'detail', value: 'คำสำคัญ → **สแกน**' },
      { label: 'NOT TRUE', value: 'ตรวจ**ทีละตัว**' }
    ],
    blocks: [
      {
        type: 'table',
        title: 'เห็นแบบนี้ ตอบแบบนี้',
        columns: RULE,
        rows: [
          ['**main idea**', 'ประโยคแรกของแต่ละย่อหน้า เลือกตัวที่**ครอบคลุม**', 'What is the passage mainly about? เรื่องนี้เกี่ยวกับอะไรเป็นหลัก · What is the main idea of the passage? ใจความหลักของเรื่องคืออะไร'],
          ['**best title**', 'เหมือน main idea แต่**สั้น** ตัดตัวที่แคบหรือกว้างเกิน', 'Which is the best title for the passage? ชื่อเรื่องใดเหมาะที่สุด · Which title best fits the passage? ชื่อเรื่องใดเข้ากับเรื่องที่สุด'],
          ['**purpose**', '**inform · persuade · complain · explain**', 'Why did the writer write this passage? ผู้เขียนเขียนเรื่องนี้เพื่ออะไร · The purpose of the passage is to... จุดประสงค์ของเรื่องคือ...'],
          ['**detail**', 'หา**คำสำคัญ**ในคำถาม แล้วสแกน', 'According to the passage, who could borrow the bicycles? ตามเรื่อง ใครยืมจักรยานได้ · How many bicycles did the town buy? เมืองซื้อจักรยานกี่คัน'],
          ['**NOT TRUE / NOT mentioned**', '**ตรวจทีละตัวเลือก** ตัวที่เจอตัดทิ้ง', 'Which of the following is NOT true? ข้อใดไม่ถูกต้อง · Which is NOT mentioned in the passage? ข้อใดไม่ได้กล่าวถึงในเรื่อง'],
          ['**paraphrase** ในตัวเลือก', 'คำต่าง **ความหมายเท่ากัน**', 'Traffic has fallen. = Traffic has decreased. การจราจรลดลง · free of charge = at no cost ไม่เสียค่าใช้จ่าย']
        ]
      },
      {
        type: 'passage',
        title: 'ลองอ่าน: บทความสั้น',
        intro: 'อ่านคำถามก่อน ทุกชื่อและตัวเลขแต่งขึ้นเพื่อฝึก',
        kind: 'บทความ',
        lines: [
          { en: 'Two years ago, the town of Ban Rai faced heavy traffic every morning as parents drove their children to school.', th: 'สองปีก่อน เมืองบ้านไร่รถติดหนักทุกเช้าเพราะผู้ปกครองขับรถไปส่งลูกที่โรงเรียน' },
          { en: 'Then the municipality started a simple project. It bought 300 bicycles and lent them free of charge to students who lived within five kilometres of their schools.', th: 'จากนั้นเทศบาลเริ่มโครงการง่าย ๆ ซื้อจักรยาน 300 คัน และให้นักเรียนที่บ้านอยู่ห่างโรงเรียนไม่เกินห้ากิโลเมตรยืมฟรี' },
          { en: 'The town also painted bicycle lanes on its main roads and asked volunteers to stand at busy crossings.', th: 'เมืองยังทาสีช่องทางจักรยานบนถนนสายหลัก และขอให้อาสาสมัครยืนตามทางข้ามที่พลุกพล่าน', newPara: true },
          { en: 'At first, many parents were worried about safety. However, after six months without a single serious accident, more families joined the project.', th: 'ตอนแรกผู้ปกครองหลายคนกังวลเรื่องความปลอดภัย แต่หลังจากหกเดือนที่ไม่มีอุบัติเหตุร้ายแรงเลย ก็มีครอบครัวเข้าร่วมมากขึ้น' },
          { en: 'Today, about 40 percent of students ride to school. Morning traffic has fallen, and the air near schools is cleaner.', th: 'ทุกวันนี้นักเรียนราวร้อยละ 40 ขี่จักรยานไปโรงเรียน รถติดตอนเช้าลดลง และอากาศใกล้โรงเรียนสะอาดขึ้น', newPara: true },
          { en: 'Several nearby towns have sent officials to Ban Rai to learn how the project works.', th: 'หลายเมืองใกล้เคียงส่งเจ้าหน้าที่มาบ้านไร่เพื่อเรียนรู้ว่าโครงการทำงานอย่างไร' }
        ],
        questions: [
          { skill: 'ใจความหลัก', q: 'What is the passage mainly about?', th: 'เรื่องนี้เกี่ยวกับอะไรเป็นหลัก', choices: ['The history of bicycles in Thailand', 'A town project that encouraged students to cycle', 'Road accidents near schools', 'How to choose a safe bicycle'], answer: 1, why: 'ทุกย่อหน้าพูดถึงโครงการจักรยานของเมืองบ้านไร่ → **A town project that encouraged students to cycle** · ประวัติจักรยานไทยกว้างเกิน · อุบัติเหตุเป็นแค่ส่วนเล็ก' },
          { skill: 'ชื่อเรื่อง', q: 'Which is the best title for the passage?', th: 'ชื่อเรื่องใดเหมาะที่สุด', choices: ['Cleaner Air in Bangkok', 'Volunteers Wanted', 'Pedal Power Cuts School Traffic', 'Parents Worry About Safety'], answer: 2, why: 'จักรยาน (pedal) ช่วยลดรถติดตอนไปโรงเรียน = ใจความหลัก · Bangkok ไม่ได้กล่าวถึง · Volunteers และ Parents Worry แคบเกิน' },
          { skill: 'รายละเอียด', q: 'According to the passage, who could borrow the bicycles?', th: 'ตามเรื่อง ใครยืมจักรยานได้', choices: ['All residents of Ban Rai', 'Teachers and volunteers', 'Officials from nearby towns', 'Students living within five kilometres of their schools'], answer: 3, why: 'lent them free of charge to **students who lived within five kilometres of their schools**' },
          { skill: 'NOT TRUE', q: 'Which of the following is NOT true?', th: 'ข้อใดไม่ถูกต้อง', choices: ['The bicycles were free for students.', 'Volunteers helped at busy crossings.', 'There were many serious accidents in the first six months.', 'Other towns are interested in the project.'], answer: 2, why: 'เรื่องบอกว่า six months **without a single serious accident** ไม่มีอุบัติเหตุร้ายแรงเลย · ตัวเลือกอื่นตรงกับเรื่อง' },
          { skill: 'paraphrase', q: 'According to the passage, what happened to morning traffic?', th: 'ตามเรื่อง การจราจรตอนเช้าเป็นอย่างไร', choices: ['It decreased.', 'It got worse.', 'It stayed the same.', 'It moved to new roads.'], answer: 0, why: 'Morning traffic **has fallen** = ลดลง → **It decreased.**' }
        ]
      }
    ],
    traps: [
      { wrong: 'เลือกชื่อเรื่องจากย่อหน้าเดียว', right: 'ชื่อเรื่องต้อง**ครอบคลุมทั้งเรื่อง** ตัวที่พูดแค่ย่อหน้าเดียวแคบเกิน' },
      { wrong: 'NOT TRUE เลือกตัวแรกที่ดูแปลก', right: 'ตรวจ**ทีละตัวเลือก**กับเรื่อง ตัวที่ขัดกับเรื่องคือคำตอบ' }
    ],
    quiz: [
      { q: 'คำถาม Which title best fits the passage? เป็นคำถามแบบไหน', choices: ['รายละเอียด', 'ศัพท์', 'ชื่อเรื่อง', 'อ้างอิง'], answer: 2, why: 'ถาม**ชื่อเรื่อง** ต้องดูภาพรวม' },
      { q: 'ในเรื่องเขียนว่า The price rose. ตัวเลือกใดความหมายเท่ากัน', choices: ['The price increased.', 'The price fell.', 'The price stayed the same.', 'The price was free.'], answer: 0, why: 'rose = **increased** เพิ่มขึ้น' },
      { q: 'เรื่องที่ชวนให้คนมาร่วมกิจกรรม มีจุดประสงค์อะไร', choices: ['to complain', 'to explain a rule', 'to describe a place', 'to persuade'], answer: 3, why: 'ชักชวน = **to persuade**' }
    ],
    summary: 'ใจความและชื่อเรื่องดูภาพรวม รายละเอียดใช้คำสำคัญสแกน NOT TRUE ตรวจทีละตัว และตัวเลือกที่ถูกมักเปลี่ยนคำ'
  }),

  page('kp-english-rd3', 3, {
    title: 'Reading · ศัพท์ อ้างอิง และอนุมาน',
    kicker: 'Reading · เรื่องที่ 3',
    heroTitle: 'ศัพท์ในเรื่อง คำอ้างอิง อนุมาน และน้ำเสียง',
    lead: 'คำถามกลุ่มนี้ต้องอ่านประโยครอบ ๆ ให้เข้าใจ แล้วใช้เหตุผลตอบ',
    goals: ['ตอบคำถามความหมายใกล้เคียงโดยแทนคำในประโยค', 'หาว่า it, they, this หมายถึงอะไร', 'อนุมานและบอกน้ำเสียงโดยไม่เกินเรื่อง และมีแผนเวลา 8 นาที'],
    story: [
      'คำถาม**ศัพท์ในเรื่อง**ให้นำตัวเลือกไป**แทนคำ**ในประโยคแล้วอ่านดู ตัวที่ความหมายยังเหมือนเดิมคือคำตอบ ส่วนคำถาม**อ้างอิง** (it, they, this) ให้ย้อนไปหาคำนามข้างหน้าที่เข้ากับทั้งจำนวนและความหมาย',
      'คำถาม**อนุมาน**ถามสิ่งที่ไม่ได้เขียนตรง ๆ แต่สรุปได้แน่จากเรื่อง ห้ามเดาเกินข้อมูล ส่วน**น้ำเสียง**ดูจากคำคุณศัพท์และคำพูดของคนในเรื่อง'
    ],
    check: [
      { q: 'คำถามศัพท์ในเรื่อง ทำอย่างไร', a: '**แทนตัวเลือก**ลงในประโยคแล้วอ่าน' },
      { q: 'they ต้องหมายถึงคำนามแบบไหน', a: '**พหูพจน์** และความหมายเข้ากับประโยค' },
      { q: 'ตัวเลือกอนุมานที่มีข้อมูลเกินเรื่อง ถูกไหม', a: '**ไม่ถูก** ต้องสรุปได้จากเรื่องเท่านั้น' }
    ],
    quick: [
      '**closest in meaning** → แทนคำในประโยค แล้วอ่านดู',
      '**it / this** เอกพจน์ · **they / them** พหูพจน์ → ย้อนหาคำนามข้างหน้า',
      '**It can be inferred... / suggests** → สรุปได้แน่ ไม่เกินเรื่อง',
      '**tone** → ดูคำคุณศัพท์ worried, pleased, critical',
      'เรื่องยาวใช้แผน **8 นาที**: คำถาม → อ่าน → ตอบ → ตรวจ'
    ],
    formula: RD_METHOD,
    recall: [
      { label: 'ศัพท์', value: '**แทนคำ**ในประโยค' },
      { label: 'it / they', value: 'ย้อนหา**คำนามข้างหน้า**' },
      { label: 'อนุมาน', value: 'สรุปได้แน่ **ไม่เกินเรื่อง**' },
      { label: '8 นาที', value: '**1 + 3 + 3 + 1**' }
    ],
    blocks: [
      {
        type: 'table',
        title: 'เห็นแบบนี้ ตอบแบบนี้',
        columns: RULE,
        rows: [
          ['**The word X is closest in meaning to...**', '**แทนคำ**ในประโยค ตัวที่ความหมายไม่เปลี่ยนคือคำตอบ', 'The office launched a new service. สำนักงานเปิดตัวบริการใหม่ (launched = started) · Prices rose sharply last month. ราคาพุ่งสูงขึ้นเดือนที่แล้ว (rose = increased)'],
          ['**What does "it" / "they" refer to?**', 'ย้อนหา**คำนามข้างหน้า** ที่จำนวนและความหมายเข้ากัน', 'The town bought new buses because they were cheaper to run. เมืองซื้อรถเมล์ใหม่เพราะมันประหยัดกว่า (they = the new buses) · The report was late, so it was sent by email. รายงานมาช้า จึงส่งทางอีเมล (it = the report)'],
          ['**It can be inferred that... / The writer suggests...**', 'สรุปได้**แน่**จากเรื่อง ไม่เกินข้อมูล', 'Residents must register to get messages. → คนที่ไม่ลงทะเบียนจะไม่ได้ข้อความ ผู้อยู่อาศัยต้องลงทะเบียน · The shop is always full at lunch. → อาหารน่าจะเป็นที่นิยม ร้านเต็มทุกเที่ยง'],
          ['**What is the tone of...?**', 'ดู**คำคุณศัพท์**และคำพูด', '"We do not want that to happen again." → concerned ห่วงใย · "This is a great step for our town." → positive, pleased ยินดี'],
          ['**The word X in line ... means**', 'ความหมาย**ในเรื่องนี้** ไม่ใช่ความหมายที่คุ้นที่สุด', 'Does Friday suit you? (suit = สะดวก ไม่ใช่ชุดสูท) วันศุกร์สะดวกไหม · The bank of the river flooded. (bank = ริมฝั่ง ไม่ใช่ธนาคาร) ริมฝั่งแม่น้ำน้ำท่วม']
        ]
      },
      {
        type: 'steps',
        title: 'แผน 8 นาทีสำหรับเรื่องยาว',
        items: [
          { title: 'นาทีที่ 1', desc: 'อ่าน**คำถามทุกข้อ** ขีดคำสำคัญ เช่น ชื่อ ตัวเลข คำที่ถามความหมาย' },
          { title: 'นาทีที่ 2 ถึง 4', desc: 'อ่านเรื่อง**รอบเดียว** เน้นประโยคแรกของย่อหน้า ทำเครื่องหมายตรงที่ตรงกับคำถาม' },
          { title: 'นาทีที่ 5 ถึง 7', desc: 'ตอบข้อ**รายละเอียด ศัพท์ อ้างอิง**ก่อน แล้วค่อยตอบใจความ อนุมาน น้ำเสียง' },
          { title: 'นาทีที่ 8', desc: '**ตรวจ** ข้อ NOT และข้อที่ยังลังเล ถ้าหมดเวลาให้เดาไว้ก่อน อย่าเว้นว่าง' }
        ]
      },
      {
        type: 'passage',
        title: 'ลองอ่าน: ข่าวสั้น',
        intro: 'ใช้แผน 8 นาที ทุกชื่อ สถานที่ และตัวเลขแต่งขึ้นเพื่อฝึก',
        kind: 'ข่าว',
        head: [{ label: 'NEWS', text: 'Flood Warnings by Text Message' }],
        lines: [
          { en: 'LAM SAI, 3 October: The Lam Sai Provincial Office has launched a free text-message service that warns residents about floods.', th: 'ลำทราย 3 ตุลาคม: สำนักงานจังหวัดลำทรายเปิดบริการข้อความเตือนน้ำท่วมฟรีให้ประชาชน' },
          { en: 'The service sends a short message to registered mobile phones when the river rises above a safe level.', th: 'บริการนี้ส่งข้อความสั้นไปยังโทรศัพท์ที่ลงทะเบียนไว้ เมื่อแม่น้ำสูงเกินระดับปลอดภัย' },
          { en: 'Officials say the idea came after last year’s floods, when many villagers did not receive warnings in time.', th: 'เจ้าหน้าที่บอกว่าแนวคิดนี้เกิดหลังน้ำท่วมปีที่แล้ว ซึ่งชาวบ้านหลายคนได้รับคำเตือนไม่ทัน', newPara: true },
          { en: '“Some people only heard about the water when it was already in their homes,” said Mr Thawat Inthara, the deputy governor. “We do not want that to happen again.”', th: '“บางคนเพิ่งรู้เรื่องน้ำตอนที่น้ำเข้าบ้านแล้ว” นายธวัช อินทรา รองผู้ว่าราชการจังหวัดกล่าว “เราไม่อยากให้เกิดแบบนั้นอีก”' },
          { en: 'So far, more than 12,000 residents have signed up. Village heads are helping elderly people to register because they may not be familiar with mobile phones.', th: 'ถึงตอนนี้มีผู้ลงทะเบียนแล้วกว่า 12,000 คน ผู้ใหญ่บ้านกำลังช่วยผู้สูงอายุลงทะเบียน เพราะพวกเขาอาจไม่คุ้นกับโทรศัพท์มือถือ', newPara: true },
          { en: 'The office plans to add warnings about storms and landslides next year. Registration is free and takes about two minutes at any district office.', th: 'สำนักงานวางแผนเพิ่มการเตือนพายุและดินถล่มในปีหน้า การลงทะเบียนฟรีและใช้เวลาราวสองนาทีที่ที่ว่าการอำเภอใดก็ได้' }
        ],
        questions: [
          { skill: 'ศัพท์', q: 'The word "launched" in paragraph 1 is closest in meaning to', th: 'คำว่า launched ในย่อหน้าที่ 1 ใกล้เคียงกับคำใด', choices: ['stopped', 'sold', 'started', 'repaired'], answer: 2, why: 'แทนคำ: has **started** a free text-message service ความหมายไม่เปลี่ยน · บริการเพิ่งเริ่ม จึงไม่ใช่ stopped หรือ repaired' },
          { skill: 'อ้างอิง', q: 'In paragraph 3, the word "they" refers to', th: 'ในย่อหน้าที่ 3 คำว่า they หมายถึงอะไร', choices: ['village heads', 'elderly people', 'officials', 'mobile phones'], answer: 1, why: 'คนที่อาจไม่คุ้นกับมือถือและต้องมีคนช่วยลงทะเบียนคือ **elderly people** · ผู้ใหญ่บ้านเป็นคนช่วย จึงไม่ใช่คนที่ไม่คุ้น' },
          { skill: 'อนุมาน', q: 'What can be inferred about the service?', th: 'อนุมานอะไรเกี่ยวกับบริการนี้ได้', choices: ['Residents must register to get the messages.', 'It already warns about landslides.', 'It costs 20 baht a month.', 'Only village heads receive messages.'], answer: 0, why: 'ส่งไปที่ **registered** mobile phones และมีคน signed up → ต้องลงทะเบียนก่อน · ดินถล่มจะเพิ่มปีหน้า · บริการฟรี' },
          { skill: 'น้ำเสียง', q: 'The deputy governor’s words show that he is', th: 'คำพูดของรองผู้ว่าฯ แสดงว่าเขารู้สึกอย่างไร', choices: ['amused', 'angry at the villagers', 'uncertain about the plan', 'concerned and determined'], answer: 3, why: 'เล่าเรื่องน้ำเข้าบ้าน (ห่วง) และ **We do not want that to happen again** (ตั้งใจแก้) → **concerned and determined**' },
          { skill: 'รายละเอียด', q: 'What does the office plan to do next year?', th: 'สำนักงานวางแผนทำอะไรในปีหน้า', choices: ['Close some district offices', 'Charge for registration', 'Add storm and landslide warnings', 'Buy phones for villagers'], answer: 2, why: 'plans to **add warnings about storms and landslides** next year' }
        ]
      }
    ],
    traps: [
      { wrong: 'คำถามศัพท์ เลือกความหมายที่คุ้นที่สุด', right: 'เลือกความหมาย**ในประโยคนั้น** แทนคำแล้วอ่านดู' },
      { wrong: 'they หมายถึงคำนามที่อยู่ใกล้ที่สุดเสมอ', right: 'ต้องเข้ากับ**ความหมาย**ด้วย ไม่ใช่แค่อยู่ใกล้' },
      { wrong: 'อนุมานโดยใช้ความรู้นอกเรื่อง', right: 'ต้องสรุปได้**จากเรื่อง**เท่านั้น' }
    ],
    quiz: [
      { q: 'The staff were exhausted after the long event. exhausted ใกล้เคียงกับคำใด', choices: ['very tired', 'very happy', 'very late', 'very rich'], answer: 0, why: 'หลังงานยาว → **very tired** เหนื่อยมาก' },
      { q: 'Nok bought two new chairs because they were on sale. they หมายถึงอะไร', choices: ['Nok', 'the shop', 'the two chairs', 'the staff'], answer: 2, why: 'พหูพจน์และเป็นของที่ลดราคา → **the two chairs**' },
      { q: 'แผน 8 นาที นาทีแรกทำอะไร', choices: ['อ่านเรื่องทั้งหมด', 'ตรวจคำตอบ', 'เดาทุกข้อ', 'อ่านคำถามทุกข้อ'], answer: 3, why: 'นาทีแรก**อ่านคำถาม**ก่อน จะได้รู้ว่าต้องหาอะไร' }
    ],
    summary: 'ศัพท์ให้แทนคำในประโยค อ้างอิงให้ย้อนหาคำนามที่เข้ากัน อนุมานห้ามเกินเรื่อง และเรื่องยาวใช้แผน 8 นาที'
  })
];

// ─────────────────────────────── ทบทวนก่อนสอบ ───────────────────────────────

export const REVIEW_PAGE: SarabanLesson = page('kp-english-review', 1, {
  title: 'ทบทวนก่อนสอบ',
  kicker: 'ภาษาอังกฤษ · ทบทวนก่อนสอบ',
  heroTitle: 'สรุปอังกฤษ 4 ส่วนในหน้าเดียว',
  lead: 'อ่านตารางสั้น ๆ ของแต่ละส่วน แล้วลองทำ 6 ข้อก่อนเข้าห้องสอบ',
  quick: [
    '**Conversation** ดูประโยคหลังช่อง จับคู่ถามตอบ',
    '**Vocabulary** หาคำสัญญาณ but, that is, such as',
    '**Grammar** ดูคำหน้าและหลังช่อง',
    '**Reading** อ่านคำถามก่อน แล้วสแกน'
  ],
  formula: { label: 'วิธีทำทุกข้อ', value: 'ดูตัวเลือก → รู้ว่าเป็นส่วนไหน → ใช้วิธีของส่วนนั้น', note: 'ข้อที่ไม่แน่ใจ เดาไว้ก่อนแล้วกลับมาดูทีหลัง อย่าเว้นว่าง' },
  recall: [
    { label: 'ขอบคุณ / ขอโทษ', value: '**You’re welcome / That’s all right**' },
    { label: 'Would you mind', value: 'ยินดี = **Not at all**' },
    { label: 'but', value: 'ความหมาย**ตรงข้าม**' },
    { label: 'Reading', value: '**คำถามก่อน**' }
  ],
  blocks: [
    {
      type: 'table',
      title: 'Conversation',
      columns: ['เห็นแบบนี้', 'ตอบ'],
      rows: [
        ['Thank you.', '**You’re welcome · Not at all**'],
        ['I’m sorry...', '**That’s all right · Never mind**'],
        ['Could you...?', '**Sure · Certainly**'],
        ['Would you like...? (เสนอ)', '**Yes, please · No, thank you**'],
        ['Would you mind...?', 'ยินดี **Not at all · Of course not**'],
        ['Shall we / How about...?', '**Good idea · Sounds great**'],
        ['Wh- question', 'ตอบ**ข้อมูล** ไม่ใช่ Yes/No']
      ]
    },
    {
      type: 'table',
      title: 'Vocabulary',
      columns: ['เห็นแบบนี้', 'ตอบ'],
      rows: [
        ['that is, or, means', 'ความหมายอยู่**ถัดไป**'],
        ['but, however', 'ความหมาย**ตรงข้าม**'],
        ['and, also', 'ความหมาย**คล้าย**'],
        ['un-, dis- · re- · -less · -able', '**ไม่ · อีก · ไม่มี · ทำได้**'],
        ['___ a decision · ___ homework', '**make · do**']
      ]
    },
    {
      type: 'table',
      title: 'Grammar',
      columns: ['เห็นแบบนี้', 'ตอบ'],
      rows: [
        ['คน + กริยา · หลังช่องเป็นนาม', '**who · whose**'],
        ['enjoy, finish, avoid · บุพบท', '+ **V-ing**'],
        ['want, decide, plan', '+ **to V1**'],
        ['since 2018 · for two years', '**have/has + V3**'],
        ['If + Present, ...', '**will + V1**']
      ]
    },
    {
      type: 'table',
      title: 'Reading',
      columns: ['เห็นแบบนี้', 'ตอบ'],
      rows: [
        ['mainly about · best title', 'ประโยค**แรก**ของย่อหน้า ไม่แคบไม่กว้าง'],
        ['According to...', 'คำสำคัญ → **สแกน**'],
        ['NOT TRUE', 'ตรวจ**ทีละตัว**'],
        ['closest in meaning', '**แทนคำ**ในประโยค'],
        ['it / they', 'ย้อนหา**คำนาม**ที่เข้ากัน']
      ]
    },
    {
      type: 'drill',
      title: 'ลองทำ 6 ข้อ',
      intro: 'ผสมทุกส่วน ดูตัวเลือกก่อนว่าเป็นส่วนไหน',
      items: [
        { tag: 'Conversation', q: 'A: I’m sorry to keep you waiting. B: ___', th: 'ขอโทษที่ให้รอนะ', choices: ['That’s all right.', 'You’re welcome.', 'Yes, please.', 'Same to you.'], answer: 0, why: 'ตอบคำขอโทษ → **That’s all right.**' },
        { tag: 'Conversation', q: 'A: Would you mind if I opened the window? B: ___', th: 'ขอเปิดหน้าต่างได้ไหม', choices: ['Yes, open it.', 'No, go ahead.', 'Yes, I would like.', 'Thank you.'], answer: 1, why: 'ไม่รังเกียจ เชิญเลย → **No, go ahead.**' },
        { tag: 'Vocabulary', q: 'The new rule is **temporary**; it will end in March. temporary = ?', th: 'กฎใหม่เป็นแบบชั่วคราว จะสิ้นสุดในเดือนมีนาคม', choices: ['permanent', 'strict', 'not lasting long', 'popular'], answer: 2, why: 'it will end in March → **not lasting long** ชั่วคราว' },
        { tag: 'Grammar', q: 'She has worked here ___ 2018.', th: 'เธอทำงานที่นี่ตั้งแต่ปี 2018', choices: ['for', 'in', 'during', 'since'], answer: 3, why: 'จุดเริ่มต้นของเวลา + have/has V3 → **since**' },
        { tag: 'Reading', q: 'A question begins "According to the passage, ..." What type of question is it?', th: 'คำถามขึ้นต้นด้วย According to the passage เป็นคำถามแบบไหน', choices: ['Main idea', 'Tone', 'Detail', 'Vocabulary'], answer: 2, why: 'According to... ถามข้อมูลในเรื่อง → **Detail**' },
        { tag: 'Grammar', q: 'If it rains tomorrow, we ___ the trip.', th: 'ถ้าพรุ่งนี้ฝนตก เราจะยกเลิกการเดินทาง', choices: ['cancelled', 'will cancel', 'would cancel', 'have cancelled'], answer: 1, why: 'If + Present (rains) → **will + V1**' }
      ]
    }
  ],
  traps: [
    { wrong: 'Would you mind...? ยินดีแต่ตอบ Yes', right: 'ยินดีต้องตอบ **Not at all / No, go ahead**' },
    { wrong: 'อ่าน Reading ทั้งเรื่องก่อนดูคำถาม', right: 'อ่าน**คำถามก่อน** แล้วสแกน' }
  ],
  quiz: [
    { q: 'A: Thanks a lot for your help. B: ___', choices: ['Never mind.', 'That’s all right, I’m sorry.', 'Same to you.', 'My pleasure.'], answer: 3, why: 'ตอบคำขอบคุณ → **My pleasure.**' },
    { q: 'He was **wealthy**, but his brother was poor. wealthy = ?', choices: ['rich', 'tired', 'kind', 'young'], answer: 0, why: 'but → ตรงข้ามกับ poor → **rich**' },
    { q: 'คำถาม Which of the following is NOT mentioned? ทำอย่างไร', choices: ['อ่านแค่ย่อหน้าแรก', 'ตรวจทีละตัวเลือกกับเรื่อง', 'เลือกตัวที่ยาวที่สุด', 'ดูแค่ชื่อเรื่อง'], answer: 1, why: 'ตรวจ**ทีละตัวเลือก** ตัวที่ไม่พบในเรื่องคือคำตอบ' }
  ],
  summary: 'ดูตัวเลือกให้รู้ว่าเป็นส่วนไหน แล้วใช้วิธีของส่วนนั้น ข้อที่ไม่แน่ใจเดาไว้ก่อน อย่าเว้นว่าง'
}, 'quick_review');
