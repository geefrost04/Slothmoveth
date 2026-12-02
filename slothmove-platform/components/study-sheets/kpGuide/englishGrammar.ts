import type { SarabanLesson } from '../sarabanLessonData';

// ก.พ. ภาค ก ภาษาอังกฤษ: ไวยากรณ์ 17 เรื่องสั้น แบ่ง 5 กลุ่ม (Tense, Verb, Clause, Small, Other).
// ชื่อบทขึ้นต้นด้วยชื่อกลุ่มตามด้วย " · " เพื่อให้สารบัญจัดกลุ่ม.
// แต่ละหน้าอ่านจบในราว 5 นาที: ตารางเห็นแบบนี้ ตอบแบบนี้, ตัวอย่างทำให้ดู 5 ข้อ, ลองทำ 5 ข้อ.
// All names, sentences and situations are invented (ข้อมูลสมมติ).

type Page = Omit<SarabanLesson, 'slug' | 'chapterNo' | 'sectionType' | 'formula'> & { formula?: SarabanLesson['formula'] };

const METHOD = { label: 'วิธีทำทุกข้อ', value: 'ดูตัวเลือก → ดูคำหน้าและหลังช่อง → ตอบ', note: 'ตัวเลือกเป็นคำเดียวกันคนละรูป แปลว่าข้อนั้นถามไวยากรณ์ ไม่ต้องแปลทั้งประโยค' };
const RULE = ['เห็นแบบนี้', 'ตอบ', 'ตัวอย่าง'];
const WORKED = ['ระดับ', 'โจทย์', 'ตอบ', 'คิดแบบนี้'];

const page = (n: number, p: Page): SarabanLesson => ({ slug: `kp-english-gr${n}`, chapterNo: n, sectionType: 'chapter', formula: METHOD, ...p });

