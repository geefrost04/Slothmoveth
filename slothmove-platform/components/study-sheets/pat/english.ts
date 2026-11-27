import type { SarabanLesson as NoteLesson } from '../sarabanLessonData';

// english for กทท.: forked 27 Nov 2569 from nesdc/english.ts so the กทท. copy can be expanded without changing สศช.
// Chapter 5 (port/logistics/planning vocabulary) uses standard dictionary meanings; the reading passage is fictional (ข้อมูลสมมติ).
export const LESSONS: NoteLesson[] = [
  {
    slug: "nesdc-english-1",
    chapterNo: 1,
    sectionType: "chapter",
    title: "Tenses · Subject-Verb Agreement · Passive Voice · Gerund/Infinitive",
    kicker: "บทที่ 1 · ไวยากรณ์แกนหลัก",
    heroTitle: "ดูคำบอกเวลา → เลือก tense · ดูประธานแท้ → เลือกกริยา",
    lead: "ข้อสอบไวยากรณ์ส่วนใหญ่วัดแค่ไม่กี่เรื่องนี้ · หา **คำบอกเวลา (time marker)** ให้เจอ แล้วหา **ประธานตัวจริง** ก่อนเลือกกริยา และดูว่ากริยาหน้าช่องว่างต้องการ **V-ing หรือ to V**",
    formula: { label: "สูตรจำ", value: "Time marker → Tense · ประธานแท้ → เอกพจน์/พหูพจน์ · ผู้ถูกกระทำ → be + V3", note: "ตัดวลีขยายระหว่างประธานกับกริยาทิ้งก่อนเสมอ" },
    recall: [
      { label: "since / for + ปัจจุบัน", value: "**Present Perfect** · has/have + V3 (The GDP **has grown** since 2023.)" },
      { label: "yesterday / last year / ago", value: "**Past Simple** · V2 (The report **was released** last week.)" },
      { label: "Passive", value: "**be + V3** · The budget **was approved** by the Cabinet." },
      { label: "หลัง preposition", value: "ใช้ **V-ing** เสมอ · interested **in joining** · look forward **to meeting**" }
    ],
    blocks: [
      {
        type: "diagram",
        title: "tense บนเส้นเวลา",
        diagram: {
          kind: "timeline",
          items: [
            { when: "อดีตก่อนอดีต", text: "**Past Perfect** (had + V3) เหตุการณ์ที่เกิดก่อนอีกเหตุการณ์ในอดีต · before / by the time + อดีต" },
            { when: "อดีต (จบแล้ว)", text: "**Past Simple** (V2) · yesterday, last month, ... ago, in 2020" },
            { when: "อดีต → ตอนนี้", text: "**Present Perfect** (has/have + V3) เริ่มในอดีตและยังเกี่ยวกับปัจจุบัน · since, for, so far, already, yet" },
            { when: "ตอนนี้", text: "**Present Continuous** (is/am/are + V-ing) กำลังเกิด · now, currently · **Present Simple** ใช้กับเรื่องประจำ" },
            { when: "ก่อนจุดในอนาคต", text: "**Future Perfect** (will have + V3) จะเสร็จก่อนเวลาที่ระบุ · by 2030, by next year" },
            { when: "อนาคต", text: "**Future** (will + V1 / be going to) · tomorrow, next ..." }
          ]
        },
        foot: "ใช้ตอบข้อเติม tense: วางคำบอกเวลาในโจทย์ลงบนเส้นนี้ก่อน แล้วอ่านชื่อ tense ที่อยู่ช่องเดียวกัน"
      },
      {
        type: "table",
        eyebrow: "Tenses",
        title: "คำบอกเวลา → tense ที่ต้องใช้",
        explain: [
          "ข้อ tense แทบทุกข้อมี**คำบอกเวลา**ซ่อนอยู่ในประโยค ถ้าหาเจอก็แทบไม่ต้องแปลทั้งประโยค เช่น เห็น yesterday ให้นึกถึง Past Simple ทันที เห็น since 2023 ให้นึกถึง Present Perfect ทันที วิธีนี้เร็วกว่าการแปลแล้วค่อยคิด",
          "จุดที่ข้อสอบชอบหลอกคือ**Present Perfect กับ Past Simple** ทั้งคู่พูดถึงอดีตเหมือนกัน แต่ Present Perfect ห้ามใช้กับเวลาอดีตที่ระบุชัด (yesterday, last week, in 2020) ส่วน Past Simple ใช้กับเวลาที่จบไปแล้ว ถ้าตัวเลือกมีทั้ง have risen และ rose ให้กลับไปดูคำบอกเวลาเป็นตัวตัดสิน",
          "อีกคู่ที่สับสนบ่อยคือ **by + เวลาในอนาคต** ซึ่งบอกว่า “จะเสร็จก่อนถึงเวลานั้น” จึงต้องใช้ will have + V3 ไม่ใช่ will + V1 ธรรมดา"
        ],
        columns: ["Tense", "โครงสร้าง", "คำบอกเวลา", "ตัวอย่าง"],
        rows: [
          ["Present Simple", "V1 / V-s", "every year, usually, always", "The office **publishes** the report **every quarter**."],
          ["Present Continuous", "is/am/are + V-ing", "now, at the moment, currently", "The team **is reviewing** the plan **now**."],
          ["Present Perfect", "has/have + V3", "since, for, already, yet, so far, recently", "Inflation **has fallen** **since** March."],
          ["Past Simple", "V2", "yesterday, last ..., ... ago, in 2020", "The Cabinet **approved** the budget **last month**."],
          ["Past Perfect", "had + V3", "before/by the time + อดีต", "The meeting **had started** before he arrived."],
          ["Future", "will + V1 / be going to", "tomorrow, next ..., by 2030", "The plan **will be implemented** **next year**."],
          ["Future Perfect", "will have + V3", "by + เวลาในอนาคต", "**By 2027**, we **will have completed** the project."]
        ],
        note: "**since + จุดเวลา** (since 2020) · **for + ช่วงเวลา** (for five years) · ทั้งคู่มักมากับ Present Perfect"
      },
      {
        type: "diagram",
        title: "หาประธานแท้ใน 4 ขั้น",
        diagram: {
          kind: "flow",
          steps: [
            { title: "หากริยาหลัก", sub: "ช่องว่างหรือคำที่ขีดเส้นใต้" },
            { title: "ตัดวลีขยายทิ้ง", sub: "of ... · with ... · as well as ... · along with ..." },
            { title: "เหลือคำนามตัวหลัก", sub: "list, minister, each, the number", tone: "main" },
            { title: "ผันกริยาตามคำนามนั้น", sub: "เอกพจน์ → is/has/V-s · พหูพจน์ → are/have/V1", tone: "warm" }
          ]
        },
        foot: "ตอบข้อ Subject-Verb Agreement ที่มีวลียาวคั่นกลาง เช่น The list of projects ___ ready."
      },
      {
        type: "cards",
        eyebrow: "Subject-Verb Agreement",
        title: "ประธานแท้คือใคร",
        explain: [
          "กริยาผันตาม**ประธานตัวหลัก** ไม่ใช่คำนามที่อยู่ใกล้กริยาที่สุด ข้อสอบจึงชอบเอาวลียาว ๆ มาคั่นกลาง เช่น The list **of projects** ... ให้คนอ่านเห็นคำว่า projects แล้วเผลอเลือก are ทั้งที่ประธานจริงคือ list ซึ่งเป็นเอกพจน์",
          "มีข้อยกเว้นที่ต้องจำเป็นรายคำ คือ **Either/Neither ... or/nor** ให้ดูประธานตัวหลัง ส่วน **The number of** เป็นเอกพจน์ แต่ **A number of** (หลายคน หลายอย่าง) เป็นพหูพจน์ สองคำนี้ต่างกันแค่ the กับ a แต่คำตอบกลับกันเลย"
        ],
        intro: "กริยาผันตาม **ประธานตัวหลัก** ไม่ใช่คำนามที่อยู่ใกล้ที่สุด",
        items: [
          { name: "ตัดวลีขยายทิ้ง", points: ["of ..., with ..., along with, as well as, together with"], example: "The **list** of projects **is** ready. · The **minister**, as well as his staff, **is** here." },
          { name: "Either/Neither ... or/nor", points: ["กริยาตาม **ประธานตัวหลัง**"], example: "Neither the director nor the **officers are** available." },
          { name: "Each / Every / -one / -body", points: ["เป็น **เอกพจน์** เสมอ"], example: "**Each** department **has** its own budget. · **Everyone is** invited." },
          { name: "The number of vs A number of", points: ["The number of + N พหูพจน์ → **เอกพจน์**", "A number of + N พหูพจน์ → **พหูพจน์**"], example: "**The number** of applicants **has** increased. · **A number** of staff **are** absent." },
          { name: "นามนับไม่ได้", points: ["information, equipment, advice, data (ภาษาทางการใช้ได้ทั้งสองแบบ), news → เอกพจน์"], example: "The **news is** good. · This **information is** confidential." }
        ]
      },
      {
        type: "diagram",
        title: "สูตรประโยค Passive",
        diagram: {
          kind: "formula",
          parts: [
            { text: "กรรมเดิม", label: "ยกขึ้นเป็นประธาน" },
            { text: "be", label: "ผันตาม tense เดิม" },
            { text: "V3", label: "กริยาช่องที่ 3" },
            { text: "(by + ผู้กระทำ)", label: "ใส่เมื่อจำเป็น" }
          ],
          result: "The plan **was approved** by the Cabinet."
        },
        foot: "ตอบข้อที่ประธานเป็นสิ่งของซึ่งทำกริยาเองไม่ได้ เช่น The report ___ yesterday. ต้องเป็น was + V3"
      },
      {
        type: "steps",
        eyebrow: "Passive Voice",
        title: "แปลง Active → Passive ใน 4 ขั้น",
        explain: [
          "ใช้ **passive** เมื่อประธานเป็นผู้ “ถูกกระทำ” เช่น แผน รายงาน งบประมาณ สิ่งเหล่านี้อนุมัติตัวเองไม่ได้ จึงต้องเป็น was approved ไม่ใช่ approved วิธีเช็กเร็วคือถามว่า “ประธานทำกริยานี้เองได้ไหม” ถ้าไม่ได้ให้มองหาตัวเลือก be + V3",
          "จุดที่ผิดบ่อยคือ be ต้องตรงกับ tense เดิม ส่วนกริยาหลักต้องเป็น **V3 เสมอ** ข้อสอบชอบใส่ตัวลวงอย่าง was wrote หรือ has been approve ซึ่งผิดทั้งคู่ เพราะ V3 ของ write คือ written และ approve ต้องเป็น approved"
        ],
        items: [
          { title: "1. ยกกรรมขึ้นเป็นประธาน", desc: "The Cabinet approved **the plan**. → **The plan** ..." },
          { title: "2. ใส่ be ให้ตรง tense เดิม", desc: "approved (past) → **was** · has approved → **has been** · will approve → **will be**" },
          { title: "3. กริยาหลักเป็น V3", desc: "The plan was **approved** ..." },
          { title: "4. ผู้กระทำใส่ by (ถ้าจำเป็น)", desc: "The plan was approved **by the Cabinet**." }
        ]
      },
      {
        type: "callout",
        tone: "tip",
        title: "ภาษาราชการชอบ Passive",
        body: "รายงานและหนังสือทางการนิยม passive เพื่อเน้นงาน ไม่เน้นคน: **The proposal has been submitted.** · **Applicants are required to** ... · **It is expected that** GDP will grow 3%."
      },
      {
        type: "diagram",
        title: "กริยาตัวหน้าบอกว่าตามด้วยอะไร",
        diagram: {
          kind: "matrix",
          cols: 3,
          cells: [
            { title: "+ V-ing", points: ["avoid, consider, suggest, recommend", "finish, postpone, delay, mind, enjoy", "หลัง preposition ทุกตัว (in, of, to ในวลี look forward to)"], tone: "main" },
            { title: "+ to V", points: ["plan, decide, agree, aim, expect", "hope, want, refuse, fail, need", "would like to"], tone: "soft" },
            { title: "ได้ทั้งสอง แต่ความหมายเปลี่ยน", points: ["stop + V-ing = เลิกทำ · stop + to V = หยุดเพื่อไปทำ", "remember/forget + V-ing = ทำไปแล้ว · + to V = ต้องทำ", "try + V-ing = ลองทำ · try + to V = พยายาม"], tone: "warm" }
          ]
        },
        foot: "ตอบข้อเติมคำหลังกริยา เช่น The committee suggested ___ the meeting. ดูว่า suggest อยู่ช่องซ้าย จึงเป็น postponing"
      },
      {
        type: "cards",
        eyebrow: "Gerund vs Infinitive",
        title: "V-ing หรือ to V",
        explain: [
          "**Gerund (V-ing)** คือกริยาที่ทำหน้าที่เป็นคำนาม ส่วน **infinitive (to V)** มักให้ความรู้สึกถึงสิ่งที่ตั้งใจจะทำในอนาคต จำแบบหยาบ ๆ ได้ว่า กริยากลุ่มวางแผนและตัดสินใจ (plan, decide, aim, expect) มักตามด้วย to V ส่วนกริยากลุ่มหลีกเลี่ยงหรือเสนอแนะ (avoid, suggest, recommend, postpone) ตามด้วย V-ing",
          "กฎที่ช่วยได้มากที่สุดคือ **หลัง preposition ต้องเป็น V-ing เสมอ** ข้อสอบชอบหลอกด้วย look forward to, be committed to, be used to เพราะมีคำว่า to แต่ to ตัวนี้เป็น preposition จึงต้องตามด้วย meeting ไม่ใช่ meet"
        ],
        items: [
          { name: "หลัง preposition", tag: "V-ing เสมอ", points: ["interested in, responsible for, capable of", "look forward to, be committed to, be used to"], example: "We look forward **to receiving** your reply. · She is responsible **for preparing** the budget." },
          { name: "กริยา + V-ing", points: ["avoid, consider, suggest, recommend, finish, postpone, delay, mind, enjoy"], example: "The committee **suggested postponing** the meeting." },
          { name: "กริยา + to V", points: ["plan, decide, agree, aim, expect, hope, want, refuse, fail"], example: "The port **plans to expand** its terminal." },
          { name: "ความหมายเปลี่ยน", points: ["stop / remember / forget / try"], example: "He **stopped smoking**. (เลิก) · He **stopped to answer** the phone. (หยุดเพื่อรับสาย)" }
        ]
      }
    ],
    traps: [
      { wrong: "The number of projects **have** increased.", right: "**The number of** = เอกพจน์ → The number of projects **has** increased." },
      { wrong: "We **have finished** the report yesterday.", right: "มี yesterday (อดีตชัดเจน) → **Past Simple**: We **finished** the report yesterday." },
      { wrong: "The report **was wrote** by the analyst.", right: "Passive ต้องเป็น **be + V3** → was **written**" },
      { wrong: "The director, along with his assistants, **are** in the meeting.", right: "along with ... เป็นวลีขยาย ประธานแท้ = director → **is**" },
      { wrong: "We look forward to **meet** you.", right: "to ใน look forward to เป็น preposition → look forward to **meeting** you" },
      { wrong: "The consultant suggested **to delay** the project.", right: "suggest + **V-ing** → suggested **delaying** the project" }
    ],
    quiz: [
      { q: "Thailand's exports ___ steadily since the beginning of the year.", choices: ["rose", "have risen", "are rising", "rise"], answer: 1, why: "since + จุดเวลา → Present Perfect: have risen" },
      { q: "Neither the manager nor the staff members ___ aware of the change.", choices: ["was", "is", "were", "has been"], answer: 2, why: "Neither ... nor กริยาตามประธานตัวหลัง (staff members = พหูพจน์) → were" },
      { q: "The new policy ___ by the committee next month.", choices: ["will consider", "will be considered", "considered", "is considering"], answer: 1, why: "นโยบายถูกพิจารณา (passive) + next month (อนาคต) → will be considered" },
      { q: "The board has decided ___ the tender process until March.", choices: ["postponing", "to postpone", "postpone", "postponed"], answer: 1, why: "decide + to V → to postpone" },
      { q: "Applicants are responsible for ___ all required documents.", choices: ["submit", "to submit", "submitting", "submitted"], answer: 2, why: "หลัง preposition (for) ใช้ V-ing → submitting" }
    ],
    summary: "**since/for → have+V3** · **ago/last/yesterday → V2** · **by + อนาคต → will have+V3** · ประธานแท้ (ตัด of/as well as) · **Neither...nor ตามตัวหลัง** · **The number of = เอกพจน์** · Passive = **be + V3** · **หลัง preposition → V-ing** · suggest/avoid/postpone + V-ing · plan/decide/aim + to V"
  },
  {
    slug: "nesdc-english-2",
    chapterNo: 2,
    sectionType: "chapter",
    title: "Conditionals · Relative Clauses · Comparison · Prepositions · Error Identification",
    kicker: "บทที่ 2 · ไวยากรณ์ประยุกต์ + หาที่ผิด",
    heroTitle: "If 4 แบบ · who/which/whose · -er/more · in-on-at · 5 จุดที่ข้อสอบชอบหลอก",
    lead: "บทนี้รวมเรื่องที่ออกบ่อยในข้อ **เติมคำ** และ **หาที่ผิด (error identification)** · จำตารางให้แม่น แล้วใช้เช็กลิสต์ 5 จุดตรวจทุกข้อ",
    formula: { label: "สูตรจำ If", value: "1: If + V1, will + V1 · 2: If + V2 (were), would + V1 · 3: If + had V3, would have + V3", note: "If 2 ใช้ were กับทุกประธาน (If I were ...)" },
    recall: [
      { label: "คน / สิ่งของ / เจ้าของ", value: "**who** (คน) · **which** (สิ่ง) · **whose** (ของใคร) · that ใช้แทน who/which ได้ใน defining clause" },
      { label: "in / on / at (เวลา)", value: "**in** 2026, in May · **on** Monday, on 9 November · **at** 9 a.m., at noon" },
      { label: "Unless", value: "= **If ... not** · Unless the budget is approved, the project **will** be delayed." },
      { label: "bad → worse → worst", value: "ขั้นกว่าและขั้นสุดของ **bad** ไม่ใช้ -er/-est · good → **better** → **best**" }
    ],
    blocks: [
      {
        type: "diagram",
        title: "If 4 แบบ: จริงแค่ไหน และเวลาไหน",
        diagram: {
          kind: "matrix",
          cols: 2,
          cells: [
            { title: "Zero · ความจริงทั่วไป", points: ["If + V1, V1", "If demand **rises**, prices **increase**."], tone: "soft" },
            { title: "Type 1 · เป็นไปได้ในอนาคต", points: ["If + V1, will + V1", "If the budget **is** approved, we **will start**."], tone: "main" },
            { title: "Type 2 · สมมติตรงข้ามปัจจุบัน", points: ["If + V2/were, would + V1", "If I **were** the director, I **would approve** it."], tone: "warm" },
            { title: "Type 3 · สมมติตรงข้ามอดีต", points: ["If + had V3, would have + V3", "If we **had submitted** earlier, it **would have been** approved."], tone: "warm" }
          ]
        },
        foot: "ตอบข้อเติม If โดยดูครึ่งที่โจทย์ให้มา: เห็น would have + V3 ก็รู้ทันทีว่าเป็นช่อง Type 3 อีกครึ่งต้องเป็น had + V3"
      },
      {
        type: "table",
        eyebrow: "Conditionals",
        title: "If-clause 4 แบบ",
        explain: [
          "If-clause แบ่งตาม “ความเป็นไปได้” ยิ่งเป็นเรื่องสมมติไกลความจริงมาก กริยายิ่งถอยไปเป็นอดีต Type 1 พูดถึงสิ่งที่อาจเกิดจริงจึงใช้ปัจจุบันกับ will ส่วน Type 2 และ 3 เป็นเรื่องสมมติจึงถอยกริยาไปหนึ่งขั้นและใช้ would",
          "ข้อสอบส่วนใหญ่ให้มาครึ่งประโยคแล้วให้เติมอีกครึ่ง ดังนั้นให้จับ**คู่กริยา**ให้ได้ เช่น ฝั่งผลเป็น would + V1 ฝั่ง If ต้องเป็น V2 ห้ามใส่ will ในประโยค If ของ Type 1 ด้วย (If it **rains** ไม่ใช่ If it will rain)",
          "ในหนังสือทางการมักเจอ **inversion** คือตัด If แล้วเอากริยาช่วยขึ้นหน้า เช่น Should you have any questions = If you have any questions และ Had we known = If we had known ถ้าเห็นประโยคขึ้นต้นด้วย Should หรือ Had แบบไม่มีเครื่องหมายคำถาม ให้แปลเป็น If"
        ],
        columns: ["แบบ", "ความหมาย", "โครงสร้าง", "ตัวอย่าง"],
        rows: [
          ["Zero", "ความจริงทั่วไป", "If + V1, V1", "If demand **rises**, prices **increase**."],
          ["Type 1", "เป็นไปได้ในอนาคต", "If + V1, will + V1", "If the budget **is** approved, we **will start** in January."],
          ["Type 2", "สมมติตรงข้ามปัจจุบัน", "If + V2/were, would + V1", "If I **were** the director, I **would approve** it."],
          ["Type 3", "สมมติตรงข้ามอดีต", "If + had V3, would have + V3", "If we **had submitted** it earlier, it **would have been** approved."]
        ],
        note: "Inversion แบบทางการ: **Had** we known = If we had known · **Should** you have any questions = If you have any questions (พบบ่อยในหนังสือราชการ)"
      },
      {
        type: "diagram",
        title: "เลือกคำเชื่อม relative และตัดให้สั้น",
        diagram: {
          kind: "groups",
          groups: [
            { title: "คน", chips: [{ text: "who (ประธาน)", tone: "main" }, { text: "whom (กรรม / หลัง preposition)" }] },
            { title: "สิ่งของ", chips: [{ text: "which", tone: "main" }, { text: "that (ไม่มี comma)" }] },
            { title: "เจ้าของ", chips: [{ text: "whose + คำนาม", tone: "main" }] },
            { title: "สถานที่ / เวลา", chips: [{ text: "where = in which" }, { text: "when = on/in which" }] },
            { title: "ตัดให้สั้น (reduced)", chips: [{ text: "ทำเอง → V-ing", tone: "warm" }, { text: "ถูกทำ → V3", tone: "warm" }] }
          ],
          legend: [
            { tone: "main", text: "ตัวที่ออกสอบบ่อยที่สุด" },
            { tone: "warm", text: "รูปย่อที่ไม่มี who/which ให้เห็น" },
            { tone: "soft", text: "ตัวเลือกเสริม" }
          ]
        },
        foot: "ตอบข้อเติม relative pronoun และข้อที่ช่องว่างอยู่หลังคำนามทันที เช่น The report ___ yesterday (submitted)"
      },
      {
        type: "cards",
        eyebrow: "Relative Clauses",
        title: "เลือก relative pronoun",
        explain: [
          "Relative clause คือประโยคย่อยที่ขยายคำนามข้างหน้า เลือกคำเชื่อมจากคำนามที่ถูกขยาย: คนใช้ **who** สิ่งของใช้ **which** ถ้าช่องว่างตามด้วยคำนามทันทีและแสดงความเป็นเจ้าของ (The agency ___ budget ...) ต้องเป็น **whose** เท่านั้น",
          "กฎที่ข้อสอบหาที่ผิดชอบใช้คือ **หลัง comma ห้ามใช้ that** เพราะ clause ที่มี comma เป็นแค่ข้อมูลเสริม (non-defining) ต้องใช้ which หรือ who ส่วน whom ใช้เมื่อเป็นกรรม โดยเฉพาะหลัง preposition เช่น to whom"
        ],
        items: [
          { name: "who / whom", tag: "คน", points: ["who = ประธาน", "whom = กรรม (หลัง preposition ใช้ whom)"], example: "The officer **who** prepared the memo ... · The person **to whom** I spoke ..." },
          { name: "which", tag: "สิ่งของ", points: ["หลัง comma ใช้ **which** ไม่ใช้ that"], example: "The plan, **which** was approved in 2022, covers five years." },
          { name: "whose", tag: "ความเป็นเจ้าของ", points: ["ตามด้วยคำนามเสมอ"], example: "The agency **whose** budget was cut ..." },
          { name: "where / when", tag: "สถานที่ / เวลา", points: ["where = in which · when = on/in which"], example: "The province **where** the project is located ... · The year **when** the crisis began ..." }
        ]
      },
      {
        type: "compare",
        eyebrow: "Reduced Relative Clauses",
        title: "ตัด who/which ออก: V-ing หรือ V3",
        explain: [
          "ภาษาเขียนทางการชอบย่อ relative clause โดยตัด who/which กับ be ออก เหลือแค่กริยารูป **V-ing** หรือ **V3** ต่อท้ายคำนาม ถ้าคำนามเป็น “ผู้ทำ” ใช้ V-ing ถ้าคำนามเป็น “ผู้ถูกทำ” ใช้ V3 เหมือนการเลือก active กับ passive",
          "ข้อสอบมักให้ตัวเลือก submitting กับ submitted มาคู่กัน ให้ถามว่าคำนามหน้าช่องว่างทำกริยานั้นเองได้ไหม รายงานส่งตัวเองไม่ได้ จึงเป็น The report **submitted** yesterday ส่วนเจ้าหน้าที่ทำงานเองได้ จึงเป็น The officers **working** on the plan"
        ],
        left: { title: "ทำเอง (active) → V-ing", points: ["The officers **who are working** on the plan → The officers **working** on the plan", "Ships **that carry** containers → Ships **carrying** containers"] },
        right: { title: "ถูกทำ (passive) → V3", points: ["The report **which was submitted** yesterday → The report **submitted** yesterday", "Goods **that are imported** by sea → Goods **imported** by sea"] },
        verdict: "ถามคำเดียว: คำนามข้างหน้า “ทำเอง” หรือ “ถูกทำ” แล้วเลือก V-ing / V3 ตามนั้น"
      },
      {
        type: "diagram",
        title: "ขั้นกว่าและขั้นสุด",
        diagram: {
          kind: "matrix",
          cols: 3,
          cells: [
            { title: "คำสั้น (1 พยางค์ / ลงท้าย -y)", points: ["high → higher → the highest", "busy → busier → the busiest", "large → larger → the largest"], tone: "soft" },
            { title: "คำยาว (2 พยางค์ขึ้นไป)", points: ["efficient → more efficient → the most efficient", "important → more important → the most important"], tone: "main" },
            { title: "ผันพิเศษ (จำเป็นคำ)", points: ["good → better → best", "bad → **worse** → **worst**", "much/many → more → most · little → less → least", "far → farther/further → farthest/furthest"], tone: "warm" }
          ]
        },
        foot: "ตอบข้อเลือกรูปคำเปรียบเทียบ และข้อหาที่ผิดแบบ more better หรือ worst than"
      },
      {
        type: "table",
        eyebrow: "Comparison",
        title: "โครงสร้างการเปรียบเทียบที่ออกบ่อย",
        explain: [
          "เปรียบเทียบ 2 สิ่งใช้**ขั้นกว่า**คู่กับ than เปรียบเทียบตั้งแต่ 3 สิ่งขึ้นไปใช้**ขั้นสุด**คู่กับ the เสมอ คำสั้นเติม -er/-est คำยาวใช้ more/most นำหน้า ห้ามใช้ทั้งสองอย่างพร้อมกัน เช่น more higher หรือ more better ผิดทันที",
          "คำผันพิเศษคือจุดที่ข้อสอบหลอกมากที่สุด โดยเฉพาะ **bad → worse → worst** คนมักสลับ worse กับ worst หลักจำคือ worse คู่กับ than (worse than last year) ส่วน worst คู่กับ the (the worst year)",
          "อีกโครงสร้างที่พบในรายงานคือ **the + ขั้นกว่า ..., the + ขั้นกว่า ...** แปลว่า “ยิ่ง...ยิ่ง...” และ **as + adj + as** สำหรับเท่ากัน ถ้าเห็น as ตัวแรก ตัวหลังต้องเป็น as ไม่ใช่ than"
        ],
        columns: ["โครงสร้าง", "ใช้เมื่อ", "ตัวอย่าง"],
        rows: [
          ["ขั้นกว่า + than", "เทียบ 2 สิ่ง", "Exports were **higher than** expected. · This year was **worse than** last year."],
          ["the + ขั้นสุด", "เทียบ 3 สิ่งขึ้นไป", "It is **the busiest** port in the region. · 2020 was **the worst** year for tourism."],
          ["as + adj/adv + as", "เท่ากัน", "Costs are **as high as** last year. · not **as efficient as** ..."],
          ["the + ขั้นกว่า, the + ขั้นกว่า", "ยิ่ง...ยิ่ง...", "**The deeper** the channel, **the larger** the ships it can serve."],
          ["much / far + ขั้นกว่า", "เน้นว่ามากกว่ามาก", "The new terminal is **much larger** than the old one."]
        ],
        note: "ห้ามซ้อน: **more better · more higher · most biggest** ผิด · เน้นขั้นกว่าใช้ **much/far** ไม่ใช้ very (very larger ผิด)"
      },
      {
        type: "table",
        eyebrow: "Prepositions & Collocations",
        title: "คู่คำ preposition ที่ออกบ่อย",
        explain: [
          "คู่คำ preposition ไม่มีกฎให้คิด ต้องจำเป็นคู่ วิธีที่ได้ผลคือจำเป็นวลีสั้นพร้อมตัวอย่าง เช่น responsible for the budget, comply with the regulation เวลาเจอข้อสอบจะได้ “ฟังแล้วเข้าหู” ทันที",
          "คู่ที่ข้อสอบชอบใช้หลอกคือ **increase in กับ increase by** in บอกว่าเพิ่มในด้านใด (an increase in exports) ส่วน by บอกว่าเพิ่มเท่าไร (rose by 2%) ถ้าหลังช่องว่างเป็นตัวเลขให้เลือก by ถ้าเป็นสิ่งที่เพิ่มให้เลือก in"
        ],
        columns: ["คำ", "preposition", "ตัวอย่าง"],
        rows: [
          ["responsible", "for", "She is responsible **for** the budget plan."],
          ["comply", "with", "All units must comply **with** the regulation."],
          ["depend / rely", "on", "Growth depends **on** exports."],
          ["increase / decrease", "in (ด้านใด) / by (เท่าไร)", "an increase **in** tourism · rose **by** 2%"],
          ["interested", "in", "He is interested **in** public policy."],
          ["in charge", "of", "Who is in charge **of** this project?"],
          ["according", "to", "According **to** the report, ..."],
          ["consist", "of", "The committee consists **of** nine members."]
        ]
      },
      {
        type: "diagram",
        title: "ลำดับตรวจข้อหาที่ผิด",
        diagram: {
          kind: "flow",
          steps: [
            { title: "ประธาน-กริยา", sub: "เอกพจน์/พหูพจน์ตรงกันไหม", tone: "main" },
            { title: "Tense", sub: "คำบอกเวลาขัดกับกริยาไหม" },
            { title: "รูปคำ", sub: "ตำแหน่งนั้นต้องการ n. / adj. / adv." },
            { title: "Preposition", sub: "คู่คำถูกไหม · มีเกินไหม" },
            { title: "Parallel / pronoun / เปรียบเทียบ", sub: "รูปขนาน · its/their · more better", tone: "warm" }
          ]
        },
        foot: "ใช้ตรวจทุกข้อ error identification ตามลำดับนี้ จุดแรกเจอผิดบ่อยสุด ถ้าตรวจครบ 5 จุดแล้วยังไม่เจอ ให้กลับมาดูความหมายของคำ"
      },
      {
        type: "steps",
        eyebrow: "Error Identification",
        title: "เช็กลิสต์ 5 จุด เวลาหาที่ผิด",
        explain: [
          "ข้อหาที่ผิดจะขีดเส้นใต้ 4 จุดและมีผิดเพียงจุดเดียว แทนที่จะอ่านแล้วรู้สึกว่า “แปลก” ให้ตรวจเป็นลำดับตามเช็กลิสต์นี้ เพราะผู้ออกข้อสอบมักวางจุดผิดไว้ใน 5 หมวดนี้เกือบทั้งหมด",
          "เทคนิคคือดูแต่ละส่วนที่ขีดเส้นใต้แล้วถามว่าอยู่หมวดไหน ถ้าส่วนนั้นเป็นกริยา ให้ตรวจประธานและ tense ถ้าเป็นคำนามหรือคำคุณศัพท์ ให้ตรวจรูปคำ ถ้าเป็นคำสั้น ๆ อย่าง in, for ให้ตรวจ collocation วิธีนี้ช่วยไม่ให้หลงอ่านทั้งประโยคหลายรอบ"
        ],
        items: [
          { title: "1. Subject-Verb Agreement", desc: "ประธานเอกพจน์/พหูพจน์ตรงกับกริยาไหม" },
          { title: "2. Tense", desc: "มีคำบอกเวลาขัดกับ tense หรือไม่ (yesterday + have done = ผิด)" },
          { title: "3. รูปคำ (word form)", desc: "ตำแหน่งนั้นต้องการ noun / adj / adv · เช่น economy (n) · economic (adj) · economically (adv)" },
          { title: "4. Preposition / Collocation", desc: "responsible **for** · comply **with** · discuss (ไม่มี about)" },
          { title: "5. Parallel structure / pronoun", desc: "to plan, to monitor, and **to evaluate** · each ... **its** (ไม่ใช่ their ในภาษาทางการเคร่ง) · ขั้นกว่าห้ามซ้อน (more better)" }
        ]
      },
      {
        type: "callout",
        tone: "warn",
        title: "กริยาที่ไม่ต้องมี preposition",
        body: "**discuss** the issue (ไม่ใช่ discuss about) · **attend** the meeting (ไม่ใช่ attend to the meeting ในความหมายเข้าร่วม) · **contact** the agency (ไม่ใช่ contact to) · **enter** the room · **reach** an agreement"
      }
    ],
    traps: [
      { wrong: "If I **was** you, I would accept the offer.", right: "If แบบ 2 ทางการใช้ **were**: If I **were** you ..." },
      { wrong: "If it **will rain** tomorrow, the event will be cancelled.", right: "ใน if-clause แบบ 1 ใช้ **Present Simple**: If it **rains** tomorrow ..." },
      { wrong: "We will **discuss about** the budget.", right: "discuss เป็นกริยาที่ตามด้วยกรรมทันที → **discuss the budget**" },
      { wrong: "The plan, **that** was approved last year, ...", right: "หลัง comma (non-defining) ต้องใช้ **which**" },
      { wrong: "Congestion this year is **worst than** last year.", right: "เทียบ 2 สิ่ง + than → ขั้นกว่า **worse than** · worst ใช้กับ the" },
      { wrong: "The new system is **more better** than the old one.", right: "better เป็นขั้นกว่าอยู่แล้ว → **better than** (เน้นใช้ much better)" },
      { wrong: "The report **submitting** yesterday contains errors.", right: "รายงานถูกส่ง (passive) → The report **submitted** yesterday" }
    ],
    quiz: [
      { q: "If the government ___ taxes, consumer spending would fall.", choices: ["raises", "raised", "will raise", "had raised"], answer: 1, why: "ผลเป็น would + V1 → If แบบ 2 → If + V2 = raised" },
      { q: "The officer ___ report was praised will be promoted.", choices: ["who", "whom", "whose", "which"], answer: 2, why: "ตามด้วยคำนาม report แสดงความเป็นเจ้าของ → whose" },
      { q: "All agencies must comply ___ the new regulation.", choices: ["to", "with", "for", "at"], answer: 1, why: "collocation: comply with" },
      { q: "Last year was the ___ year for exports in a decade.", choices: ["bad", "worse", "worst", "most bad"], answer: 2, why: "the + ขั้นสุด · bad → worse → worst → the worst" },
      { q: "Containers ___ at the terminal must be cleared by customs within the time limit.", choices: ["unloading", "unloaded", "unload", "to unloading"], answer: 1, why: "ตู้สินค้าถูกขนลง (passive) → reduced relative clause ใช้ V3: unloaded" }
    ],
    summary: "**If 1: V1/will · If 2: V2(were)/would · If 3: had V3/would have V3** · Unless = if not · **who คน · which สิ่ง · whose + N** · หลัง comma ห้าม that · ย่อ clause: **ทำเอง V-ing / ถูกทำ V3** · **-er/more + than · the -est/most** · **bad → worse → worst** · ห้าม more better · **in ปี/เดือน · on วัน/วันที่ · at เวลา** · discuss/attend ไม่มี preposition"
  },
  {
    slug: "nesdc-english-3",
    chapterNo: 3,
    sectionType: "chapter",
    title: "Vocabulary: เศรษฐกิจ นโยบาย และงานสำนักงาน",
    kicker: "บทที่ 3 · คำศัพท์สายนโยบายและแผน",
    heroTitle: "GDP · inflation · budget · stakeholder · implement · memorandum",
    lead: "งานวิเคราะห์นโยบายและแผนใช้ศัพท์ 3 กลุ่ม: **เศรษฐกิจ** · **นโยบาย/แผน/โครงการ** · **งานสำนักงาน** · ข้อสอบมักถามความหมาย คำเหมือน (synonym) และคำตรงข้าม",
    formula: { label: "สูตรจำวงจรนโยบาย", value: "formulate → approve → implement → monitor → evaluate", note: "กำหนด → อนุมัติ → นำไปปฏิบัติ → ติดตาม → ประเมินผล" },
    recall: [
      { label: "GDP", value: "**Gross Domestic Product** · ผลิตภัณฑ์มวลรวมในประเทศ" },
      { label: "inflation / deflation", value: "**เงินเฟ้อ** (ราคาทั่วไปสูงขึ้น) / **เงินฝืด** (ราคาทั่วไปลดลง)" },
      { label: "stakeholder", value: "**ผู้มีส่วนได้ส่วนเสีย**" }
    ],
    blocks: [
      {
        type: "diagram",
        title: "คู่คำตรงข้ามที่ออกบ่อย",
        diagram: {
          kind: "groups",
          groups: [
            { title: "ราคา", chips: [{ text: "inflation เฟ้อ", tone: "main" }, { text: "deflation ฝืด" }] },
            { title: "งบประมาณ", chips: [{ text: "deficit ขาดดุล", tone: "warm" }, { text: "surplus เกินดุล" }] },
            { title: "เงินเข้า-ออก", chips: [{ text: "revenue รายได้" }, { text: "expenditure รายจ่าย" }] },
            { title: "การค้า", chips: [{ text: "export ส่งออก" }, { text: "import นำเข้า" }] },
            { title: "นโยบาย", chips: [{ text: "fiscal การคลัง", tone: "main" }, { text: "monetary การเงิน", tone: "main" }] }
          ],
          legend: [
            { tone: "main", text: "คู่ที่สลับกันบ่อยในตัวเลือก" },
            { tone: "warm", text: "คำที่ความหมายกลับขั้วกับที่คนเดา" },
            { tone: "soft", text: "คู่พื้นฐาน" }
          ]
        },
        foot: "ตอบข้อ antonym และข้อที่ตัวเลือกเอาคู่ตรงข้ามมาวางสลับกัน เช่น deficit = ขาดดุล ไม่ใช่เกินดุล"
      },
      {
        type: "table",
        eyebrow: "Economy",
        title: "ศัพท์เศรษฐกิจ",
        explain: [
          "ศัพท์เศรษฐกิจในข้อสอบมาจากภาษารายงานภาวะเศรษฐกิจ จึงควรจำเป็นคู่ตรงข้าม เช่น **inflation/deflation** **deficit/surplus** **revenue/expenditure** เพราะข้อสอบชอบถามคำตรงข้าม หรือเอาคู่ของมันมาเป็นตัวลวง",
          "คู่ที่ต้องแยกให้ขาดคือ **fiscal policy** (นโยบายการคลัง เกี่ยวกับภาษีและรายจ่ายรัฐ ดูแลโดยรัฐบาล) กับ **monetary policy** (นโยบายการเงิน เกี่ยวกับดอกเบี้ยและปริมาณเงิน ดูแลโดยธนาคารกลาง) ถ้าโจทย์พูดถึง tax cut หรือ government spending ให้ตอบ fiscal ถ้าพูดถึง interest rate ให้ตอบ monetary"
        ],
        columns: ["คำ", "ความหมาย", "ตัวอย่าง"],
        rows: [
          ["GDP (Gross Domestic Product)", "ผลิตภัณฑ์มวลรวมในประเทศ", "Thailand's **GDP** grew by 2.5%."],
          ["inflation / deflation", "เงินเฟ้อ / เงินฝืด", "High **inflation** reduces purchasing power."],
          ["recession", "ภาวะเศรษฐกิจถดถอย", "The economy fell into **recession**."],
          ["fiscal / monetary policy", "นโยบายการคลัง / นโยบายการเงิน", "Tax cuts are a **fiscal** measure."],
          ["revenue / expenditure", "รายได้ / รายจ่าย", "Government **revenue** fell short of target."],
          ["deficit / surplus", "การขาดดุล / การเกินดุล", "a budget **deficit** of 3% of GDP"],
          ["unemployment rate", "อัตราการว่างงาน", "The **unemployment rate** remained low."],
          ["household debt", "หนี้ครัวเรือน", "**Household debt** is a key risk."],
          ["export / import", "ส่งออก / นำเข้า", "**Exports** recovered in Q3."],
          ["growth / forecast", "การเติบโต / การคาดการณ์", "The growth **forecast** was revised down."]
        ]
      },
      {
        type: "diagram",
        title: "วงจรนโยบายเป็นภาษาอังกฤษ",
        diagram: {
          kind: "flow",
          steps: [
            { title: "formulate", sub: "กำหนด/ร่างนโยบาย" },
            { title: "approve", sub: "อนุมัติ" },
            { title: "implement", sub: "นำไปปฏิบัติ (carry out)", tone: "main" },
            { title: "monitor", sub: "ติดตามระหว่างทำ (track)" },
            { title: "evaluate", sub: "ประเมินผลหลังทำ (assess)", tone: "warm" }
          ]
        },
        foot: "ตอบข้อ synonym ของ implement/monitor/evaluate และข้อเรียงลำดับขั้นตอน: monitor อยู่ระหว่างทำ ส่วน evaluate อยู่ท้ายสุด"
      },
      {
        type: "table",
        eyebrow: "Policy & Planning",
        title: "ศัพท์นโยบาย แผน และโครงการ",
        explain: [
          "ศัพท์กลุ่มนี้เรียงตามวงจรนโยบายได้ ถ้าจำเป็นลำดับ formulate → approve → **implement** → **monitor** → **evaluate** จะตอบข้อคำเหมือนได้ง่าย เพราะแต่ละขั้นมีคำเหมือนประจำ เช่น implement = carry out, monitor = track, evaluate = assess",
          "ข้อสอบชอบให้แยก **monitor กับ evaluate** monitor คือการติดตามความคืบหน้าระหว่างดำเนินงาน ส่วน evaluate คือการประเมินว่าได้ผลตามวัตถุประสงค์หรือไม่ ซึ่งมักทำหลังจบช่วงงาน อีกกลุ่มคือ objective (วัตถุประสงค์กว้าง) target (เป้าหมายเป็นตัวเลข) และ indicator (ตัวชี้วัดที่ใช้วัดว่าถึงเป้าหรือยัง)"
        ],
        columns: ["คำ", "ความหมาย", "คำเหมือน"],
        rows: [
          ["implement", "นำไปปฏิบัติ", "carry out, execute"],
          ["monitor", "ติดตาม", "track, oversee"],
          ["evaluate / assess", "ประเมิน", "appraise, review"],
          ["stakeholder", "ผู้มีส่วนได้ส่วนเสีย", "interested party"],
          ["objective / target / indicator", "วัตถุประสงค์ / เป้าหมาย / ตัวชี้วัด", "goal / KPI"],
          ["allocate (budget)", "จัดสรร (งบประมาณ)", "assign, distribute"],
          ["sustainable", "ยั่งยืน", "long-lasting"],
          ["inequality", "ความเหลื่อมล้ำ", "disparity"],
          ["strategy / master plan", "ยุทธศาสตร์ / แผนแม่บท", "-"],
          ["public hearing", "การรับฟังความคิดเห็นสาธารณะ", "public consultation"]
        ]
      },
      {
        type: "cards",
        eyebrow: "Office",
        title: "ศัพท์งานสำนักงาน",
        explain: [
          "ศัพท์สำนักงานมักออกในรูปบทสนทนาหรือข้อความอีเมลสั้น ๆ คำที่หลอกบ่อยที่สุดคือ **minutes** ซึ่งในบริบทการประชุมแปลว่ารายงานการประชุม ไม่ใช่นาที และ **agenda** คือวาระที่กำหนดไว้ก่อนประชุม ส่วน minutes คือบันทึกหลังประชุม",
          "คำว่า **postpone** (เลื่อนออกไป) มักถูกนำไปสลับกับ cancel (ยกเลิก) ในตัวเลือก ให้ดูบริบทว่ายังมีวันใหม่หรือไม่ ถ้ามี “to Friday” ตามมาแปลว่าเลื่อน"
        ],
        items: [
          { name: "memorandum (memo)", sub: "บันทึกข้อความ (หนังสือภายใน)", example: "Please read the **memo** from the director." },
          { name: "agenda / minutes", sub: "ระเบียบวาระ / รายงานการประชุม", example: "Item 3 on the **agenda** · The **minutes** were approved." },
          { name: "deadline / postpone", sub: "กำหนดส่ง / เลื่อนออกไป", example: "The meeting was **postponed** to Friday." },
          { name: "attachment / enclosure", sub: "สิ่งที่แนบมา", example: "Please see the **attachment**." },
          { name: "submit / approve", sub: "ยื่น ส่ง / อนุมัติ", example: "**Submit** the form by 20 November." },
          { name: "coordinate / liaise", sub: "ประสานงาน", example: "She **coordinates** with other agencies." }
        ]
      },
      {
        type: "diagram",
        title: "คู่คำหน้าตาคล้ายที่ต้องแยก",
        diagram: {
          kind: "matrix",
          cols: 3,
          cells: [
            { title: "economic vs economical", points: ["economic = เกี่ยวกับเศรษฐกิจ", "economical = ประหยัด คุ้มค่า"], tone: "main" },
            { title: "effective vs efficient", points: ["effective = ได้ผลตามเป้า", "efficient = ใช้ทรัพยากรคุ้ม ไม่สิ้นเปลือง"], tone: "soft" },
            { title: "affect vs effect", points: ["affect (v.) = ส่งผลต่อ", "effect (n.) = ผล · have an effect on"], tone: "warm" }
          ]
        },
        foot: "ตอบข้อเลือกคำที่หน้าตาคล้ายกัน ดูหน้าที่ในประโยคก่อน (คำนาม/กริยา) แล้วค่อยดูความหมาย"
      },
      {
        type: "compare",
        eyebrow: "Word form",
        title: "economic vs economical (คู่ที่ออกบ่อย)",
        explain: [
          "คำที่หน้าตาคล้ายกันมักต่างกันแค่คำลงท้าย แต่ความหมายไม่เหมือนกัน **economic** ใช้ขยายสิ่งที่เกี่ยวกับเศรษฐกิจ (economic growth) ส่วน **economical** หมายถึงประหยัด คุ้มค่า (an economical car)",
          "คู่ effective กับ efficient ก็ออกบ่อยในบริบทงานแผน โครงการที่ effective คือบรรลุเป้า ส่วนโครงการที่ efficient คือใช้เงินและเวลาน้อยเมื่อเทียบกับผลที่ได้ โครงการหนึ่งอาจ effective แต่ไม่ efficient ก็ได้"
        ],
        left: { title: "economic", points: ["เกี่ยวกับเศรษฐกิจ", "**economic** growth · **economic** policy"] },
        right: { title: "economical", points: ["ประหยัด คุ้มค่า", "an **economical** car · **economical** use of resources"] },
        verdict: "คู่อื่น: **effective** (ได้ผล) vs **efficient** (ใช้ทรัพยากรคุ้ม) · **affect** (v. ส่งผลต่อ) vs **effect** (n. ผล)"
      }
    ],
    traps: [
      { wrong: "fiscal policy = นโยบายการเงิน (ดอกเบี้ย)", right: "**fiscal = การคลัง** (ภาษี รายจ่ายรัฐ) · **monetary = การเงิน** (ดอกเบี้ย ปริมาณเงิน)" },
      { wrong: "deficit = เกินดุล", right: "**deficit = ขาดดุล** · **surplus = เกินดุล**" },
      { wrong: "minutes ในบริบทประชุม = นาที", right: "**minutes of the meeting = รายงานการประชุม**" },
      { wrong: "The new law will **effect** small businesses.", right: "กริยา “ส่งผลต่อ” = **affect** · effect เป็นคำนาม (have an effect on)" },
      { wrong: "monitor กับ evaluate ใช้แทนกันได้เสมอ", right: "**monitor** = ติดตามระหว่างทำ · **evaluate** = ประเมินผลว่าบรรลุเป้าหรือไม่" }
    ],
    quiz: [
      { q: "The word “implement” in “The agency will implement the plan next year.” is closest in meaning to ___.", choices: ["cancel", "carry out", "review", "postpone"], answer: 1, why: "implement = นำไปปฏิบัติ = carry out" },
      { q: "A period of general decline in economic activity, usually with falling GDP, is called a ___.", choices: ["surplus", "recession", "revenue", "forecast"], answer: 1, why: "recession = ภาวะเศรษฐกิจถดถอย" },
      { q: "The written record of what was discussed and decided at a meeting is the ___.", choices: ["agenda", "minutes", "memorandum", "attachment"], answer: 1, why: "minutes = รายงานการประชุม · agenda = วาระ (ก่อนประชุม)" },
      { q: "Lowering interest rates is an example of ___ policy.", choices: ["fiscal", "monetary", "trade", "labour"], answer: 1, why: "ดอกเบี้ยและปริมาณเงิน = monetary policy (นโยบายการเงิน)" },
      { q: "The opposite of “surplus” in a budget is ___.", choices: ["revenue", "deficit", "growth", "forecast"], answer: 1, why: "surplus = เกินดุล ตรงข้ามกับ deficit = ขาดดุล" }
    ],
    summary: "**GDP** ผลิตภัณฑ์มวลรวม · **inflation** เฟ้อ / **deflation** ฝืด / **recession** ถดถอย · **fiscal คลัง / monetary การเงิน** · **deficit ขาด / surplus เกิน** · formulate → **implement** → **monitor** → **evaluate** · **memo** บันทึกข้อความ · **agenda** วาระ / **minutes** รายงานการประชุม · economic/economical · affect (v.)/effect (n.)"
  },
  {
    slug: "nesdc-english-4",
    chapterNo: 4,
    sectionType: "chapter",
    title: "Conversation และ Reading Comprehension",
    kicker: "บทที่ 4 · บทสนทนา + อ่านจับใจความ",
    heroTitle: "ตอบให้ตรงหน้าที่ของประโยค · อ่านคำถามก่อนอ่านบทความ",
    lead: "ข้อบทสนทนาวัดว่าเลือก **คำตอบที่เหมาะกับสถานการณ์** ได้ไหม · ข้ออ่านวัด **main idea · detail · vocabulary in context · inference** จากข้อความสั้น ๆ เช่นรายงานเศรษฐกิจ",
    formula: { label: "สูตรอ่าน", value: "อ่านคำถาม → สแกนหา keyword → อ่านรอบ ๆ keyword → ตัดตัวเลือกที่เกิน/ขัดบทความ", note: "main idea มักอยู่ประโยคแรกหรือประโยคสุดท้าย" },
    recall: [
      { label: "ขอบคุณ → ตอบ", value: "**You're welcome. / My pleasure. / Not at all.**" },
      { label: "ขอโทษ → ตอบ", value: "**That's all right. / Never mind. / No problem.**" },
      { label: "ขออนุญาต “Do you mind if ...?”", value: "ยอมให้ = **No, not at all. / Go ahead.** (ระวัง: Yes = รังเกียจ)" },
      { label: "otherwise / unless", value: "**otherwise** = มิฉะนั้น · **unless** = ถ้าไม่ (= if ... not)" }
    ],
    blocks: [
      {
        type: "table",
        eyebrow: "Situational Dialogue",
        title: "ประโยคชวนคุย → คำตอบที่เหมาะ",
        explain: [
          "ข้อบทสนทนาไม่ได้วัดไวยากรณ์ แต่วัดว่าเข้าใจ**หน้าที่ของประโยค**ไหม เช่น ประโยคนี้เป็นการขอบคุณ ขอโทษ ขอความช่วยเหลือ หรือเสนอความช่วยเหลือ เมื่อรู้หน้าที่แล้วจะรู้ว่าคำตอบชุดไหนเข้ากัน",
          "ตัวลวงมักเป็นคำตอบที่ถูกไวยากรณ์แต่ผิดสถานการณ์ เช่น ตอบคำขอบคุณด้วย Never mind (ซึ่งใช้ตอบคำขอโทษ) หรือตอบคนที่ขอความช่วยเหลือด้วย Congratulations ในบริบทสำนักงาน ให้เลือกคำตอบที่**สุภาพและช่วยให้งานเดินต่อ** เช่น May I take a message?"
        ],
        columns: ["สถานการณ์", "ประโยค", "ตอบที่เหมาะ"],
        rows: [
          ["ทักทายครั้งแรก", "How do you do?", "**How do you do?**"],
          ["ถามสารทุกข์", "How are you?", "I'm fine, thank you. And you?"],
          ["รับโทรศัพท์ หาคนที่ไม่อยู่", "May I speak to Mr. Somchai?", "I'm sorry, he's not in. **May I take a message?**"],
          ["รอสาย", "(ผู้รับสายพูดเอง)", "**Hold on, please. / Could you hold the line?**"],
          ["ขอความช่วยเหลือ", "Could you help me with this report?", "**Sure. / Certainly.**"],
          ["เสนอความช่วยเหลือ", "Would you like me to send the file?", "**Yes, please. / That would be great.**"],
          ["แสดงความยินดี", "I've been promoted.", "**Congratulations!**"],
          ["ปฏิเสธอย่างสุภาพ", "Can you join the meeting at 3?", "**I'm afraid I can't.** I have another appointment."]
        ]
      },
      {
        type: "diagram",
        title: "ลำดับทำข้ออ่าน",
        diagram: {
          kind: "flow",
          steps: [
            { title: "อ่านคำถามก่อน", sub: "รู้ว่าต้องหาอะไร" },
            { title: "ระบุชนิดคำถาม", sub: "main idea / detail / vocab / inference" },
            { title: "สแกนหา keyword", sub: "ชื่อ ตัวเลข ปี คำที่ซ้ำกับคำถาม", tone: "main" },
            { title: "อ่านรอบ keyword", sub: "1-2 ประโยคก่อนและหลัง" },
            { title: "ตัดตัวเลือก", sub: "เกินบทความ · ขัดบทความ · แคบเกิน", tone: "warm" }
          ]
        },
        foot: "ใช้กับทุกข้ออ่านจับใจความ ช่วยประหยัดเวลาเพราะไม่ต้องอ่านทั้งบทความละเอียดก่อนรู้ว่าโจทย์ถามอะไร"
      },
      {
        type: "diagram",
        title: "คำถามอ่าน 4 แบบ หาคำตอบที่ไหน",
        diagram: {
          kind: "matrix",
          cols: 2,
          cells: [
            { title: "Main idea", points: ["ดูประโยคแรกและประโยคสุดท้าย", "เลือกข้อที่ครอบคลุมทั้งเรื่อง"], tone: "main" },
            { title: "Detail", points: ["สแกนหา keyword ตัวเลข ปี", "ระวังทิศทาง rise/fall"], tone: "soft" },
            { title: "Vocabulary in context", points: ["อ่านประโยคที่มีคำนั้น", "แทนตัวเลือกลงไปแล้วความหมายต้องไม่เปลี่ยน"], tone: "soft" },
            { title: "Inference", points: ["ต้องมีหลักฐานในบทความรองรับ", "ห้ามใช้ความรู้หรือความเห็นส่วนตัว"], tone: "warm" }
          ]
        },
        foot: "ตอบคำถามว่าจะหาคำตอบตรงไหนของบทความ และตัวเลือกแบบใดเป็นตัวลวงของคำถามแต่ละชนิด"
      },
      {
        type: "cards",
        eyebrow: "Reading",
        title: "คำถามอ่าน 4 แบบ",
        explain: [
          "ข้ออ่านแทบทุกข้อจัดเข้า 4 แบบนี้ได้ ถ้ารู้ว่าโจทย์เป็นแบบไหนจะรู้ว่าต้องอ่านตรงไหน **main idea** ต้องมองภาพรวม ส่วน **detail** ให้สแกนหาคำสำคัญแล้วอ่านเฉพาะรอบ ๆ ไม่ต้องอ่านทั้งเรื่องซ้ำ",
          "กับดักใหญ่ของข้อ main idea คือตัวเลือกที่เป็นรายละเอียดจริงในบทความแต่**แคบเกินไป** ส่วนข้อ inference ตัวลวงคือข้อที่ฟังมีเหตุผลแต่บทความไม่ได้ให้หลักฐาน คำตอบที่ถูกต้องสรุปได้จากข้อมูลในบทความเท่านั้น"
        ],
        items: [
          { name: "Main idea", sub: "What is the passage mainly about?", points: ["เลือกข้อที่ครอบคลุมทั้งบทความ ไม่แคบไม่กว้างเกิน"] },
          { name: "Detail", sub: "According to the passage, ...", points: ["หาคำตอบตรงในบทความ ระวังตัวเลข/ทิศทาง (rise vs fall)"] },
          { name: "Vocabulary in context", sub: "The word X is closest in meaning to ...", points: ["แทนคำในประโยคแล้วต้องได้ความหมายเดิม"] },
          { name: "Inference", sub: "It can be inferred that ...", points: ["สรุปได้จากข้อมูลจริง ไม่ใช่ความเห็นส่วนตัว"] }
        ]
      },
      {
        type: "table",
        eyebrow: "Report language",
        title: "คำบอกแนวโน้มในรายงานเศรษฐกิจ",
        explain: [
          "บทความในข้อสอบมักเป็นรายงานสั้น ๆ ที่ใช้คำบอกแนวโน้มแทนคำง่าย ๆ อย่าง go up หรือ go down ถ้ารู้ว่าคำไหนเป็นขาขึ้น ขาลง หรือคงที่ จะตอบข้อ detail และ vocabulary ได้ทันที คำที่หลอกบ่อยคือ **contract** ซึ่งในรายงานเศรษฐกิจแปลว่าหดตัว และ **slow down** ซึ่งแปลว่ายังโตแต่ช้าลง ไม่ใช่ลดลง",
          "คำเชื่อมบอกทิศทางของความคิด however และ although บอกว่าประโยคถัดไปจะ “กลับทิศ” therefore และ as a result บอกว่าเป็น “ผล” ข้อสอบชอบเว้นช่องคำเชื่อมไว้ ให้ดูความสัมพันธ์ระหว่างสองส่วนก่อนว่าขัดแย้ง เป็นเหตุผล หรือเพิ่มเติม"
        ],
        columns: ["ทิศทาง", "คำที่ใช้"],
        rows: [
          ["เพิ่มขึ้น", "rise, increase, grow, expand, **pick up**, **recover** (ฟื้นตัว)"],
          ["ลดลง", "fall, decline, drop, **contract** (หดตัว), **slow down** (ชะลอตัว)"],
          ["คงที่", "remain stable, **stay unchanged**, level off"],
          ["คำเชื่อมขัดแย้ง", "**however**, although, despite + N, whereas"],
          ["คำเชื่อมผล", "**therefore**, as a result, consequently, thus"],
          ["คำเชื่อมเพิ่มเติม", "moreover, furthermore, in addition"]
        ],
        note: "**despite / in spite of + คำนาม/V-ing** · **although + ประโยค** → Despite **the slowdown** ... / Although **exports fell**, ..."
      },
      {
        type: "diagram",
        title: "คำเชื่อมแบ่งตามหน้าที่",
        diagram: {
          kind: "groups",
          groups: [
            { title: "ขัดแย้ง", chips: [{ text: "however" }, { text: "although + ประโยค" }, { text: "despite + N", tone: "warm" }] },
            { title: "ผล", chips: [{ text: "therefore" }, { text: "as a result" }, { text: "so + adj + that", tone: "main" }] },
            { title: "เงื่อนไข", chips: [{ text: "unless = if not", tone: "main" }, { text: "otherwise = มิฉะนั้น", tone: "main" }] },
            { title: "เพิ่มเติม", chips: [{ text: "moreover" }, { text: "in addition" }] }
          ],
          legend: [
            { tone: "main", text: "คำที่เพิ่มในบทนี้ ออกบ่อยในข้อเติมคำ" },
            { tone: "warm", text: "ตามด้วยคำนาม ไม่ใช่ประโยค" },
            { tone: "soft", text: "คำเชื่อมพื้นฐาน" }
          ]
        },
        foot: "ตอบข้อเติมคำเชื่อม: ดูความสัมพันธ์ของสองส่วนก่อน (ขัดแย้ง ผล เงื่อนไข เพิ่มเติม) แล้วค่อยเลือกคำในกลุ่มนั้น"
      },
      {
        type: "table",
        eyebrow: "Linkers",
        title: "otherwise · unless · so ... that · such ... that",
        explain: [
          "**unless** แปลว่า “ถ้าไม่” จึงมีความหมายปฏิเสธอยู่ในตัวแล้ว ห้ามใส่ not ซ้ำในประโยคเดียวกัน ส่วน **otherwise** แปลว่า “มิฉะนั้น” ใช้เชื่อมสองประโยคโดยวางไว้หลังเครื่องหมาย ; หรือขึ้นประโยคใหม่ และมักตามด้วย comma",
          "**so ... that** และ **such ... that** แปลว่า “...มากจนกระทั่ง...” ต่างกันที่คำตรงกลาง so ตามด้วย adjective หรือ adverb เดี่ยว ๆ (so high that) ส่วน such ตามด้วยคำนาม (such a busy port that) ข้อสอบหาที่ผิดชอบสลับสองคำนี้"
        ],
        columns: ["คำเชื่อม", "โครงสร้าง", "ตัวอย่าง"],
        rows: [
          ["unless (ถ้าไม่)", "Unless + ประโยคบอกเล่า, ...", "**Unless** the channel **is** dredged, larger vessels cannot enter."],
          ["otherwise (มิฉะนั้น)", "ประโยค 1; otherwise, ประโยค 2", "Submit the form by Friday; **otherwise**, your request will not be considered."],
          ["so ... that", "so + adj/adv + that + ประโยค", "Demand was **so high that** the port extended its opening hours."],
          ["such ... that", "such + (a/an) + adj + N + that", "It was **such a busy week that** the meeting was postponed."]
        ],
        note: "Unless = If ... not → **Unless you hurry** = If you do not hurry · ห้ามเขียน Unless you do not hurry"
      },
      {
        type: "callout",
        tone: "warn",
        title: "กับดักข้อ Do you mind ...?",
        body: "mind = รังเกียจ · ถ้าอนุญาตต้องตอบ **No, not at all. / Of course not.** · ตอบ **Yes** แปลว่า “รังเกียจ” · ส่วน **Would you mind + V-ing?** = ช่วย...ได้ไหม (Would you mind **closing** the door?)"
      }
    ],
    traps: [
      { wrong: "A: Do you mind if I open the window? B: Yes, go ahead.", right: "อนุญาตต้องตอบ **No, not at all. / Go ahead.** (Yes = รังเกียจ)" },
      { wrong: "Despite exports fell, GDP grew.", right: "despite + คำนาม → **Despite the fall in exports** หรือ **Although exports fell**" },
      { wrong: "ข้อ main idea เลือกรายละเอียดตัวเลขที่ถูกต้อง", right: "main idea ต้อง **ครอบคลุมทั้งบทความ** · รายละเอียดที่ถูกแต่แคบไม่ใช่คำตอบ" },
      { wrong: "contract ในรายงานเศรษฐกิจ = สัญญา", right: "The economy **contracted** = เศรษฐกิจ**หดตัว**" },
      { wrong: "**Unless** the budget is **not** approved, the project will start.", right: "unless = if not อยู่แล้ว → **Unless the budget is approved**, the project will not start." },
      { wrong: "It was **so** a busy port **that** ships had to wait.", right: "มีคำนามตามมา → **such a busy port that** ... (so ใช้กับ adj เดี่ยว: so busy that)" }
    ],
    quiz: [
      { q: "A: Thank you so much for your help with the presentation. B: ___", choices: ["Never mind.", "My pleasure.", "Go ahead.", "Congratulations."], answer: 1, why: "ตอบรับคำขอบคุณ = My pleasure. / You're welcome." },
      { q: "A: May I speak to the director, please? B: I'm sorry, she's in a meeting. ___", choices: ["May I take a message?", "Who are you?", "Call later.", "She doesn't want to talk."], answer: 0, why: "สุภาพและเหมาะกับการรับโทรศัพท์ในสำนักงาน" },
      { q: "“Private consumption slowed down in the third quarter.” The phrase “slowed down” means ___.", choices: ["stopped completely", "grew at a lower rate", "increased sharply", "remained unchanged"], answer: 1, why: "slow down = ชะลอตัว ยังโตแต่ช้าลง" },
      { q: "Please confirm your attendance by Monday; ___, we will give your seat to another participant.", choices: ["unless", "otherwise", "therefore", "although"], answer: 1, why: "หลัง ; และความหมาย “มิฉะนั้น” → otherwise" },
      { q: "The new cranes are ___ efficient that ships now leave the port two hours earlier.", choices: ["such", "very", "so", "too"], answer: 2, why: "so + adj (efficient) + that = มากจนกระทั่ง" }
    ],
    summary: "Thank you → **My pleasure** · Sorry → **That's all right** · **Do you mind if ...? → No, not at all** · โทรศัพท์ → **May I take a message? / Hold on** · อ่าน: **main idea · detail · vocab · inference** · **contract = หดตัว · slow down = ชะลอ · recover = ฟื้น** · despite + N / although + ประโยค · **unless = if not** (ห้าม not ซ้ำ) · **otherwise = มิฉะนั้น** · **so + adj + that / such + N + that**"
  },
  {
    slug: "pat-english-5",
    chapterNo: 5,
    sectionType: "chapter",
    title: "คำศัพท์งานท่าเรือ โลจิสติกส์ และแผนงาน",
    kicker: "บทที่ 5 · ศัพท์เฉพาะสายงาน กทท.",
    heroTitle: "berth · terminal · TEU · throughput · concession · feasibility study · KPI",
    lead: "งานแผนวิสาหกิจของท่าเรือต้องอ่านรายงานและเอกสารภาษาอังกฤษที่ใช้ศัพท์ 3 กลุ่ม: **โครงสร้างท่าเรือ** · **เรือ สินค้า และการปฏิบัติงาน** · **แผนงาน การลงทุน และการประเมินผล** · บทนี้ให้ความหมายตามพจนานุกรม ตัวอย่างประโยค คำที่มักใช้คู่กัน (collocation) และบทความสั้นฝึกอ่าน",
    formula: { label: "สูตรจำเส้นทางตู้สินค้า", value: "vessel → berth → quay crane → container yard → customs clearance → truck/rail", note: "เรือเข้าเทียบท่า → ปั้นจั่นยกตู้ลง → พักที่ลานวางตู้ → ผ่านพิธีการศุลกากร → ขนต่อทางถนน/ราง" },
    recall: [
      { label: "TEU", value: "**twenty-foot equivalent unit** · หน่วยนับตู้สินค้าเทียบเท่าตู้ขนาด 20 ฟุต (ตู้ 40 ฟุต = 2 TEU)" },
      { label: "throughput", value: "**ปริมาณสินค้าที่ผ่านท่า**ในช่วงเวลาหนึ่ง · มักวัดเป็น TEU หรือตัน" },
      { label: "concession", value: "**สัมปทาน** · สิทธิที่รัฐให้เอกชนดำเนินกิจการในช่วงเวลาที่กำหนด" },
      { label: "tariff (ในงานท่าเรือ)", value: "**อัตราค่าบริการ/ค่าภาระ**ที่ท่าเรือประกาศ · ในบริบทการค้าระหว่างประเทศ = **ภาษีศุลกากร**" }
    ],
    blocks: [
      {
        type: "diagram",
        title: "ศัพท์ 4 กลุ่มในงานท่าเรือ",
        diagram: {
          kind: "groups",
          groups: [
            { title: "โครงสร้างท่าเรือ", chips: [{ text: "port / harbour" }, { text: "terminal", tone: "main" }, { text: "berth", tone: "main" }, { text: "container yard" }, { text: "channel" }] },
            { title: "เรือและสินค้า", chips: [{ text: "vessel", tone: "main" }, { text: "cargo", tone: "main" }, { text: "container" }, { text: "bulk cargo" }, { text: "TEU", tone: "warm" }] },
            { title: "การปฏิบัติงาน", chips: [{ text: "throughput", tone: "warm" }, { text: "capacity" }, { text: "dredging" }, { text: "transshipment" }, { text: "turnaround time" }] },
            { title: "แผนงานและการลงทุน", chips: [{ text: "feasibility study", tone: "main" }, { text: "concession", tone: "main" }, { text: "tariff", tone: "warm" }, { text: "KPI" }, { text: "stakeholder" }] }
          ],
          legend: [
            { tone: "main", text: "คำหลักที่ควรรู้ทั้งความหมายและ collocation" },
            { tone: "warm", text: "คำที่มีหน่วยหรือความหมายหลายบริบท" },
            { tone: "soft", text: "คำประกอบ" }
          ]
        },
        foot: "ใช้จัดกลุ่มคำก่อนท่อง และตอบข้อที่ถามว่าคำใดไม่เข้าพวก เช่น TEU (หน่วยนับ) ไม่ใช่สถานที่"
      },
      {
        type: "table",
        eyebrow: "Port & Ships",
        title: "โครงสร้างท่าเรือ เรือ และสินค้า",
        explain: [
          "ศัพท์โครงสร้างท่าเรือเรียงจากใหญ่ไปเล็กได้ **port** คือท่าเรือทั้งพื้นที่ **terminal** คือท่าเทียบเรือเฉพาะประเภทภายในท่าเรือ (เช่น container terminal) และ **berth** คือจุดจอดเรือแต่ละตำแหน่งที่ท่า ข้อสอบคำศัพท์ชอบถามความต่างนี้ เพราะในภาษาไทยมักแปลรวม ๆ ว่า “ท่าเรือ” เหมือนกันหมด",
          "**vessel** เป็นคำทางการของเรือ (โดยเฉพาะเรือขนาดใหญ่) ส่วน **cargo** คือสินค้าที่บรรทุกบนเรือหรือเครื่องบิน และในภาษาทางการมักใช้เป็นนามนับไม่ได้ จึงเขียน a large amount of cargo ไม่ใช่ many cargoes ส่วน **TEU** เป็นหน่วยนับตู้ ตู้ 20 ฟุตนับ 1 TEU ตู้ 40 ฟุตนับ 2 TEU"
        ],
        columns: ["คำ", "ความหมาย", "ตัวอย่าง", "collocation ที่พบบ่อย"],
        rows: [
          ["**port / harbour**", "ท่าเรือ (พื้นที่ทั้งหมด) / อ่าวจอดเรือที่กำบังคลื่น", "The **port** handles both containers and bulk cargo.", "deep-sea port, river port, port authority"],
          ["**terminal**", "ท่าเทียบเรือ/สถานีเฉพาะประเภทภายในท่าเรือ", "A private company operates the container **terminal**.", "container terminal, terminal operator"],
          ["**berth**", "ท่าจอดเรือ (ตำแหน่งที่เรือเทียบ) · (v.) เข้าเทียบท่า", "The ship will **berth** at 6 a.m. at **Berth** C3.", "berth occupancy, berth allocation, deep-water berth"],
          ["**vessel**", "เรือ (คำทางการ มักหมายถึงเรือขนาดใหญ่)", "Larger **vessels** require a deeper channel.", "container vessel, vessel traffic, vessel call"],
          ["**cargo**", "สินค้าที่บรรทุก (นามนับไม่ได้ในภาษาทางการ)", "The ship was carrying general **cargo**.", "bulk cargo, cargo handling, load/unload cargo"],
          ["**container**", "ตู้สินค้า/ตู้คอนเทนเนอร์", "Each **container** is scanned before leaving the port.", "empty/full container, container ship"],
          ["**TEU**", "twenty-foot equivalent unit · หน่วยเทียบตู้ 20 ฟุต", "The terminal has a capacity of 1 million **TEU** a year.", "million TEU, TEU per year"],
          ["**container yard (CY)**", "ลานวางตู้สินค้า", "Containers are stacked in the **container yard**.", "yard capacity, yard congestion"],
          ["**quay crane**", "ปั้นจั่นหน้าท่า (ยกตู้ขึ้นลงเรือ)", "Two new **quay cranes** were installed.", "ship-to-shore (STS) crane"],
          ["**channel**", "ร่องน้ำเดินเรือ", "The **channel** is too shallow for the largest ships.", "navigation channel, channel depth"]
        ]
      },
      {
        type: "diagram",
        title: "เส้นทางตู้สินค้าขาเข้าผ่านท่าเรือ",
        diagram: {
          kind: "flow",
          steps: [
            { title: "vessel arrives", sub: "เรือเข้าร่องน้ำ (channel)", who: "เรือ" },
            { title: "berth", sub: "เทียบท่าที่ terminal", who: "ท่าเทียบเรือ" },
            { title: "unload", sub: "quay crane ยกตู้ลง · นับ throughput", who: "ผู้ประกอบการท่า", tone: "main" },
            { title: "container yard", sub: "พักตู้รอส่งต่อ", who: "ลานวางตู้" },
            { title: "customs clearance", sub: "พิธีการศุลกากร", who: "ศุลกากร" },
            { title: "inland transport", sub: "ขนต่อทางถนน/ราง (intermodal)", who: "ผู้ขนส่ง", tone: "warm" }
          ]
        },
        foot: "ตอบข้อเรียงลำดับและข้อที่ถามว่าคำแต่ละคำเกิดขึ้นตรงขั้นไหน เช่น container yard อยู่หลังขนลงจากเรือ และก่อนพิธีการศุลกากร"
      },
      {
        type: "table",
        eyebrow: "Operations",
        title: "ศัพท์การปฏิบัติงานและโลจิสติกส์",
        explain: [
          "ศัพท์กลุ่มนี้มักมาในรายงานผลการดำเนินงาน **throughput** คือปริมาณสินค้าที่ผ่านท่าจริงในช่วงเวลาหนึ่ง ส่วน **capacity** คือปริมาณสูงสุดที่ท่ารองรับได้ ถ้า throughput เข้าใกล้ capacity แปลว่าท่าเริ่มแน่นและอาจเกิด **congestion** (ความแออัด) ซึ่งเป็นเหตุผลที่ต้องลงทุนขยายท่า",
          "**dredging** (การขุดลอก) คือการขุดตะกอนออกจากร่องน้ำให้ลึกพอสำหรับเรือขนาดใหญ่ ส่วน **transshipment** คือการถ่ายลำ ย้ายสินค้าจากเรือลำหนึ่งไปอีกลำเพื่อไปปลายทางต่อ และ **turnaround time** คือเวลาที่เรือใช้ในท่าตั้งแต่มาถึงจนออก ยิ่งสั้นยิ่งแสดงว่าท่ามีประสิทธิภาพ จึงมักถูกใช้เป็นตัวชี้วัด"
        ],
        columns: ["คำ", "ความหมาย", "ตัวอย่าง", "collocation ที่พบบ่อย"],
        rows: [
          ["**throughput**", "ปริมาณสินค้าที่ผ่านท่าในช่วงเวลาหนึ่ง", "Container **throughput** rose by 8% last year.", "annual throughput, throughput growth"],
          ["**capacity**", "ขีดความสามารถรองรับสูงสุด", "The new terminal will increase **capacity**.", "handling capacity, expand capacity, at full capacity"],
          ["**congestion**", "ความแออัด", "Port **congestion** delays deliveries.", "traffic congestion, reduce congestion"],
          ["**dredging** (v. dredge)", "การขุดลอก (ร่องน้ำ/แอ่งจอดเรือ)", "**Dredging** will deepen the channel.", "maintenance dredging, dredge the channel"],
          ["**transshipment**", "การถ่ายลำ (ย้ายสินค้าข้ามเรือ)", "The port is a **transshipment** hub.", "transshipment hub, transshipment cargo"],
          ["**turnaround time**", "เวลาที่เรือใช้ในท่าตั้งแต่เข้าจนออก", "Automation cut vessel **turnaround time**.", "reduce turnaround time"],
          ["**logistics**", "การจัดการการขนส่ง จัดเก็บ และกระจายสินค้า", "Good **logistics** lowers trade costs.", "logistics hub, logistics cost, logistics provider"],
          ["**intermodal transport**", "การขนส่งต่อเนื่องหลายรูปแบบ (เรือ ราง ถนน)", "Rail links support **intermodal transport**.", "intermodal terminal, intermodal connection"],
          ["**hinterland**", "พื้นที่ตอนในที่ท่าเรือให้บริการ (แหล่งที่มา/ปลายทางของสินค้า)", "The port serves a large industrial **hinterland**.", "hinterland connectivity"],
          ["**customs clearance**", "พิธีการศุลกากร", "**Customs clearance** now takes less time.", "clear customs, customs procedures"]
        ]
      },
      {
        type: "table",
        eyebrow: "Planning & Investment",
        title: "ศัพท์แผนงาน การลงทุน และการประเมินผล",
        explain: [
          "ศัพท์กลุ่มนี้ตรงกับงานกองแผนวิสาหกิจที่สุด ก่อนลงทุนโครงการใหญ่ต้องทำ **feasibility study** (การศึกษาความเป็นไปได้) เพื่อดูว่าคุ้มค่าทั้งด้านเทคนิค การเงิน และสิ่งแวดล้อม ถ้าต้องให้เอกชนลงทุนแทนรัฐ มักใช้รูปแบบ **concession** (สัมปทาน) หรือ **PPP** (การร่วมลงทุนระหว่างรัฐและเอกชน) โดยเอกชนได้สิทธิดำเนินกิจการตามระยะเวลาที่ตกลงกัน",
          "คำที่หลอกบ่อยคือ **tariff** ในเอกสารท่าเรือหมายถึง**ตารางอัตราค่าบริการหรือค่าภาระ**ที่ท่าเรือเรียกเก็บ แต่ในข่าวการค้าระหว่างประเทศหมายถึงภาษีศุลกากร ต้องดูบริบทเสมอ อีกคำคือ **KPI** (key performance indicator) หมายถึงตัวชี้วัดผลการดำเนินงานหลัก ซึ่งต่างจาก target ที่เป็นค่าเป้าหมายของตัวชี้วัดนั้น"
        ],
        columns: ["คำ", "ความหมาย", "ตัวอย่าง", "collocation ที่พบบ่อย"],
        rows: [
          ["**feasibility study**", "การศึกษาความเป็นไปได้ของโครงการ", "A **feasibility study** was carried out before approval.", "conduct/commission a feasibility study"],
          ["**concession**", "สัมปทาน (สิทธิดำเนินกิจการตามระยะเวลา)", "The operator won a 30-year **concession**.", "award/grant a concession, concession agreement, concessionaire"],
          ["**PPP (public-private partnership)**", "การร่วมลงทุนระหว่างรัฐและเอกชน", "The terminal will be built under a **PPP** scheme.", "PPP project, PPP contract"],
          ["**tariff**", "อัตราค่าบริการ/ค่าภาระ (งานท่าเรือ) · ภาษีศุลกากร (การค้า)", "The port authority revised its **tariff** for container handling.", "port tariff, tariff rate, impose a tariff"],
          ["**KPI (key performance indicator)**", "ตัวชี้วัดผลการดำเนินงานหลัก", "Turnaround time is a key **KPI** for the terminal.", "set/meet/achieve a KPI"],
          ["**stakeholder**", "ผู้มีส่วนได้ส่วนเสีย", "Local **stakeholders** were invited to the hearing.", "stakeholder engagement, key stakeholders"],
          ["**EIA (environmental impact assessment)**", "การประเมินผลกระทบสิ่งแวดล้อม", "The project needs an approved **EIA**.", "EIA report, EIA approval"],
          ["**procurement**", "การจัดซื้อจัดจ้าง", "**Procurement** of new cranes began in May.", "public procurement, procurement process"],
          ["**milestone**", "หมุดหมาย/จุดสำคัญของงาน", "Completing the breakwater is a major **milestone**.", "reach a milestone, project milestone"],
          ["**capital expenditure (capex)**", "รายจ่ายลงทุน", "**Capex** will rise during construction.", "capex plan, capex budget"]
        ]
      },
      {
        type: "diagram",
        title: "คำที่แปลไทยคล้ายกันแต่ใช้ต่างกัน",
        diagram: {
          kind: "matrix",
          cols: 2,
          cells: [
            { title: "port vs terminal vs berth", points: ["port = ท่าเรือทั้งพื้นที่", "terminal = ท่าเทียบเรือเฉพาะประเภท", "berth = ตำแหน่งจอดเรือแต่ละจุด"], tone: "main" },
            { title: "throughput vs capacity", points: ["throughput = ผ่านท่าจริง", "capacity = รองรับได้สูงสุด"], tone: "soft" },
            { title: "tariff (ท่าเรือ) vs tariff (การค้า)", points: ["port tariff = อัตราค่าบริการ/ค่าภาระ", "import tariff = ภาษีศุลกากร"], tone: "warm" },
            { title: "KPI vs target", points: ["KPI = สิ่งที่วัด (turnaround time)", "target = ค่าที่อยากได้ (24 ชั่วโมง)"], tone: "soft" }
          ]
        },
        foot: "ตอบข้อ vocabulary in context ที่ตัวเลือกแปลไทยได้ใกล้กัน ให้ดูขนาดของสิ่งที่พูดถึงและบริบทของประโยค"
      },
      {
        type: "callout",
        tone: "tip",
        title: "บทความฝึกอ่าน: Port of Seabridge (ท่าเรือสมมติ · ข้อมูลสมมติ)",
        body: "In 2024, the Port of Seabridge handled **1.2 million TEU**. After two new **berths** opened at its container **terminal**, **throughput** rose to **1.5 million TEU** in 2025, an increase of 25%. However, larger **vessels** now wait outside the harbour because the **channel** is not deep enough. The port authority has therefore **commissioned** a **feasibility study** on **dredging** the channel. If the study shows that the project is worthwhile, the authority plans to award a 30-year **concession** to a private operator, which will invest in new cranes and pay a share of its revenue to the port. Before any decision is made, the authority will hold public hearings so that local **stakeholders**, including fishing communities, can express their concerns. One **KPI** the port uses is average vessel **turnaround time**, which it aims to reduce from 30 hours to 24 hours."
      },
      {
        type: "table",
        eyebrow: "Reading practice",
        title: "คำถามท้ายบทความ Port of Seabridge",
        explain: [
          "บทความนี้ใช้ศัพท์ในบทเกือบทุกคำ ลองตอบโดยใช้ลำดับทำข้ออ่านในบทที่ 4: อ่านคำถาม ระบุชนิด สแกนหา keyword แล้วอ่านรอบ ๆ คำนั้น สังเกตว่าคำเชื่อม **However** และ **therefore** บอกโครงเรื่องทั้งหมด คือ ท่าโตขึ้น แต่เรือใหญ่เข้าไม่ได้ จึงต้องศึกษาการขุดลอก",
          "ตัวเลขในบทความเป็นข้อมูลสมมติที่คำนวณถูกต้อง: จาก 1.2 เป็น 1.5 ล้าน TEU เพิ่มขึ้น 0.3 ล้าน คิดเป็น 0.3 ÷ 1.2 = 25% และเป้าลดเวลาจาก 30 เป็น 24 ชั่วโมง คือลดลง 6 ชั่วโมง หรือ 20%"
        ],
        columns: ["ชนิดคำถาม", "คำถาม", "คำตอบ", "หลักฐานในบทความ"],
        rows: [
          ["Main idea", "What is the passage mainly about?", "ท่าเรือที่โตขึ้นแต่ร่องน้ำตื้นเกินไป จึงวางแผนศึกษาการขุดลอกและให้สัมปทาน", "ประโยค However ... therefore ... เป็นแกนของเรื่อง"],
          ["Detail", "How much did throughput grow in 2025?", "25% (1.2 → 1.5 ล้าน TEU)", "rose to 1.5 million TEU in 2025, an increase of 25%"],
          ["Vocabulary", "“commissioned” is closest in meaning to ...", "ordered / arranged for (สั่งให้จัดทำ ว่าจ้างให้ทำ)", "has therefore commissioned a feasibility study"],
          ["Detail", "Who will invest in new cranes?", "ผู้ประกอบการเอกชนที่ได้สัมปทาน", "a private operator, which will invest in new cranes"],
          ["Inference", "Why does the port want to dredge the channel?", "เพื่อให้เรือขนาดใหญ่เข้าเทียบท่าได้โดยไม่ต้องรอ", "larger vessels now wait ... the channel is not deep enough"]
        ],
        note: "ข้อ inference ตอบได้เพราะบทความบอกทั้งปัญหา (ร่องน้ำตื้น) และวิธีแก้ (ขุดลอก) ไม่ต้องใช้ความรู้นอกบทความ"
      }
    ],
    traps: [
      { wrong: "berth = ท่าเรือทั้งพื้นที่ (port)", right: "**berth** = ตำแหน่งจอดเรือแต่ละจุด · **port** = ท่าเรือทั้งพื้นที่ · **terminal** = ท่าเทียบเรือเฉพาะประเภท" },
      { wrong: "throughput = ขีดความสามารถรองรับสูงสุด", right: "**throughput** = ปริมาณที่ผ่านท่าจริง · ขีดความสามารถสูงสุดคือ **capacity**" },
      { wrong: "tariff แปลว่าภาษีนำเข้าเสมอ", right: "ในเอกสารท่าเรือ **port tariff** = อัตราค่าบริการ/ค่าภาระ · ภาษีศุลกากรเป็นอีกบริบทหนึ่ง" },
      { wrong: "ตู้ 40 ฟุต 1 ตู้ = 1 TEU", right: "TEU เทียบตู้ **20 ฟุต** · ตู้ 40 ฟุต = **2 TEU**" },
      { wrong: "The ship carried many **cargoes** of rice.", right: "cargo ในภาษาทางการเป็นนามนับไม่ได้ → carried **a large amount of cargo** / a **cargo** of rice" },
      { wrong: "dredging = การก่อสร้างท่าเทียบเรือ", right: "**dredging** = การขุดลอกตะกอนเพื่อให้ร่องน้ำลึกขึ้น" }
    ],
    quiz: [
      { q: "A study carried out to decide whether a proposed project is practical and worth the investment is called a ___.", choices: ["concession", "feasibility study", "tariff", "procurement"], answer: 1, why: "feasibility study = การศึกษาความเป็นไปได้ของโครงการ" },
      { q: "The total amount of cargo that passes through a port in a given period is its ___.", choices: ["capacity", "hinterland", "throughput", "berth"], answer: 2, why: "throughput = ปริมาณที่ผ่านท่าจริง · capacity = รองรับได้สูงสุด" },
      { q: "According to the Port of Seabridge passage (ข้อมูลสมมติ), why do larger vessels wait outside the harbour?", choices: ["The tariff is too high.", "The channel is not deep enough.", "There are no cranes.", "Customs clearance is slow."], answer: 1, why: "บทความระบุว่า the channel is not deep enough" },
      { q: "In the passage, the word “commissioned” is closest in meaning to ___.", choices: ["cancelled", "criticised", "ordered", "completed"], answer: 2, why: "commission a study = สั่งให้จัดทำ/ว่าจ้างให้ทำการศึกษา ใกล้กับ ordered" },
      { q: "In the passage, what does the port authority plan to do if the study shows the project is worthwhile?", choices: ["Close the old terminal", "Raise its tariff", "Award a 30-year concession to a private operator", "Stop handling containers"], answer: 2, why: "บทความระบุ the authority plans to award a 30-year concession to a private operator" }
    ],
    summary: "**port** ทั้งพื้นที่ · **terminal** ท่าเฉพาะประเภท · **berth** จุดจอด · **vessel** เรือ · **cargo** สินค้า (นับไม่ได้) · **TEU** เทียบตู้ 20 ฟุต · **throughput** ผ่านจริง / **capacity** รองรับสูงสุด · **dredging** ขุดลอก · **transshipment** ถ่ายลำ · **feasibility study** ศึกษาความเป็นไปได้ · **concession** สัมปทาน · **port tariff** อัตราค่าบริการ · **KPI** ตัวชี้วัดหลัก · **stakeholder** ผู้มีส่วนได้ส่วนเสีย"
  }
];