export const GRAMMAR_PAGES: SarabanLesson[] = [
  page(1, {
    title: 'Tense · ปัจจุบัน',
    kicker: 'Grammar · Tense เรื่องที่ 1',
    heroTitle: 'Present simple และ Present continuous',
    lead: 'ทำเป็นประจำใช้ V1 กำลังทำอยู่ใช้ is/am/are + V-ing',
    goals: ['แยกเรื่องที่ทำเป็นประจำกับเรื่องที่กำลังเกิด', 'เติม s/es ให้ประธานเอกพจน์ได้ถูก', 'รู้ว่ากริยาแสดงสภาพไม่ใช้ -ing'],
    story: [
      'ภาษาไทยพูดว่า **นกดื่มกาแฟ** ได้ทั้งความหมายว่าดื่มทุกวันและกำลังดื่มอยู่ แต่ภาษาอังกฤษต้องเลือกรูปให้ชัด',
      'ให้หา**คำบอกเวลา**ในประโยค เช่น every day, usually แปลว่าเป็นประจำ ส่วน now, at the moment, Look! แปลว่ากำลังเกิด'
    ],
    check: [
      { q: 'Somchai ___ to work by bus every day. ใช้รูปไหน', a: '**goes** เพราะ every day และประธานเป็นคนเดียว' },
      { q: 'Look! It ___. ใช้รูปไหน', a: '**is raining** เพราะ Look! บอกว่ากำลังเกิด' },
      { q: 'I ___ the answer now. ใช้ know หรือ am knowing', a: '**know** เพราะ know เป็นกริยาแสดงสภาพ' }
    ],
    quick: [
      '**every day, usually, always, often, on Mondays** → **V1** หรือ **V-s/es**',
      'ความจริงทั่วไป ตารางเวลา → **V1** หรือ **V-s/es**',
      '**now, right now, at the moment, Look!, Listen!** → **is/am/are + V-ing**',
      '**this week, these days, currently** (ชั่วคราว) → **is/am/are + V-ing**',
      '**know, like, want, need, believe, own, belong** ไม่ใช้ -ing แม้มี now',
      'ประธาน he, she, it หรือคนเดียว → กริยา**เติม s/es**'
    ],
    recall: [
      { label: 'ประจำ', value: '**V1 / V-s**' },
      { label: 'กำลังทำ', value: '**is/am/are + V-ing**' },
      { label: 'สภาพ', value: '**know want need** ไม่ใช้ -ing' },
      { label: 'he she it', value: 'เติม **s/es**' }
    ],
    blocks: [
      {
        type: 'table',
        title: 'เห็นแบบนี้ ตอบแบบนี้',
        columns: RULE,
        rows: [
          ['**every day, usually, always, often, on Mondays**', '**V1** หรือ **V-s/es**', 'She **walks** to work every day. เธอเดินไปทำงานทุกวัน · Somchai usually **checks** his email at eight. สมชายมักเช็กอีเมลตอนแปดโมง'],
          ['ความจริงทั่วไป หรือตารางเวลา', '**V1** หรือ **V-s/es**', 'Water **boils** at 100 degrees. น้ำเดือดที่ 100 องศา · The office **opens** at 8.30 a.m. สำนักงานเปิด 8.30 น.'],
          ['**now, right now, at the moment, Look!, Listen!**', '**is/am/are + V-ing**', 'Nok **is typing** a letter now. นกกำลังพิมพ์จดหมายอยู่ตอนนี้ · Look! The bus **is coming**. ดูสิ รถบัสกำลังมา'],
          ['**this week, these days, currently** (เรื่องชั่วคราว)', '**is/am/are + V-ing**', 'Ms Ploy **is working** from home this week. สัปดาห์นี้คุณพลอยทำงานที่บ้าน · We **are preparing** the budget these days. ช่วงนี้เรากำลังเตรียมงบประมาณ'],
          ['กริยาแสดงสภาพ **know, like, want, need, believe, own, belong**', '**V1** หรือ **V-s** ไม่ใช้ -ing', 'I **know** the answer now. ตอนนี้ฉันรู้คำตอบแล้ว · He **needs** a new laptop at the moment. ตอนนี้เขาต้องการแล็ปท็อปเครื่องใหม่'],
          ['ประธานเป็น **he, she, it** หรือคนเดียว ของสิ่งเดียว', 'กริยา**เติม s/es**', 'The director **signs** every letter. ผู้อำนวยการเซ็นจดหมายทุกฉบับ · My brother **watches** the news at night. พี่ชายของฉันดูข่าวตอนกลางคืน']
        ],
        explain: ['คำที่ลงท้าย **-s, -sh, -ch, -x, -o** เติม **es** เช่น watches, goes ส่วนคำที่ลงท้าย พยัญชนะ + y เปลี่ยน y เป็น **ies** เช่น study → studies']
      },
      {
        type: 'table',
        title: 'ตัวอย่างทำให้ดู 5 ข้อ',
        columns: WORKED,
        rows: [
          ['ง่าย', 'Nok ___ coffee every morning.', '**drinks**', 'every morning เป็นประจำ ประธานคนเดียว เติม s'],
          ['ง่าย', 'Be quiet! The baby ___.', '**is sleeping**', 'Be quiet! บอกว่ากำลังเกิดตอนนี้'],
          ['กลาง', 'The train to Hat Yai ___ at 6 p.m. every day.', '**leaves**', 'ตารางเวลาประจำ ใช้ V-s'],
          ['ระดับสอบ', 'I ___ what you mean now.', '**understand**', 'understand เป็นกริยาแสดงสภาพ ไม่ใช้ -ing แม้มี now'],
          ['ระดับสอบ', 'Somchai ___ at the Korat branch this month because his office is being repaired.', '**is working**', 'this month และเป็นเรื่องชั่วคราว']
        ]
      },
      {
        type: 'drill',
        title: 'ลองทำ 5 ข้อ',
        intro: 'หาคำบอกเวลาก่อน แล้วค่อยเปิดเฉลย',
        items: [
          { tag: 'ประจำ', q: 'My sister ___ to the gym twice a week.', th: 'น้องสาวของฉันไปยิมสัปดาห์ละสองครั้ง', choices: ['go', 'goes', 'is going', 'going'], answer: 1, why: 'twice a week เป็นประจำ ประธานคนเดียว → **goes**' },
          { tag: 'กำลังทำ', q: 'Listen! Someone ___ at the door.', th: 'ฟังสิ มีคนกำลังเคาะประตู', choices: ['knocks', 'knock', 'is knocking', 'knocked'], answer: 2, why: 'Listen! บอกว่ากำลังเกิด → **is knocking**' },
          { tag: 'สภาพ', q: 'This bag ___ to Ms Ploy.', th: 'กระเป๋าใบนี้เป็นของคุณพลอย', choices: ['belongs', 'is belonging', 'belong', 'are belonging'], answer: 0, why: 'belong เป็นกริยาแสดงสภาพ ไม่ใช้ -ing ประธานเอกพจน์ → **belongs**' },
          { tag: 'กำลังทำ', q: 'The officers ___ a new system at the moment.', th: 'ตอนนี้เจ้าหน้าที่กำลังทดสอบระบบใหม่', choices: ['test', 'tests', 'is testing', 'are testing'], answer: 3, why: 'at the moment และประธานพหูพจน์ → **are testing**' },
          { tag: 'ความจริง', q: 'The sun always ___ in the east.', th: 'ดวงอาทิตย์ขึ้นทางทิศตะวันออกเสมอ', choices: ['rise', 'rises', 'is rising', 'rose'], answer: 1, why: 'ความจริงทั่วไป มี always → **rises**' }
        ]
      }
    ],
    traps: [
      { wrong: 'เห็น now ตอบ V-ing ทันที', right: 'กริยาแสดงสภาพ เช่น **know, want, need, own** ใช้ V1 แม้มี now' },
      { wrong: 'ประธานพหูพจน์ก็เติม s', right: 'เติม s/es เฉพาะประธาน**เอกพจน์** he, she, it เท่านั้น' }
    ],
    quiz: [
      { q: 'Ms Ploy ___ the meeting room every Friday.', choices: ['book', 'books', 'is book', 'booking'], answer: 1, why: 'every Friday เป็นประจำ ประธานคนเดียว → **books**' },
      { q: 'Please turn down the TV. I ___ on the phone.', choices: ['talk', 'talks', 'am talking', 'talked'], answer: 2, why: 'ขอให้ลดเสียงเพราะกำลังคุยอยู่ → **am talking**' },
      { q: 'He ___ a car, but he rarely drives it.', choices: ['owns', 'is owning', 'own', 'are owning'], answer: 0, why: 'own เป็นกริยาแสดงสภาพ → **owns**' }
    ],
    summary: 'หาคำบอกเวลา เป็นประจำใช้ V1 หรือ V-s กำลังเกิดใช้ is/am/are + V-ing และกริยาแสดงสภาพไม่ใช้ -ing'
  }),

  page(2, {
    title: 'Tense · อดีต',
    kicker: 'Grammar · Tense เรื่องที่ 2',
    heroTitle: 'Past simple และ Past continuous',
    lead: 'จบแล้วในอดีตใช้ V2 กำลังทำอยู่ในอดีตใช้ was/were + V-ing',
    goals: ['ใช้ V2 กับคำบอกเวลาในอดีต', 'ใช้ was/were + V-ing กับเวลาที่ระบุในอดีต', 'แยก when กับ while ได้'],
    story: [
      'เรื่องที่**จบไปแล้ว**และรู้เวลา เช่น เมื่อวาน ปีที่แล้ว ใช้ **V2** ส่วนเรื่องที่**กำลังทำอยู่**ตอนนั้นใช้ **was/were + V-ing**',
      'ถ้ามีสองเหตุการณ์ เรื่องยาวที่กำลังทำอยู่ใช้ was/were + V-ing และเรื่องสั้นที่แทรกเข้ามาใช้ V2 เช่น กำลังพิมพ์งานอยู่ แล้วไฟดับ'
    ],
    check: [
      { q: 'We ___ the report yesterday. ใช้รูปไหน', a: '**finished** เพราะ yesterday' },
      { q: 'While she ___ dinner, the phone rang. ใช้รูปไหน', a: '**was cooking** เพราะเป็นเรื่องยาวหลัง while' },
      { q: 'I was driving when my boss ___. ใช้รูปไหน', a: '**called** เพราะเป็นเรื่องสั้นที่แทรกเข้ามา' }
    ],
    quick: [
      '**yesterday, last week, ago, in 2019** → **V2**',
      'ทำหลายอย่างต่อกันในอดีต → **V2, V2, V2**',
      '**at 9 p.m. last night, at this time yesterday** → **was/were + V-ing**',
      '**while** + เรื่องยาว → **was/were + V-ing**',
      '**when** + เรื่องสั้นที่แทรก → **V2**'
    ],
    recall: [
      { label: 'จบแล้ว', value: '**V2**' },
      { label: 'กำลังทำในอดีต', value: '**was/were + V-ing**' },
      { label: 'while', value: '+ **เรื่องยาว**' },
      { label: 'when', value: '+ **เรื่องสั้นที่แทรก**' }
    ],
    blocks: [
      {
        type: 'table',
        title: 'เห็นแบบนี้ ตอบแบบนี้',
        columns: RULE,
        rows: [
          ['**yesterday, last month, ago, in 2019**', '**V2**', 'Somchai **visited** Chiang Mai last month. สมชายไปเชียงใหม่เมื่อเดือนที่แล้ว · The meeting **ended** two hours ago. การประชุมจบไปเมื่อสองชั่วโมงก่อน'],
          ['ทำหลายอย่างต่อกันในอดีต', '**V2, V2, V2**', 'She **opened** the file, **read** it and **signed** it. เธอเปิดแฟ้ม อ่าน แล้วเซ็น · He **got** up, **had** a shower and **left**. เขาตื่น อาบน้ำ แล้วออกจากบ้าน'],
          ['**at 9 p.m. last night, at this time yesterday**', '**was/were + V-ing**', 'At 9 p.m. last night I **was watching** TV. ตอนสามทุ่มเมื่อคืนฉันกำลังดูทีวี · At this time yesterday they **were flying** to Phuket. เวลานี้เมื่อวานพวกเขากำลังบินไปภูเก็ต'],
          ['**while** + เรื่องยาว', '**was/were + V-ing**', '**While** Nok **was cooking**, the phone rang. ขณะที่นกกำลังทำอาหาร โทรศัพท์ก็ดัง · **While** we **were waiting**, it started to rain. ขณะที่เรากำลังรอ ฝนก็เริ่มตก'],
          ['**when** + เรื่องสั้นที่แทรกเข้ามา', '**V2**', 'I was typing **when** the power **went** off. ฉันกำลังพิมพ์งานอยู่ตอนที่ไฟดับ · She was driving **when** her boss **called**. เธอกำลังขับรถตอนที่หัวหน้าโทรมา'],
          ['สองเรื่องยาวเกิดพร้อมกัน', '**was/were + V-ing** ทั้งสองส่วน', '**While** I **was reading**, my brother **was playing** games. ขณะที่ฉันอ่านหนังสือ น้องชายกำลังเล่นเกม · The staff **were cleaning** while the manager **was talking** on the phone. พนักงานกำลังทำความสะอาดขณะที่ผู้จัดการคุยโทรศัพท์']
        ],
        explain: ['ประธาน I, he, she, it และนามเอกพจน์ใช้ **was** ส่วน you, we, they และนามพหูพจน์ใช้ **were**']
      },
      {
        type: 'table',
        title: 'ตัวอย่างทำให้ดู 5 ข้อ',
        columns: WORKED,
        rows: [
          ['ง่าย', 'We ___ the report yesterday.', '**finished**', 'yesterday จบแล้วในอดีต ใช้ V2'],
          ['ง่าย', 'Two years ago, Nok ___ in Korat.', '**lived**', 'ago ใช้ V2'],
          ['กลาง', 'At 8 p.m. last night, I ___ dinner with my family.', '**was having**', 'ระบุเวลาในอดีตที่กำลังทำอยู่'],
          ['ระดับสอบ', 'While Somchai ___ the documents, the printer broke down.', '**was copying**', 'หลัง while เป็นเรื่องยาวที่กำลังทำอยู่'],
          ['ระดับสอบ', 'I was walking to the office when I ___ an old friend.', '**saw**', 'หลัง when เป็นเรื่องสั้นที่แทรกเข้ามา']
        ]
      },
      {
        type: 'drill',
        title: 'ลองทำ 5 ข้อ',
        intro: 'หาคำบอกเวลา แล้วดูว่าเป็นเรื่องยาวหรือเรื่องสั้น',
        items: [
          { tag: 'V2', q: 'They ___ to Japan last year.', th: 'พวกเขาไปญี่ปุ่นเมื่อปีที่แล้ว', choices: ['go', 'went', 'have gone', 'were going'], answer: 1, why: 'last year จบแล้ว → **went**' },
          { tag: 'was V-ing', q: 'At 10 a.m. yesterday, Ms Ploy ___ a training session.', th: 'สิบโมงเช้าเมื่อวาน คุณพลอยกำลังนำการอบรม', choices: ['lead', 'leads', 'was leading', 'has led'], answer: 2, why: 'ระบุเวลาในอดีตที่กำลังทำอยู่ → **was leading**' },
          { tag: 'while', q: 'While I ___ a shower, someone rang the bell.', th: 'ขณะที่ฉันกำลังอาบน้ำ มีคนกดกริ่ง', choices: ['was taking', 'took', 'take', 'am taking'], answer: 0, why: 'หลัง while เป็นเรื่องยาว → **was taking**' },
          { tag: 'when', q: 'He was crossing the road when a car ___ him.', th: 'เขากำลังข้ามถนนตอนที่รถคันหนึ่งชนเขา', choices: ['was hitting', 'hit', 'hits', 'has hit'], answer: 1, why: 'เรื่องสั้นที่แทรกเข้ามา ใช้ V2 → **hit** (hit รูปอดีตเหมือนเดิม)' },
          { tag: 'ago', q: 'The director ___ the new policy three days ago.', th: 'ผู้อำนวยการประกาศนโยบายใหม่เมื่อสามวันก่อน', choices: ['announces', 'has announced', 'announced', 'is announcing'], answer: 2, why: 'ago ใช้ V2 เท่านั้น → **announced**' }
        ]
      }
    ],
    traps: [
      { wrong: 'เห็น when ตอบ was/were + V-ing', right: 'ดูว่าหลัง when เป็นเรื่องสั้นที่แทรกเข้ามาหรือไม่ ถ้าใช่ ใช้ **V2**' },
      { wrong: 'ago ใช้กับ have + V3 ได้', right: 'ago, yesterday, last ... ใช้ **V2** เท่านั้น' }
    ],
    quiz: [
      { q: 'I ___ my keys this morning, so I was late.', choices: ['lose', 'lost', 'was losing', 'have lose'], answer: 1, why: 'this morning ที่ผ่านไปแล้ว และเล่าเรื่องในอดีต → **lost**' },
      { q: 'What ___ you doing at 7 p.m. last night?', choices: ['did', 'were', 'are', 'was'], answer: 1, why: 'ถามสิ่งที่กำลังทำในเวลาที่ระบุในอดีต ประธาน you → **were**' },
      { q: 'The lights went out while we ___ a film.', choices: ['watched', 'watch', 'were watching', 'are watching'], answer: 2, why: 'หลัง while เป็นเรื่องยาวที่ถูกแทรก → **were watching**' }
    ],
    summary: 'จบแล้วและรู้เวลาใช้ V2 ส่วนเรื่องที่กำลังทำในอดีตใช้ was/were + V-ing หลัง while มักเป็นเรื่องยาว หลัง when มักเป็นเรื่องสั้นที่แทรก'
  }),

  page(3, {
    title: 'Tense · Perfect',
    kicker: 'Grammar · Tense เรื่องที่ 3',
    heroTitle: 'Present perfect และ Past perfect',
    lead: 'เรื่องที่เชื่อมมาถึงตอนนี้ใช้ have/has + V3 เรื่องที่เกิดก่อนอีกเรื่องในอดีตใช้ had + V3',
    goals: ['ใช้ have/has + V3 กับ since, for, already, yet, ever, just', 'แยก V2 กับ have + V3 ได้', 'ใช้ had + V3 เมื่อมีสองเหตุการณ์ในอดีต'],
    story: [
      '**have/has + V3** ใช้เมื่อเรื่องในอดีตยังเกี่ยวกับตอนนี้ เช่น ทำงานที่นี่มาห้าปีแล้วและยังทำอยู่ หรือเคยไปเชียงรายมาแล้ว โดยไม่บอกว่าเมื่อไร',
      '**had + V3** ใช้เมื่อมีสองเรื่องในอดีต และอยากบอกว่าเรื่องไหนเกิด**ก่อน** เช่น รถไฟออกไปแล้วก่อนเราไปถึง'
    ],
    check: [
      { q: 'Nok ___ here since 2020. ใช้รูปไหน', a: '**has worked** เพราะ since' },
      { q: 'I ___ him two days ago. ใช้ met หรือ have met', a: '**met** เพราะ ago ใช้ V2' },
      { q: 'When we arrived, the film ___. ใช้รูปไหน', a: '**had started** เพราะเกิดก่อนเราไปถึง' }
    ],
    quick: [
      '**since** + จุดเวลา · **for** + ช่วงเวลา → **have/has + V3**',
      '**already, just, yet, ever, never, so far** → **have/has + V3**',
      '**This is the first time** + ประธาน + **have/has + V3**',
      '**yesterday, ago, last, in 2019** → **V2** ไม่ใช่ have + V3',
      'เกิดก่อนอีกเรื่องในอดีต → **had + V3**'
    ],
    recall: [
      { label: 'since / for', value: '**have + V3**' },
      { label: 'already yet ever', value: '**have + V3**' },
      { label: 'ago yesterday', value: '**V2**' },
      { label: 'ก่อนอีกเรื่องในอดีต', value: '**had + V3**' }
    ],
    blocks: [
      {
        type: 'table',
        title: 'เห็นแบบนี้ ตอบแบบนี้',
        columns: RULE,
        rows: [
          ['**since** + จุดเวลา · **for** + ช่วงเวลา', '**have/has + V3**', 'Nok **has worked** here **since** 2020. นกทำงานที่นี่ตั้งแต่ปี 2020 · They **have lived** in Bangkok **for** ten years. พวกเขาอยู่กรุงเทพฯ มาสิบปีแล้ว'],
          ['**already, just** ในประโยคบอกเล่า', '**have/has + V3**', 'I **have already sent** the email. ฉันส่งอีเมลไปแล้ว · The bus **has just left**. รถบัสเพิ่งออกไป'],
          ['**yet** ในประโยคปฏิเสธและคำถาม', '**have/has + V3**', '**Have** you **finished** the report **yet**? คุณทำรายงานเสร็จหรือยัง · He **hasn’t called** me **yet**. เขายังไม่ได้โทรหาฉัน'],
          ['**ever, never** (ประสบการณ์)', '**have/has + V3**', '**Have** you **ever been** to Nan? คุณเคยไปน่านไหม · I **have never seen** snow. ฉันไม่เคยเห็นหิมะ'],
          ['**This is the first time ...** · **so far**', '**have/has + V3**', 'This is the first time I **have used** this system. นี่เป็นครั้งแรกที่ฉันใช้ระบบนี้ · We **have received** 50 forms so far. จนถึงตอนนี้เราได้รับแบบฟอร์ม 50 ฉบับ'],
          ['เกิด**ก่อน**อีกเรื่องในอดีต มักมี **before, by the time** + V2', '**had + V3**', 'The train **had left** before we arrived. รถไฟออกไปแล้วก่อนเราไปถึง · By the time Somchai got there, the meeting **had ended**. กว่าสมชายจะไปถึง การประชุมก็จบแล้ว']
        ]
      },
      {
        type: 'compare',
        title: 'V2 กับ have + V3 ต่างกันอย่างไร',
        left: { title: 'V2 (จบแล้ว รู้เวลาชัด)', points: ['I **lost** my key yesterday. ฉันทำกุญแจหายเมื่อวาน', 'ใช้กับ **yesterday, ago, last, in 2019**', 'ถาม **When did ...?** ใช้ V2'] },
        right: { title: 'have + V3 (ไม่บอกเวลา หรือต่อเนื่องถึงตอนนี้)', points: ['I **have lost** my key. ฉันทำกุญแจหาย (ตอนนี้ยังหาไม่เจอ)', 'ใช้กับ **since, for, already, yet, ever, just**', 'ห้ามใช้กับ **ago** หรือ **yesterday**'] }
      },
      {
        type: 'table',
        title: 'ตัวอย่างทำให้ดู 5 ข้อ',
        columns: WORKED,
        rows: [
          ['ง่าย', 'She ___ in this department since 2018.', '**has worked**', 'since + จุดเวลา'],
          ['ง่าย', 'Have you ___ been to Phuket?', '**ever**', 'ถามประสบการณ์ ใช้ ever'],
          ['กลาง', 'We ___ the project two weeks ago.', '**finished**', 'ago ใช้ V2'],
          ['ระดับสอบ', 'When I arrived at the station, the train ___ already.', '**had left**', 'รถไฟออกก่อนที่ฉันจะไปถึง ซึ่งเป็นอดีตเหมือนกัน'],
          ['ระดับสอบ', 'This is the first time Nok ___ a speech in English.', '**has given**', 'This is the first time ตามด้วย have/has + V3']
        ]
      },
      {
        type: 'drill',
        title: 'ลองทำ 5 ข้อ',
        intro: 'หาคำบอกเวลา แล้วถามว่ายังเกี่ยวกับตอนนี้ไหม',
        items: [
          { tag: 'for', q: 'He ___ here for five years, and he still enjoys it.', th: 'เขาทำงานที่นี่มาห้าปีแล้ว และยังชอบอยู่', choices: ['works', 'has worked', 'worked', 'is working'], answer: 1, why: 'for + ช่วงเวลา และยังทำอยู่ (still) → **has worked**' },
          { tag: 'yet', q: 'I haven’t received his reply ___.', th: 'ฉันยังไม่ได้รับคำตอบจากเขา', choices: ['already', 'yet', 'since', 'ever'], answer: 1, why: 'ประโยคปฏิเสธ แปลว่ายังไม่ → **yet**' },
          { tag: 'V2', q: 'Ms Ploy ___ the office at 5 p.m. yesterday.', th: 'คุณพลอยออกจากสำนักงานตอนห้าโมงเย็นเมื่อวาน', choices: ['left', 'has left', 'has leaving', 'had leave'], answer: 0, why: 'yesterday ใช้ V2 → **left**' },
          { tag: 'had V3', q: 'By the time the police arrived, the thief ___.', th: 'กว่าตำรวจจะมาถึง ขโมยก็หนีไปแล้ว', choices: ['escapes', 'has escaped', 'had escaped', 'was escape'], answer: 2, why: 'หนีไปก่อนตำรวจมาถึงในอดีต → **had escaped**' },
          { tag: 'since', q: 'We have known each other ___ we were children.', th: 'เรารู้จักกันตั้งแต่เป็นเด็ก', choices: ['for', 'ago', 'during', 'since'], answer: 3, why: 'หลังช่องเป็นจุดเริ่มต้น (ตอนเป็นเด็ก) → **since**' }
        ]
      }
    ],
    traps: [
      { wrong: 'ทุกประโยคที่มี before ต้องใช้ had + V3', right: 'had + V3 ใช้เมื่อต้องการบอกว่าเรื่องหนึ่งเกิด**ก่อน**อีกเรื่องในอดีต ถ้าลำดับชัดอยู่แล้วใช้ V2 ได้' },
      { wrong: 'have + V3 ใช้กับ ago ได้', right: 'ago, yesterday, last ... ใช้ **V2** เท่านั้น' },
      { wrong: 'for กับ since ใช้แทนกันได้', right: '**for** + ช่วงเวลา (ten years) · **since** + จุดเริ่ม (2020, Monday)' }
    ],
    quiz: [
      { q: 'They have been married ___ twenty years.', choices: ['since', 'for', 'ago', 'in'], answer: 1, why: 'twenty years เป็นช่วงเวลา → **for**' },
      { q: 'I ___ him at the market last Sunday.', choices: ['met', 'have met', 'have meet', 'meets'], answer: 0, why: 'last Sunday ใช้ V2 → **met**' },
      { q: 'When we got to the cinema, the film ___, so we missed the beginning.', choices: ['has started', 'had started', 'starts', 'start'], answer: 1, why: 'หนังเริ่มก่อนเราไปถึงในอดีต → **had started**' }
    ],
    summary: 'since, for, already, yet, ever ใช้ have/has + V3 ส่วน ago, yesterday ใช้ V2 และถ้าเรื่องหนึ่งเกิดก่อนอีกเรื่องในอดีตใช้ had + V3'
  }),

  page(4, {
    title: 'Tense · อนาคต',
    kicker: 'Grammar · Tense เรื่องที่ 4',
    heroTitle: 'will, be going to และอนาคตแบบอื่น',
    lead: 'ตัดสินใจตอนพูดใช้ will วางแผนไว้แล้วใช้ be going to และหลัง when หรือ if ใช้ V1',
    goals: ['แยก will กับ be going to ได้', 'ใช้ will have + V3 กับ by the time', 'ใช้ V1 หลัง when, if, as soon as, before ในอนาคต'],
    story: [
      'ภาษาไทยใช้คำว่า **จะ** คำเดียว แต่ภาษาอังกฤษมีหลายรูป **will** ใช้กับการตัดสินใจทันทีหรือการคาดเดา **be going to** ใช้กับสิ่งที่ตั้งใจไว้ก่อนหรือเห็นหลักฐานแล้ว',
      'กฎที่ควรจำคือ หลัง **when, if, as soon as, before, after, until** ที่พูดถึงอนาคต ใช้ **V1** ไม่ใช้ will เช่น I will call you when I **arrive**.'
    ],
    check: [
      { q: 'The phone is ringing. I ___ it. ใช้อะไร', a: '**will answer** เพราะตัดสินใจตอนพูด' },
      { q: 'I will call you when I ___. ใช้ arrive หรือ will arrive', a: '**arrive** เพราะหลัง when ในอนาคตใช้ V1' },
      { q: 'By next year, she ___ here for ten years. ใช้รูปไหน', a: '**will have worked** เพราะ by + เวลาในอนาคต' }
    ],
    quick: [
      'ตัดสินใจตอนพูด สัญญา คาดเดา **I think, probably** → **will + V1**',
      'ตั้งใจไว้แล้ว หรือเห็นหลักฐาน → **be going to + V1**',
      'นัดหมายที่จัดไว้แล้ว + เวลาอนาคต → **is/am/are + V-ing**',
      '**by, by the time** + เวลาอนาคต → **will have + V3**',
      'หลัง **when, if, as soon as, before, after, until** (อนาคต) → **V1**'
    ],
    recall: [
      { label: 'ตัดสินใจตอนนี้', value: '**will**' },
      { label: 'วางแผนไว้ หลักฐาน', value: '**be going to**' },
      { label: 'by the time', value: '**will have + V3**' },
      { label: 'when / if อนาคต', value: '+ **V1**' }
    ],
    blocks: [
      {
        type: 'table',
        title: 'เห็นแบบนี้ ตอบแบบนี้',
        columns: RULE,
        rows: [
          ['ตัดสินใจตอนพูด สัญญา หรือคาดเดา **I think, probably**', '**will + V1**', 'The phone is ringing. I **will answer** it. โทรศัพท์ดัง เดี๋ยวฉันรับเอง · I think it **will rain** tomorrow. ฉันคิดว่าพรุ่งนี้ฝนจะตก'],
          ['ตั้งใจไว้แล้ว หรือเห็นหลักฐานตรงหน้า', '**be going to + V1**', 'Nok **is going to study** law next year. นกตั้งใจจะเรียนกฎหมายปีหน้า · Look at those clouds. It **is going to rain**. ดูเมฆพวกนั้นสิ ฝนกำลังจะตก'],
          ['นัดหมายที่จัดไว้แล้ว + เวลาในอนาคต', '**is/am/are + V-ing**', 'I **am meeting** the director at ten tomorrow. ฉันมีนัดพบผู้อำนวยการพรุ่งนี้สิบโมง · We **are flying** to Udon on Friday. เราจะบินไปอุดรฯ วันศุกร์'],
          ['**by, by the time** + เวลาในอนาคต', '**will have + V3**', '**By** 2030, the new line **will have opened**. ภายในปี 2030 รถไฟสายใหม่จะเปิดแล้ว · **By the time** you arrive, we **will have finished** lunch. กว่าคุณจะมาถึง เราก็จะกินข้าวเที่ยงเสร็จแล้ว'],
          ['**when, if, as soon as, before, after, until** + เรื่องในอนาคต', '**V1** ในส่วนนั้น (ไม่ใช้ will)', 'I will call you **when** I **arrive**. ฉันจะโทรหาเมื่อไปถึง · **As soon as** the report **is** ready, I will send it. ทันทีที่รายงานพร้อม ฉันจะส่งไป'],
          ['ตารางเวลาที่แน่นอน', '**V1** หรือ **V-s**', 'The train **leaves** at seven tomorrow morning. รถไฟออกเจ็ดโมงพรุ่งนี้เช้า · The exam **starts** next Monday. การสอบเริ่มวันจันทร์หน้า']
        ]
      },
      {
        type: 'table',
        title: 'ตัวอย่างทำให้ดู 5 ข้อ',
        columns: WORKED,
        rows: [
          ['ง่าย', 'It’s cold in here. I ___ the window.', '**will close**', 'เพิ่งตัดสินใจตอนพูด'],
          ['ง่าย', 'Look at the sky! It ___ rain.', '**is going to**', 'เห็นหลักฐานคือเมฆ'],
          ['กลาง', 'Somchai ___ his dentist at 3 p.m. tomorrow. It’s already booked.', '**is seeing**', 'นัดไว้แล้ว ใช้ be + V-ing (is going to see ก็ได้)'],
          ['ระดับสอบ', 'Please wait here until the officer ___ your name.', '**calls**', 'หลัง until ที่พูดถึงอนาคต ใช้ V1'],
          ['ระดับสอบ', 'By the time we reach the airport, the plane ___.', '**will have left**', 'by the time + อนาคต และเครื่องออกไปก่อน']
        ]
      },
      {
        type: 'drill',
        title: 'ลองทำ 5 ข้อ',
        intro: 'ดูว่าตัดสินใจตอนนี้ วางแผนไว้ หรืออยู่หลัง when และ if',
        items: [
          { tag: 'when', q: 'I will tell her the news when she ___ home.', th: 'ฉันจะบอกข่าวเธอเมื่อเธอกลับถึงบ้าน', choices: ['will come', 'comes', 'came', 'is come'], answer: 1, why: 'หลัง when ที่พูดถึงอนาคต ใช้ V1 → **comes**' },
          { tag: 'by', q: 'By next June, Nok ___ at this company for ten years.', th: 'ภายในเดือนมิถุนายนปีหน้า นกจะทำงานที่บริษัทนี้ครบสิบปี', choices: ['works', 'will work', 'will have worked', 'has worked'], answer: 2, why: 'by + เวลาในอนาคต → **will have worked**' },
          { tag: 'will', q: '"I can’t lift this box." "Don’t worry. I ___ you."', th: '"ฉันยกกล่องนี้ไม่ไหว" "ไม่ต้องห่วง เดี๋ยวฉันช่วย"', choices: ['will help', 'help', 'helped', 'have helped'], answer: 0, why: 'ตัดสินใจช่วยตอนพูด → **will help**' },
          { tag: 'นัดไว้', q: 'We ___ a party for Ms Ploy next Saturday. We have already invited everyone.', th: 'เราจะจัดงานเลี้ยงให้คุณพลอยวันเสาร์หน้า เราเชิญทุกคนแล้ว', choices: ['have had', 'had', 'will have had', 'are having'], answer: 3, why: 'จัดไว้แล้ว + เวลาอนาคต → **are having**' },
          { tag: 'if', q: 'If it ___ tomorrow, the event will move indoors.', th: 'ถ้าพรุ่งนี้ฝนตก งานจะย้ายเข้าไปในอาคาร', choices: ['will rain', 'rains', 'rained', 'raining'], answer: 1, why: 'หลัง if ที่พูดถึงอนาคต ใช้ V1 → **rains**' }
        ]
      }
    ],
    traps: [
      { wrong: 'พูดถึงอนาคตหลัง when หรือ if ก็ใช้ will', right: 'หลัง **when, if, as soon as, before, until** ที่พูดถึงอนาคต ใช้ **V1**' },
      { wrong: 'will กับ be going to ใช้แทนกันได้ทุกที่', right: 'ตัดสินใจตอนพูดใช้ **will** · ตั้งใจไว้ก่อนหรือเห็นหลักฐานใช้ **be going to**' }
    ],
    quiz: [
      { q: 'Call me as soon as you ___ the result.', choices: ['will get', 'get', 'got', 'getting'], answer: 1, why: 'หลัง as soon as ที่พูดถึงอนาคต → **get**' },
      { q: 'Look out! That ladder ___ fall.', choices: ['is going to', 'will have', 'is', 'has'], answer: 0, why: 'เห็นหลักฐานตรงหน้า → **is going to**' },
      { q: 'By the end of this year, we ___ 500 new officers.', choices: ['train', 'will have trained', 'have trained', 'trained'], answer: 1, why: 'by + เวลาในอนาคต → **will have trained**' }
    ],
    summary: 'ตัดสินใจตอนพูดใช้ will วางแผนไว้หรือเห็นหลักฐานใช้ be going to by the time ใช้ will have + V3 และหลัง when หรือ if ในอนาคตใช้ V1'
  }),

  page(5, {
    title: 'Verb · Passive',
    kicker: 'Grammar · Verb เรื่องที่ 1',
    heroTitle: 'Passive: be + V3',
    lead: 'ถ้าประธานถูกกระทำ ใช้ be + V3 แล้วผัน be ตาม tense',
    goals: ['รู้ว่าเมื่อไรประธานถูกกระทำ', 'ผัน be + V3 ตาม tense และหลัง modal', 'รู้ว่ากริยาบางคำไม่มีรูป passive'],
    story: [
      'ถามตัวเองว่า**ประธานทำเอง หรือถูกทำ** เช่น The report **was written** แปลว่า รายงาน**ถูกเขียน** เพราะรายงานเขียนเองไม่ได้',
      'รูปหลักคือ **be + V3** ส่วน be เปลี่ยนตาม tense เช่น is, was, has been, will be และกริยาที่ไม่มีกรรม เช่น happen, arrive ไม่มีรูป passive'
    ],
    check: [
      { q: 'The room ___ every day. (clean) ใช้รูปไหน', a: '**is cleaned** เพราะห้องถูกทำความสะอาด' },
      { q: 'The form must ___ by Friday. (sign) ใช้รูปไหน', a: '**be signed** เพราะ modal + be + V3' },
      { q: 'The accident ___ at night. ใช้ happened หรือ was happened', a: '**happened** เพราะ happen ไม่มีรูป passive' }
    ],
    quick: [
      'ประธานถูกกระทำ → **be + V3**',
      'ปัจจุบัน **is/am/are + V3** · อดีต **was/were + V3**',
      'กำลังถูกทำ **is/was being + V3** · perfect **have/has/had been + V3**',
      'หลัง modal → **modal + be + V3** เช่น must be done',
      '**happen, occur, arrive, die, disappear, exist** ไม่มีรูป passive',
      'เห็น **by** อย่าเพิ่งตอบ passive ดูประธานก่อน'
    ],
    recall: [
      { label: 'สูตร', value: '**be + V3**' },
      { label: 'กำลังถูกทำ', value: '**being + V3**' },
      { label: 'perfect', value: '**been + V3**' },
      { label: 'modal', value: '**modal + be + V3**' }
    ],
    blocks: [
      {
        type: 'table',
        title: 'เห็นแบบนี้ ตอบแบบนี้',
        columns: RULE,
        rows: [
          ['ประธานถูกกระทำ เรื่องทั่วไปหรือประจำ', '**is/am/are + V3**', 'English **is spoken** in many countries. ภาษาอังกฤษใช้พูดในหลายประเทศ · The office **is cleaned** every evening. สำนักงานถูกทำความสะอาดทุกเย็น'],
          ['ประธานถูกกระทำ ในอดีต', '**was/were + V3**', 'The bridge **was built** in 1990. สะพานนี้สร้างเมื่อปี 1990 · The letters **were sent** yesterday. จดหมายถูกส่งไปเมื่อวาน'],
          ['กำลังถูกทำอยู่', '**is/are/was/were being + V3**', 'The road **is being repaired**. ถนนกำลังถูกซ่อม · The room **was being painted** when I arrived. ห้องกำลังถูกทาสีตอนที่ฉันมาถึง'],
          ['ถูกทำไปแล้ว (perfect)', '**have/has/had been + V3**', 'The report **has been approved**. รายงานได้รับอนุมัติแล้ว · All the seats **had been booked** before noon. ที่นั่งทั้งหมดถูกจองไปก่อนเที่ยง'],
          ['หลัง **will, must, can, should**', '**modal + be + V3**', 'The form **must be signed** by the director. แบบฟอร์มต้องให้ผู้อำนวยการเซ็น · The meeting **will be held** on Monday. การประชุมจะจัดในวันจันทร์'],
          ['กริยาไม่มีกรรม **happen, occur, arrive, die, rise, disappear**', 'ใช้รูป**ปกติ**เท่านั้น', 'The accident **happened** at night. อุบัติเหตุเกิดตอนกลางคืน · Prices **rose** last month. ราคาสูงขึ้นเมื่อเดือนที่แล้ว'],
          ['มีคำว่า **by** ในประโยค', 'ดูก่อนว่าประธาน**ทำเอง**หรือ**ถูกทำ**', 'She goes to work **by** bus. เธอไปทำงานโดยรถบัส (ไม่ใช่ passive) · Please send it **by** Friday. กรุณาส่งภายในวันศุกร์ (ไม่ใช่ passive)']
        ],
        explain: ['by ใช้บอกผู้กระทำใน passive ได้ เช่น The letter was signed **by** the minister แต่ by ยังแปลว่า **โดย** (วิธีเดินทาง) หรือ **ภายใน** (เวลา) ได้ด้วย จึงต้องดูความหมายของประธานเสมอ']
      },
      {
        type: 'table',
        title: 'ตัวอย่างทำให้ดู 5 ข้อ',
        columns: WORKED,
        rows: [
          ['ง่าย', 'The windows ___ every Monday. (clean)', '**are cleaned**', 'หน้าต่างถูกทำความสะอาด เป็นประจำ ประธานพหูพจน์'],
          ['ง่าย', 'This temple ___ in 1850. (build)', '**was built**', 'วัดถูกสร้าง ในอดีต'],
          ['กลาง', 'The new road ___ now, so please use another route. (build)', '**is being built**', 'now และถนนกำลังถูกสร้าง'],
          ['ระดับสอบ', 'All applications must ___ before 30 June. (submit)', '**be submitted**', 'modal + be + V3'],
          ['ระดับสอบ', 'A strange thing ___ at the office last night. (happen)', '**happened**', 'happen ไม่มีกรรม จึงไม่มีรูป passive']
        ]
      },
      {
        type: 'drill',
        title: 'ลองทำ 5 ข้อ',
        intro: 'ถามก่อนว่าประธานทำเองหรือถูกทำ แล้วดู tense',
        items: [
          { tag: 'perfect', q: 'Thai silk ___ in this village for over 100 years.', th: 'ผ้าไหมไทยถูกทอในหมู่บ้านนี้มากว่า 100 ปีแล้ว', choices: ['has made', 'has been made', 'is making', 'made'], answer: 1, why: 'ผ้าไหมถูกทำ และมี for → **has been made**' },
          { tag: 'modal', q: 'The meeting ___ next Tuesday.', th: 'การประชุมจะจัดวันอังคารหน้า', choices: ['will hold', 'holds', 'will be held', 'is holding'], answer: 2, why: 'การประชุมถูกจัด อนาคต → **will be held**' },
          { tag: 'อดีต', q: 'The thief ___ by the police yesterday.', th: 'ขโมยถูกตำรวจจับเมื่อวาน', choices: ['was caught', 'caught', 'is catching', 'has caught'], answer: 0, why: 'ขโมยถูกจับ yesterday → **was caught**' },
          { tag: 'ไม่มี passive', q: 'The earthquake ___ at 3 a.m.', th: 'แผ่นดินไหวเกิดขึ้นตอนตีสาม', choices: ['was occurred', 'occurred', 'is occurred', 'been occurred'], answer: 1, why: 'occur ไม่มีกรรม ใช้รูปปกติ → **occurred**' },
          { tag: 'being', q: 'The documents ___ when the director came in.', th: 'เอกสารกำลังถูกตรวจอยู่ตอนที่ผู้อำนวยการเดินเข้ามา', choices: ['checked', 'are checked', 'were checking', 'were being checked'], answer: 3, why: 'เอกสารกำลังถูกตรวจในอดีต → **were being checked**' }
        ]
      }
    ],
    traps: [
      { wrong: 'เห็น by ตอบ passive ทันที', right: 'by แปลว่า โดย หรือ ภายใน ได้ด้วย ต้องดูว่า**ประธานถูกทำ**จริงไหม' },
      { wrong: 'happen, occur ใส่ was ได้', right: 'กริยาที่ไม่มีกรรมไม่มีรูป passive ใช้ **happened, occurred**' }
    ],
    quiz: [
      { q: 'The new hospital ___ by the Prime Minister last week.', choices: ['opened', 'was opened', 'is opened', 'has opened'], answer: 1, why: 'โรงพยาบาลถูกเปิด last week → **was opened**' },
      { q: 'Your password should ___ every three months.', choices: ['be changed', 'change', 'changing', 'changed'], answer: 0, why: 'รหัสผ่านถูกเปลี่ยน หลัง should → **be changed**' },
      { q: 'Many changes ___ since the new manager arrived.', choices: ['have made', 'have been made', 'made', 'were making'], answer: 1, why: 'การเปลี่ยนแปลงถูกทำ และมี since → **have been made**' }
    ],
    summary: 'ประธานถูกกระทำใช้ be + V3 แล้วผัน be ตาม tense หลัง modal ใช้ be + V3 และกริยาที่ไม่มีกรรมอย่าง happen ไม่มีรูป passive'
  }),

  page(6, {
    title: 'Verb · V-ing หรือ to V1',
    kicker: 'Grammar · Verb เรื่องที่ 2',
    heroTitle: 'V-ing หรือ to V1',
    lead: 'คำที่อยู่หน้าช่องเป็นตัวกำหนดว่ากริยาตัวหลังต้องเป็นรูปไหน',
    goals: ['จำกลุ่มกริยาที่ตามด้วย V-ing และ to V1', 'ใช้ V-ing หลังบุพบท', 'แยกความหมาย stop, remember, forget'],
    story: [
      'กริยาบางคำต้องตามด้วย **V-ing** บางคำต้องตามด้วย **to V1** ต้องจำเป็นคู่ เหมือนคำคู่ในภาษาไทย',
      'จำกฎใหญ่สองข้อ **หลังบุพบทใช้ V-ing** และ **หลัง modal, let, make ใช้ V1 ไม่มี to**'
    ],
    check: [
      { q: 'enjoy ตามด้วยรูปไหน', a: '**V-ing** เช่น enjoy cooking' },
      { q: 'decide ตามด้วยรูปไหน', a: '**to V1** เช่น decide to leave' },
      { q: 'look forward to ___ you ใช้รูปไหน', a: '**seeing** เพราะ to ตรงนี้เป็นบุพบท' }
    ],
    quick: [
      '**enjoy, finish, avoid, mind, suggest, keep, consider, deny, practise** + **V-ing**',
      '**want, plan, decide, hope, agree, refuse, promise, expect, afford** + **to V1**',
      'หลัง**บุพบท** in, at, of, about, before, after, without + **V-ing**',
      '**look forward to, be used to, object to** + **V-ing**',
      '**can, must, should, will** และ **let, make** + **V1** ไม่มี to',
      '**would like** + **to V1**'
    ],
    recall: [
      { label: '+ V-ing', value: '**enjoy finish avoid mind**' },
      { label: '+ to V1', value: '**want plan decide hope**' },
      { label: 'บุพบท', value: '+ **V-ing**' },
      { label: 'modal let make', value: '+ **V1**' }
    ],
    blocks: [
      {
        type: 'table',
        title: 'เห็นแบบนี้ ตอบแบบนี้',
        columns: RULE,
        rows: [
          ['**enjoy, finish, avoid, mind, suggest, keep, consider, deny, practise**', '**V-ing**', 'Nok **enjoys cooking** Thai food. นกชอบทำอาหารไทย · Would you **mind closing** the door? ช่วยปิดประตูได้ไหม'],
          ['**want, plan, decide, hope, agree, refuse, promise, expect, afford**', '**to V1**', 'We **decided to hire** two more staff. เราตัดสินใจจ้างพนักงานเพิ่มสองคน · He **promised to call** me back. เขาสัญญาว่าจะโทรกลับ'],
          ['หลัง**บุพบท** in, at, of, about, before, after, without', '**V-ing**', 'Ms Ploy is good **at solving** problems. คุณพลอยเก่งเรื่องแก้ปัญหา · He left **without saying** goodbye. เขาออกไปโดยไม่บอกลา'],
          ['**look forward to, be used to, object to** (to เป็นบุพบท)', '**V-ing**', 'I **look forward to hearing** from you. ฉันรอฟังข่าวจากคุณ · She **objects to working** on Sundays. เธอคัดค้านการทำงานวันอาทิตย์'],
          ['**can, must, should, will** และ **let, make**', '**V1** ไม่มี to', 'You **should check** the form again. คุณควรตรวจแบบฟอร์มอีกครั้ง · The boss **let us go** home early. หัวหน้าให้เรากลับบ้านเร็ว'],
          ['**would like, would love**', '**to V1**', 'I **would like to book** a room. ฉันอยากจองห้องพัก · She **would love to join** the trip. เธออยากไปทริปนี้มาก']
        ]
      },
      {
        type: 'compare',
        title: 'stop, remember, forget ใช้ได้สองแบบ แต่ความหมายเปลี่ยน',
        left: { title: '+ V-ing (เรื่องที่ทำไปแล้ว หรือเลิกทำ)', points: ['**stop smoking** เลิกสูบบุหรี่', '**remember locking** the door จำได้ว่าล็อกประตูแล้ว', '**forget meeting** him ลืมว่าเคยพบเขา'] },
        right: { title: '+ to V1 (เรื่องที่ยังไม่ได้ทำ หรือหยุดเพื่อทำ)', points: ['**stop to smoke** หยุดเพื่อสูบบุหรี่', '**remember to lock** the door อย่าลืมล็อกประตู', '**forget to call** him ลืมโทรหาเขา'] }
      },
      {
        type: 'table',
        title: 'ตัวอย่างทำให้ดู 5 ข้อ',
        columns: WORKED,
        rows: [
          ['ง่าย', 'Somchai finished ___ the report at noon.', '**writing**', 'finish + V-ing'],
          ['ง่าย', 'They plan ___ a new branch in Khon Kaen.', '**to open**', 'plan + to V1'],
          ['กลาง', 'Nok is interested in ___ English online.', '**learning**', 'หน้าช่องเป็นบุพบท in'],
          ['ระดับสอบ', 'I’m looking forward to ___ you next week.', '**seeing**', 'to ใน look forward to เป็นบุพบท'],
          ['ระดับสอบ', 'I remember ___ the door, so it should be locked.', '**locking**', 'ทำไปแล้วและจำได้ ใช้ remember + V-ing']
        ]
      },
      {
        type: 'drill',
        title: 'ลองทำ 5 ข้อ',
        intro: 'ดูคำหน้าช่อง แล้วนึกว่าคำนั้นอยู่กลุ่มไหน',
        items: [
          { tag: 'mind', q: 'Would you mind ___ the window?', th: 'ช่วยเปิดหน้าต่างได้ไหม', choices: ['open', 'to open', 'opening', 'opened'], answer: 2, why: 'mind + V-ing → **opening**' },
          { tag: 'refuse', q: 'She refused ___ the document.', th: 'เธอปฏิเสธที่จะเซ็นเอกสาร', choices: ['signing', 'to sign', 'sign', 'signed'], answer: 1, why: 'refuse + to V1 → **to sign**' },
          { tag: 'stop', q: 'He stopped ___ when he became ill.', th: 'เขาเลิกสูบบุหรี่ตอนที่ป่วย', choices: ['smoking', 'to smoke', 'smoke', 'smoked'], answer: 0, why: 'เลิกทำ ใช้ stop + V-ing → **smoking**' },
          { tag: 'make', q: 'The manager made us ___ the whole report again.', th: 'ผู้จัดการให้เราเขียนรายงานใหม่ทั้งฉบับ', choices: ['to rewrite', 'rewriting', 'rewrote', 'rewrite'], answer: 3, why: 'make + คน + V1 ไม่มี to → **rewrite**' },
          { tag: 'forget', q: 'Don’t forget ___ the lights before you leave.', th: 'อย่าลืมปิดไฟก่อนออกไป', choices: ['turning off', 'to turn off', 'turn off', 'turned off'], answer: 1, why: 'ยังไม่ได้ทำ เป็นการเตือน → **to turn off**' }
        ]
      }
    ],
    traps: [
      { wrong: 'เห็น to ต้องตามด้วย V1 เสมอ', right: 'to ใน **look forward to, be used to, object to** เป็นบุพบท ตามด้วย **V-ing**' },
      { wrong: 'let และ make ตามด้วย to V1', right: '**let/make + คน + V1** ไม่มี to' }
    ],
    quiz: [
      { q: 'She avoided ___ about the problem.', choices: ['talk', 'to talk', 'talking', 'talked'], answer: 2, why: 'avoid + V-ing → **talking**' },
      { q: 'We can’t afford ___ a new car.', choices: ['buying', 'to buy', 'buy', 'bought'], answer: 1, why: 'afford + to V1 → **to buy**' },
      { q: 'Thank you for ___ me.', choices: ['helping', 'help', 'to help', 'helped'], answer: 0, why: 'หลังบุพบท for → **helping**' }
    ],
    summary: 'จำกลุ่มกริยา + V-ing และ + to V1 หลังบุพบทใช้ V-ing หลัง modal, let, make ใช้ V1 และ stop, remember, forget ความหมายเปลี่ยนตามรูป'
  }),

  page(7, {
    title: 'Verb · used to และ get used to',
    kicker: 'Grammar · Verb เรื่องที่ 3',
    heroTitle: 'used to, be used to, get used to',
    lead: 'used to + V1 แปลว่าเคยทำ ส่วน be used to + V-ing แปลว่าคุ้นเคยกับ',
    goals: ['ใช้ used to + V1 กับนิสัยในอดีต', 'แยก be used to กับ get used to', 'รู้ว่า be used to + V1 แปลว่าถูกใช้เพื่อ'],
    story: [
      '**used to + V1** เล่าเรื่องที่**เคยทำ**เป็นประจำในอดีต แต่ตอนนี้ไม่ทำแล้ว เช่น ฉันเคยอยู่ลำปาง',
      '**be used to + V-ing** แปลว่า**ชินแล้ว** ส่วน **get used to + V-ing** แปลว่า**ค่อย ๆ ชิน** ทั้งสองแบบ to เป็นบุพบท จึงตามด้วย V-ing หรือคำนาม'
    ],
    check: [
      { q: 'I used to ___ in Lampang. ใช้ live หรือ living', a: '**live** เพราะ used to + V1' },
      { q: 'Nok is used to ___ late. ใช้ work หรือ working', a: '**working** เพราะ be used to + V-ing' },
      { q: 'This room is used to ___ old files. ใช้ store หรือ storing', a: '**store** เพราะแปลว่าห้องถูกใช้เพื่อเก็บ' }
    ],
    quick: [
      'เคยทำ ตอนนี้ไม่ทำแล้ว → **used to + V1**',
      'ปฏิเสธ คำถาม → **didn’t use to + V1** · **Did ... use to + V1?**',
      'ชินแล้ว → **be used to + V-ing** หรือคำนาม',
      'ค่อย ๆ ชิน → **get used to + V-ing** หรือคำนาม',
      'ถูกใช้เพื่อ (สิ่งของ) → **be used to + V1**'
    ],
    recall: [
      { label: 'เคยทำ', value: '**used to + V1**' },
      { label: 'ชินแล้ว', value: '**be used to + V-ing**' },
      { label: 'ค่อย ๆ ชิน', value: '**get used to + V-ing**' },
      { label: 'ถูกใช้เพื่อ', value: '**be used to + V1**' }
    ],
    blocks: [
      {
        type: 'table',
        title: 'เห็นแบบนี้ ตอบแบบนี้',
        columns: RULE,
        rows: [
          ['เคยทำในอดีต ตอนนี้ไม่ทำแล้ว', '**used to + V1**', 'I **used to live** in Lampang. ฉันเคยอยู่ลำปาง · Somchai **used to smoke**, but he quit. สมชายเคยสูบบุหรี่ แต่เลิกแล้ว'],
          ['ปฏิเสธหรือคำถาม', '**didn’t use to + V1** · **Did ... use to + V1?**', 'She **didn’t use to like** coffee. เมื่อก่อนเธอไม่ชอบกาแฟ · **Did** you **use to play** football? เมื่อก่อนคุณเล่นฟุตบอลไหม'],
          ['ชินแล้ว คุ้นเคยแล้ว', '**be used to + V-ing** หรือคำนาม', 'Nok **is used to working** late. นกชินกับการทำงานดึก · I **am used to** the noise now. ตอนนี้ฉันชินกับเสียงดังแล้ว'],
          ['ค่อย ๆ ชิน เริ่มชิน', '**get used to + V-ing** หรือคำนาม', 'You will **get used to wearing** a uniform. คุณจะค่อย ๆ ชินกับการใส่เครื่องแบบ · It took me a month to **get used to** the new system. ฉันใช้เวลาหนึ่งเดือนกว่าจะชินกับระบบใหม่'],
          ['สิ่งของ**ถูกใช้เพื่อ**ทำอะไร', '**be used to + V1** (passive ของ use)', 'This room **is used to store** old files. ห้องนี้ใช้เก็บแฟ้มเก่า · Knives **are used to cut** food. มีดใช้หั่นอาหาร']
        ],
        explain: ['ถ้าประธานเป็นคนและแปลว่า**ชิน** ใช้ V-ing ถ้าประธานเป็นสิ่งของและแปลว่า**ถูกใช้เพื่อ** ใช้ V1']
      },
      {
        type: 'table',
        title: 'ตัวอย่างทำให้ดู 5 ข้อ',
        columns: WORKED,
        rows: [
          ['ง่าย', 'When I was a child, I ___ swim in the river.', '**used to**', 'นิสัยในอดีต ตอนนี้ไม่ทำแล้ว'],
          ['ง่าย', 'Ms Ploy is used to ___ up early.', '**getting**', 'be used to + V-ing แปลว่าชิน'],
          ['กลาง', 'There ___ be a cinema here, but now it’s a mall.', '**used to**', 'เมื่อก่อนเคยมี ตอนนี้ไม่มีแล้ว'],
          ['ระดับสอบ', 'After a few weeks, Somchai got used to ___ on the left.', '**driving**', 'get used to + V-ing แปลว่าค่อย ๆ ชิน'],
          ['ระดับสอบ', 'This app is used to ___ leave requests.', '**send**', 'แอปถูกใช้เพื่อส่งคำขอลา ไม่ใช่แอปชิน']
        ]
      },
      {
        type: 'drill',
        title: 'ลองทำ 5 ข้อ',
        intro: 'แปลก่อนว่า เคยทำ ชิน หรือถูกใช้เพื่อ',
        items: [
          { tag: 'used to', q: 'I used to ___ in a bank before I joined the government.', th: 'ฉันเคยทำงานที่ธนาคารก่อนเข้ารับราชการ', choices: ['work', 'working', 'worked', 'works'], answer: 0, why: 'used to + V1 → **work**' },
          { tag: 'be used to', q: 'She is used to ___ long hours.', th: 'เธอชินกับการทำงานหลายชั่วโมง', choices: ['work', 'working', 'worked', 'to work'], answer: 1, why: 'be used to + V-ing → **working**' },
          { tag: 'คำถาม', q: '___ you use to walk to school?', th: 'เมื่อก่อนคุณเดินไปโรงเรียนไหม', choices: ['Do', 'Were', 'Did', 'Are'], answer: 2, why: 'คำถามของ used to ใช้ **Did** ... use to + V1' },
          { tag: 'get used to', q: 'It took Nok a long time to get used to ___ alone.', th: 'นกใช้เวลานานกว่าจะชินกับการอยู่คนเดียว', choices: ['live', 'lived', 'lives', 'living'], answer: 3, why: 'get used to + V-ing → **living**' },
          { tag: 'used to', q: 'My father ___ smoke, but he stopped ten years ago.', th: 'พ่อของฉันเคยสูบบุหรี่ แต่เลิกไปสิบปีแล้ว', choices: ['is used to', 'used to', 'gets used to', 'was used to'], answer: 1, why: 'เคยทำในอดีต ตอนนี้ไม่ทำแล้ว และตามด้วย V1 (smoke) → **used to**' }
        ]
      }
    ],
    traps: [
      { wrong: 'used to กับ be used to แปลเหมือนกัน', right: '**used to + V1** เคยทำ · **be used to + V-ing** ชินแล้ว' },
      { wrong: 'be used to + V1 ผิดเสมอ', right: 'ถ้าประธานเป็นสิ่งของ แปลว่า**ถูกใช้เพื่อ** ใช้ V1 ได้ เช่น is used to store' }
    ],
    quiz: [
      { q: 'He ___ go fishing every weekend, but now he is too busy.', choices: ['is used to', 'used to', 'gets used to', 'was used to'], answer: 1, why: 'เคยทำ ตอนนี้ไม่ทำแล้ว ตามด้วย V1 → **used to**' },
      { q: 'Visitors often find it hard to get used to ___ spicy food.', choices: ['eat', 'eating', 'ate', 'eaten'], answer: 1, why: 'get used to + V-ing → **eating**' },
      { q: 'I didn’t ___ like vegetables, but now I love them.', choices: ['used to', 'use to', 'using to', 'uses to'], answer: 1, why: 'หลัง didn’t ใช้ **use to** ไม่มี d' }
    ],
    summary: 'used to + V1 แปลว่าเคยทำ be used to และ get used to + V-ing แปลว่าชินและค่อย ๆ ชิน ส่วนสิ่งของ be used to + V1 แปลว่าถูกใช้เพื่อ'
  }),

  page(8, {
    title: 'Verb · have get make ให้คนอื่นทำ',
    kicker: 'Grammar · Verb เรื่องที่ 4',
    heroTitle: 'have, get, make, let: ให้คนอื่นทำ',
    lead: 'ตามด้วยของใช้ V3 ตามด้วยคนใช้ V1 ยกเว้น get + คน ใช้ to V1',
    goals: ['ใช้ have/get + ของ + V3', 'แยก make, let, have + คน + V1', 'ใช้ get + คน + to V1'],
    story: [
      'บางครั้งเราไม่ได้ทำเอง แต่**ให้คนอื่นทำ**ให้ เช่น เอารถไปล้าง ภาษาอังกฤษพูดว่า I **had my car washed** คือรถ**ถูกล้าง** จึงใช้ V3',
      'ถ้าหลังกริยาเป็น**คน** ให้ดูกริยาหน้า **make, let, have** ตามด้วย **V1** ส่วน **get** ตามด้วย **to V1**'
    ],
    check: [
      { q: 'I had my hair ___. (cut)', a: '**cut** (V3) เพราะผมถูกตัด' },
      { q: 'The boss made us ___ late. (stay)', a: '**stay** เพราะ make + คน + V1' },
      { q: 'She got her brother ___ her. (help)', a: '**to help** เพราะ get + คน + to V1' }
    ],
    quick: [
      '**have/get + ของ + V3** → จ้างหรือให้คนอื่นทำให้',
      '**make + คน + V1** → บังคับให้ทำ',
      '**let + คน + V1** → อนุญาตให้ทำ',
      '**have + คน + V1** → สั่งหรือมอบหมาย',
      '**get + คน + to V1** → ขอหรือชักชวนให้ทำ',
      'passive ของ make → **be made to + V1**'
    ],
    recall: [
      { label: 'have/get + ของ', value: '+ **V3**' },
      { label: 'make let have + คน', value: '+ **V1**' },
      { label: 'get + คน', value: '+ **to V1**' },
      { label: 'be made', value: '+ **to V1**' }
    ],
    blocks: [
      {
        type: 'table',
        title: 'เห็นแบบนี้ ตอบแบบนี้',
        columns: RULE,
        rows: [
          ['**have + ของ** + ช่อง', '**V3**', 'I **had my car washed** yesterday. ฉันเอารถไปล้างเมื่อวาน · She **has her hair cut** every month. เธอไปตัดผมทุกเดือน'],
          ['**get + ของ** + ช่อง', '**V3**', 'We need to **get the printer fixed**. เราต้องเอาเครื่องพิมพ์ไปซ่อม · He **got his passport renewed** last week. เขาไปต่ออายุพาสปอร์ตเมื่อสัปดาห์ก่อน'],
          ['**make + คน** + ช่อง (บังคับ ทำให้)', '**V1**', 'The boss **made us stay** late. หัวหน้าให้เราอยู่ทำงานดึก · Sad films **make me cry**. หนังเศร้าทำให้ฉันร้องไห้'],
          ['**let + คน** + ช่อง (อนุญาต)', '**V1**', 'My parents **let me travel** alone. พ่อแม่ให้ฉันเที่ยวคนเดียว · Please **let me know** your answer. กรุณาแจ้งคำตอบให้ฉันทราบ'],
          ['**have + คน** + ช่อง (สั่ง มอบหมาย)', '**V1**', 'The director **had his secretary book** a room. ผู้อำนวยการให้เลขาฯ จองห้อง · I’ll **have Somchai call** you back. ฉันจะให้สมชายโทรกลับไป'],
          ['**get + คน** + ช่อง (ขอ ชักชวน)', '**to V1**', 'Nok **got her brother to help** her move. นกขอให้น้องชายช่วยย้ายของ · Can you **get someone to check** this? ช่วยหาคนมาตรวจนี่ได้ไหม'],
          ['**be made** + ช่อง (ถูกบังคับ)', '**to V1**', 'The students **were made to wear** uniforms. นักเรียนถูกบังคับให้ใส่เครื่องแบบ · He **was made to wait** for an hour. เขาถูกให้รอหนึ่งชั่วโมง']
        ]
      },
      {
        type: 'table',
        title: 'ตัวอย่างทำให้ดู 5 ข้อ',
        columns: WORKED,
        rows: [
          ['ง่าย', 'My mother let me ___ out late.', '**stay**', 'let + คน + V1'],
          ['ง่าย', 'I need to have my computer ___.', '**repaired**', 'have + ของ + V3 เพราะคอมพิวเตอร์ถูกซ่อม'],
          ['กลาง', 'The teacher made the students ___ the essay again.', '**write**', 'make + คน + V1'],
          ['ระดับสอบ', 'Ms Ploy got the technician ___ the projector.', '**to fix**', 'get + คน + to V1'],
          ['ระดับสอบ', 'Somchai had the documents ___ to the ministry yesterday.', '**delivered**', 'หลัง had เป็นของ เอกสารถูกส่ง ใช้ V3']
        ]
      },
      {
        type: 'drill',
        title: 'ลองทำ 5 ข้อ',
        intro: 'ดูว่าหลังกริยาเป็นคนหรือของ',
        items: [
          { tag: 'have + ของ', q: 'I had my teeth ___ last week.', th: 'ฉันไปตรวจฟันเมื่อสัปดาห์ก่อน', choices: ['check', 'checked', 'checking', 'to check'], answer: 1, why: 'ฟันถูกตรวจ → **checked**' },
          { tag: 'let', q: 'Our manager let us ___ home early on Friday.', th: 'ผู้จัดการให้เรากลับบ้านเร็ววันศุกร์', choices: ['to go', 'going', 'go', 'went'], answer: 2, why: 'let + คน + V1 → **go**' },
          { tag: 'get + คน', q: 'She got her friend ___ her with the project.', th: 'เธอขอให้เพื่อนช่วยทำโครงการ', choices: ['to help', 'help', 'helped', 'helping'], answer: 0, why: 'get + คน + to V1 → **to help**' },
          { tag: 'make', q: 'The police made him ___ his bag.', th: 'ตำรวจให้เขาเปิดกระเป๋า', choices: ['opened', 'opening', 'to open', 'open'], answer: 3, why: 'make + คน + V1 → **open**' },
          { tag: 'get + ของ', q: 'We are going to get the house ___ next month.', th: 'เราจะจ้างคนทาสีบ้านเดือนหน้า', choices: ['painted', 'paint', 'painting', 'to paint'], answer: 0, why: 'บ้านถูกทาสี → **painted**' }
        ]
      }
    ],
    traps: [
      { wrong: 'get + คน ใช้ V1 เหมือน have', right: '**have + คน + V1** แต่ **get + คน + to V1**' },
      { wrong: 'have + ของ ตามด้วย V1', right: 'ของถูกทำ ใช้ **V3** เช่น have my car **washed**' }
    ],
    quiz: [
      { q: 'I’ll have my assistant ___ you the file.', choices: ['send', 'sent', 'to send', 'sending'], answer: 0, why: 'have + คน + V1 → **send**' },
      { q: 'Where did you get your watch ___?', choices: ['repair', 'repaired', 'to repair', 'repairing'], answer: 1, why: 'นาฬิกาถูกซ่อม → **repaired**' },
      { q: 'He was made ___ the fine.', choices: ['pay', 'to pay', 'paying', 'paid'], answer: 1, why: 'be made + to V1 → **to pay**' }
    ],
    summary: 'have/get + ของ ใช้ V3 make, let, have + คน ใช้ V1 ส่วน get + คน และ be made ใช้ to V1'
  }),

  page(9, {
    title: 'Clause · If 3 แบบ และ unless',
    kicker: 'Grammar · Clause เรื่องที่ 1',
    heroTitle: 'If 3 แบบ และ unless',
    lead: 'ดูรูปกริยาในส่วน If แล้วจับคู่กับอีกส่วนให้ถูกแบบ',
    goals: ['จับคู่ประโยค If แบบ 0, 1, 2, 3 ได้', 'ใช้ If I were ในเรื่องที่ไม่จริง', 'ใช้ unless แทน if not'],
    story: [
      'ประโยค If มีสองส่วน คือ ส่วนเงื่อนไข และส่วนผล แต่ละแบบมี**คู่รูปกริยา**ที่ตายตัว ถ้ารู้ส่วนหนึ่งก็เดาอีกส่วนได้',
      'ให้ถามว่าเรื่องนั้น**เป็นไปได้จริง**ไหม เป็นไปได้ใช้แบบ 1 ไม่จริงตอนนี้ใช้แบบ 2 ไม่จริงในอดีตใช้แบบ 3'
    ],
    check: [
      { q: 'If it rains, we ___ the trip. ใช้รูปไหน', a: '**will cancel** เพราะ If + V1 คู่กับ will' },
      { q: 'If I ___ you, I would accept. ใช้ was หรือ were', a: '**were** ในภาษาทางการ' },
      { q: 'If she had studied, she ___. ใช้รูปไหน', a: '**would have passed** เพราะแบบ 3' }
    ],
    quick: [
      'แบบ 0 ความจริงเสมอ → **If + V1, V1**',
      'แบบ 1 เป็นไปได้ในอนาคต → **If + V1, will + V1**',
      'แบบ 2 ไม่จริงตอนนี้ → **If + V2, would + V1**',
      'แบบ 2 กับ be → **If I/he/she were**',
      'แบบ 3 ไม่จริงในอดีต → **If + had V3, would have V3**',
      '**unless** = if not ตามด้วยประโยคบอกเล่า'
    ],
    recall: [
      { label: 'แบบ 1', value: '**V1 → will V1**' },
      { label: 'แบบ 2', value: '**V2 → would V1**' },
      { label: 'แบบ 3', value: '**had V3 → would have V3**' },
      { label: 'unless', value: '= **if not**' }
    ],
    blocks: [
      {
        type: 'table',
        title: 'เห็นแบบนี้ ตอบแบบนี้',
        columns: RULE,
        rows: [
          ['ความจริงเสมอ (แบบ 0)', '**If + V1, V1**', '**If** you **heat** ice, it **melts**. ถ้าให้ความร้อนกับน้ำแข็ง มันจะละลาย · **If** I **drink** coffee at night, I **can’t** sleep. ถ้าฉันดื่มกาแฟตอนกลางคืน ฉันจะนอนไม่หลับ'],
          ['เป็นไปได้ในอนาคต (แบบ 1)', '**If + V1, will + V1**', '**If** it **rains**, we **will cancel** the trip. ถ้าฝนตก เราจะยกเลิกทริป · **If** you **send** the form today, you **will get** a reply on Friday. ถ้าคุณส่งแบบฟอร์มวันนี้ คุณจะได้คำตอบวันศุกร์'],
          ['ไม่จริงตอนนี้ (แบบ 2)', '**If + V2, would + V1**', '**If** I **had** more time, I **would learn** Chinese. ถ้าฉันมีเวลามากกว่านี้ ฉันจะเรียนภาษาจีน (แต่ไม่มี) · **If** Somchai **lived** closer, he **would walk** to work. ถ้าสมชายอยู่ใกล้กว่านี้ เขาคงเดินไปทำงาน'],
          ['แบบ 2 ที่ใช้ be กับทุกประธาน', '**were**', '**If** I **were** you, I **would accept** the offer. ถ้าฉันเป็นคุณ ฉันจะรับข้อเสนอ · **If** she **were** here, she **would know** what to do. ถ้าเธออยู่ที่นี่ เธอคงรู้ว่าต้องทำอะไร'],
          ['ไม่จริงในอดีต (แบบ 3)', '**If + had V3, would have V3**', '**If** I **had known**, I **would have helped**. ถ้าฉันรู้ ฉันคงช่วยไปแล้ว (แต่ไม่รู้) · **If** Nok **had left** earlier, she **wouldn’t have missed** the bus. ถ้านกออกเร็วกว่านี้ เธอคงไม่พลาดรถบัส'],
          ['**unless** (ถ้าไม่)', '**unless + ประโยคบอกเล่า**', '**Unless** you **hurry**, you will be late. ถ้าคุณไม่รีบ คุณจะสาย · We won’t start **unless** the director **arrives**. เราจะไม่เริ่มถ้าผู้อำนวยการยังไม่มา']
        ],
        explain: ['ในภาษาพูด If I **was** ก็มีคนใช้ แต่ในภาษาทางการและข้อสอบให้ใช้ If I **were**']
      },
      {
        type: 'table',
        title: 'ตัวอย่างทำให้ดู 5 ข้อ',
        columns: WORKED,
        rows: [
          ['ง่าย', 'If you ___ water to 100 degrees, it boils.', '**heat**', 'ความจริงเสมอ ใช้ V1 ทั้งสองส่วน'],
          ['ง่าย', 'If it rains tomorrow, we ___ at home.', '**will stay**', 'If + V1 คู่กับ will + V1'],
          ['กลาง', 'If I ___ rich, I would buy a big house.', '**were**', 'ไม่จริงตอนนี้ และใช้ be → were'],
          ['ระดับสอบ', 'If she had studied harder, she ___ the exam.', '**would have passed**', 'If + had V3 คู่กับ would have V3'],
          ['ระดับสอบ', '___ you apply before Friday, you will not get a place.', '**Unless**', 'แปลว่า ถ้าไม่สมัครก่อนวันศุกร์ จะไม่ได้ที่']
        ]
      },
      {
        type: 'drill',
        title: 'ลองทำ 5 ข้อ',
        intro: 'ดูรูปกริยาในส่วนที่ให้มา แล้วจับคู่',
        items: [
          { tag: 'แบบ 1', q: 'If you ___ hard, you will pass.', th: 'ถ้าคุณขยัน คุณจะสอบผ่าน', choices: ['study', 'studied', 'had studied', 'would study'], answer: 0, why: 'อีกส่วนเป็น will → If + V1 → **study**' },
          { tag: 'แบบ 2', q: 'If I ___ his number, I would call him.', th: 'ถ้าฉันรู้เบอร์เขา ฉันจะโทรหา (แต่ไม่รู้)', choices: ['know', 'knew', 'had known', 'will know'], answer: 1, why: 'อีกส่วนเป็น would + V1 → If + V2 → **knew**' },
          { tag: 'แบบ 3', q: 'If they had left earlier, they ___ the train.', th: 'ถ้าพวกเขาออกเร็วกว่านี้ คงทันรถไฟ', choices: ['will catch', 'would catch', 'would have caught', 'caught'], answer: 2, why: 'If + had V3 → **would have caught**' },
          { tag: 'unless', q: '___ you take a taxi, you will miss the flight.', th: 'ถ้าคุณไม่นั่งแท็กซี่ คุณจะพลาดเที่ยวบิน', choices: ['If', 'Unless', 'Because', 'Although'], answer: 1, why: 'ความหมายคือ ถ้าไม่ → **Unless**' },
          { tag: 'were', q: 'If I ___ the manager, I would change the rules.', th: 'ถ้าฉันเป็นผู้จัดการ ฉันจะเปลี่ยนกฎ', choices: ['am', 'be', 'been', 'were'], answer: 3, why: 'แบบ 2 กับ be ใช้ **were**' }
        ]
      }
    ],
    traps: [
      { wrong: 'unless ต้องตามด้วย not', right: 'unless แปลว่า ถ้าไม่ อยู่แล้ว ตามด้วย**ประโยคบอกเล่า**' },
      { wrong: 'ส่วน If ใส่ will ได้', right: 'แบบ 1 ส่วน If ใช้ **V1** ส่วน will อยู่อีกส่วน' }
    ],
    quiz: [
      { q: 'If you mix red and white, you ___ pink.', choices: ['got', 'get', 'had got', 'would have got'], answer: 1, why: 'ความจริงเสมอ → **get**' },
      { q: 'If Nok ___ about the meeting, she would have come.', choices: ['knew', 'knows', 'had known', 'has known'], answer: 2, why: 'อีกส่วนเป็น would have V3 → **had known**' },
      { q: 'You can’t enter the building ___ you show your ID card.', choices: ['unless', 'so', 'although', 'because'], answer: 0, why: 'เข้าไม่ได้ ถ้าไม่แสดงบัตร → **unless**' }
    ],
    summary: 'จับคู่ให้ถูก V1 คู่ will, V2 คู่ would, had V3 คู่ would have V3 ใช้ If I were ในเรื่องไม่จริง และ unless แปลว่าถ้าไม่'
  }),

  page(10, {
    title: 'Clause · who which whose where',
    kicker: 'Grammar · Clause เรื่องที่ 2',
    heroTitle: 'who, which, whose, where',
    lead: 'ดูคำหน้าช่องว่าเป็นคนหรือของ แล้วดูหลังช่องว่าขาดอะไร',
    goals: ['เลือก who, whom, which, whose ได้', 'แยก where, when ออกจาก which', 'รู้ว่าเมื่อไรใช้ that ไม่ได้'],
    story: [
      'ภาษาไทยใช้คำว่า **ที่** คำเดียว เช่น คนที่ช่วยฉัน, รถที่เขาซื้อ แต่ภาษาอังกฤษมีหลายคำ ต้องเลือกให้ตรง',
      'ถามสองข้อ **หน้าช่องเป็นอะไร** (คน ของ สถานที่ เวลา) และ **หลังช่องขาดอะไร** ข้อสองสำคัญกว่า เพราะสถานที่ไม่ได้ใช้ where เสมอ'
    ],
    check: [
      { q: 'หน้าช่องเป็นคน หลังช่องเป็นกริยา ตอบอะไร', a: '**who**' },
      { q: 'หลังช่องเป็นคำนามที่เป็นของคำหน้า ตอบอะไร', a: '**whose**' },
      { q: 'the city ___ many tourists visit ตอบอะไร', a: '**which** เพราะ visit ยังขาดกรรม' }
    ],
    quick: [
      'คน + **กริยา** → **who**',
      'คน + **ประธาน + กริยา** → **whom** (who ก็ได้) · หลังบุพบท → **whom**',
      'ของ สัตว์ → **which** หรือ **that**',
      'หลังช่องเป็น**คำนาม**ที่เป็นของคำหน้า → **whose**',
      'สถานที่ + ประโยค**ครบ** → **where** · เวลา + ประโยคครบ → **when**',
      'หลัง**จุลภาค**และหลัง**บุพบท** ใช้ that ไม่ได้'
    ],
    recall: [
      { label: 'who', value: 'คน + **กริยา**' },
      { label: 'whose', value: '+ **คำนาม**' },
      { label: 'where', value: 'สถานที่ + ประโยค**ครบ**' },
      { label: 'which', value: 'ของ หรือสถานที่ที่**ขาดกรรม**' }
    ],
    blocks: [
      {
        type: 'table',
        title: 'เห็นแบบนี้ ตอบแบบนี้',
        columns: RULE,
        rows: [
          ['หน้าช่องเป็น**คน** หลังช่องเป็น**กริยา**', '**who**', 'The officer **who** helped me was kind. เจ้าหน้าที่ที่ช่วยฉันใจดี · People **who** recycle help the environment. คนที่รีไซเคิลช่วยสิ่งแวดล้อม'],
          ['หน้าช่องเป็น**คน** หลังช่องเป็น**ประธาน + กริยา** หรือหลังบุพบท', '**whom** (who ก็ได้ ยกเว้นหลังบุพบท)', 'The man **whom** we interviewed got the job. ชายที่เราสัมภาษณ์ได้งาน · The officer **to whom** I gave the form is on leave. เจ้าหน้าที่ที่ฉันยื่นแบบฟอร์มให้ลาพักอยู่'],
          ['หน้าช่องเป็น**ของ สัตว์**', '**which** หรือ **that**', 'The car **which** Somchai bought is red. รถที่สมชายซื้อสีแดง · The email **that** arrived this morning is urgent. อีเมลที่มาถึงเช้านี้ด่วน'],
          ['หลังช่องเป็น**คำนาม**ที่เป็นของคำหน้า', '**whose**', 'The woman **whose** car was stolen called the police. ผู้หญิงที่รถถูกขโมยโทรแจ้งตำรวจ · The school **whose** students won the prize is in Yala. โรงเรียนที่นักเรียนได้รางวัลอยู่ที่ยะลา'],
          ['หน้าช่องเป็น**สถานที่** หลังช่องเป็นประโยค**ครบ**', '**where**', 'This is the office **where** Nok works. นี่คือสำนักงานที่นกทำงาน · The park **where** we jog is near the river. สวนที่เราวิ่งอยู่ใกล้แม่น้ำ'],
          ['หน้าช่องเป็น**สถานที่** แต่หลังช่อง**ขาดกรรม**', '**which** หรือ **that**', 'Bangkok is a city **which** many tourists visit. กรุงเทพฯ เป็นเมืองที่นักท่องเที่ยวมากมายมาเยือน · The hotel **that** we booked is near the beach. โรงแรมที่เราจองอยู่ใกล้ชายหาด'],
          ['หน้าช่องเป็น**เวลา** หลังช่องเป็นประโยค**ครบ**', '**when**', 'I remember the day **when** I started this job. ฉันจำวันที่เริ่มงานนี้ได้ · Songkran is the time **when** many people go home. สงกรานต์เป็นช่วงที่หลายคนกลับบ้าน']
        ],
        explain: ['ประโยค**ครบ**คือมีประธานและกริยา และถ้ากริยาต้องมีกรรมก็มีแล้ว เช่น Nok works ส่วน many tourists visit ยัง**ขาดกรรม** (มาเยือนที่ไหน) จึงใช้ which แม้หน้าช่องเป็นสถานที่']
      },
      {
        type: 'compare',
        title: 'ใช้ that ได้เมื่อไร',
        left: { title: 'ใช้ that ได้', points: ['ไม่มีจุลภาค และไม่มีบุพบทหน้าช่อง', 'The report **that** Nok wrote is clear. รายงานที่นกเขียนชัดเจน'] },
        right: { title: 'ใช้ that ไม่ได้', points: ['หลัง**จุลภาค**: My boss, **who** is 50, likes golf. หัวหน้าของฉันซึ่งอายุ 50 ชอบตีกอล์ฟ', 'หลัง**บุพบท**: the room **in which** we met ห้องที่เราพบกัน'] }
      },
      {
        type: 'table',
        title: 'ตัวอย่างทำให้ดู 5 ข้อ',
        columns: WORKED,
        rows: [
          ['ง่าย', 'The girl ___ sits next to me is from Phrae.', '**who**', 'คน + กริยา sits'],
          ['ง่าย', 'I lost the pen ___ my father gave me.', '**which**', 'ของ และ gave ยังขาดกรรม (that ก็ได้)'],
          ['กลาง', 'Do you know the man ___ wife works at the bank?', '**whose**', 'หลังช่องเป็นคำนาม wife ที่เป็นของผู้ชาย'],
          ['ระดับสอบ', 'Phuket is an island ___ millions of tourists visit every year.', '**which**', 'visit ยังขาดกรรม จึงไม่ใช่ where'],
          ['ระดับสอบ', 'My manager, ___ has worked here for 20 years, is retiring.', '**who**', 'มีจุลภาค ใช้ that ไม่ได้ และเป็นคน + กริยา']
        ]
      },
      {
        type: 'drill',
        title: 'ลองทำ 5 ข้อ',
        intro: 'ดูหน้าช่องและหลังช่อง แล้วค่อยเปิดเฉลย',
        items: [
          { tag: 'who', q: 'The doctor ___ treated my mother is very famous.', th: 'หมอที่รักษาแม่ของฉันมีชื่อเสียงมาก', choices: ['which', 'who', 'whose', 'where'], answer: 1, why: 'คน + กริยา treated → **who**' },
          { tag: 'where', q: 'This is the village ___ my grandparents live.', th: 'นี่คือหมู่บ้านที่ปู่ย่าของฉันอาศัยอยู่', choices: ['which', 'that', 'where', 'whom'], answer: 2, why: 'my grandparents live ครบแล้ว → **where**' },
          { tag: 'whose', q: 'The student ___ essay won the prize is my cousin.', th: 'นักเรียนที่เรียงความได้รางวัลเป็นลูกพี่ลูกน้องของฉัน', choices: ['whose', 'who', 'whom', 'which'], answer: 0, why: 'หลังช่องเป็นคำนาม essay → **whose**' },
          { tag: 'จุลภาค', q: 'The report, ___ was written by Nok, is very clear.', th: 'รายงานฉบับนั้น ซึ่งนกเป็นคนเขียน ชัดเจนมาก', choices: ['that', 'who', 'what', 'which'], answer: 3, why: 'เป็นของและมีจุลภาค ใช้ that ไม่ได้ → **which**' },
          { tag: 'which', q: 'The temple ___ we visited yesterday was very old.', th: 'วัดที่เราไปเมื่อวานเก่ามาก', choices: ['where', 'which', 'when', 'whose'], answer: 1, why: 'visited ยังขาดกรรม → **which**' }
        ]
      }
    ],
    traps: [
      { wrong: 'เห็นสถานที่ ตอบ where ทันที', right: 'ดูหลังช่องก่อน ถ้ายังขาดกรรม ตอบ **which**' },
      { wrong: 'that ใช้แทน who และ which ได้ทุกที่', right: 'หลัง**จุลภาค**และหลัง**บุพบท** ใช้ that ไม่ได้' }
    ],
    quiz: [
      { q: 'The man ___ you met yesterday is my boss.', choices: ['whose', 'whom', 'which', 'where'], answer: 1, why: 'คน + ประธาน you + กริยา → **whom**' },
      { q: 'I’ll never forget the day ___ I graduated.', choices: ['which', 'where', 'when', 'whose'], answer: 2, why: 'เวลา + ประโยคครบ → **when**' },
      { q: 'That is the restaurant ___ serves the best khao soi in town.', choices: ['which', 'where', 'who', 'whose'], answer: 0, why: 'หลังช่องเป็นกริยา serves ขาดประธาน → **which**' }
    ],
    summary: 'ดูหน้าช่องและหลังช่อง คนใช้ who หรือ whom ของใช้ which หลังช่องเป็นนามใช้ whose ถ้าหลังช่องครบใช้ where หรือ when'
  }),

  page(11, {
    title: 'Clause · คำเชื่อม',
    kicker: 'Grammar · Clause เรื่องที่ 3',
    heroTitle: 'คำเชื่อม: because, although, while และอื่น ๆ',
    lead: 'ดูความหมายว่าเป็นเหตุผลหรือขัดแย้ง แล้วดูว่าหลังช่องเป็นประโยคหรือคำนาม',
    goals: ['แยก because กับ because of ได้', 'แยก although กับ despite ได้', 'ใช้ while, during, however, in case, provided that ได้ถูก'],
    story: [
      'คำเชื่อมหลายคู่**แปลเหมือนกัน** เช่น because กับ because of แปลว่า เพราะ เหมือนกัน แต่**คำที่ตามหลังต่างกัน**',
      'วิธีคิดมีสองขั้น ขั้นแรกดู**ความหมาย** (เหตุผล ขัดแย้ง เงื่อนไข) ขั้นสองดูหลังช่องว่าเป็น**ประโยค** (มีประธานและกริยา) หรือ**คำนาม**'
    ],
    check: [
      { q: 'We stayed home ___ the rain. ใช้ because หรือ because of', a: '**because of** เพราะ the rain เป็นคำนาม' },
      { q: '___ he was tired, he kept working. ใช้ Although หรือ Despite', a: '**Although** เพราะหลังช่องเป็นประโยค' },
      { q: 'He slept ___ the flight. ใช้ while หรือ during', a: '**during** เพราะ the flight เป็นคำนาม' }
    ],
    quick: [
      'เพราะ + ประโยค → **because, as, since** · + คำนาม → **because of, due to**',
      'แม้ว่า + ประโยค → **although, even though** · + คำนาม หรือ V-ing → **despite, in spite of**',
      'ขณะที่ + ประโยค → **while** · ระหว่าง + คำนาม → **during**',
      'เชื่อมกลางประโยค → **so, but** · ขึ้นประโยคใหม่ → **However, Therefore** + จุลภาค',
      'เผื่อ → **in case** · ถ้า มีเงื่อนไขว่า → **provided that**',
      'คู่คำ → **both ... and, either ... or, neither ... nor, not only ... but also**'
    ],
    recall: [
      { label: '+ ประโยค', value: '**because although while**' },
      { label: '+ คำนาม', value: '**because of despite during**' },
      { label: 'ขึ้นประโยคใหม่', value: '**However,**' },
      { label: 'เผื่อ', value: '**in case**' }
    ],
    blocks: [
      {
        type: 'table',
        title: 'เห็นแบบนี้ ตอบแบบนี้',
        columns: RULE,
        rows: [
          ['ความหมาย **เพราะ** หลังช่องเป็น**ประโยค**', '**because, as, since**', 'We stayed home **because** it was raining. เราอยู่บ้านเพราะฝนตก · **As** the road was closed, Nok took the train. เพราะถนนปิด นกจึงนั่งรถไฟ'],
          ['ความหมาย **เพราะ** หลังช่องเป็น**คำนาม**', '**because of, due to**', 'We stayed home **because of** the rain. เราอยู่บ้านเพราะฝน · The flight was delayed **due to** bad weather. เที่ยวบินล่าช้าเพราะสภาพอากาศไม่ดี'],
          ['ความหมาย **แม้ว่า** หลังช่องเป็น**ประโยค**', '**although, even though**', '**Although** he was tired, he finished the report. แม้เขาจะเหนื่อย เขาก็ทำรายงานเสร็จ · **Even though** it was late, the shop was still open. แม้จะดึกแล้ว ร้านก็ยังเปิดอยู่'],
          ['ความหมาย **แม้ว่า** หลังช่องเป็น**คำนาม หรือ V-ing**', '**despite, in spite of**', '**Despite** the rain, the event continued. แม้ฝนตก งานก็ยังดำเนินต่อ · **In spite of** being ill, Somchai came to work. แม้จะป่วย สมชายก็มาทำงาน'],
          ['ความหมาย **ขณะที่ ระหว่าง**', '**while** + ประโยค · **during** + คำนาม', '**While** I was waiting, I read a book. ขณะที่รอ ฉันอ่านหนังสือ · Please turn off your phone **during** the meeting. กรุณาปิดโทรศัพท์ระหว่างการประชุม'],
          ['ผลหรือขัดแย้ง เชื่อมสองประโยค', 'กลางประโยค **so, but** · ขึ้นประโยคใหม่ **However, Therefore** + จุลภาค', 'It was late, **so** we took a taxi. ดึกแล้ว เราจึงนั่งแท็กซี่ · The plan is good. **However**, it is expensive. แผนนี้ดี อย่างไรก็ตาม มันแพง'],
          ['**เผื่อ** หรือ **มีเงื่อนไขว่า**', '**in case** · **provided that** + ประโยค', 'Take an umbrella **in case** it rains. เอาร่มไปเผื่อฝนตก · You can leave early **provided that** you finish your work. คุณกลับก่อนได้ ถ้าทำงานเสร็จแล้ว']
        ]
      },
      {
        type: 'table',
        title: 'คำเชื่อมที่มาเป็นคู่',
        columns: RULE,
        rows: [
          ['ทั้ง ... และ', '**both ... and**', '**Both** Nok **and** Somchai passed. ทั้งนกและสมชายสอบผ่าน · The job is **both** interesting **and** well paid. งานนี้ทั้งน่าสนใจและได้เงินดี'],
          ['อย่างใดอย่างหนึ่ง · ไม่ทั้งสองอย่าง', '**either ... or** · **neither ... nor**', 'You can pay **either** in cash **or** by card. คุณจ่ายเงินสดหรือบัตรก็ได้ · **Neither** Nok **nor** Somchai was late. ทั้งนกและสมชายไม่มีใครสาย'],
          ['ไม่เพียงแต่ ... แต่ยัง', '**not only ... but also**', 'He speaks **not only** English **but also** Chinese. เขาพูดได้ไม่เพียงภาษาอังกฤษ แต่ยังพูดภาษาจีนได้ด้วย · The app is **not only** fast **but also** free. แอปนี้ไม่เพียงเร็ว แต่ยังฟรีด้วย']
        ]
      },
      {
        type: 'table',
        title: 'ตัวอย่างทำให้ดู 5 ข้อ',
        columns: WORKED,
        rows: [
          ['ง่าย', 'The match was cancelled ___ the storm.', '**because of**', 'เพราะ และหลังช่องเป็นคำนาม'],
          ['ง่าย', 'I was hungry, ___ I made some noodles.', '**so**', 'ประโยคหลังเป็นผล'],
          ['กลาง', '___ the heavy traffic, Nok arrived on time.', '**Despite**', 'ขัดแย้ง และหลังช่องเป็นคำนาม'],
          ['ระดับสอบ', '___ he had little experience, he got the job.', '**Although**', 'ขัดแย้ง และหลังช่องเป็นประโยค'],
          ['ระดับสอบ', 'Please bring a sweater ___ the room is cold.', '**in case**', 'เอาไปเผื่อห้องหนาว']
        ]
      },
      {
        type: 'drill',
        title: 'ลองทำ 5 ข้อ',
        intro: 'ดูความหมายก่อน แล้วดูว่าหลังช่องเป็นประโยคหรือคำนาม',
        items: [
          { tag: 'because of', q: 'She was late ___ the traffic jam.', th: 'เธอมาสายเพราะรถติด', choices: ['because', 'because of', 'although', 'despite'], answer: 1, why: 'เพราะ + คำนาม → **because of**' },
          { tag: 'although', q: '___ it was raining, they played football.', th: 'แม้ว่าฝนจะตก พวกเขาก็เล่นฟุตบอล', choices: ['Although', 'Despite', 'Because of', 'During'], answer: 0, why: 'ขัดแย้ง + ประโยค → **Although**' },
          { tag: 'during', q: 'He fell asleep ___ the film.', th: 'เขาหลับระหว่างดูหนัง', choices: ['while', 'when', 'during', 'as'], answer: 2, why: 'ระหว่าง + คำนาม → **during**' },
          { tag: 'เงื่อนไข', q: 'You can borrow my car ___ you drive carefully.', th: 'คุณยืมรถฉันได้ ถ้าคุณขับอย่างระมัดระวัง', choices: ['unless', 'despite', 'so', 'provided that'], answer: 3, why: 'มีเงื่อนไขว่า → **provided that**' },
          { tag: 'however', q: 'The hotel was expensive. ___, the service was poor.', th: 'โรงแรมแพง แต่บริการกลับแย่', choices: ['Because', 'However', 'Although', 'Despite'], answer: 1, why: 'ขัดแย้ง ขึ้นประโยคใหม่และมีจุลภาคตาม → **However**' }
        ]
      }
    ],
    traps: [
      { wrong: 'because กับ because of ใช้แทนกันได้', right: '**because** + ประโยค · **because of** + คำนาม' },
      { wrong: 'while ตามด้วยคำนามได้ เช่น while the meeting', right: 'คำนามใช้ **during** เช่น during the meeting' },
      { wrong: 'ใช้ although คู่กับ but ในประโยคเดียว', right: 'เลือกใช้**คำเดียว** Although it rained, we went. หรือ It rained, but we went.' }
    ],
    quiz: [
      { q: '___ being tired, Ms Ploy kept working.', choices: ['Although', 'In spite of', 'Because', 'Since'], answer: 1, why: 'ขัดแย้ง + V-ing → **In spite of**' },
      { q: 'The road is closed ___ repairs.', choices: ['due to', 'because', 'although', 'while'], answer: 0, why: 'เพราะ + คำนาม → **due to**' },
      { q: 'You can choose either tea ___ coffee.', choices: ['and', 'nor', 'or', 'but'], answer: 2, why: 'either คู่กับ **or**' }
    ],
    summary: 'ดูความหมายก่อน แล้วดูหลังช่อง ประโยคใช้ because, although, while ส่วนคำนามใช้ because of, despite, during'
  }),

  page(12, {
    title: 'Small · ประธานกับกริยา',
    kicker: 'Grammar · Small เรื่องที่ 1',
    heroTitle: 'ประธานเอกพจน์หรือพหูพจน์',
    lead: 'หาประธานตัวจริงให้เจอ แล้วเลือกกริยาให้ตรงกัน',
    goals: ['ใช้กริยาเอกพจน์กับ each, every, one of', 'แยก a number of กับ the number of', 'เลือกกริยากับ there is/are, neither ... nor และนามนับไม่ได้'],
    story: [
      'ประธาน**เอกพจน์**ใช้กริยาเอกพจน์ เช่น is, has, works ประธาน**พหูพจน์**ใช้ are, have, work ปัญหาคือบางครั้ง**ประธานตัวจริง**ซ่อนอยู่',
      'เช่น One of my friends ประธานตัวจริงคือ **one** จึงใช้ works ไม่ใช่ work ให้ตัดส่วนขยายออกแล้วดูคำหลัก'
    ],
    check: [
      { q: 'Every student ___ a laptop. ใช้ has หรือ have', a: '**has** เพราะ every ใช้เอกพจน์' },
      { q: 'A number of staff ___ on leave. ใช้ is หรือ are', a: '**are** เพราะ a number of แปลว่าหลายคน' },
      { q: 'The news ___ good. ใช้ is หรือ are', a: '**is** เพราะ news นับไม่ได้' }
    ],
    quick: [
      '**each, every, everyone, nobody** → กริยา**เอกพจน์**',
      '**one of** + นามพหูพจน์ → กริยา**เอกพจน์**',
      '**a number of** (หลาย) → **พหูพจน์** · **the number of** (จำนวน) → **เอกพจน์**',
      '**there is/are** → ดูคำนามที่ตามมา',
      '**either ... or, neither ... nor** → ดูคำนามที่**ใกล้กริยา**',
      '**information, advice, news, money, equipment, furniture** → **เอกพจน์**'
    ],
    recall: [
      { label: 'each every one of', value: '**เอกพจน์**' },
      { label: 'a number of', value: '**พหูพจน์**' },
      { label: 'the number of', value: '**เอกพจน์**' },
      { label: 'neither ... nor', value: 'ดูคำ**ใกล้กริยา**' }
    ],
    blocks: [
      {
        type: 'table',
        title: 'เห็นแบบนี้ ตอบแบบนี้',
        columns: RULE,
        rows: [
          ['**each, every, everyone, nobody**', 'กริยา**เอกพจน์**', '**Every** student **has** a laptop. นักเรียนทุกคนมีแล็ปท็อป · **Each** of the rooms **has** a fan. แต่ละห้องมีพัดลม'],
          ['**one of** + นามพหูพจน์', 'กริยา**เอกพจน์** (ดูที่ one)', '**One of** my friends **works** at the ministry. เพื่อนคนหนึ่งของฉันทำงานที่กระทรวง · **One of** the printers **is** broken. เครื่องพิมพ์เครื่องหนึ่งเสีย'],
          ['**a number of** · **the number of**', '**a number of** + พหูพจน์ · **the number of** + เอกพจน์', '**A number of** staff **are** on leave today. วันนี้พนักงานหลายคนลา · **The number of** visitors **has** increased. จำนวนผู้เข้าชมเพิ่มขึ้น'],
          ['**there is / there are**', 'ดู**คำนามที่ตามมา**', '**There is** a letter on your desk. มีจดหมายหนึ่งฉบับบนโต๊ะคุณ · **There are** three new officers in our team. มีเจ้าหน้าที่ใหม่สามคนในทีมเรา'],
          ['**either ... or, neither ... nor**', 'ดูคำนามที่**ใกล้กริยา**', '**Neither** the manager **nor** the staff **were** told. ไม่มีใครบอกทั้งผู้จัดการและพนักงาน · **Either** the teachers **or** the principal **is** going to speak. ครูหรือไม่ก็ผู้อำนวยการจะเป็นผู้พูด'],
          ['นามนับไม่ได้ **information, advice, news, money, equipment**', 'กริยา**เอกพจน์**', 'The **news is** good. ข่าวนี้ดี · This **information is** useful. ข้อมูลนี้มีประโยชน์'],
          ['นามกลุ่ม **team, family, committee, government**', 'มักใช้**เอกพจน์** (มองเป็นหน่วยเดียว)', 'The **committee has** made a decision. คณะกรรมการตัดสินใจแล้ว · Our **team is** the best in the region. ทีมของเราดีที่สุดในภูมิภาค']
        ],
        explain: ['นามกลุ่มในแบบบริติชใช้กริยาพหูพจน์ได้เมื่อมองเป็นสมาชิกหลายคน ถ้าโจทย์ไม่ได้บอกความหมายแบบนั้น ให้ใช้เอกพจน์']
      },
      {
        type: 'table',
        title: 'ตัวอย่างทำให้ดู 5 ข้อ',
        columns: WORKED,
        rows: [
          ['ง่าย', 'Everyone in the office ___ the new rule. (know)', '**knows**', 'everyone ใช้กริยาเอกพจน์'],
          ['ง่าย', 'There ___ many cars on the road today.', '**are**', 'คำนามที่ตามมาเป็นพหูพจน์ many cars'],
          ['กลาง', 'One of the windows ___ broken.', '**is**', 'ประธานตัวจริงคือ one'],
          ['ระดับสอบ', 'The number of applicants ___ risen this year.', '**has**', 'the number of แปลว่าจำนวน เป็นเอกพจน์'],
          ['ระดับสอบ', 'Neither Nok nor her sisters ___ coming to the party.', '**are**', 'คำที่ใกล้กริยาคือ sisters เป็นพหูพจน์']
        ]
      },
      {
        type: 'drill',
        title: 'ลองทำ 5 ข้อ',
        intro: 'หาประธานตัวจริงก่อน แล้วเลือกกริยา',
        items: [
          { tag: 'each', q: 'Each of the boxes ___ ten files.', th: 'แต่ละกล่องมีแฟ้มสิบแฟ้ม', choices: ['contain', 'contains', 'are containing', 'have contained'], answer: 1, why: 'each ใช้เอกพจน์ → **contains**' },
          { tag: 'นับไม่ได้', q: 'The advice he gave me ___ very helpful.', th: 'คำแนะนำที่เขาให้ฉันมีประโยชน์มาก', choices: ['were', 'are', 'was', 'have been'], answer: 2, why: 'advice นับไม่ได้ ใช้เอกพจน์ → **was**' },
          { tag: 'a number of', q: 'A number of people ___ waiting outside.', th: 'มีหลายคนรออยู่ข้างนอก', choices: ['is', 'was', 'has', 'are'], answer: 3, why: 'a number of แปลว่าหลาย ใช้พหูพจน์ → **are**' },
          { tag: 'there is', q: 'There ___ some water on the floor.', th: 'มีน้ำอยู่บนพื้น', choices: ['is', 'are', 'were', 'have'], answer: 0, why: 'water นับไม่ได้ → **is**' },
          { tag: 'either or', q: 'Either Somchai or his colleagues ___ the keys.', th: 'สมชายหรือไม่ก็เพื่อนร่วมงานของเขาถือกุญแจอยู่', choices: ['has', 'have', 'is having', 'having'], answer: 1, why: 'คำที่ใกล้กริยาคือ colleagues พหูพจน์ → **have**' }
        ]
      }
    ],
    traps: [
      { wrong: 'one of + นามพหูพจน์ ใช้กริยาพหูพจน์', right: 'ประธานตัวจริงคือ **one** ใช้กริยา**เอกพจน์**' },
      { wrong: 'a number of กับ the number of ใช้กริยาเหมือนกัน', right: '**a number of** หลาย ใช้พหูพจน์ · **the number of** จำนวน ใช้เอกพจน์' }
    ],
    quiz: [
      { q: 'The equipment in this lab ___ new.', choices: ['are', 'were', 'is', 'be'], answer: 2, why: 'equipment นับไม่ได้ → **is**' },
      { q: 'One of my colleagues ___ to work by bike.', choices: ['go', 'goes', 'are going', 'have gone'], answer: 1, why: 'ประธานตัวจริงคือ one → **goes**' },
      { q: 'The number of cars in Bangkok ___ growing.', choices: ['is', 'are', 'were', 'have'], answer: 0, why: 'the number of เป็นเอกพจน์ → **is**' }
    ],
    summary: 'หาประธานตัวจริง each, every, one of และนามนับไม่ได้ใช้เอกพจน์ a number of ใช้พหูพจน์ และ neither ... nor ดูคำที่ใกล้กริยา'
  }),

  page(13, {
    title: 'Small · a an the',
    kicker: 'Grammar · Small เรื่องที่ 2',
    heroTitle: 'a, an, the หรือไม่ใส่',
    lead: 'a กับ an ดูที่เสียง ส่วน the ใช้เมื่อผู้ฟังรู้ว่าหมายถึงอันไหน',
    goals: ['เลือก a หรือ an จากเสียง ไม่ใช่ตัวอักษร', 'ใช้ the กับสิ่งที่รู้กันแล้ว มีอันเดียว และขั้นสุด', 'รู้ว่าเมื่อไรไม่ต้องใส่คำนำหน้า'],
    story: [
      'ภาษาไทยไม่มีคำนำหน้านาม จึงลืมใส่ได้ง่าย ภาษาอังกฤษใช้ **a/an** กับนามนับได้เอกพจน์ที่พูดถึง**ครั้งแรก** และใช้ **the** เมื่อ**รู้กันแล้ว**ว่าหมายถึงอันไหน',
      'a กับ an เลือกจาก**เสียงแรก** ไม่ใช่ตัวอักษร เช่น **a** university (ออกเสียง ยู) แต่ **an** hour (h ไม่ออกเสียง)'
    ],
    check: [
      { q: '___ hour ใช้ a หรือ an', a: '**an** เพราะ h ไม่ออกเสียง' },
      { q: '___ university ใช้ a หรือ an', a: '**a** เพราะออกเสียงขึ้นต้นว่า ยู' },
      { q: '___ sun rises in the east. ใช้อะไร', a: '**The** เพราะมีดวงเดียว' }
    ],
    quick: [
      'เสียงพยัญชนะ → **a** · เสียงสระ → **an** (ดูที่**เสียง**)',
      'พูดถึงครั้งแรก → **a/an** · พูดซ้ำ หรือรู้กันแล้ว → **the**',
      'มีอันเดียว **the sun, the moon** → **the**',
      'ขั้นสุด ลำดับที่ **only, same** → **the**',
      'นามพหูพจน์หรือนับไม่ได้ที่พูดทั่วไป มื้ออาหาร กีฬา → **ไม่ใส่**'
    ],
    recall: [
      { label: 'a / an', value: 'ดูที่**เสียง**' },
      { label: 'ครั้งแรก', value: '**a/an**' },
      { label: 'รู้กันแล้ว มีอันเดียว', value: '**the**' },
      { label: 'พูดทั่วไป มื้ออาหาร', value: '**ไม่ใส่**' }
    ],
    blocks: [
      {
        type: 'table',
        title: 'เห็นแบบนี้ ตอบแบบนี้',
        columns: RULE,
        rows: [
          ['นามนับได้เอกพจน์ ขึ้นต้นด้วย**เสียงพยัญชนะ**', '**a**', 'She studies at **a** university. เธอเรียนที่มหาวิทยาลัยแห่งหนึ่ง · He wears **a** uniform to work. เขาใส่เครื่องแบบไปทำงาน'],
          ['นามนับได้เอกพจน์ ขึ้นต้นด้วย**เสียงสระ**', '**an**', 'I waited for **an** hour. ฉันรออยู่หนึ่งชั่วโมง · Nok is **an** honest officer. นกเป็นเจ้าหน้าที่ที่ซื่อสัตย์'],
          ['พูดถึง**ครั้งแรก** แล้วพูด**ซ้ำ**', '**a/an** แล้วตามด้วย **the**', 'I bought **a** book. **The** book is about history. ฉันซื้อหนังสือเล่มหนึ่ง หนังสือเล่มนั้นเกี่ยวกับประวัติศาสตร์ · There is **a** cat in the garden. **The** cat is black. มีแมวตัวหนึ่งในสวน แมวตัวนั้นสีดำ'],
          ['ผู้ฟังรู้ว่าอันไหน หรือมี**อันเดียว**', '**the**', 'Please close **the** door. กรุณาปิดประตู (บานที่อยู่ในห้องนี้) · **The** sun rises in the east. ดวงอาทิตย์ขึ้นทางทิศตะวันออก'],
          ['**ขั้นสุด, ลำดับที่, only, same**', '**the**', 'She is **the** best player on the team. เธอเป็นผู้เล่นที่เก่งที่สุดในทีม · This is **the** first time I have been here. นี่เป็นครั้งแรกที่ฉันมาที่นี่'],
          ['นามพหูพจน์หรือนับไม่ได้ที่**พูดทั่วไป** มื้ออาหาร กีฬา', '**ไม่ใส่**', '**Cats** like fish. แมวชอบปลา · We have **lunch** at noon. เรากินข้าวกลางวันตอนเที่ยง'],
          ['ชื่อประเทศแบบรวมหลายรัฐ แม่น้ำ ทะเล', '**the**', 'He works in **the** United States. เขาทำงานที่สหรัฐอเมริกา · **The** Chao Phraya River flows through Bangkok. แม่น้ำเจ้าพระยาไหลผ่านกรุงเทพฯ']
        ],
        explain: ['ชื่อประเทศทั่วไปไม่ใส่ the เช่น Thailand, Japan แต่ชื่อที่มีคำว่า States, Kingdom, Republic ใส่ the เช่น the United Kingdom']
      },
      {
        type: 'table',
        title: 'ตัวอย่างทำให้ดู 5 ข้อ',
        columns: WORKED,
        rows: [
          ['ง่าย', 'I need ___ umbrella.', '**an**', 'umbrella ขึ้นต้นด้วยเสียงสระ'],
          ['ง่าย', 'He has ___ university degree.', '**a**', 'university ออกเสียง ยู เป็นเสียงพยัญชนะ'],
          ['กลาง', 'I saw a dog in the park. ___ dog was very big.', '**The**', 'พูดถึงซ้ำ รู้แล้วว่าตัวไหน'],
          ['ระดับสอบ', 'Mount Everest is ___ highest mountain in the world.', '**the**', 'ขั้นสุด highest ใช้ the'],
          ['ระดับสอบ', 'It is ___ honour to welcome the minister.', '**an**', 'h ใน honour ไม่ออกเสียง จึงขึ้นต้นด้วยเสียงสระ']
        ]
      },
      {
        type: 'drill',
        title: 'ลองทำ 5 ข้อ',
        intro: 'ออกเสียงคำหลังช่องในใจ แล้วค่อยเลือก',
        items: [
          { tag: 'a', q: 'My brother wants to become ___ doctor.', th: 'พี่ชายของฉันอยากเป็นหมอ', choices: ['a', 'an', 'the', '(ไม่ใส่)'], answer: 0, why: 'อาชีพ นามนับได้เอกพจน์ เสียงพยัญชนะ → **a**' },
          { tag: 'an', q: 'It took ___ hour to get there.', th: 'ใช้เวลาหนึ่งชั่วโมงกว่าจะไปถึง', choices: ['a', 'an', 'the', '(ไม่ใส่)'], answer: 1, why: 'h ไม่ออกเสียง → **an**' },
          { tag: 'อันเดียว', q: '___ moon is very bright tonight.', th: 'คืนนี้พระจันทร์สว่างมาก', choices: ['A', 'An', 'The', '(ไม่ใส่)'], answer: 2, why: 'มีดวงเดียว → **The**' },
          { tag: 'มื้ออาหาร', q: 'I usually have ___ breakfast at 7 a.m.', th: 'ฉันมักกินอาหารเช้าตอนเจ็ดโมง', choices: ['a', 'an', 'the', '(ไม่ใส่)'], answer: 3, why: 'ชื่อมื้ออาหารทั่วไปไม่ใส่คำนำหน้า' },
          { tag: 'only', q: 'Nok is ___ only person who knows the password.', th: 'นกเป็นคนเดียวที่รู้รหัสผ่าน', choices: ['a', 'an', 'the', '(ไม่ใส่)'], answer: 2, why: 'only ใช้ **the**' }
        ]
      }
    ],
    traps: [
      { wrong: 'เห็นตัว u หรือ h ตอบ an ทันที', right: 'ดูที่**เสียง** a university, a uniform แต่ an hour, an honest man' },
      { wrong: 'ใส่ the หน้านามทุกตัวให้ปลอดภัย', right: 'นามพหูพจน์หรือนับไม่ได้ที่**พูดทั่วไป**ไม่ใส่ the เช่น Water is important.' }
    ],
    quiz: [
      { q: 'She has ___ European passport.', choices: ['a', 'an', 'the', '(ไม่ใส่)'], answer: 0, why: 'European ออกเสียง ยู เป็นเสียงพยัญชนะ → **a**' },
      { q: 'This is ___ most interesting book I have read.', choices: ['a', 'an', 'the', '(ไม่ใส่)'], answer: 2, why: 'ขั้นสุด most interesting → **the**' },
      { q: '___ water is necessary for life.', choices: ['A', 'An', 'The', '(ไม่ใส่)'], answer: 3, why: 'water นับไม่ได้ พูดทั่วไป ไม่ใส่คำนำหน้า' }
    ],
    summary: 'a กับ an ดูที่เสียงแรก the ใช้กับสิ่งที่รู้กันแล้ว มีอันเดียว และขั้นสุด ส่วนนามที่พูดทั่วไปและมื้ออาหารไม่ใส่'
  }),

  page(14, {
    title: 'Small · บุพบท',
    kicker: 'Grammar · Small เรื่องที่ 3',
    heroTitle: 'บุพบทเวลา สถานที่ และคำคู่',
    lead: 'บุพบทเวลาและสถานที่มีกฎ ส่วนคำคู่กับกริยาต้องจำเป็นคู่',
    goals: ['ใช้ in, on, at กับเวลาและสถานที่', 'แยก by กับ until และ for, since, during', 'จำคู่คำ เช่น depend on, responsible for'],
    story: [
      'บุพบทเวลาจำจาก**เล็กไปใหญ่** **at** เวลาเป็นจุด **on** วันและวันที่ **in** เดือน ปี และช่วงของวัน สถานที่ก็คล้ายกัน at จุด on พื้นผิว in ข้างใน',
      'คำบางคำต้องมากับบุพบทตัวเดียว เช่น **depend on, interested in, responsible for** ภาษาไทยแปลว่า ขึ้นอยู่**กับ** สนใจ**ใน** รับผิดชอบ**ต่อ** แต่บุพบทอังกฤษไม่ได้ตรงกับคำไทยเสมอ จึงต้องจำเป็นคู่'
    ],
    check: [
      { q: '___ Monday ใช้ in, on หรือ at', a: '**on** เพราะเป็นวัน' },
      { q: 'Send it ___ Friday (ไม่เกินวันศุกร์) ใช้ by หรือ until', a: '**by**' },
      { q: 'It depends ___ the weather. ใช้อะไร', a: '**on**' }
    ],
    quick: [
      'เวลา **at** 9 a.m. · **on** Monday, 5 May · **in** May, 2025, the morning',
      '**by** ไม่เกิน · **until** ต่อเนื่องจนถึง',
      '**for** + ช่วงเวลา · **since** + จุดเริ่ม · **during** + คำนาม',
      'สถานที่ **at** จุด · **on** พื้นผิว ถนน · **in** ข้างใน เมือง ประเทศ',
      '**between** สองสิ่ง · **among** หลายสิ่ง · **across** ข้าม · **through** ทะลุ · **along** เลียบ',
      '**talk about, depend on, interested in, responsible for, good at**'
    ],
    recall: [
      { label: 'at / on / in', value: '**จุด / วัน / เดือน ปี**' },
      { label: 'by / until', value: '**ไม่เกิน / จนถึง**' },
      { label: 'between / among', value: '**สอง / หลาย**' },
      { label: 'คำคู่', value: '**depend on, responsible for**' }
    ],
    blocks: [
      {
        type: 'table',
        title: 'เห็นแบบนี้ ตอบแบบนี้',
        columns: RULE,
        rows: [
          ['เวลาเป็นจุด · วันและวันที่ · เดือน ปี ช่วงของวัน', '**at** · **on** · **in**', 'The meeting starts **at** 9 a.m. **on** Monday. การประชุมเริ่มเก้าโมงวันจันทร์ · Nok was born **in** May 1995. นกเกิดเดือนพฤษภาคมปี 1995'],
          ['ไม่เกินเวลานั้น · ต่อเนื่องจนถึงเวลานั้น', '**by** · **until**', 'Please send the report **by** Friday. กรุณาส่งรายงานภายในวันศุกร์ · The shop is open **until** 10 p.m. ร้านเปิดจนถึงสี่ทุ่ม'],
          ['ช่วงเวลา · จุดเริ่ม · ระหว่างเหตุการณ์', '**for** · **since** · **during**', 'She has worked here **since** 2019. เธอทำงานที่นี่ตั้งแต่ปี 2019 · He slept **during** the flight. เขาหลับระหว่างเที่ยวบิน'],
          ['สถานที่เป็นจุด · พื้นผิว ถนน · ข้างใน เมือง', '**at** · **on** · **in**', 'Wait for me **at** the bus stop. รอฉันที่ป้ายรถเมล์ · The file is **on** the desk. แฟ้มอยู่บนโต๊ะ · She lives **in** Chiang Rai. เธออาศัยอยู่ที่เชียงราย'],
          ['ข้ามพื้นผิว · ทะลุผ่านข้างใน · เลียบไปตาม', '**across** · **through** · **along**', 'We walked **across** the road. เราเดินข้ามถนน · The train goes **through** a tunnel. รถไฟวิ่งผ่านอุโมงค์ · There are trees **along** the river. มีต้นไม้เรียงริมแม่น้ำ'],
          ['ระหว่างสองสิ่ง · ท่ามกลางหลายสิ่ง', '**between** · **among**', 'The bank is **between** the post office and the school. ธนาคารอยู่ระหว่างไปรษณีย์กับโรงเรียน · The money was shared **among** the five staff. เงินถูกแบ่งกันในหมู่พนักงานห้าคน'],
          ['คำคู่กับกริยาและคุณศัพท์', '**talk about, depend on, interested in, responsible for, good at**', 'It **depends on** the weather. ขึ้นอยู่กับสภาพอากาศ · Somchai is **responsible for** training. สมชายรับผิดชอบเรื่องการอบรม · Nok is **interested in** history. นกสนใจประวัติศาสตร์']
        ],
        explain: ['กริยาบางคำ**ไม่มี**บุพบทตาม เช่น **discuss** the plan (ไม่ใช่ discuss about), **enter** the room (ไม่ใช่ enter into the room เมื่อหมายถึงเดินเข้าห้อง)']
      },
      {
        type: 'table',
        title: 'ตัวอย่างทำให้ดู 5 ข้อ',
        columns: WORKED,
        rows: [
          ['ง่าย', 'My birthday is ___ 5 March.', '**on**', 'วันที่ ใช้ on'],
          ['ง่าย', 'The train leaves ___ 6.30.', '**at**', 'เวลาเป็นจุด ใช้ at'],
          ['กลาง', 'Please return the book ___ Monday at the latest.', '**by**', 'at the latest แปลว่าไม่เกิน ใช้ by'],
          ['ระดับสอบ', 'The final decision depends ___ the committee.', '**on**', 'คำคู่ depend on'],
          ['ระดับสอบ', 'The prize money was divided ___ the ten winners.', '**among**', 'มากกว่าสองคน ใช้ among']
        ]
      },
      {
        type: 'drill',
        title: 'ลองทำ 5 ข้อ',
        intro: 'ดูว่าเป็นเวลา สถานที่ หรือคำคู่',
        items: [
          { tag: 'in', q: 'We usually go on holiday ___ April.', th: 'เรามักไปเที่ยวในเดือนเมษายน', choices: ['at', 'on', 'in', 'by'], answer: 2, why: 'เดือน ใช้ **in**' },
          { tag: 'until', q: 'I will wait here ___ you come back.', th: 'ฉันจะรออยู่ที่นี่จนกว่าคุณจะกลับมา', choices: ['by', 'until', 'since', 'for'], answer: 1, why: 'รอต่อเนื่องจนถึงตอนนั้น → **until**' },
          { tag: 'คำคู่', q: 'Ms Ploy is responsible ___ the new project.', th: 'คุณพลอยรับผิดชอบโครงการใหม่', choices: ['for', 'of', 'on', 'with'], answer: 0, why: 'คำคู่ responsible **for**' },
          { tag: 'across', q: 'She swam ___ the river to the other side.', th: 'เธอว่ายน้ำข้ามแม่น้ำไปอีกฝั่ง', choices: ['along', 'among', 'between', 'across'], answer: 3, why: 'ข้ามไปอีกฝั่ง → **across**' },
          { tag: 'since', q: 'He has been sick ___ last Tuesday.', th: 'เขาป่วยมาตั้งแต่วันอังคารที่แล้ว', choices: ['for', 'since', 'during', 'at'], answer: 1, why: 'last Tuesday เป็นจุดเริ่มต้น + have been → **since** (for ใช้กับระยะเวลา เช่น for a week)' }
        ]
      }
    ],
    traps: [
      { wrong: 'by กับ until แปลว่าภายในเหมือนกัน', right: '**by** ไม่เกิน (ทำครั้งเดียวให้เสร็จก่อน) · **until** ต่อเนื่องจนถึง' },
      { wrong: 'between ใช้กับกี่สิ่งก็ได้', right: 'แบ่งในกลุ่มหลายสิ่งใช้ **among** · สองสิ่งที่ระบุชัดใช้ **between**' },
      { wrong: 'discuss about the plan', right: 'discuss ไม่มีบุพบทตาม ใช้ **discuss the plan** หรือ **talk about the plan**' }
    ],
    quiz: [
      { q: 'I’m not very good ___ maths.', choices: ['in', 'at', 'on', 'for'], answer: 1, why: 'คำคู่ good **at**' },
      { q: 'Nobody may leave the room ___ the exam.', choices: ['while', 'during', 'since', 'ago'], answer: 1, why: 'ระหว่าง + คำนาม → **during**' },
      { q: 'There is a small garden ___ the two buildings.', choices: ['among', 'through', 'across', 'between'], answer: 3, why: 'สองอาคาร → **between**' }
    ],
    summary: 'เวลาใช้ at จุด on วัน in เดือนปี by แปลว่าไม่เกิน until แปลว่าจนถึง between ใช้กับสองสิ่ง among ใช้กับหลายสิ่ง และคำคู่ต้องจำเป็นคู่'
  }),

  page(15, {
    title: 'Small · ชนิดคำ',
    kicker: 'Grammar · Small เรื่องที่ 4',
    heroTitle: 'ชนิดคำ: ดูตำแหน่งและคำลงท้าย',
    lead: 'ตัวเลือกเป็นคำเดียวกันคนละรูป ให้ดูตำแหน่งในประโยคว่าต้องการคำชนิดไหน',
    goals: ['รู้ว่าตำแหน่งไหนต้องการคำนาม กริยา คุณศัพท์ กริยาวิเศษณ์', 'จำคำลงท้ายของคำแต่ละชนิด', 'ใช้คุณศัพท์หลัง be, seem, become'],
    story: [
      'ข้อแบบนี้ตัวเลือกจะเป็นคำตระกูลเดียวกัน เช่น decide, decision, decisive, decisively ไม่ต้องแปลทั้งประโยค ให้ดู**คำหน้าช่อง**และ**คำหลังช่อง**',
      'หลัง a, the, my ต้องการ**คำนาม** หน้าคำนามต้องการ**คุณศัพท์** ขยายกริยาต้องการ**กริยาวิเศษณ์** แล้วค่อยใช้คำลงท้ายช่วยเลือก'
    ],
    check: [
      { q: 'She made an important ___. ต้องการคำชนิดไหน', a: '**คำนาม** เช่น decision' },
      { q: 'He drives ___. ต้องการคำชนิดไหน', a: '**กริยาวิเศษณ์** เช่น carefully' },
      { q: 'The staff seem ___. ต้องการคำชนิดไหน', a: '**คุณศัพท์** เช่น happy' }
    ],
    quick: [
      'หลัง **a, the, my, this** หรือหลังคุณศัพท์ → **คำนาม** (-tion, -ment, -ness, -ity)',
      'หน้าคำนาม → **คุณศัพท์** (-ful, -ous, -ive, -able, -al)',
      'หลัง **be, seem, become, look, feel, taste** → **คุณศัพท์**',
      'ขยายกริยา คุณศัพท์ หรือ V3 → **กริยาวิเศษณ์** (-ly)',
      'หลังประธาน หลัง modal หรือ to → **กริยา** (-ize, -en, -ify)',
      '**friendly, lovely, costly** เป็นคุณศัพท์ · **fast, hard, well** เป็นกริยาวิเศษณ์ได้'
    ],
    recall: [
      { label: 'หลัง a / the', value: '**คำนาม**' },
      { label: 'หน้าคำนาม', value: '**คุณศัพท์**' },
      { label: 'หลัง be seem', value: '**คุณศัพท์**' },
      { label: 'ขยายกริยา', value: '**-ly**' }
    ],
    blocks: [
      {
        type: 'table',
        title: 'เห็นแบบนี้ ตอบแบบนี้',
        columns: RULE,
        rows: [
          ['หลัง **a, the, my, this** หรือหลังคุณศัพท์', '**คำนาม** -tion, -ment, -ness, -ity', 'We need more **information**. เราต้องการข้อมูลเพิ่ม · The **development** of the city is fast. การพัฒนาของเมืองเป็นไปอย่างรวดเร็ว'],
          ['หน้า**คำนาม**', '**คุณศัพท์** -ful, -ous, -ive, -able, -al', 'She gave a **useful** talk. เธอบรรยายได้มีประโยชน์ · It was a **dangerous** road. มันเป็นถนนที่อันตราย'],
          ['หลัง **be, seem, become, look, feel**', '**คุณศัพท์**', 'The staff seem **happy**. พนักงานดูมีความสุข · The plan became **popular**. แผนนี้ได้รับความนิยม'],
          ['ขยาย**กริยา** มักอยู่หลังกริยาหรือหลังกรรม', '**กริยาวิเศษณ์** -ly', 'He speaks English **fluently**. เขาพูดภาษาอังกฤษคล่อง · Please drive **carefully**. กรุณาขับรถอย่างระมัดระวัง'],
          ['หน้า**คุณศัพท์** หรือหน้า **V3**', '**กริยาวิเศษณ์**', 'The test was **extremely** difficult. ข้อสอบยากมาก · The room was **beautifully** decorated. ห้องถูกตกแต่งอย่างสวยงาม'],
          ['หลังประธาน หรือหลัง **modal, to**', '**กริยา** -ize, -en, -ify', 'We must **improve** our service. เราต้องปรับปรุงบริการ · They want to **simplify** the process. พวกเขาต้องการทำให้ขั้นตอนง่ายขึ้น'],
          ['คำที่ลงท้าย -ly แต่เป็นคุณศัพท์ และคำที่ไม่เติม -ly', '**friendly, lovely** = คุณศัพท์ · **fast, hard, well** = กริยาวิเศษณ์', 'She is a **friendly** officer. เธอเป็นเจ้าหน้าที่ที่เป็นมิตร · He works **hard** every day. เขาทำงานหนักทุกวัน']
        ]
      },
      {
        type: 'table',
        title: 'คำตระกูลเดียวกัน',
        columns: ['คำนาม', 'กริยา', 'คุณศัพท์', 'กริยาวิเศษณ์'],
        rows: [
          ['decision', 'decide', 'decisive', 'decisively'],
          ['success', 'succeed', 'successful', 'successfully'],
          ['creation', 'create', 'creative', 'creatively'],
          ['difference', 'differ', 'different', 'differently'],
          ['care', 'care', 'careful', 'carefully']
        ]
      },
      {
        type: 'table',
        title: 'ตัวอย่างทำให้ดู 5 ข้อ',
        columns: WORKED,
        rows: [
          ['ง่าย', 'She is a ___ singer. (beauty)', '**beautiful**', 'หน้าคำนาม singer ต้องการคุณศัพท์'],
          ['ง่าย', 'Please listen ___. (careful)', '**carefully**', 'ขยายกริยา listen ต้องการกริยาวิเศษณ์'],
          ['กลาง', 'The ___ of the new bridge took two years. (construct)', '**construction**', 'หลัง the ต้องการคำนาม'],
          ['ระดับสอบ', 'The results were ___ better than we expected. (surprising)', '**surprisingly**', 'หน้าคุณศัพท์ better ต้องการกริยาวิเศษณ์'],
          ['ระดับสอบ', 'Somchai became ___ after the long meeting. (tire)', '**tired**', 'หลัง become ต้องการคุณศัพท์']
        ]
      },
      {
        type: 'drill',
        title: 'ลองทำ 5 ข้อ',
        intro: 'ดูคำหน้าช่องและหลังช่อง ไม่ต้องแปลทั้งประโยค',
        items: [
          { tag: 'คำนาม', q: 'The manager made an important ___.', th: 'ผู้จัดการตัดสินใจเรื่องสำคัญ', choices: ['decide', 'decision', 'decisive', 'decisively'], answer: 1, why: 'หลัง an important ต้องการคำนาม → **decision**' },
          { tag: 'กริยาวิเศษณ์', q: 'Nok answered the question ___.', th: 'นกตอบคำถามได้ถูกต้อง', choices: ['correct', 'correction', 'correctly', 'corrects'], answer: 2, why: 'ขยายกริยา answered → **correctly**' },
          { tag: 'คุณศัพท์', q: 'The new system is very ___.', th: 'ระบบใหม่มีประโยชน์มาก', choices: ['useful', 'use', 'usefully', 'usefulness'], answer: 0, why: 'หลัง is very ต้องการคุณศัพท์ → **useful**' },
          { tag: 'look', q: 'The village looks ___ in the morning.', th: 'หมู่บ้านดูสงบในตอนเช้า', choices: ['peace', 'peacefully', 'peacefulness', 'peaceful'], answer: 3, why: 'หลัง look ต้องการคุณศัพท์ → **peaceful**' },
          { tag: 'หน้า V3', q: 'The project was ___ completed.', th: 'โครงการเสร็จสมบูรณ์อย่างประสบความสำเร็จ', choices: ['success', 'successfully', 'successful', 'succeed'], answer: 1, why: 'หน้า V3 completed ต้องการกริยาวิเศษณ์ → **successfully**' }
        ]
      }
    ],
    traps: [
      { wrong: 'หลังกริยาทุกตัวต้องใช้ -ly', right: 'หลัง **be, seem, look, feel, taste, become** ใช้**คุณศัพท์** เช่น looks peaceful' },
      { wrong: 'คำที่ลงท้าย -ly เป็นกริยาวิเศษณ์เสมอ', right: '**friendly, lovely, costly** เป็นคุณศัพท์' }
    ],
    quiz: [
      { q: 'We need to ___ the quality of our service.', choices: ['improvement', 'improve', 'improved', 'improving'], answer: 1, why: 'หลัง to ต้องการกริยารูปเดิม → **improve**' },
      { q: 'He is a ___ driver.', choices: ['carefully', 'care', 'careful', 'carefulness'], answer: 2, why: 'หน้าคำนาม driver ต้องการคุณศัพท์ → **careful**' },
      { q: 'The food tastes ___.', choices: ['delicious', 'deliciously', 'deliciousness', 'delicacy'], answer: 0, why: 'หลัง taste ต้องการคุณศัพท์ → **delicious**' }
    ],
    summary: 'ดูตำแหน่งก่อน หลัง a หรือ the ใช้คำนาม หน้าคำนามและหลัง be ใช้คุณศัพท์ ขยายกริยาใช้ -ly แล้วใช้คำลงท้ายช่วยเลือก'
  }),

  page(16, {
    title: 'Other · modal และ suggest that',
    kicker: 'Grammar · Other เรื่องที่ 1',
    heroTitle: 'modal และ suggest that + V1',
    lead: 'modal ตามด้วย V1 เสมอ และหลัง suggest that ใช้ V1 ไม่ว่าประธานเป็นใคร',
    goals: ['เลือก can, may, must, should ให้ตรงความหมาย', 'แยก mustn’t กับ don’t have to', 'ใช้ V1 หลัง suggest, insist, It is important that'],
    story: [
      'modal เช่น can, may, must, should ช่วยบอก**ความสามารถ ความเป็นไปได้ และหน้าที่** และตามด้วย **V1** เสมอ ไม่เติม s และไม่มี to',
      'อีกกฎที่ควรรู้คือ หลัง **suggest, recommend, insist, demand that** และ **It is important that** ใช้ **V1** แม้ประธานเป็น he หรือ she เช่น I suggest that he **rest**.'
    ],
    check: [
      { q: 'mustn’t กับ don’t have to แปลต่างกันอย่างไร', a: '**mustn’t** ห้าม · **don’t have to** ไม่จำเป็น' },
      { q: 'The doctor suggested that he ___ (rest). ใช้ rest หรือ rests', a: '**rest** เพราะหลัง suggest that ใช้ V1' },
      { q: 'He worked all day. He ___ be tired. ใช้อะไร', a: '**must** เพราะคาดว่าคงจะแน่ ๆ' }
    ],
    quick: [
      'modal + **V1** เสมอ ไม่เติม s ไม่มี to',
      '**can** ทำได้ · **could** ขออย่างสุภาพ · **may, might** อาจจะ',
      '**must** ต้อง (กฎ ผู้พูดเห็นว่าต้อง) · **have to** ต้อง (สถานการณ์บังคับ) · **should** ควร',
      '**mustn’t** ห้าม · **don’t have to** ไม่จำเป็น',
      '**suggest, recommend, insist, demand that** + ประธาน + **V1**',
      '**It is important / necessary / essential that** + ประธาน + **V1**'
    ],
    recall: [
      { label: 'modal', value: '+ **V1**' },
      { label: 'mustn’t', value: '**ห้าม**' },
      { label: 'don’t have to', value: '**ไม่จำเป็น**' },
      { label: 'suggest that', value: '+ **V1**' }
    ],
    blocks: [
      {
        type: 'table',
        title: 'เห็นแบบนี้ ตอบแบบนี้',
        columns: RULE,
        rows: [
          ['ความสามารถ · ขออย่างสุภาพ', '**can** · **could**', 'Somchai **can speak** three languages. สมชายพูดได้สามภาษา · **Could** you **help** me, please? ช่วยฉันหน่อยได้ไหม'],
          ['อาจจะ · ขออนุญาตแบบสุภาพ', '**may, might** · **May I ...?**', 'It **may rain** this afternoon. บ่ายนี้ฝนอาจตก · **May** I **come** in? ขอเข้าไปได้ไหม'],
          ['ต้อง ตามกฎหรือผู้พูดเห็นว่าต้อง · ต้อง เพราะสถานการณ์', '**must** · **have to**', 'You **must wear** a seat belt. คุณต้องคาดเข็มขัดนิรภัย · I **have to work** on Saturday this week. สัปดาห์นี้ฉันต้องทำงานวันเสาร์'],
          ['ห้าม · ไม่จำเป็น', '**mustn’t** · **don’t have to**', 'You **mustn’t smoke** here. ห้ามสูบบุหรี่ที่นี่ · You **don’t have to bring** lunch. คุณไม่จำเป็นต้องเอาอาหารกลางวันมา'],
          ['ควร (คำแนะนำ)', '**should**', 'You **should see** a doctor. คุณควรไปหาหมอ · Staff **should arrive** before 8.30. พนักงานควรมาถึงก่อน 8.30 น.'],
          ['คาดว่าคงจะ (มั่นใจมาก)', '**must be**', 'He has worked all day. He **must be** tired. เขาทำงานทั้งวัน เขาคงเหนื่อยแน่ · The lights are off. They **must be** out. ไฟปิดอยู่ พวกเขาคงออกไปข้างนอก']
        ]
      },
      {
        type: 'table',
        title: 'suggest that และ It is important that',
        columns: RULE,
        rows: [
          ['**suggest, recommend, insist, demand, request** + that', 'ประธาน + **V1** (ไม่เติม s)', 'The doctor **suggested that** he **rest** for a week. หมอแนะนำให้เขาพักหนึ่งสัปดาห์ · The director **insists that** every officer **attend** the training. ผู้อำนวยการยืนยันให้เจ้าหน้าที่ทุกคนเข้าอบรม'],
          ['**It is important / necessary / essential that**', 'ประธาน + **V1** · be ใช้ **be**', '**It is important that** she **be** on time. สำคัญที่เธอต้องมาตรงเวลา · **It is necessary that** each form **be signed**. แบบฟอร์มทุกฉบับจำเป็นต้องได้รับการเซ็น'],
          ['รูปปฏิเสธ', '**not + V1**', 'I **suggest that** he **not drive** tonight. ฉันแนะนำว่าคืนนี้เขาไม่ควรขับรถ · They **requested that** we **not park** here. พวกเขาขอไม่ให้เราจอดรถที่นี่'],
          ['**suggest** ไม่มี that', '**suggest + V-ing**', 'Nok **suggested going** by train. นกเสนอให้ไปโดยรถไฟ · I **suggest taking** a short break. ฉันเสนอให้พักสักครู่']
        ],
        explain: ['แบบบริติชพูดว่า suggested that he **should** rest ก็ได้ ความหมายเท่ากัน แต่ถ้าไม่มี should ให้ใช้ V1']
      },
      {
        type: 'table',
        title: 'ตัวอย่างทำให้ดู 5 ข้อ',
        columns: WORKED,
        rows: [
          ['ง่าย', 'You ___ smoke in the hospital. It’s against the rules.', '**mustn’t**', 'ผิดกฎ แปลว่าห้าม'],
          ['ง่าย', '___ you open the window, please?', '**Could**', 'ขอร้องอย่างสุภาพ (Can ก็ได้ แต่สุภาพน้อยกว่า)'],
          ['กลาง', 'Tomorrow is a holiday, so I ___ get up early.', '**don’t have to**', 'วันหยุด จึงไม่จำเป็นต้องตื่นเช้า'],
          ['ระดับสอบ', 'The manager suggested that Somchai ___ the report again.', '**check**', 'หลัง suggest that ใช้ V1 แม้ประธานเป็นคนเดียว'],
          ['ระดับสอบ', 'It is essential that every officer ___ the new rules.', '**follow**', 'หลัง It is essential that ใช้ V1']
        ]
      },
      {
        type: 'drill',
        title: 'ลองทำ 5 ข้อ',
        intro: 'แปลความหมายของ modal ก่อน แล้วดูว่ามี suggest that หรือไม่',
        items: [
          { tag: 'don’t have to', q: 'You ___ wear a suit. The party is casual.', th: 'คุณไม่จำเป็นต้องใส่สูท งานเลี้ยงแต่งตัวสบาย ๆ', choices: ['mustn’t', 'don’t have to', 'can’t', 'won’t'], answer: 1, why: 'ไม่ได้ห้าม แต่ไม่จำเป็น → **don’t have to**' },
          { tag: 'recommend', q: 'The committee recommended that the fee ___ reduced.', th: 'คณะกรรมการแนะนำให้ลดค่าธรรมเนียม', choices: ['is', 'was', 'being', 'be'], answer: 3, why: 'หลัง recommend that ใช้ V1 → **be**' },
          { tag: 'must be', q: 'She looks very pale. She ___ be ill.', th: 'เธอดูซีดมาก เธอคงป่วยแน่ ๆ', choices: ['must', 'needs', 'ought', 'shall'], answer: 0, why: 'คาดเดาอย่างมั่นใจ + be → **must**' },
          { tag: 'suggest', q: 'Nok suggested ___ a taxi.', th: 'นกเสนอให้นั่งแท็กซี่', choices: ['take', 'to take', 'taking', 'took'], answer: 2, why: 'suggest ไม่มี that ตามด้วย V-ing → **taking**' },
          { tag: 'insist', q: 'I insist that he ___ the money back today.', th: 'ฉันยืนยันให้เขาคืนเงินวันนี้', choices: ['pays', 'paid', 'pay', 'paying'], answer: 2, why: 'หลัง insist that ใช้ V1 → **pay**' }
        ]
      }
    ],
    traps: [
      { wrong: 'mustn’t กับ don’t have to แปลเหมือนกัน', right: '**mustn’t** ห้าม · **don’t have to** ไม่จำเป็น' },
      { wrong: 'suggest that he goes เพราะประธานเป็น he', right: 'หลัง suggest that ใช้ **V1** เสมอ suggest that he **go**' }
    ],
    quiz: [
      { q: '"___ I borrow your pen?" "Sure, here you are."', choices: ['May', 'Must', 'Have', 'Ought'], answer: 0, why: 'ขออนุญาตอย่างสุภาพ → **May**' },
      { q: 'It is necessary that every applicant ___ an ID card.', choices: ['brings', 'bring', 'brought', 'bringing'], answer: 1, why: 'หลัง It is necessary that ใช้ V1 → **bring**' },
      { q: 'Employees ___ show their badges at the gate. It is a rule.', choices: ['might', 'would', 'could', 'must'], answer: 3, why: 'เป็นกฎ → **must**' }
    ],
    summary: 'modal ตามด้วย V1 เสมอ mustn’t แปลว่าห้าม don’t have to แปลว่าไม่จำเป็น และหลัง suggest, insist, It is important that ใช้ V1'
  }),

  page(17, {
    title: 'Other · การเปรียบเทียบ',
    kicker: 'Grammar · Other เรื่องที่ 2',
    heroTitle: 'ขั้นกว่า ขั้นสุด และ as ... as',
    lead: 'มี than ใช้ขั้นกว่า มี the และ in หรือ of ใช้ขั้นสุด มี as คู่กันใช้รูปปกติ',
    goals: ['สร้างขั้นกว่าและขั้นสุดจากคำสั้น คำยาว และคำลงท้าย -y', 'ใช้ as ... as และรูปผิดปกติ', 'ใช้ much, far และ the more ..., the more ...'],
    story: [
      'คำสั้นพยางค์เดียวเติม **-er, -est** คำยาวใช้ **more, the most** คำที่ลงท้าย -y เช่น busy, happy เปลี่ยนเป็น **-ier, -iest** ไม่ใช้ more',
      'ดูคำในประโยคช่วยตัดสิน มี **than** ใช้ขั้นกว่า มี **the ... in/of** ใช้ขั้นสุด มี **as ... as** ใช้รูปปกติ'
    ],
    check: [
      { q: 'Today is ___ than yesterday. (busy)', a: '**busier** เพราะลงท้าย -y' },
      { q: 'She is as tall ___ her mother. ใช้อะไร', a: '**as**' },
      { q: 'This room is ___ bigger. ใช้ very หรือ much', a: '**much** เพราะขั้นกว่าใช้ much หรือ far' }
    ],
    quick: [
      'คำสั้น → **-er than · the -est**',
      'ลงท้าย -y → **-ier · -iest** เช่น busier, the happiest',
      'คำยาว → **more ... than · the most ...**',
      '**as + คำปกติ + as** เท่ากัน · **not as ... as** ไม่เท่า',
      '**good better best · bad worse worst · many more most · little less least**',
      'เน้นขั้นกว่า → **much, far, a lot** (ไม่ใช้ very) · **the + ขั้นกว่า, the + ขั้นกว่า** ยิ่ง ... ยิ่ง'
    ],
    recall: [
      { label: 'than', value: '**ขั้นกว่า**' },
      { label: 'the ... in / of', value: '**ขั้นสุด**' },
      { label: 'as ... as', value: '**รูปปกติ**' },
      { label: 'เน้นขั้นกว่า', value: '**much, far**' }
    ],
    blocks: [
      {
        type: 'table',
        title: 'เห็นแบบนี้ ตอบแบบนี้',
        columns: RULE,
        rows: [
          ['คำสั้นพยางค์เดียว', '**-er than** · **the -est**', 'Bangkok is **bigger than** Chiang Mai. กรุงเทพฯ ใหญ่กว่าเชียงใหม่ · Nok is **the tallest** girl in her class. นกเป็นเด็กผู้หญิงที่สูงที่สุดในห้อง'],
          ['คำที่ลงท้าย **พยัญชนะ + y**', '**-ier** · **the -iest**', 'Today is **busier than** yesterday. วันนี้ยุ่งกว่าเมื่อวาน · She is **the happiest** person in the office. เธอเป็นคนที่มีความสุขที่สุดในสำนักงาน'],
          ['คำยาวสองพยางค์ขึ้นไป (ที่ไม่ได้ลงท้าย -y)', '**more ... than** · **the most ...**', 'This plan is **more expensive than** the old one. แผนนี้แพงกว่าแผนเก่า · It was **the most important** meeting of the year. เป็นการประชุมที่สำคัญที่สุดของปี'],
          ['**as ... as** · **not as ... as**', 'คุณศัพท์**รูปปกติ**', 'Somchai is **as tall as** his father. สมชายสูงเท่าพ่อ · The new phone is **not as cheap as** the old one. โทรศัพท์เครื่องใหม่ไม่ถูกเท่าเครื่องเก่า'],
          ['คำรูปผิดปกติ', '**good → better → best · bad → worse → worst**', 'Her English is **better than** mine. ภาษาอังกฤษของเธอดีกว่าของฉัน · The traffic is **worse** today than yesterday. วันนี้รถติดหนักกว่าเมื่อวาน'],
          ['เน้นว่ามากกว่ามาก', '**much, far, a lot** + ขั้นกว่า (ไม่ใช้ very)', 'This room is **much bigger** than that one. ห้องนี้ใหญ่กว่าห้องนั้นมาก · The new system is **far faster** than the old one. ระบบใหม่เร็วกว่าระบบเก่ามาก'],
          ['ยิ่ง ... ยิ่ง ...', '**the + ขั้นกว่า, the + ขั้นกว่า**', '**The more** you practise, **the better** you get. ยิ่งฝึกมากก็ยิ่งเก่งขึ้น · **The earlier** we leave, **the sooner** we arrive. ยิ่งออกเร็วก็ยิ่งถึงเร็ว']
        ],
        explain: ['คำสั้นที่ลงท้าย สระเดียว + พยัญชนะเดียว ให้ซ้ำตัวสะกดก่อนเติม เช่น big → bigger, hot → hotter']
      },
      {
        type: 'table',
        title: 'ตัวอย่างทำให้ดู 5 ข้อ',
        columns: WORKED,
        rows: [
          ['ง่าย', 'My car is ___ than yours. (old)', '**older**', 'มี than และคำสั้น เติม -er'],
          ['ง่าย', 'This is the ___ hotel in town. (cheap)', '**cheapest**', 'มี the และ in town ใช้ขั้นสุด'],
          ['กลาง', 'Today is ___ than yesterday. (hot)', '**hotter**', 'ซ้ำตัวสะกด t ก่อนเติม -er'],
          ['ระดับสอบ', 'The new bridge is ___ longer than the old one. (very / much)', '**much**', 'ขั้นกว่าเน้นด้วย much ไม่ใช้ very'],
          ['ระดับสอบ', 'The harder you work, the ___ you will be. (successful)', '**more successful**', 'the + ขั้นกว่า และ successful เป็นคำยาว']
        ]
      },
      {
        type: 'drill',
        title: 'ลองทำ 5 ข้อ',
        intro: 'หา than, the หรือ as ในประโยคก่อน',
        items: [
          { tag: 'ขั้นกว่า', q: 'Nok is ___ than her sister.', th: 'นกสูงกว่าน้องสาว', choices: ['tall', 'taller', 'tallest', 'more tall'], answer: 1, why: 'มี than และคำสั้น → **taller**' },
          { tag: 'ขั้นสุด', q: 'This is ___ book I have ever read.', th: 'นี่เป็นหนังสือที่น่าสนใจที่สุดที่ฉันเคยอ่าน', choices: ['the more interesting', 'most interesting', 'the most interesting', 'more interesting'], answer: 2, why: 'ขั้นสุด คำยาว ต้องมี the → **the most interesting**' },
          { tag: 'as ... as', q: 'My bag is as heavy ___ yours.', th: 'กระเป๋าของฉันหนักเท่ากระเป๋าของคุณ', choices: ['than', 'so', 'like', 'as'], answer: 3, why: 'as คู่กับ **as**' },
          { tag: 'ผิดปกติ', q: 'His health is getting ___.', th: 'สุขภาพของเขาแย่ลงเรื่อย ๆ', choices: ['worse', 'bad', 'worst', 'badder'], answer: 0, why: 'ขั้นกว่าของ bad คือ **worse**' },
          { tag: 'the more', q: 'The more you read, the ___ your vocabulary becomes.', th: 'ยิ่งอ่านมาก คลังคำศัพท์ก็ยิ่งกว้างขึ้น', choices: ['large', 'largest', 'larger', 'more large'], answer: 2, why: 'the + ขั้นกว่า → **larger**' }
        ]
      }
    ],
    traps: [
      { wrong: 'very bigger, very better', right: 'ขั้นกว่าเน้นด้วย **much, far, a lot** เช่น much bigger' },
      { wrong: 'คำสองพยางค์ใช้ more ทุกคำ', right: 'คำที่ลงท้าย -y ใช้ **-ier** เช่น busier, happier ไม่ใช่ more busy' },
      { wrong: 'more cheaper ใส่ทั้ง more และ -er', right: 'เลือก**อย่างเดียว** cheaper หรือ more expensive' }
    ],
    quiz: [
      { q: 'This exam was ___ easier than the last one.', choices: ['very', 'much', 'more', 'most'], answer: 1, why: 'เน้นขั้นกว่า easier → **much**' },
      { q: 'Which is ___, the bus or the train?', choices: ['cheaper', 'cheap', 'the more cheap', 'more cheaper'], answer: 0, why: 'เปรียบเทียบสองอย่าง คำสั้น → **cheaper**' },
      { q: 'Ms Ploy is the ___ officer in our department.', choices: ['more experienced', 'most experienced', 'experienceder', 'experiencedest'], answer: 1, why: 'มี the และ in our department ใช้ขั้นสุด คำยาว → **most experienced**' }
    ],
    summary: 'มี than ใช้ขั้นกว่า มี the และ in หรือ of ใช้ขั้นสุด as ... as ใช้รูปปกติ คำลงท้าย -y ใช้ -ier และเน้นขั้นกว่าด้วย much หรือ far'
  })
];
