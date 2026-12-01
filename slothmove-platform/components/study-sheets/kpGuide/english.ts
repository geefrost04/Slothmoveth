import type { SarabanLesson } from '../sarabanLessonData';

// ก.พ. ภาค ก ภาษาอังกฤษ: beginner edition. All passages and names are invented (ข้อมูลสมมติ).
export const LESSONS: SarabanLesson[] = [
  {
    slug: 'kp-english-1',
    chapterNo: 1,
    sectionType: 'chapter',
    title: 'ชนิดคำและโครงประโยค',
    kicker: 'บทที่ 1 · เริ่มจากศูนย์',
    heroTitle: 'ชนิดคำและโครงประโยค',
    lead: 'รู้ว่าคำแต่ละคำทำหน้าที่อะไร และช่องว่างในประโยคต้องการคำชนิดไหน',
    goals: ['แยก noun verb adjective adverb ได้จากตำแหน่งและท้ายคำ', 'หาประธาน กริยา และกรรมในประโยคได้', 'รู้จัก V1 V2 V3 V-ing และกริยาช่วย', 'ตอบข้อเลือกรูปคำได้โดยไม่ต้องแปลทุกคำ'],
    story: [
      'ประโยคภาษาอังกฤษเหมือนทีมงานในสำนักงาน มีคนทำงาน (**ประธาน**) มีงานที่ทำ (**กริยา**) และมีสิ่งที่ถูกทำ (**กรรม**) ทุกคนมีที่นั่งของตัวเอง',
      'คำเดียวกันเปลี่ยนท้ายคำแล้วย้ายที่นั่งได้ เช่น **care** ความใส่ใจ, **careful** ระมัดระวัง, **carefully** อย่างระมัดระวัง แปลคล้ายกันแต่นั่งคนละที่',
      'ข้อเลือกรูปคำจึงไม่ได้ถามว่าแปลว่าอะไร แต่ถามว่า **ที่นั่งนี้เป็นของใคร** ดูคำหน้าและคำหลังช่องว่างก็พอ'
    ],
    quick: [
      'ประโยคหลักมี **ประธาน + กริยา** บางกริยาต้องมี **กรรม** ตามหลัง',
      '**Noun** คำนาม อยู่หลัง a, an, the, my และอยู่หน้า of ได้',
      '**Adjective** ขยายคำนาม อยู่หน้าคำนาม หรือหลัง be, seem, look',
      '**Adverb** ขยายกริยา คุณศัพท์ หรือทั้งประโยค ส่วนมากลงท้าย **-ly**',
      '**Verb** รูป V1 อยู่หลัง to ที่ไม่ใช่บุพบท และหลัง will, can, must',
      'คำนามนับไม่ได้ เช่น information, advice **ไม่เติม s** และไม่ใช้ a/an',
      'คนรู้สึกใช้ **-ed** สิ่งที่ทำให้รู้สึกใช้ **-ing** เช่น bored / boring'
    ],
    formula: { label: 'ดูที่นั่งของคำ', value: 'the + noun · be + adj · verb + adv', note: 'noun = คำนาม · adj = คำคุณศัพท์ · adv = คำกริยาวิเศษณ์' },
    recall: [
      { label: 'noun', value: 'คำนาม ท้าย **-tion -ment -ness -ity**' },
      { label: 'adjective', value: 'คำคุณศัพท์ ท้าย **-ful -ous -ive -able -al -less**' },
      { label: 'adverb', value: 'คำกริยาวิเศษณ์ ท้าย **-ly** เป็นหลัก' },
      { label: 'verb', value: 'คำกริยา ท้าย **-ize -fy -en**' },
      { label: 'กริยาช่วย', value: '**be, do, have** และ will, can, must, should' }
    ],
    blocks: [
      {
        type: 'table',
        title: 'คำ 8 ชนิด หน้าที่ต่างกัน',
        columns: ['ชนิด', 'หน้าที่', 'ตัวอย่าง'],
        rows: [
          ['**Noun** คำนาม', 'ชื่อคน สัตว์ สิ่งของ เรื่อง', 'officer เจ้าหน้าที่, report รายงาน'],
          ['**Pronoun** สรรพนาม', 'ใช้แทนคำนาม', 'he เขา, it มัน, they พวกเขา'],
          ['**Verb** คำกริยา', 'บอกการกระทำหรือสภาพ', 'submit ยื่น, be เป็น อยู่ คือ'],
          ['**Adjective** คำคุณศัพท์', 'ขยายคำนาม', 'careful ระมัดระวัง, new ใหม่'],
          ['**Adverb** คำกริยาวิเศษณ์', 'ขยายกริยา คุณศัพท์ หรือ adverb', 'carefully อย่างระมัดระวัง, very มาก'],
          ['**Preposition** คำบุพบท', 'วางหน้าคำนาม บอกที่ เวลา ความเกี่ยวข้อง', 'in ใน, on บน, for สำหรับ'],
          ['**Conjunction** คำเชื่อม', 'เชื่อมคำหรือประโยค', 'and และ, but แต่, because เพราะ'],
          ['**Article** คำนำหน้านาม', 'วางหน้าคำนาม', 'a, an, the']
        ],
        explain: ['ข้อเลือกรูปคำใช้สี่ชนิดเป็นหลัก คือ **noun verb adjective adverb** ส่วนที่เหลือช่วยบอกตำแหน่ง']
      },
      {
        type: 'table',
        title: 'โครงประโยค 3 แบบ',
        columns: ['โครง', 'ตัวอย่าง', 'แปล'],
        rows: [
          ['ประธาน + กริยา', 'The director **arrived**.', 'ผู้อำนวยการมาถึงแล้ว'],
          ['ประธาน + กริยา + กรรม', 'The officer **checked** the form.', 'เจ้าหน้าที่ตรวจแบบฟอร์ม'],
          ['ประธาน + be/seem/look + คำบอกลักษณะ', 'The plan **is** useful.', 'แผนนี้มีประโยชน์']
        ],
        explain: ['**ประธาน** (subject) คือผู้ทำหรือสิ่งที่พูดถึง **กรรม** (object) คือสิ่งที่ถูกกระทำ ประโยคสมบูรณ์ต้องมีกริยาหลักที่ผันแล้วเสมอ']
      },
      {
        type: 'table',
        title: 'รูปของคำกริยา',
        columns: ['รูป', 'หน้าตา', 'ใช้เมื่อ'],
        rows: [
          ['**V1** รูปพื้นฐาน', 'write เขียน', 'หลัง to, will, can หรือเรื่องประจำ'],
          ['**V-s**', 'writes', 'ประธาน he she it หรือคนเดียว สิ่งเดียว ในเรื่องประจำ'],
          ['**V2** ช่องสอง', 'wrote', 'เรื่องอดีตที่จบแล้ว'],
          ['**V3** ช่องสาม', 'written', 'หลัง have/has/had และในประโยคถูกกระทำ'],
          ['**V-ing**', 'writing', 'กำลังทำ (ตาม be) หรือใช้เป็นคำนาม']
        ],
        note: 'กริยาช่วย do/does/did ใช้ทำคำถามและปฏิเสธ แล้วกริยาหลักกลับเป็น V1 เช่น He does not **work** here. เขาไม่ได้ทำงานที่นี่',
        explain: ['กริยาปกติเติม -ed ทั้ง V2 และ V3 เช่น work, worked, worked ส่วน write เป็นกริยาไม่ปกติ ต้องจำ']
      },
      {
        type: 'diagram',
        title: 'วิธีทำข้อเลือกรูปคำ',
        diagram: {
          kind: 'flow',
          steps: [
            { title: 'ดูตัวเลือก', sub: 'เป็นคำเดียวกันคนละท้ายคำ = ข้อรูปคำ' },
            { title: 'ดูหน้าและหลังช่อง', sub: 'หา the, be, กริยา หรือคำนาม' },
            { title: 'ตั้งชื่อที่นั่ง', sub: 'noun / verb / adj / adv', tone: 'main' },
            { title: 'เลือกจากท้ายคำ', sub: 'แล้วอ่านทวนความหมาย', tone: 'warm' }
          ]
        }
      },
      {
        type: 'steps',
        title: 'ตัวอย่างง่าย: ช่องคำนาม',
        items: [
          { title: 'โจทย์', desc: 'The ___ of the new road took two years. (construct / construction / constructive / constructively)' },
          { title: 'ดูรอบช่อง', desc: 'หน้าช่องคือ **The** หลังช่องคือ **of** ที่นั่งนี้ต้องเป็นคำนาม' },
          { title: 'ดูท้ายคำ', desc: '**-tion** เป็นคำนาม ส่วน construct เป็นกริยา constructive เป็นคุณศัพท์ constructively เป็นกริยาวิเศษณ์' },
          { title: 'ตอบ', desc: '**construction** · แปล: การก่อสร้างถนนสายใหม่ใช้เวลาสองปี' }
        ]
      },
      {
        type: 'steps',
        title: 'ตัวอย่างกลาง: adj หรือ adv',
        items: [
          { title: 'โจทย์', desc: 'The officer explained the rules ___. (clear / clearly / clarity / clarify)' },
          { title: 'หากริยาหลัก', desc: 'explained แปลว่าอธิบาย และมีกรรม the rules ครบแล้ว' },
          { title: 'ช่องนี้ขยายอะไร', desc: 'บอกว่าอธิบาย **อย่างไร** จึงขยายกริยา ต้องเป็น adverb' },
          { title: 'ตอบ', desc: '**clearly** · clear เป็นคุณศัพท์ clarity เป็นคำนาม clarify เป็นกริยา · แปล: เจ้าหน้าที่อธิบายกฎอย่างชัดเจน' }
        ]
      },
      {
        type: 'steps',
        title: 'ตัวอย่างระดับสอบ: มีตัวหลอกสองชั้น',
        items: [
          { title: 'โจทย์', desc: 'The committee made a ___ important decision yesterday. (high / highly / height / heighten)' },
          { title: 'ระวังหน้าช่อง', desc: 'เห็น a อย่าเพิ่งเลือกคำนาม ให้ดูหลังช่องด้วย' },
          { title: 'ดูหลังช่อง', desc: 'หลังช่องคือ **important** (adj) แล้วตามด้วย **decision** (noun) ช่องจึงขยาย important' },
          { title: 'คำที่ขยาย adj คือ adv', desc: '**highly** แปลว่าอย่างมาก ส่วน high เป็น adj, height เป็น noun, heighten เป็น verb' },
          { title: 'ตอบ', desc: '**highly** · แปล: คณะกรรมการตัดสินใจเรื่องสำคัญมากเมื่อวานนี้' }
        ]
      },
      { type: 'callout', tone: 'tip', title: 'เช็กเร็วก่อนไปข้อต่อไป', body: 'ถามสองคำถาม: **หลังช่องเป็นคำนามไหม** ถ้าใช่และหน้าช่องมี a/the ให้คิดถึง adj · **หลังช่องเป็น adj ไหม** ถ้าใช่ให้คิดถึง adv · ถ้าประโยคยังไม่มีกริยาหลัก ช่องนั้นต้องเป็นกริยา' },
      {
        type: 'table',
        title: 'ช่องคำกริยา และ -ed กับ -ing',
        columns: ['โจทย์', 'วิธีคิด', 'คำตอบและคำแปล'],
        rows: [
          ['The government plans to ___ the law. (strong)', 'to + V1 และมีกรรม the law', '**strengthen** รัฐบาลวางแผนทำให้กฎหมายเข้มแข็งขึ้น'],
          ['She was ___ by the news. (surprise)', 'คนเป็นผู้รู้สึก จึงใช้ -ed', '**surprised** เธอประหลาดใจกับข่าว'],
          ['The news was ___. (surprise)', 'ข่าวทำให้คนรู้สึก จึงใช้ -ing', '**surprising** ข่าวน่าประหลาดใจ'],
          ['The soup tastes ___. (good / well)', 'tastes ทำหน้าที่เหมือน be จึงตามด้วย adj', '**good** ซุปรสชาติดี']
        ],
        level: 'extra'
      },
      {
        type: 'table',
        title: 'คำที่หลอกเรื่องท้ายคำ',
        columns: ['คำ', 'ความหมาย', 'ระวัง'],
        rows: [
          ['hard', 'หนัก ยาก (adj และ adv)', '**hardly** แปลว่าแทบไม่ ไม่ใช่อย่างหนัก'],
          ['late', 'สาย (adj และ adv)', '**lately** แปลว่าเมื่อไม่นานมานี้'],
          ['friendly', 'เป็นมิตร', 'ลงท้าย -ly แต่เป็น **adj**'],
          ['good / well', 'ดี / อย่างดี', 'good เป็น adj ส่วน **well** เป็น adv'],
          ['fast', 'เร็ว (adj และ adv)', 'ไม่มีคำว่า fastly']
        ],
        level: 'extra'
      },
      {
        type: 'table',
        title: 'กริยาไม่ปกติชุดแรก',
        columns: ['V1 ความหมาย', 'V2', 'V3'],
        rows: [
          ['write เขียน', 'wrote', 'written'],
          ['build สร้าง', 'built', 'built'],
          ['send ส่ง', 'sent', 'sent'],
          ['take เอา ใช้', 'took', 'taken'],
          ['give ให้', 'gave', 'given'],
          ['go ไป', 'went', 'gone'],
          ['make ทำ', 'made', 'made'],
          ['choose เลือก', 'chose', 'chosen'],
          ['hold จัด ถือ', 'held', 'held'],
          ['speak พูด', 'spoke', 'spoken'],
          ['leave ออกจาก', 'left', 'left'],
          ['lose ทำหาย', 'lost', 'lost']
        ],
        explain: ['V2 ใช้กับอดีต ส่วน V3 ใช้กับ have/has/had และประโยคถูกกระทำ'],
        level: 'extra'
      },
      {
        type: 'table',
        title: 'นามนับไม่ได้',
        columns: ['คำ', 'ใช้ถูก', 'ไม่ใช้'],
        rows: [
          ['information ข้อมูล', 'some information ข้อมูลบางส่วน', 'an information, informations'],
          ['advice คำแนะนำ', 'a piece of advice คำแนะนำหนึ่งเรื่อง', 'advices'],
          ['equipment อุปกรณ์', 'a lot of equipment อุปกรณ์มาก', 'many equipments'],
          ['work งาน', 'a lot of work งานมาก', 'many works (ความหมายงานที่ต้องทำ)']
        ],
        explain: ['**much, little** ใช้กับนับไม่ได้ **many, few** ใช้กับนับได้ ส่วน some, a lot of ใช้ได้ทั้งคู่'],
        level: 'extra'
      }
    ],
    traps: [
      { wrong: 'He drives very careful.', right: 'ขยายกริยา drives ต้องเป็น adv: He drives very **carefully**. เขาขับรถอย่างระมัดระวังมาก' },
      { wrong: 'We need many informations.', right: 'information นับไม่ได้: We need **a lot of information**. เราต้องการข้อมูลมาก' },
      { wrong: 'I am boring with this work.', right: 'คนเป็นผู้รู้สึกใช้ -ed: I am **bored** with this work. ฉันเบื่องานนี้' },
      { wrong: 'She worked hardly all day. เพื่อบอกว่าทำงานหนัก', right: '**hardly** แปลว่าแทบไม่ ต้องใช้ She worked **hard** all day. เธอทำงานหนักทั้งวัน' },
      { wrong: 'The plan looks well.', right: 'look ในความหมายว่าดูเหมือน ตามด้วย adj: The plan looks **good**. แผนนี้ดูดี' }
    ],
    check: [
      { q: 'หลัง the และหน้า of ใช้คำชนิดใด', a: '**คำนาม** เช่น the development of the city การพัฒนาของเมือง' },
      { q: 'หน้าคำนามใช้คำชนิดใดขยาย', a: '**คำคุณศัพท์** เช่น a careful worker คนทำงานที่ระมัดระวัง' },
      { q: 'คำที่ขยาย adjective คืออะไร', a: '**adverb** เช่น extremely useful มีประโยชน์อย่างยิ่ง' },
      { q: 'does not ตามด้วยกริยารูปใด', a: '**V1** เช่น He does not know. เขาไม่รู้' },
      { q: 'confused กับ confusing ต่างกันอย่างไร', a: 'คนสับสนใช้ **confused** สิ่งที่ทำให้สับสนใช้ **confusing**' },
      { q: 'friendly เป็นคำชนิดใด', a: '**คำคุณศัพท์** แม้ลงท้ายด้วย -ly' }
    ],
    quiz: [
      {
        q: 'The ___ of the new system will begin in May.',
        choices: ['develop', 'developed', 'development', 'developmental'],
        answer: 2,
        why: 'แปล: การพัฒนาระบบใหม่จะเริ่มในเดือนพฤษภาคม หลัง the หน้า of ต้องเป็นคำนาม develop เป็นกริยา developmental เป็นคุณศัพท์ ส่วน developed เป็นกริยาช่อง 2/3 หรือคุณศัพท์'
      },
      {
        q: 'Please ___ your speech to five minutes.',
        choices: ['short', 'shorten', 'shortly', 'shortness'],
        answer: 1,
        why: 'แปล: โปรดย่อคำกล่าวของคุณให้เหลือห้านาที หลัง Please เป็นคำสั่งขึ้นต้นด้วยกริยา short เป็น adj shortly เป็น adv shortness เป็น noun'
      },
      {
        q: 'The instructions were ___ written.',
        choices: ['clear', 'clarity', 'clarify', 'clearly'],
        answer: 3,
        why: 'แปล: คำแนะนำเขียนไว้อย่างชัดเจน ขยาย written ต้องเป็น adv อีกสามคำเป็น adj noun verb ตามลำดับ'
      },
      {
        q: 'The visitors were ___ by the long wait.',
        choices: ['annoyed', 'annoying', 'annoyance', 'annoyingly'],
        answer: 0,
        why: 'แปล: ผู้มาติดต่อรำคาญกับการรอนาน คนเป็นผู้รู้สึกใช้ -ed annoying ใช้กับสิ่งที่ทำให้รำคาญ annoyance เป็น noun annoyingly เป็น adv'
      },
      {
        q: 'He gave me a useful piece of ___.',
        choices: ['advise', 'advisable', 'advice', 'advices'],
        answer: 2,
        why: 'แปล: เขาให้คำแนะนำที่มีประโยชน์แก่ฉันเรื่องหนึ่ง หลัง of ต้องการคำนาม advice นับไม่ได้จึงไม่เติม s advise เป็นกริยา advisable เป็นคุณศัพท์'
      },
      {
        q: 'The new form is ___ simple to complete.',
        choices: ['incredible', 'incredibly', 'incredibility', 'incredulity'],
        answer: 1,
        why: 'แปล: แบบฟอร์มใหม่กรอกง่ายอย่างไม่น่าเชื่อ ขยาย simple ซึ่งเป็น adj ต้องใช้ adv ส่วน incredible เป็น adj อีกสองคำลงท้าย -ity เป็น noun'
      }
    ],
    summary: 'ดู **ที่นั่งของคำ** · the ___ of = **noun** · หน้าคำนามหรือหลัง be = **adj** · ขยายกริยาหรือ adj = adv · หลัง will/can/to = V1 · คนรู้สึกใช้ -ed สิ่งของที่ทำให้รู้สึกใช้ -ing'
  },
  {
    slug: 'kp-english-2',
    chapterNo: 2,
    sectionType: 'chapter',
    title: 'Tenses',
    kicker: 'บทที่ 2 · กริยาบอกเวลา',
    heroTitle: 'Tenses',
    lead: 'หาคำบอกเวลาให้เจอ แล้วเลือกรูปกริยาให้ตรง ไม่ต้องจำครบ 12 tense',
    goals: ['รู้จัก 8 tense ที่ต้องใช้ และความหมายของแต่ละแบบ', 'เห็นคำบอกเวลาแล้วเลือกรูปกริยาได้', 'แยก Past Simple กับ Present Perfect ได้', 'ใช้ when, while, by และ as soon as ถูกต้อง'],
    story: [
      'ภาษาไทยบอกเวลาด้วยคำเพิ่ม เช่น เมื่อวาน กำลัง แล้ว จะ แต่คำกริยาเหมือนเดิม ส่วนภาษาอังกฤษ **เปลี่ยนรูปคำกริยา** ไปตามเวลา รูปเหล่านี้เรียกว่า **tense** (อ่านว่า เทนส์)',
      'ลองนึกภาพเส้นเวลา ซ้ายคืออดีต ขวาคืออนาคต คำอย่าง yesterday, now, since ช่วยชี้ว่าเหตุการณ์อยู่ตรงไหน เราเรียกคำเหล่านี้ว่า **คำบอกเวลา**',
      'เมื่อวางเหตุการณ์ลงบนเส้นถูก ก็เลือกรูปกริยาได้ ไม่ต้องเริ่มจากการแปลทั้งประโยค'
    ],
    quick: [
      'ประจำ เช่น usually, every day → **V1 / V-s**',
      'กำลังทำตอนนี้ เช่น now, Look! → **is/am/are + V-ing**',
      'อดีตระบุเวลา เช่น yesterday, last week, ago → **V2**',
      'จากอดีตถึงตอนนี้ เช่น since, for, so far → **has/have + V3**',
      'กำลังทำในอดีตแล้วมีเรื่องแทรก → **was/were + V-ing** และ **V2**',
      'เกิดก่อนอีกเรื่องในอดีต → **had + V3**',
      'จะเสร็จก่อนเวลาในอนาคต เช่น by next year → **will have + V3**',
      'หลัง when, as soon as ที่พูดถึงอนาคต ใช้ **present** ไม่ใช้ will'
    ],
    formula: { label: 'เส้นเวลา', value: 'had V3 → V2 → has V3 → V1 → will', note: 'ซ้ายสุดคืออดีตก่อนอดีต ขวาสุดคืออนาคต' },
    recall: [
      { label: 'since', value: 'ตามด้วย **จุดเริ่ม** เช่น since 2020' },
      { label: 'for', value: 'ตามด้วย **ระยะเวลา** เช่น for five years' },
      { label: 'ago', value: 'ใช้กับ **V2** เท่านั้นในความหมายเวลาก่อนหน้านี้' },
      { label: 'already / yet', value: 'already ในบอกเล่า · **yet** ในคำถามและปฏิเสธ' },
      { label: 'by + อนาคต', value: '**will have + V3**' }
    ],
    blocks: [
      {
        type: 'diagram',
        title: 'เหตุการณ์อยู่ตรงไหนของเส้น',
        diagram: {
          kind: 'timeline',
          items: [
            { when: 'ก่อนอดีต', text: '**Past Perfect** had + V3 เกิดก่อนอีกเรื่องในอดีต' },
            { when: 'อดีต', text: '**Past Simple** V2 จบแล้ว · **Past Continuous** was/were + V-ing กำลังทำในอดีต' },
            { when: 'อดีตถึงตอนนี้', text: '**Present Perfect** has/have + V3 เริ่มในอดีตและเกี่ยวกับตอนนี้' },
            { when: 'ตอนนี้', text: '**Present Simple** V1 เรื่องประจำและความจริง · **Present Continuous** is/am/are + V-ing กำลังทำ' },
            { when: 'อนาคต', text: '**Future Simple** will + V1 จะทำ · **Future Perfect** will have + V3 จะเสร็จก่อนเวลาหนึ่ง' }
          ]
        },
        explain: ['**Simple** คือบอกเรื่องธรรมดา **Continuous** คือกำลังดำเนินอยู่ **Perfect** คือเสร็จหรือมีผลก่อนจุดเวลาหนึ่ง']
      },
      {
        type: 'table',
        title: 'คำบอกเวลา → รูปกริยา',
        columns: ['คำบอกเวลา', 'รูปกริยา', 'ตัวอย่างและคำแปล'],
        rows: [
          ['usually, always, often, every day', '**V1 / V-s**', 'She usually **goes** to work by bus. ปกติเธอไปทำงานด้วยรถประจำทาง'],
          ['now, at the moment, currently, Look!, Listen!', '**is/am/are + V-ing**', 'They **are meeting** now. พวกเขากำลังประชุมอยู่'],
          ['yesterday, last ..., ... ago, in 2020', '**V2**', 'We **moved** here last year. เราย้ายมาที่นี่ปีที่แล้ว'],
          ['since, for, so far, recently, just, ever, already, yet', '**has/have + V3**', 'He **has worked** here since 2020. เขาทำงานที่นี่ตั้งแต่ปี 2020'],
          ['when + เรื่องสั้นในอดีต, while', '**was/were + V-ing**', 'I **was typing** when he called. ฉันกำลังพิมพ์อยู่ตอนเขาโทรมา'],
          ['by the time, before + อดีต', '**had + V3**', 'The train **had left** before we arrived. รถไฟออกไปก่อนเราถึง'],
          ['tomorrow, next ..., soon', '**will + V1**', 'They **will decide** tomorrow. พวกเขาจะตัดสินใจพรุ่งนี้'],
          ['by + เวลาในอนาคต', '**will have + V3**', 'By Friday, we **will have finished**. ภายในวันศุกร์เราจะทำเสร็จแล้ว']
        ],
        explain: ['หาคำในช่องซ้ายก่อน แล้วอ่านช่องกลาง สุดท้ายค่อยตรวจว่าประธานเอกพจน์หรือพหูพจน์']
      },
      {
        type: 'diagram',
        title: 'วิธีทำข้อ tense',
        diagram: {
          kind: 'flow',
          steps: [
            { title: 'หาคำบอกเวลา', sub: 'หรือหากริยาอีกตัวในประโยค' },
            { title: 'วางบนเส้นเวลา', sub: 'อดีต ตอนนี้ หรืออนาคต' },
            { title: 'เลือกรูปกริยา', sub: 'ตามตาราง', tone: 'main' },
            { title: 'ตรวจประธาน', sub: 'he she it คนเดียว สิ่งเดียว ใช้ has, is, was, V-s', tone: 'warm' }
          ]
        },
        foot: 'ประธาน I ใช้ am, was, have ส่วน you we they ใช้ are, were, have'
      },
      {
        type: 'steps',
        title: 'ตัวอย่างง่าย: เรื่องประจำ',
        items: [
          { title: 'โจทย์', desc: 'The canteen ___ at 7 a.m. every day. (open / opens / opening / are opening)' },
          { title: 'หาคำบอกเวลา', desc: '**every day** ทุกวัน เป็นเรื่องประจำ ใช้ Present Simple' },
          { title: 'ตรวจประธาน', desc: 'The canteen โรงอาหารแห่งเดียว เติม s ที่กริยา' },
          { title: 'ตัดตัวเลือก', desc: 'open ขาด s · opening คำเดียวไม่มี be จึงเป็นกริยาหลักไม่ได้ · are opening ใช้กับประธานพหูพจน์ และแปลว่ากำลังเปิด' },
          { title: 'ตอบ', desc: '**opens** · แปล: โรงอาหารเปิดเจ็ดโมงเช้าทุกวัน' }
        ]
      },
      {
        type: 'steps',
        title: 'ตัวอย่างกลาง: since กับ ago',
        items: [
          { title: 'โจทย์', desc: 'We ___ this software since January. (use / used / have used / are using)' },
          { title: 'หาคำบอกเวลา', desc: '**since January** ตั้งแต่มกราคม เริ่มในอดีตและยังใช้ถึงตอนนี้' },
          { title: 'เลือกรูป', desc: 'has/have + V3 และประธาน We ใช้ have' },
          { title: 'ตัดตัวเลือก', desc: 'used ใช้กับเวลาที่จบแล้ว · use และ are using ไม่บอกช่วงตั้งแต่อดีตถึงตอนนี้' },
          { title: 'ตอบ', desc: '**have used** · แปล: เราใช้ซอฟต์แวร์นี้มาตั้งแต่เดือนมกราคม' },
          { title: 'ถ้าเปลี่ยนคำบอกเวลา', desc: 'We **started** using it two years **ago**. เราเริ่มใช้เมื่อสองปีก่อน มี ago จึงใช้ V2' }
        ]
      },
      {
        type: 'steps',
        title: 'ตัวอย่างระดับสอบ: อดีตสองเหตุการณ์',
        items: [
          { title: 'โจทย์', desc: 'By the time the guests arrived, the staff ___ the room. (prepare / have prepared / had prepared / will have prepared)' },
          { title: 'หาคำบอกเวลา', desc: '**By the time** แปลว่าพอถึงเวลาที่ และ **arrived** เป็น V2 เรื่องจึงอยู่ในอดีต' },
          { title: 'เรียงลำดับ', desc: 'จัดห้องเสร็จก่อน แล้วแขกจึงมา เรื่องที่เกิดก่อนใช้ **had + V3**' },
          { title: 'ตัดตัวเลือก', desc: 'prepare และ have prepared เป็นปัจจุบัน · will have prepared เป็นอนาคต ขัดกับ arrived' },
          { title: 'ตอบ', desc: '**had prepared** · แปล: พอแขกมาถึง เจ้าหน้าที่ก็จัดห้องเสร็จแล้ว' }
        ]
      },
      {
        type: 'steps',
        title: 'ตัวอย่างอีก 4 แบบ',
        items: [
          { title: 'กำลังทำตอนนี้', desc: 'Listen! Someone ___ at the door. เห็น Listen! และประธานเอกพจน์ → **is knocking** ฟังสิ มีคนกำลังเคาะประตู' },
          { title: 'กำลังทำในอดีต', desc: 'When the phone rang, I ___ an email. โทรศัพท์ดังเป็นเรื่องสั้นใช้ rang เรื่องยาวใช้ → **was writing** ตอนโทรศัพท์ดัง ฉันกำลังเขียนอีเมล' },
          { title: 'อนาคตที่จะเสร็จก่อน', desc: 'By next June, the team ___ the survey. เห็น by + อนาคต → **will have completed** ภายในมิถุนายนหน้า ทีมจะทำสำรวจเสร็จแล้ว' },
          { title: 'อนาคตหลังคำเชื่อมเวลา', desc: 'I will call you as soon as she ___. หลัง as soon as ใช้ present และ she เติม s → **arrives** ฉันจะโทรหาคุณทันทีที่เธอมาถึง' }
        ],
        explain: ['แต่ละแบบใช้คำบอกเวลาเป็นตัวตัดสินเหมือนกัน']
      },
      { type: 'callout', tone: 'tip', title: 'เช็กเร็ว 3 จุด', body: '**1** มี ago, yesterday, last ให้ตัด has/have + V3 ยกเว้นคำนั้นอยู่หลัง since เช่น since last week · **2** มี since ที่แปลว่าตั้งแต่ ให้มองหา has/have + V3 · **3** เรื่องอดีตสองเรื่อง ดูว่าเรื่องไหนเกิดก่อน เรื่องนั้นใช้ had + V3' },
      {
        type: 'compare',
        title: 'Past Simple กับ Present Perfect',
        left: {
          title: 'Past Simple (V2)',
          points: ['ระบุเวลาอดีตที่จบแล้ว', 'I **sent** it yesterday. ฉันส่งเมื่อวาน', 'คำใบ้ yesterday, ago, last week, in 2020']
        },
        right: {
          title: 'Present Perfect (has/have + V3)',
          points: ['ยังเกี่ยวกับตอนนี้ หรือไม่ระบุว่าเมื่อไร', 'I **have** already **sent** it. ฉันส่งไปแล้ว', 'คำใบ้ since, for, so far, already, yet']
        },
        verdict: 'มีเวลาอดีตชัดเจน ให้ใช้ V2',
        explain: ['สองแบบนี้แปลไทยว่า แล้ว ได้เหมือนกัน จึงต้องดูคำบอกเวลา'],
        level: 'extra'
      },
      {
        type: 'table',
        title: 'will, be going to และความจริงทั่วไป',
        columns: ['รูป', 'ใช้เมื่อ', 'ตัวอย่างและคำแปล'],
        rows: [
          ['**will + V1**', 'ตัดสินใจตอนพูด คาดเดา หรือสัญญา', 'I **will help** you. ฉันจะช่วยคุณ'],
          ['**be going to + V1**', 'วางแผนไว้ หรือเห็นหลักฐานตรงหน้า', 'Look at the clouds. It **is going to rain**. ดูเมฆสิ ฝนกำลังจะตก'],
          ['**V1 / V-s**', 'ความจริงทั่วไป', 'Water **boils** at 100 degrees Celsius. น้ำเดือดที่ 100 องศาเซลเซียส']
        ],
        level: 'extra'
      },
      {
        type: 'table',
        title: 'since for already yet ever just',
        columns: ['คำ', 'กติกา', 'ตัวอย่างและคำแปล'],
        rows: [
          ['since', 'จุดเริ่ม', 'since Monday ตั้งแต่วันจันทร์'],
          ['for', 'ระยะเวลา', 'for two hours เป็นเวลาสองชั่วโมง'],
          ['already', 'บอกเล่า หน้า V3', 'I have **already** eaten. ฉันกินแล้ว'],
          ['yet', 'คำถามหรือปฏิเสธ ท้ายประโยค', 'Has he left **yet**? เขาออกไปหรือยัง'],
          ['ever', 'เคย ใช้ในคำถาม', 'Have you **ever** been there? คุณเคยไปที่นั่นไหม'],
          ['just', 'เพิ่งจะ', 'She has **just** called. เธอเพิ่งโทรมา']
        ],
        level: 'extra'
      }
    ],
    traps: [
      { wrong: 'We have finished the report yesterday.', right: 'มี yesterday ใช้ V2: We **finished** the report yesterday. เราทำรายงานเสร็จเมื่อวาน' },
      { wrong: 'He lives here since 2020.', right: 'since คือถึงปัจจุบัน: He **has lived** here since 2020. เขาอยู่ที่นี่ตั้งแต่ปี 2020' },
      { wrong: 'She has worked here since three years.', right: 'three years เป็นระยะเวลา ใช้ **for** three years. เธอทำงานที่นี่มาสามปี' },
      { wrong: 'I will call you when I will arrive.', right: 'หลัง when ที่พูดถึงอนาคตใช้ present: when I **arrive**. ฉันจะโทรหาเมื่อฉันไปถึง' },
      { wrong: 'The bus left when we arrived. เพื่อบอกว่ารถออกไปก่อนหน้านั้นแล้ว', right: 'เกิดก่อนใช้ **had left**: The bus **had left** when we arrived. รถออกไปแล้วตอนเราถึง' }
    ],
    check: [
      { q: 'คำว่า ago ใช้กับรูปกริยาใด', a: '**V2** เช่น He left an hour ago. เขาออกไปเมื่อหนึ่งชั่วโมงก่อน' },
      { q: 'since กับ for ตามด้วยอะไร', a: 'since ตามด้วย**จุดเริ่ม** ส่วน for ตามด้วย**ระยะเวลา**' },
      { q: 'เรื่องยาวที่ถูกเรื่องสั้นแทรกในอดีตใช้อะไร', a: '**was/were + V-ing** ส่วนเรื่องสั้นใช้ V2' },
      { q: 'by the end of next year ใช้รูปใด', a: '**will have + V3** จะเสร็จก่อนสิ้นปีหน้า' },
      { q: 'yet อยู่ในประโยคแบบใด', a: '**คำถามหรือปฏิเสธ** เช่น He hasn\'t replied yet. เขายังไม่ตอบ' },
      { q: 'หลัง as soon as ในเรื่องอนาคตใช้ will ไหม', a: 'ไม่ใช้ ใช้ **present simple** เช่น as soon as it ends ทันทีที่จบ' }
    ],
    quiz: [
      {
        q: 'Our section ___ three new officers so far this year.',
        choices: ['hires', 'has hired', 'is hired', 'was hiring'],
        answer: 1,
        why: 'แปล: ปีนี้ฝ่ายของเรารับเจ้าหน้าที่ใหม่แล้วสามคน so far แปลว่าจนถึงตอนนี้ ใช้ has + V3 hires เป็นกิจวัตร is hired แปลว่าถูกจ้าง was hiring คือกำลังจ้างในอดีต'
      },
      {
        q: 'While the clerk ___ the files, the lights went out.',
        choices: ['will be sorting', 'has sorted', 'is sorting', 'was sorting'],
        answer: 3,
        why: 'แปล: ขณะที่เสมียนกำลังจัดแฟ้ม ไฟก็ดับ went เป็นอดีต เรื่องยาวใช้ was + V-ing อีกสามข้อเป็นอนาคตหรือปัจจุบัน'
      },
      {
        q: 'The committee ___ the proposal two days ago.',
        choices: ['rejected', 'has rejected', 'rejects', 'had been rejected'],
        answer: 0,
        why: 'แปล: คณะกรรมการปฏิเสธข้อเสนอเมื่อสองวันก่อน ago ใช้ V2 has rejected ใช้กับ ago ไม่ได้ rejects เป็นเรื่องประจำ had been rejected แปลว่าถูกปฏิเสธ'
      },
      {
        q: 'By the end of next month, we ___ all the equipment.',
        choices: ['tested', 'have tested', 'will have tested', 'had been testing'],
        answer: 2,
        why: 'แปล: ภายในสิ้นเดือนหน้า เราจะทดสอบอุปกรณ์ครบแล้ว by + อนาคตใช้ will have + V3 อีกสามข้อไม่ใช่อนาคต'
      },
      {
        q: 'Please wait here until the officer ___ your name.',
        choices: ['will call', 'calls', 'called', 'had called'],
        answer: 1,
        why: 'แปล: โปรดรอที่นี่จนกว่าเจ้าหน้าที่จะเรียกชื่อคุณ หลัง until ที่พูดถึงอนาคตใช้ present simple will call ใช้หลัง until ไม่ได้ อีกสองข้อเป็นอดีต'
      },
      {
        q: 'When we reached the hall, the ceremony ___ already begun, so we missed the first speech.',
        choices: ['has', 'was', 'will', 'had'],
        answer: 3,
        why: 'แปล: ตอนเราถึงห้องประชุม พิธีเริ่มไปแล้ว เราจึงพลาดคำกล่าวแรก พิธีเริ่มก่อน reached ใช้ had + V3 has เป็นปัจจุบัน was และ will ใช้กับ begun ในความหมายนี้ไม่ได้'
      }
    ],
    summary: 'หา **คำบอกเวลา** ก่อน · usually **V-s** · now **be V-ing** · ago V2 · since/for has/have V3 · เรื่องก่อนในอดีต had V3 · by + อนาคต will have V3 · หลัง as soon as ใช้ present · จบด้วยการตรวจประธาน'
  },
  {
    slug: 'kp-english-3',
    chapterNo: 3,
    sectionType: 'chapter',
    title: 'ประธานกับกริยา',
    kicker: 'บทที่ 3 · Agreement ให้ตรงกัน',
    heroTitle: 'ประธานกับกริยา',
    lead: 'หาประธานตัวจริงให้เจอ แล้วเลือกกริยาเอกพจน์หรือพหูพจน์',
    goals: ['แยกเอกพจน์กับพหูพจน์ของประธานและกริยา', 'ตัดส่วนขยายออกเพื่อหาประธานตัวจริง', 'ใช้กฎ each, neither ... nor และ a number of', 'รู้คำนามที่หน้าตาหลอก เช่น news และ police'],
    story: [
      'ภาษาอังกฤษมีกติกาว่าประธานกับกริยาต้องเป็นพวกเดียวกัน คนเดียวใช้กริยา**เอกพจน์** หลายคนใช้กริยา**พหูพจน์** กติกานี้เรียกว่า **Subject-Verb Agreement**',
      'จุดงงคือ s อยู่สลับกัน คำนามหลายสิ่งเติม s เช่น officers แต่กริยาของประธานคนเดียวกลับเติม s เช่น The officer **works** เจ้าหน้าที่คนนั้นทำงาน',
      'โจทย์เอาคำนามหลายตัวมาวางคั่นไว้ให้หลง เหมือนมีคนยืนบังเจ้านาย ให้**เชิญคนที่บังออกไปก่อน** แล้วกริยาจะเลือกง่ายทันที'
    ],
    quick: [
      'กริยาเอกพจน์: **is, was, has, V-s** · พหูพจน์: **are, were, have, V1**',
      'ตัดวลีหลัง of, with, as well as, together with ออกก่อนหาประธาน',
      '**Each, every, everyone** และ **one of** ใช้กริยาเอกพจน์',
      '**Neither A nor B / either A or B** กริยาตาม **B** ตัวใกล้กริยา',
      '**The number of** เอกพจน์ · **A number of** พหูพจน์',
      'นามนับไม่ได้ เช่น information, equipment ใช้**เอกพจน์**',
      'ประธานเป็น **V-ing** เรื่องเดียว ใช้กริยาเอกพจน์'
    ],
    formula: { label: 'หาประธานตัวจริง', value: 'ตัดตัวคั่น → ดูตัวหลัก → เลือกกริยา', note: 'ตัวคั่นคือ of ..., with ..., as well as ... และประโยคขยาย who/which/that' },
    recall: [
      { label: 'เอกพจน์', value: 'คนเดียว สิ่งเดียว หรือ**นับไม่ได้**' },
      { label: 'พหูพจน์', value: 'ตั้งแต่สองคนหรือสองสิ่งขึ้นไป' },
      { label: 'A and B', value: 'สองคนหรือสองสิ่ง ใช้**พหูพจน์**' },
      { label: 'nor / or', value: 'ดูคำ**หลัง** nor / or' },
      { label: 'both', value: 'both A and B ใช้**พหูพจน์**' }
    ],
    blocks: [
      {
        type: 'table',
        title: 'กริยาคู่เอกพจน์และพหูพจน์',
        columns: ['ประธาน', 'กริยา', 'ตัวอย่างและคำแปล'],
        rows: [
          ['เอกพจน์ he, she, it, the officer', 'is, was, has, does, **V-s**', 'The officer **works** here. เจ้าหน้าที่ทำงานที่นี่'],
          ['พหูพจน์ we, they, the officers', 'are, were, have, do, **V1**', 'The officers **work** here. เจ้าหน้าที่หลายคนทำงานที่นี่'],
          ['I', 'am, was, have, do, V1', 'I **am** ready. ฉันพร้อม'],
          ['you', 'are, were, have, do, V1', 'You **are** early. คุณมาก่อนเวลา']
        ],
        explain: ['**เอกพจน์** คือหนึ่งคนหรือหนึ่งสิ่ง **พหูพจน์** คือหลายคนหรือหลายสิ่ง']
      },
      {
        type: 'diagram',
        title: 'วิธีหาประธานตัวจริง',
        diagram: {
          kind: 'flow',
          steps: [
            { title: 'หาช่องกริยา', sub: 'ตัวเลือกเป็น is/are, has/have' },
            { title: 'ตัดตัวคั่น', sub: 'of ..., with ..., who ..., which ...' },
            { title: 'เหลือคำนามหลัก', sub: 'คำนี้คือประธาน', tone: 'main' },
            { title: 'ดูกฎพิเศษ', sub: 'each, nor, number of' },
            { title: 'เลือกกริยา', sub: 'แล้วตรวจ tense', tone: 'warm' }
          ]
        },
        foot: 'คำนามที่อยู่ติดช่องว่างอาจไม่ใช่ประธาน'
      },
      {
        type: 'table',
        title: 'กฎที่ต้องจำ',
        columns: ['รูปประธาน', 'กริยา', 'ตัวอย่างและคำแปล'],
        rows: [
          ['each of / one of + นามพหูพจน์', '**เอกพจน์**', 'One of the files **is** missing. แฟ้มหนึ่งหายไป'],
          ['every, everyone, someone, nobody', '**เอกพจน์**', 'Everyone **knows** the rule. ทุกคนรู้กฎ'],
          ['A and B / both A and B', '**พหูพจน์**', 'The form and the fee **are** required. ต้องใช้แบบฟอร์มและค่าธรรมเนียม'],
          ['A, together with B / as well as B', 'ตาม **A**', 'The manager, together with his assistants, **is** here. ผู้จัดการอยู่ที่นี่พร้อมผู้ช่วย'],
          ['either A or B / neither A nor B', 'ตาม **B**', 'Neither the forms nor the letter **has** arrived. ทั้งแบบฟอร์มและจดหมายยังไม่มาถึง'],
          ['the number of + นามพหูพจน์', '**เอกพจน์**', 'The number of visitors **is** rising. จำนวนผู้มาเยือนเพิ่มขึ้น'],
          ['a number of + นามพหูพจน์', '**พหูพจน์**', 'A number of visitors **are** waiting. ผู้มาเยือนหลายคนกำลังรอ']
        ]
      },
      {
        type: 'steps',
        title: 'ตัวอย่างง่าย: มี of คั่น',
        items: [
          { title: 'โจทย์', desc: 'The list of applicants ___ on the board. (is / are / have / were)' },
          { title: 'ตัดตัวคั่น', desc: 'ตัด **of applicants** ของผู้สมัคร เหลือ **The list**' },
          { title: 'ดูจำนวน', desc: 'list รายชื่อฉบับเดียว เป็นเอกพจน์' },
          { title: 'ตอบ', desc: '**is** · are, have, were ใช้กับพหูพจน์ · แปล: รายชื่อผู้สมัครอยู่บนกระดาน' }
        ]
      },
      {
        type: 'steps',
        title: 'ตัวอย่างกลาง: together with',
        items: [
          { title: 'โจทย์', desc: 'The director, together with two officers, ___ the site every month. (visit / visits / are visiting / have visited)' },
          { title: 'ตัดตัวคั่น', desc: 'ส่วนระหว่างจุลภาคเป็นส่วนแทรก เหลือ **The director**' },
          { title: 'ดูเวลา', desc: 'every month คือทำเป็นประจำ ใช้ Present Simple' },
          { title: 'ตรวจประธาน', desc: 'The director คนเดียว กริยาเติม s' },
          { title: 'ตอบ', desc: '**visits** · อีกสามตัวใช้กับประธานพหูพจน์ · แปล: ผู้อำนวยการพร้อมเจ้าหน้าที่สองคนไปดูสถานที่ทุกเดือน' }
        ]
      },
      {
        type: 'steps',
        title: 'ตัวอย่างระดับสอบ: สองกฎในข้อเดียว',
        items: [
          { title: 'โจทย์', desc: 'Neither the director nor the officers who work upstairs ___ the notice yet. (has read / have read / is reading / reads)' },
          { title: 'ตัดประโยคขยาย', desc: 'ตัด **who work upstairs** ที่ทำงานชั้นบน' },
          { title: 'ใช้กฎ nor', desc: 'ดูตัวหลัง nor คือ **the officers** เป็นพหูพจน์' },
          { title: 'ดูคำบอกเวลา', desc: '**yet** ใช้ Present Perfect คือ has/have + V3' },
          { title: 'ตอบ', desc: '**have read** · has read ไม่ตรงประธาน is reading และ reads ก็เป็นเอกพจน์ · แปล: ทั้งผู้อำนวยการและเจ้าหน้าที่ชั้นบนยังไม่ได้อ่านประกาศ' }
        ]
      },
      {
        type: 'steps',
        title: 'ตัวอย่างอีก 4 แบบ',
        items: [
          { title: 'each of', desc: 'Each of the officers ___ a badge. each คือแต่ละคน → **has** เจ้าหน้าที่แต่ละคนมีบัตร' },
          { title: 'the number of', desc: 'The number of complaints ___ fallen. พูดถึงจำนวนหนึ่งค่า → **has** จำนวนเรื่องร้องเรียนลดลงแล้ว' },
          { title: 'a number of', desc: 'A number of complaints ___ been solved. แปลว่าหลายเรื่อง → **have** เรื่องร้องเรียนหลายเรื่องได้รับการแก้แล้ว' },
          { title: 'นามนับไม่ได้', desc: 'The equipment in these rooms ___ old. (is / are) ตัด in these rooms เหลือ equipment → **is** อุปกรณ์ในห้องเหล่านี้เก่า' }
        ],
        explain: ['ตัวอย่างเหล่านี้ใช้ has/is กับ have/are เพื่อให้เห็นคู่ชัด']
      },
      { type: 'callout', tone: 'tip', title: 'เช็กเร็ว', body: 'เอามือปิดคำตั้งแต่ **of / with / who / which** ไปจนถึงช่องว่าง แล้วอ่านคำหน้าสุดต่อกับกริยา เช่น The list ... **is** ถ้าอ่านแล้วตรงพวกกันก็ไปต่อ · **ยกเว้น** a number of ใช้พหูพจน์ ส่วน most of, some of, all of ให้ดูคำนามหลัง of' },
      {
        type: 'table',
        title: 'คำที่หน้าตาหลอก',
        columns: ['คำ', 'กริยา', 'ตัวอย่างและคำแปล'],
        rows: [
          ['news ข่าว', '**เอกพจน์**', 'The news **is** good. ข่าวดี'],
          ['police ตำรวจ', '**พหูพจน์**', 'The police **are** here. ตำรวจอยู่ที่นี่'],
          ['people ผู้คน', '**พหูพจน์**', 'Many people **use** the service. คนจำนวนมากใช้บริการ'],
          ['economics เศรษฐศาสตร์', '**เอกพจน์**', 'Economics **is** useful. เศรษฐศาสตร์มีประโยชน์'],
          ['data ข้อมูล', 'ใช้ได้ทั้งสองแบบในภาษาปัจจุบัน', 'The data **is/are** ready. ข้อมูลพร้อมแล้ว']
        ],
        explain: ['ดูความหมาย ไม่ใช่ดูแค่ตัว s ท้ายคำ'],
        level: 'extra'
      },
      {
        type: 'table',
        title: 'ปริมาณและประธานพิเศษ',
        columns: ['รูป', 'กติกา', 'ตัวอย่างและคำแปล'],
        rows: [
          ['most of / some of / all of', 'ดูคำนามหลัง of', 'Most of the work **is** done. งานส่วนใหญ่เสร็จแล้ว · Most of the rooms **are** full. ห้องส่วนใหญ่เต็ม'],
          ['V-ing เป็นประธาน', 'เอกพจน์', 'Checking the forms **takes** time. การตรวจแบบฟอร์มใช้เวลา'],
          ['เงิน ระยะเวลา ระยะทางก้อนเดียว', 'เอกพจน์', 'Two hours **is** enough. สองชั่วโมงก็พอ'],
          ['There is / There are', 'ดูคำนามข้างหลัง', 'There **are** two exits. มีทางออกสองทาง']
        ],
        level: 'extra'
      }
    ],
    traps: [
      { wrong: 'The number of projects have increased.', right: 'The number of = จำนวน เป็นเอกพจน์: **has** increased. จำนวนโครงการเพิ่มขึ้น' },
      { wrong: 'One of my friends are a lawyer.', right: 'ประธานคือ One: One of my friends **is** a lawyer. เพื่อนคนหนึ่งของฉันเป็นทนาย' },
      { wrong: 'The director, along with his assistants, are in the meeting.', right: 'along with เป็นส่วนแทรก: **is** in the meeting. ผู้อำนวยการประชุมอยู่พร้อมผู้ช่วย' },
      { wrong: 'Each of the rooms have a window.', right: 'each เป็นเอกพจน์: **has** a window. แต่ละห้องมีหน้าต่าง' },
      { wrong: 'The news are surprising.', right: 'news เป็นเอกพจน์: The news **is** surprising. ข่าวน่าประหลาดใจ' }
    ],
    check: [
      { q: 'กริยาเอกพจน์มีอะไรบ้าง', a: '**is, was, has, does, V-s**' },
      { q: 'as well as นับเป็นประธานเพิ่มไหม', a: '**ไม่นับ** กริยาตามประธานตัวหน้า' },
      { q: 'neither A nor B กริยาตามตัวใด', a: 'ตาม **B** ตัวที่ใกล้กริยา' },
      { q: 'a number of แปลว่าอะไร', a: '**หลาย** จึงใช้กริยาพหูพจน์' },
      { q: 'everyone ใช้ has หรือ have', a: '**has** เช่น Everyone has a key. ทุกคนมีกุญแจ' },
      { q: 'most of ดูคำไหน', a: 'ดู**คำนามหลัง of** นับไม่ได้ใช้เอกพจน์ พหูพจน์ใช้พหูพจน์' }
    ],
    quiz: [
      {
        q: 'The quality of these products ___ improved this year.',
        choices: ['have', 'has', 'are', 'were'],
        answer: 1,
        why: 'แปล: คุณภาพสินค้าเหล่านี้ดีขึ้นในปีนี้ ประธานคือ The quality เอกพจน์ have, are, were เป็นพหูพจน์ตามตัวหลอก products'
      },
      {
        q: 'Either the managers or the secretary ___ the key.',
        choices: ['have', 'are having', 'has', 'were'],
        answer: 2,
        why: 'แปล: ผู้จัดการหรือเลขานุการมีกุญแจ กริยาตาม the secretary จึงใช้ has อีกสามข้อใช้กับพหูพจน์'
      },
      {
        q: 'A number of residents ___ attending the meeting now.',
        choices: ['is', 'has', 'was', 'are'],
        answer: 3,
        why: 'แปล: ผู้อยู่อาศัยหลายคนกำลังเข้าประชุมอยู่ a number of ใช้พหูพจน์ is, has, was เป็นเอกพจน์'
      },
      {
        q: 'The information about the new rules ___ on page two.',
        choices: ['is', 'are', 'have', 'were'],
        answer: 0,
        why: 'แปล: ข้อมูลเกี่ยวกับกฎใหม่อยู่หน้าสอง information นับไม่ได้ ใช้เอกพจน์ อีกสามข้อใช้กับพหูพจน์'
      },
      {
        q: 'Filling in the two forms ___ only ten minutes.',
        choices: ['take', 'have taken', 'takes', 'are taking'],
        answer: 2,
        why: 'แปล: การกรอกแบบฟอร์มสองชุดใช้เวลาแค่สิบนาที ประธานคือ Filling in เป็นเรื่องเดียว จึงใช้ takes ตัวอื่นเป็นพหูพจน์ตามคำหลอก forms'
      },
      {
        q: 'The officer, as well as the two trainees, ___ invited yesterday.',
        choices: ['were', 'are', 'have been', 'was'],
        answer: 3,
        why: 'แปล: เจ้าหน้าที่ได้รับเชิญเมื่อวานพร้อมผู้ฝึกงานสองคน ประธานคือ The officer และ yesterday ใช้ was อีกสามข้อเป็นพหูพจน์'
      }
    ],
    summary: '**ตัดตัวคั่น** แล้วดูประธานจริง · each, one of, everyone = **เอกพจน์** · nor/or ตาม**ตัวหลัง** · the number of = เอกพจน์ · a number of = พหูพจน์ · นับไม่ได้ = เอกพจน์'
  },
  {
    slug: 'kp-english-4',
    chapterNo: 4,
    sectionType: 'chapter',
    title: 'Passive, gerund, infinitive',
    kicker: 'บทที่ 4 · รูปกริยา',
    heroTitle: 'Passive, gerund, infinitive',
    lead: 'ประธานทำเองหรือถูกทำ และหลังกริยาตัวแรกต้องใช้ V-ing หรือ to V1',
    goals: ['เลือก active หรือ passive ได้', 'ผัน be + V3 ให้ตรงเวลา', 'รู้ว่ากริยาใดตามด้วย V-ing หรือ to V1', 'แยก to ที่เป็นบุพบทออกจาก to หน้ากริยา'],
    story: [
      'ประโยค **active** คือประธานทำเอง เช่น เจ้าหน้าที่ตรวจเอกสาร ส่วน **passive** คือประธานถูกทำ เช่น เอกสารถูกตรวจ เอกสารตรวจตัวเองไม่ได้ จึงต้องใช้รูปพิเศษคือ **be + V3**',
      'อีกเรื่องคือเมื่อมีกริยาสองตัวต่อกัน ตัวหลังต้องแต่งตัว บางคำชอบ **V-ing** เช่น enjoy reading บางคำชอบ **to V1** เช่น decide to read',
      'V-ing ที่ใช้เป็นคำนามเรียกว่า **gerund** ส่วน to V1 เรียกว่า **infinitive** กริยาตัวหน้าเป็นคนเลือก เราจึงจำเป็นกลุ่ม'
    ],
    quick: [
      'ประธานถูกทำ → **be + V3** · มี by + ผู้ทำ เป็นคำใบ้',
      'อดีต **was/were + V3** · อนาคต **will be + V3**',
      'ตั้งแต่อดีตถึงตอนนี้ **has/have been + V3**',
      'enjoy, avoid, finish, mind, suggest + **V-ing**',
      'decide, plan, want, agree, hope + **to V1**',
      'หลังบุพบท in, for, of, without ใช้ **V-ing**',
      '**look forward to** และ **be used to** ตามด้วย V-ing',
      'หลัง will, can, must, should ใช้ **V1** เสมอ'
    ],
    formula: { label: 'สองคำถาม', value: 'ถูกทำ = be + V3 · หลังบุพบท = V-ing', note: 'ถามก่อนว่าประธานทำเองได้ไหม แล้วดูคำหน้าช่องว่าง' },
    recall: [
      { label: 'active', value: 'ประธาน**ทำเอง**' },
      { label: 'passive', value: 'ประธาน**ถูกทำ** be + V3' },
      { label: 'gerund', value: '**V-ing** ที่ใช้เป็นคำนาม' },
      { label: 'infinitive', value: '**to V1** หรือ V1' },
      { label: 'modal', value: 'will, can, must, should + **V1**' }
    ],
    blocks: [
      {
        type: 'table',
        title: 'คำใบ้ → ข้อแบบไหน',
        columns: ['คำใบ้', 'แบบ', 'สิ่งที่ต้องทำ'],
        rows: [
          ['ตัวเลือกมีทั้ง send และ be sent', 'Active / Passive', 'ถามว่าประธานทำเองได้ไหม'],
          ['มี by + คนหรือหน่วยงานที่ทำ', 'Passive', 'หา **be + V3**'],
          ['ตัวเลือกมี V1, V-ing, to V1', 'Gerund / Infinitive', 'ดูกริยาหรือบุพบทหน้าช่อง'],
          ['หน้าช่องเป็น in, for, of, by, without', 'Gerund', 'เลือก **V-ing**']
        ],
        explain: ['เริ่มจากตัวเลือก จะรู้ทันทีว่าโจทย์ถามเรื่องไหน']
      },
      {
        type: 'table',
        title: 'passive ตามเวลา',
        columns: ['เวลา', 'รูป', 'ตัวอย่างและคำแปล'],
        rows: [
          ['ปัจจุบัน ประจำ', 'am/is/are + V3', 'Forms **are checked** daily. แบบฟอร์มถูกตรวจทุกวัน'],
          ['กำลังทำ', 'is/are being + V3', 'The hall **is being cleaned**. หอประชุมกำลังถูกทำความสะอาด'],
          ['อดีต', 'was/were + V3', 'The road **was built** in 2019. ถนนถูกสร้างในปี 2019'],
          ['ถึงตอนนี้', 'has/have been + V3', 'The office **has been closed** since May. สำนักงานปิดตั้งแต่พฤษภาคม'],
          ['อนาคต', 'will be + V3', 'You **will be told** tomorrow. คุณจะได้รับแจ้งพรุ่งนี้'],
          ['หลัง can, must, should', 'V ช่วย + be + V3', 'IDs **must be shown**. ต้องแสดงบัตร']
        ],
        explain: ['เปลี่ยนแค่ **be** ตามเวลา ส่วนกริยาหลักเป็น **V3** เสมอ']
      },
      {
        type: 'diagram',
        title: 'กริยาหน้าเลือกตัวหลัง',
        diagram: {
          kind: 'matrix',
          cols: 3,
          cells: [
            {
              title: '+ V-ing',
              points: ['enjoy ชอบ, finish ทำเสร็จ, avoid เลี่ยง', 'mind รังเกียจ, suggest เสนอ, recommend แนะนำ', 'consider พิจารณา, delay / postpone เลื่อน'],
              tone: 'main'
            },
            {
              title: '+ to V1',
              points: ['decide ตัดสินใจ, plan วางแผน, agree ตกลง', 'want ต้องการ, hope หวัง, expect คาด', 'refuse ปฏิเสธ, fail ล้มเหลว, need จำเป็น, aim มุ่ง'],
              tone: 'soft'
            },
            {
              title: 'หลังบุพบท + V-ing',
              points: ['interested in สนใจ', 'responsible for รับผิดชอบ, capable of สามารถ', 'object to คัดค้าน, look forward to รอคอย, be used to เคยชิน, be committed to มุ่งมั่น'],
              tone: 'warm'
            }
          ]
        },
        foot: 'จำเป็นวลี เช่น avoid making mistakes หลีกเลี่ยงการทำผิด'
      },
      {
        type: 'diagram',
        title: 'วิธีทำสองคำถาม',
        diagram: {
          kind: 'flow',
          steps: [
            { title: 'ดูหน้าช่อง', sub: 'ประธาน กริยา หรือบุพบท' },
            { title: 'ถ้าเป็นประธาน', sub: 'ทำเอง = active · ถูกทำ = be + V3', tone: 'main' },
            { title: 'ถ้าเป็นกริยา', sub: 'จำกลุ่ม V-ing หรือ to V1' },
            { title: 'ถ้าเป็นบุพบท', sub: 'เลือก V-ing' },
            { title: 'ตรวจท้าย', sub: 'be ตรงเวลาและประธาน', tone: 'warm' }
          ]
        }
      },
      {
        type: 'steps',
        title: 'ตัวอย่างง่าย: หลังบุพบท',
        items: [
          { title: 'โจทย์', desc: 'She is interested in ___ English. (learn / learns / to learn / learning)' },
          { title: 'ดูหน้าช่อง', desc: 'หน้าช่องคือ **in** ซึ่งเป็นบุพบท' },
          { title: 'ใช้กฎ', desc: 'หลังบุพบทเป็น **V-ing**' },
          { title: 'ตอบ', desc: '**learning** · learn เป็น V1, learns เป็นกริยาเติม s, to learn เป็น infinitive จึงวางหลัง in ไม่ได้ · แปล: เธอสนใจเรียนภาษาอังกฤษ' }
        ]
      },
      {
        type: 'steps',
        title: 'ตัวอย่างกลาง: ถูกทำในอดีต',
        items: [
          { title: 'โจทย์', desc: 'The annual report ___ last Monday. (signed / signs / was signed / has signed)' },
          { title: 'ถามประธาน', desc: 'รายงานลงนามเองไม่ได้ จึง**ถูก**ลงนาม' },
          { title: 'ดูเวลา', desc: '**last Monday** เป็นอดีต ใช้ was/were และ report เอกพจน์ใช้ was' },
          { title: 'ตอบ', desc: '**was signed** · อีกสามข้อเป็น active แปลว่ารายงานเป็นผู้ลงนาม · แปล: รายงานประจำปีได้รับการลงนามเมื่อวันจันทร์ที่แล้ว' }
        ]
      },
      {
        type: 'steps',
        title: 'ตัวอย่างระดับสอบ: passive + since',
        items: [
          { title: 'โจทย์', desc: 'Both lifts ___ since the storm last week. (have repaired / were repairing / have been closed / has been closed)' },
          { title: 'ถามประธาน', desc: 'ลิฟต์ถูกปิด จึงใช้ passive ตัด have repaired และ were repairing' },
          { title: 'ดูเวลา', desc: '**since the storm last week** เริ่มในอดีตถึงตอนนี้ ใช้ Present Perfect คำว่า last week บอกแค่ว่าพายุเกิดเมื่อไร' },
          { title: 'ตรวจประธาน', desc: '**Both lifts** ลิฟต์ทั้งสองตัว เป็นพหูพจน์ ใช้ have' },
          { title: 'ตอบ', desc: '**have been closed** · แปล: ลิฟต์ทั้งสองตัวปิดมาตั้งแต่พายุสัปดาห์ที่แล้ว' }
        ]
      },
      {
        type: 'steps',
        title: 'ตัวอย่างอีก 5 แบบและเช็กเร็ว',
        items: [
          { title: 'อนาคตถูกทำ', desc: 'The results ___ by the board next week. ผลถูกประกาศ → **will be announced** คณะกรรมการจะประกาศผลสัปดาห์หน้า' },
          { title: 'กริยา + to V1', desc: 'We decided ___ the plan. decide อยู่กลุ่ม to V1 → **to change** เราตัดสินใจเปลี่ยนแผน' },
          { title: 'กริยา + V-ing', desc: 'Would you mind ___ the door? mind อยู่กลุ่ม V-ing → **closing** ช่วยปิดประตูได้ไหม' },
          { title: 'to เป็นบุพบท', desc: 'I look forward to ___ you. วลี look forward to → **meeting** ฉันรอคอยที่จะพบคุณ' },
          { title: 'เคยทำในอดีต', desc: 'He used to ___ here. used to ไม่มี be ตามด้วย V1 → **work** เขาเคยทำงานที่นี่' },
          { title: 'เช็กเร็ว', desc: 'passive ต้องมี**ทั้ง be และ V3** · มี by + เวลา เช่น by Friday แปลว่าไม่เกินวันศุกร์ ไม่ใช่ผู้ทำ' }
        ]
      },
      {
        type: 'compare',
        title: 'ใช้ได้สองแบบแต่ความหมายเปลี่ยน',
        left: {
          title: '+ V-ing',
          points: ['stop **smoking** เลิกสูบ', 'remember **sending** จำได้ว่าส่งไปแล้ว', 'try **restarting** ลองเริ่มใหม่ดู']
        },
        right: {
          title: '+ to V1',
          points: ['stop **to rest** หยุดเพื่อพัก', 'remember **to send** อย่าลืมส่ง', 'try **to finish** พยายามทำให้เสร็จ']
        },
        verdict: 'V-ing มองสิ่งที่ทำ to V1 มองสิ่งที่จะทำ',
        explain: ['forget ใช้แบบเดียวกับ remember: forget sending ลืมว่าเคยส่ง ส่วน forget to send ลืมส่ง'],
        level: 'extra'
      },
      {
        type: 'table',
        title: 'used to สามหน้า',
        columns: ['รูป', 'ความหมาย', 'ตัวอย่างและคำแปล'],
        rows: [
          ['**used to + V1**', 'เคยทำในอดีต', 'I **used to live** there. ฉันเคยอยู่ที่นั่น'],
          ['**be used to + V-ing**', 'เคยชิน', 'I **am used to working** late. ฉันชินกับการทำงานดึก'],
          ['**be used to + V1**', 'ถูกใช้เพื่อ', 'This machine **is used to print** cards. เครื่องนี้ใช้พิมพ์บัตร']
        ],
        explain: ['รูปที่สามเป็น passive ประธานคือสิ่งที่ถูกใช้ จึงต้องดูความหมาย'],
        level: 'extra'
      },
      {
        type: 'table',
        title: 'คำที่ใช้ passive ไม่ได้',
        columns: ['คำ', 'ความหมาย', 'ตัวอย่างและคำแปล'],
        rows: [
          ['happen', 'เกิดขึ้น', 'The accident **happened** here. อุบัติเหตุเกิดที่นี่'],
          ['arrive', 'มาถึง', 'The bus **arrived**. รถมาถึงแล้ว'],
          ['remain', 'คงอยู่', 'Prices **remain** stable. ราคายังคงที่']
        ],
        explain: ['กริยาที่ไม่มีกรรมรับโดยตรง เรียกว่า **intransitive verb** จึงไม่ทำเป็น passive'],
        level: 'extra'
      },
      {
        type: 'table',
        title: 'แปลง active เป็น passive',
        columns: ['ขั้น', 'ทำอะไร', 'ผล'],
        rows: [
          ['เริ่ม', 'ประโยค active', 'The Cabinet approved the plan. คณะรัฐมนตรีอนุมัติแผน'],
          ['1', 'ย้ายกรรมมาหน้า', 'The plan ...'],
          ['2', 'ใส่ be ตามเวลา approved = อดีต', 'The plan **was** ...'],
          ['3', 'กริยาเป็น V3', 'The plan was **approved** ...'],
          ['4', 'ใส่ผู้ทำถ้าจำเป็น', 'The plan was approved **by the Cabinet**. แผนได้รับอนุมัติจากคณะรัฐมนตรี']
        ],
        level: 'extra'
      }
    ],
    traps: [
      { wrong: 'The report was wrote by the analyst.', right: 'หลัง be ใน passive ใช้ V3: was **written**. รายงานเขียนโดยนักวิเคราะห์' },
      { wrong: 'We look forward to meet you.', right: 'to เป็นบุพบท: look forward to **meeting** you. เรารอคอยที่จะพบคุณ' },
      { wrong: 'They suggested to delay the project.', right: 'suggest + V-ing: suggested **delaying** the project. พวกเขาเสนอให้เลื่อนโครงการ' },
      { wrong: 'The building completed in 2023.', right: 'อาคารถูกสร้างเสร็จ: The building **was completed** in 2023. อาคารสร้างเสร็จในปี 2023' },
      { wrong: 'The accident was happened last night.', right: 'happen ไม่มี passive: The accident **happened** last night. อุบัติเหตุเกิดเมื่อคืน' },
      { wrong: 'You must to sign the form.', right: 'หลัง must ใช้ V1 ไม่มี to: You must **sign** the form. คุณต้องลงชื่อในแบบฟอร์ม' }
    ],
    check: [
      { q: 'passive มีส่วนประกอบใดขาดไม่ได้', a: '**be** และ **V3**' },
      { q: 'หลัง without ใช้รูปใด', a: '**V-ing** เช่น without asking โดยไม่ถาม' },
      { q: 'avoid ตามด้วยอะไร', a: '**V-ing** เช่น avoid driving หลีกเลี่ยงการขับรถ' },
      { q: 'plan ตามด้วยอะไร', a: '**to V1** เช่น plan to travel วางแผนเดินทาง' },
      { q: 'used to work กับ be used to working ต่างกันอย่างไร', a: '**เคยทำงาน** กับ **เคยชินกับการทำงาน**' },
      { q: 'by Monday แปลว่าใครทำไหม', a: 'ไม่ใช่ แปลว่า**ภายในวันจันทร์**' }
    ],
    quiz: [
      {
        q: 'All visitors ___ to wear a badge in this building.',
        choices: ['require', 'are required', 'requiring', 'have required'],
        answer: 1,
        why: 'แปล: ผู้มาเยือนทุกคนต้องติดบัตรในอาคารนี้ ผู้มาเยือนถูกกำหนดให้ทำ ใช้ are + V3 require และ have required เป็น active ซึ่งต้องมีกรรม requiring ขาด be'
      },
      {
        q: 'The officer apologized for ___ late.',
        choices: ['arrive', 'to arrive', 'arrived', 'arriving'],
        answer: 3,
        why: 'แปล: เจ้าหน้าที่ขอโทษที่มาสาย หลังบุพบท for ใช้ V-ing อีกสามรูปวางหลัง for ไม่ได้'
      },
      {
        q: 'The new law ___ by parliament next year.',
        choices: ['will be discussed', 'has been discussing', 'was discussed', 'is discussing'],
        answer: 0,
        why: 'แปล: กฎหมายใหม่จะถูกรัฐสภาพิจารณาปีหน้า กฎหมายถูกพิจารณาและเป็นอนาคต has been discussing และ is discussing เป็น active was discussed เป็นอดีต'
      },
      {
        q: 'They agreed ___ the cost equally.',
        choices: ['share', 'sharing', 'to share', 'for sharing'],
        answer: 2,
        why: 'แปล: พวกเขาตกลงแบ่งค่าใช้จ่ายเท่ากัน agree ตามด้วย to V1 รูปอื่นใช้ต่อจาก agree ตรง ๆ ไม่ได้'
      },
      {
        q: 'My aunt is used to ___ up early, so the morning shift is fine for her.',
        choices: ['get', 'getting', 'got', 'be getting'],
        answer: 1,
        why: 'แปล: ป้าของฉันชินกับการตื่นเช้า กะเช้าจึงไม่มีปัญหา be used to ในความหมายเคยชินใช้ V-ing อีกสามรูปใช้หลังบุพบท to ไม่ได้'
      },
      {
        q: 'The meeting room ___ at the moment, so please use Room 4.',
        choices: ['has been cleaning', 'is cleaning', 'has cleaned', 'is being cleaned'],
        answer: 3,
        why: 'แปล: ห้องประชุมกำลังถูกทำความสะอาด โปรดใช้ห้อง 4 at the moment และห้องถูกทำ ใช้ is being + V3 อีกสามข้อแปลว่าห้องเป็นผู้ทำความสะอาด'
      }
    ],
    summary: 'ประธานถูกทำ = **be + V3** ผัน be ตามเวลา · enjoy, avoid, mind, suggest + **V-ing** · decide, plan, agree + **to V1** · หลังบุพบท = V-ing · look forward to + V-ing · used to + V1 · modal + V1'
  },
  {
    slug: 'kp-english-5',
    chapterNo: 5,
    sectionType: 'chapter',
    title: 'If-clause',
    kicker: 'บทที่ 5 · ประโยคเงื่อนไข',
    heroTitle: 'If-clause',
    lead: 'ดูกริยาครึ่งที่โจทย์ให้มา แล้วเลือกกริยาอีกครึ่งให้เข้าคู่',
    goals: ['แยก If 4 แบบจากความหมายและกริยา', 'เติมครึ่งที่ขาดโดยดูครึ่งที่ให้มา', 'ใช้ unless และ otherwise ถูกต้อง', 'อ่านประโยคที่ตัด if ออกได้'],
    story: [
      '**If** แปลว่า ถ้า ประโยค if มีสองส่วน คือ **ส่วนเงื่อนไข** (ถ้าฝนตก) กับ **ส่วนผล** (เราจะย้ายงานเข้าห้อง) สลับหน้าหลังได้',
      'ภาษาไทยใช้ ถ้า...ก็... เหมือนกันหมด ไม่ว่าเป็นไปได้จริงหรือเพ้อฝัน แต่ภาษาอังกฤษเปลี่ยนกริยา ยิ่งไกลความจริง **กริยายิ่งถอยไปอดีต**',
      'คิดเหมือนรองเท้าหนึ่งคู่ เห็นข้างหนึ่งก็รู้ว่าอีกข้างหน้าตาอย่างไร เห็น **will** ก็หา present เห็น **would** ก็หา V2'
    ],
    quick: [
      'ความจริงเสมอ: **If + V1, V1**',
      'เป็นไปได้ในอนาคต: **If + V1, will + V1**',
      'สมมติไม่จริงตอนนี้: **If + V2 / were, would + V1**',
      'สมมติไม่จริงในอดีต: **If + had V3, would have V3**',
      'ส่วน if ที่พูดเงื่อนไขอนาคต **ไม่ใส่ will**',
      '**unless = if ... not** จึงไม่ใส่ not ซ้ำ',
      '**otherwise** แปลว่า มิฉะนั้น ใช้ขึ้นประโยคผล'
    ],
    formula: { label: 'จำเป็นคู่', value: 'V1 + will · V2 + would · had V3 + would have', note: 'ตัวหน้าคือส่วน if ตัวหลังคือส่วนผล' },
    recall: [
      { label: 'แบบ 0', value: 'V1 + V1 **ความจริง**' },
      { label: 'แบบ 1', value: 'V1 + will **เป็นไปได้**' },
      { label: 'แบบ 2', value: 'V2 + would **ไม่จริงตอนนี้**' },
      { label: 'แบบ 3', value: 'had V3 + would have V3 **ไม่จริงในอดีต**' },
      { label: 'were', value: 'แบบ 2 ใช้ **were** ได้กับทุกประธาน' }
    ],
    blocks: [
      {
        type: 'table',
        title: 'If 4 แบบ',
        columns: ['แบบ', 'โครงสร้าง', 'ตัวอย่างและคำแปล'],
        rows: [
          ['**0** ความจริง', 'If + V1, V1', 'If you heat ice, it **melts**. ถ้าให้ความร้อนน้ำแข็ง มันจะละลาย'],
          ['**1** เป็นไปได้', 'If + V1, will + V1', 'If it **rains**, we **will move** inside. ถ้าฝนตก เราจะย้ายเข้าข้างใน'],
          ['**2** ไม่จริงตอนนี้', 'If + V2 / were, would + V1', 'If I **were** rich, I **would travel**. ถ้าฉันรวย ฉันจะเดินทาง (จริง ๆ ไม่รวย)'],
          ['**3** ไม่จริงในอดีต', 'If + had V3, would have + V3', 'If he **had left** early, he **would have caught** the bus. ถ้าเขาออกเร็ว เขาคงทันรถ (จริง ๆ ไม่ทัน)']
        ],
        explain: ['แบบ 1 ใช้ can, may, must หรือคำสั่งในส่วนผลได้ เช่น If you need help, **call** me. ถ้าต้องการความช่วยเหลือ โทรหาฉัน']
      },
      {
        type: 'diagram',
        title: 'เห็นครึ่งนี้ เติมครึ่งนั้น',
        diagram: {
          kind: 'matrix',
          cols: 2,
          cells: [
            {
              title: 'ส่วนผลมี will',
              points: ['ส่วน if ใช้ **V1 / V-s**'],
              tone: 'main'
            },
            {
              title: 'ส่วนผลมี would + V1',
              points: ['ส่วน if ใช้ **V2 / were**'],
              tone: 'soft'
            },
            {
              title: 'ส่วนผลมี would have + V3',
              points: ['ส่วน if ใช้ **had + V3**'],
              tone: 'warm'
            },
            {
              title: 'ส่วนผลเป็นความจริง V1',
              points: ['ส่วน if ใช้ **V1 / V-s**'],
              tone: 'soft'
            }
          ]
        },
        foot: 'โจทย์ให้ส่วน if มาก็ใช้ตารางเดียวกันย้อนกลับ'
      },
      {
        type: 'diagram',
        title: 'วิธีทำข้อ if',
        diagram: {
          kind: 'flow',
          steps: [
            { title: 'หาส่วนที่ให้กริยาครบ', sub: 'ขีดเส้นใต้กริยานั้น' },
            { title: 'บอกแบบ', sub: '0, 1, 2 หรือ 3', tone: 'main' },
            { title: 'เติมคู่ของมัน', sub: 'จากตาราง' },
            { title: 'ตรวจ passive และประธาน', sub: 'ถูกทำต้องมี be + V3', tone: 'warm' }
          ]
        }
      },
      {
        type: 'steps',
        title: 'ตัวอย่างง่าย: แบบ 1',
        items: [
          { title: 'โจทย์', desc: 'If she ___ the form today, she will get the card tomorrow. (submits / will submit / submitted / had submitted)' },
          { title: 'ดูครึ่งที่ให้มา', desc: 'ส่วนผลมี **will get** เป็นแบบ 1' },
          { title: 'เติมคู่', desc: 'ส่วน if ใช้ present และ she เติม s' },
          { title: 'ตอบ', desc: '**submits** · will submit ไม่ใช้ในส่วน if นี้ · submitted คู่กับ would · had submitted คู่กับ would have · แปล: ถ้าเธอยื่นแบบฟอร์มวันนี้ เธอจะได้บัตรพรุ่งนี้' }
        ]
      },
      {
        type: 'steps',
        title: 'ตัวอย่างกลาง: แบบ 2',
        items: [
          { title: 'โจทย์', desc: 'If I ___ the director, I would hire more staff. (am / will be / were / had been)' },
          { title: 'ดูครึ่งที่ให้มา', desc: 'ส่วนผลมี **would hire** คือ would + V1' },
          { title: 'แปลความจริง', desc: 'ความจริงตอนนี้ฉันไม่ได้เป็นผู้อำนวยการ' },
          { title: 'ตอบ', desc: '**were** · am และ will be ไม่คู่กับ would ในแบบนี้ had been คู่กับ would have · แปล: ถ้าฉันเป็นผู้อำนวยการ ฉันจะรับคนเพิ่ม' }
        ]
      },
      {
        type: 'steps',
        title: 'ตัวอย่างระดับสอบ: แบบ 3 ถูกทำ',
        items: [
          { title: 'โจทย์', desc: 'If the problem had been reported last week, the accident ___ last night. (will be avoided / would avoid / would have avoided / would have been avoided)' },
          { title: 'ดูครึ่งที่ให้มา', desc: 'ส่วน if เป็น **had been reported** และผลคือ last night จึงเป็นแบบ 3' },
          { title: 'หาคู่', desc: 'would have + V3 ตัด will be avoided กับ would avoid' },
          { title: 'ดูผู้กระทำ', desc: 'อุบัติเหตุหลีกเลี่ยงตัวเองไม่ได้ ต้อง**ถูก**หลีกเลี่ยง ใช้ been + V3' },
          { title: 'ตอบ', desc: '**would have been avoided** · แปล: ถ้ามีการแจ้งปัญหาเมื่อสัปดาห์ก่อน อุบัติเหตุเมื่อคืนคงหลีกเลี่ยงได้' }
        ]
      },
      {
        type: 'steps',
        title: 'ตัวอย่าง unless, otherwise และประโยคที่ตัด if',
        items: [
          { title: 'unless ง่าย', desc: '___ you show your ID, you cannot enter. (Unless / If / Because / So) ความหมายคือถ้าไม่แสดงบัตรก็เข้าไม่ได้ → **Unless** คุณเข้าไม่ได้เว้นแต่แสดงบัตร' },
          { title: 'otherwise', desc: 'Please register today; ___, you will lose your seat. หลัง ; และแปลว่ามิฉะนั้น → **otherwise** โปรดลงทะเบียนวันนี้ มิฉะนั้นจะเสียที่นั่ง' },
          { title: 'ตัด if แบบ 1', desc: '___ you need help, please call us. (Should / Had / Would / Unless) เห็นประธานตามด้วย V1 และไม่มี ? → **Should** = If you should need หากต้องการความช่วยเหลือ โปรดโทรหาเรา' },
          { title: 'ตัด if แบบ 3', desc: '___ we known the truth, we would have acted. มี known และ would have → **Had** = If we had known ถ้าเรารู้ความจริง เราคงลงมือทำ' }
        ],
        explain: ['การย้ายกริยาช่วยมาหน้าประธานเรียกว่า **inversion** แปลว่าสลับตำแหน่ง']
      },
      { type: 'callout', tone: 'tip', title: 'เช็กเร็ว', body: '**will หรือ would สองข้างไหม** ถ้ามีในส่วน if ของแบบที่เรียนให้สงสัยว่าผิด · **คู่ถูกไหม** V1 กับ will, V2 กับ would, had V3 กับ would have · ระวัง **Unless ... not** ที่ซ้อนปฏิเสธ' },
      {
        type: 'compare',
        title: 'แบบ 2 กับแบบ 3',
        left: {
          title: 'แบบ 2 ตอนนี้',
          points: ['If I **knew** his number, I **would call** him now.', 'ถ้ารู้เบอร์เขา ฉันจะโทรตอนนี้', 'ความจริง: ตอนนี้ไม่รู้']
        },
        right: {
          title: 'แบบ 3 อดีต',
          points: ['If I **had known** his number, I **would have called** him yesterday.', 'ถ้ารู้เบอร์เขา เมื่อวานฉันคงโทร', 'ความจริง: ตอนนั้นไม่รู้']
        },
        verdict: 'คำว่า now กับ yesterday ช่วยแยก',
        explain: ['ทั้งสองแบบไม่จริง ต่างกันที่เวลา'],
        level: 'extra'
      },
      {
        type: 'table',
        title: 'คำที่แปลใกล้ if',
        columns: ['คำ', 'ความหมาย', 'ตัวอย่างและคำแปล'],
        rows: [
          ['provided that', 'โดยมีเงื่อนไขว่า', 'You may enter **provided that** you have a pass. คุณเข้าได้หากมีบัตรผ่าน'],
          ['as long as', 'ตราบเท่าที่', 'You can stay **as long as** you are quiet. คุณอยู่ได้ตราบที่เงียบ'],
          ['in case', 'เผื่อว่า', 'Take an umbrella **in case** it rains. เอาร่มไปเผื่อฝนตก']
        ],
        level: 'extra'
      }
    ],
    traps: [
      { wrong: 'If it will rain tomorrow, the event will be cancelled.', right: 'ส่วน if ใช้ present: If it **rains** tomorrow, ... ถ้าพรุ่งนี้ฝนตก งานจะถูกยกเลิก' },
      { wrong: 'Unless you do not hurry, you will be late.', right: 'unless มี not แล้ว: **Unless you hurry**, you will be late. ถ้าไม่รีบจะสาย' },
      { wrong: 'If I would be you, I would apply.', right: 'แบบ 2: If I **were** you, I would apply. ถ้าฉันเป็นคุณ ฉันจะสมัคร' },
      { wrong: 'If she had studied, she would passed.', right: 'แบบ 3: she **would have passed**. ถ้าเธออ่านหนังสือ เธอคงสอบผ่าน' },
      { wrong: 'If I had his number, I would have called him right now.', right: 'สมมติผลตอนนี้: I **would call** him right now. ถ้าฉันมีเบอร์เขา ฉันจะโทรหาเขาเดี๋ยวนี้' }
    ],
    check: [
      { q: 'เห็น would have + V3 ส่วน if ใช้อะไร', a: '**had + V3**' },
      { q: 'เห็น would + V1 ส่วน if ใช้อะไร', a: '**V2** หรือ were' },
      { q: 'ความจริงวิทยาศาสตร์ใช้แบบใด', a: 'แบบ **0** เช่น If you mix blue and yellow, you get green. ผสมฟ้ากับเหลืองได้เขียว' },
      { q: 'unless แปลว่าอะไร', a: '**ถ้าไม่ / เว้นแต่**' },
      { q: 'Had we known ... คือ if แบบใด', a: '**แบบ 3** = If we had known' },
      { q: 'Should you have any questions แปลว่าอะไร', a: '**หากคุณมีคำถาม** ไม่ใช่ประโยคถาม' }
    ],
    quiz: [
      {
        q: 'If the bus ___ late again tomorrow, I will take a taxi.',
        choices: ['will be', 'is', 'were being', 'had been'],
        answer: 1,
        why: 'แปล: ถ้าพรุ่งนี้รถมาสายอีก ฉันจะนั่งแท็กซี่ ส่วนผลมี will ใช้ is will be ไม่ใช้ในส่วน if were being เป็นสมมติ had been คู่กับ would have'
      },
      {
        q: 'If we had a bigger room, we ___ more guests now.',
        choices: ['invite', 'will invite', 'could invite', 'have invited'],
        answer: 2,
        why: 'แปล: ถ้ามีห้องใหญ่กว่านี้ เราก็เชิญแขกได้มากกว่านี้ ส่วน if เป็น V2 จึงใช้ would/could + V1 ตัวอื่นไม่เข้าคู่แบบ 2'
      },
      {
        q: 'If Nida had checked the email yesterday, she ___ the meeting.',
        choices: ['would not have been missed', 'does not miss', 'has not missed', 'would not have missed'],
        answer: 3,
        why: 'แปล: ถ้าเมื่อวานนิดาเช็กอีเมล เธอคงไม่พลาดประชุม had + V3 คู่กับ would have + V3 does not miss และ has not missed ไม่เข้าคู่ ส่วน would not have been missed เป็น passive จึงตามด้วยกรรม the meeting ไม่ได้'
      },
      {
        q: 'You cannot use the library computers ___ you have a membership card.',
        choices: ['unless', 'otherwise', 'because', 'so'],
        answer: 0,
        why: 'แปล: คุณใช้คอมพิวเตอร์ห้องสมุดไม่ได้ เว้นแต่มีบัตรสมาชิก otherwise ใช้เชื่อมแบบนี้ไม่ได้ because ขัดความหมาย so แปลว่าดังนั้น'
      },
      {
        q: '___ you require more details, please contact Ms. Orn.',
        choices: ['Had', 'Should', 'Would', 'Unless'],
        answer: 1,
        why: 'แปล: หากต้องการรายละเอียดเพิ่ม โปรดติดต่อคุณอร Should + ประธาน + V1 = If Had ต้องตามด้วย V3 Would ใช้รูปนี้แทน if ไม่ได้ Unless แปลว่าถ้าไม่ต้องการ ซึ่งขัดกับให้ติดต่อ'
      },
      {
        q: 'If you press this button, the machine ___. It works this way every time.',
        choices: ['stopped', 'had stopped', 'stops', 'would have stopped'],
        answer: 2,
        why: 'แปล: กดปุ่มนี้เครื่องหยุด เป็นแบบนี้ทุกครั้ง เป็นความจริง ใช้ V1 และ machine เติม s อีกสามรูปเป็นอดีตหรือสมมติอดีต'
      }
    ],
    summary: '**V1 + V1** ความจริง · **V1 + will** เป็นไปได้ · **V2 + would** ไม่จริงตอนนี้ · had V3 + would have V3 ไม่จริงในอดีต · unless = ถ้าไม่ · otherwise = มิฉะนั้น'
  },
  {
    slug: 'kp-english-6',
    chapterNo: 6,
    sectionType: 'chapter',
    title: 'Relative clause และเปรียบเทียบ',
    kicker: 'บทที่ 6 · ขยายความและเทียบกัน',
    heroTitle: 'Relative clause และเปรียบเทียบ',
    lead: 'เลือก who which whose where และใช้ขั้นกว่า ขั้นสุดให้ถูก',
    goals: ['เลือกคำเชื่อมขยายคำนามจากสิ่งที่ขาดหลังช่อง', 'ย่อประโยคขยายเป็น V-ing หรือ V3 ได้', 'ใช้ขั้นกว่า ขั้นสุด และ as ... as ถูกต้อง', 'รู้คำเปรียบเทียบที่ผันพิเศษ'],
    story: [
      'เวลาพูดว่า เจ้าหน้าที่**ที่**ช่วยฉัน คำว่า ที่ เชื่อมคนกับประโยคขยาย ภาษาอังกฤษใช้ **who, which, whose, where** ประโยคขยายนี้เรียกว่า **relative clause**',
      'ภาษาไทยมีคำว่า ที่ คำเดียว แต่ภาษาอังกฤษต้องดูสองอย่าง คือ**ข้างหน้าเป็นคนหรือของ** และ**ข้างหลังยังขาดอะไร**',
      'ครึ่งหลังของบทคือการเปรียบเทียบ สองสิ่งใช้**ขั้นกว่า** (สูงกว่า) สามสิ่งขึ้นไปใช้**ขั้นสุด** (สูงที่สุด) คำว่า than, the, as เป็นป้ายบอกทาง'
    ],
    quick: [
      '**who** คน · **which** สิ่งของ · **that** ใช้แทนได้เมื่อไม่มีจุลภาค',
      '**whose** แสดงเจ้าของ ตามด้วยคำนาม',
      '**where** ตามด้วยประโยคที่ครบ ไม่ขาดประธานหรือกรรม',
      'หลังจุลภาคของประโยคขยาย **ไม่ใช้ that**',
      'ย่อประโยคขยาย: ทำเอง **V-ing** · ถูกทำ **V3**',
      '**than** คู่กับขั้นกว่า เช่น larger, more useful',
      '**the** คู่กับขั้นสุด เช่น the largest, the most useful',
      '**as + รูปปกติ + as** แปลว่าเท่ากัน'
    ],
    formula: { label: 'ป้ายบอกทาง', value: 'than = ขั้นกว่า · the = ขั้นสุด · as = ปกติ', note: 'ขั้นปกติคือคำที่ไม่เติม -er/-est และไม่มี more/most' },
    recall: [
      { label: 'who', value: 'คน ทำหน้าที่**ประธาน**' },
      { label: 'whom', value: 'คน ทำหน้าที่**กรรม** ใช้หลังบุพบท' },
      { label: 'whose', value: 'ของใคร + **คำนาม**' },
      { label: 'good / bad', value: 'better, best / **worse, worst**' },
      { label: 'เน้นขั้นกว่า', value: '**much, far** ไม่ใช้ very' }
    ],
    blocks: [
      {
        type: 'table',
        title: 'เลือกคำเชื่อมขยายคำนาม',
        columns: ['คำ', 'คำหน้า / หลังช่อง', 'ตัวอย่างและคำแปล'],
        rows: [
          ['**who**', 'คน / ขาดประธาน', 'The officer **who** helped me was kind. เจ้าหน้าที่ที่ช่วยฉันใจดี'],
          ['**whom**', 'คน / หลังบุพบทหรือเป็นกรรม', 'The man to **whom** I spoke left. ชายที่ฉันคุยด้วยออกไปแล้ว'],
          ['**which**', 'สิ่งของ / ขาดประธานหรือกรรม', 'The form **which** you need is here. แบบฟอร์มที่คุณต้องใช้อยู่นี่'],
          ['**that**', 'คนหรือของ / ไม่มีจุลภาค และไม่ตามหลังบุพบท', 'The files **that** you asked for are ready. แฟ้มที่คุณขอพร้อมแล้ว'],
          ['**whose**', 'เจ้าของ / ตามด้วยคำนาม', 'The man **whose** car was stolen called us. ชายที่รถถูกขโมยโทรหาเรา'],
          ['**where**', 'สถานที่ / ประโยคหลังครบ', 'This is the room **where** we meet. นี่คือห้องที่เราประชุมกัน']
        ],
        explain: ['**ขาดประธาน** คือหลังช่องเป็นกริยา **ขาดกรรม** คือหลังช่องมีคนทำและกริยา แต่ไม่มีสิ่งที่ถูกทำ']
      },
      {
        type: 'diagram',
        title: 'วิธีเลือก who which whose where',
        diagram: {
          kind: 'flow',
          steps: [
            { title: 'คำหน้า', sub: 'คน สิ่งของ หรือสถานที่' },
            { title: 'หลังช่องเป็นของของคำหน้าไหม', sub: 'คำนามไม่มี a, the, my นำ = whose' },
            { title: 'หลังช่องครบไหม', sub: 'สถานที่และครบ = where', tone: 'main' },
            { title: 'ยังขาด', sub: 'คน = who · ของ = which / that' },
            { title: 'ดูจุลภาค', sub: 'มี = ตัด that', tone: 'warm' }
          ]
        }
      },
      {
        type: 'steps',
        title: 'ตัวอย่าง relative ง่ายและกลาง',
        items: [
          { title: 'ง่าย', desc: 'The woman ___ answered the phone is my boss. (who / which / whose / where)' },
          { title: 'คิด', desc: 'คำหน้าเป็นคน หลังช่องเป็นกริยา answered จึงขาดประธาน' },
          { title: 'ตอบ', desc: '**who** · which ใช้กับของ whose ต้องมีคำนาม where เป็นสถานที่ · แปล: ผู้หญิงที่รับโทรศัพท์คือหัวหน้าฉัน' },
          { title: 'กลาง', desc: 'The agency ___ budget was cut asked for help. (who / which / whose / where)' },
          { title: 'คิดต่อ', desc: 'หลังช่องเป็นคำนาม budget และเป็นงบของหน่วยงาน' },
          { title: 'ตอบข้อกลาง', desc: '**whose** · อีกสามคำไม่แสดงเจ้าของ · แปล: หน่วยงานที่ถูกตัดงบขอความช่วยเหลือ' }
        ]
      },
      {
        type: 'steps',
        title: 'ตัวอย่างระดับสอบ: which หรือ where',
        items: [
          { title: 'โจทย์', desc: 'This is the center ___ the province opened last year. (where / which / who / whose)' },
          { title: 'คำหน้า', desc: 'the center เป็นสถานที่ แต่อย่าเพิ่งเลือก where' },
          { title: 'ดูหลังช่อง', desc: 'the province opened แปลว่าจังหวัดเปิด **เปิดอะไร** ยังไม่มีกรรม' },
          { title: 'ขาดกรรม', desc: 'สิ่งที่ขาดคือ the center จึงใช้ **which**' },
          { title: 'เทียบ', desc: 'ถ้าเป็น the center ___ we study ประโยคหลังครบ จึงใช้ where' },
          { title: 'ตอบ', desc: '**which** · who ใช้กับคน whose แสดงเจ้าของ · แปล: นี่คือศูนย์ที่จังหวัดเปิดเมื่อปีที่แล้ว' }
        ]
      },
      {
        type: 'table',
        title: 'รูปเปรียบเทียบ',
        columns: ['ชนิดคำ', 'ขั้นกว่า / ขั้นสุด', 'ตัวอย่าง'],
        rows: [
          ['คำสั้นหนึ่งพยางค์', '-er / -est', 'fast, fast**er**, the fast**est** เร็ว'],
          ['ลงท้าย e', '-r / -st', 'large, large**r**, the large**st** ใหญ่'],
          ['พยัญชนะ + y', 'เปลี่ยน y เป็น i', 'busy, bus**ier**, the bus**iest** ยุ่ง'],
          ['สระเดี่ยว + พยัญชนะท้ายหนึ่งตัว', 'ซ้ำพยัญชนะ + -er / -est', 'big, big**ger**, the big**gest** ใหญ่'],
          ['สองพยางค์บางคำ', '-er / -est', 'simple, simple**r**, the simple**st** ง่าย'],
          ['คำยาวสองพยางค์ส่วนมากขึ้นไป', 'more / the most', 'useful, **more** useful, the **most** useful มีประโยชน์'],
          ['ผันพิเศษ', 'จำเป็นคำ', 'good better best ดี · bad worse worst แย่ · far farther/further ไกล'],
          ['ปริมาณ', 'จำเป็นคำ', 'much/many more most มาก · little less least น้อย']
        ],
        explain: ['หนึ่ง**พยางค์**คือหนึ่งช่วงเสียง เช่น fast มีหนึ่ง use-ful มีสอง']
      },
      {
        type: 'steps',
        title: 'ตัวอย่างเปรียบเทียบ 3 ระดับ',
        items: [
          { title: 'ง่าย', desc: 'This room is ___ than that one. (large / larger / largest / more large) เห็น **than** เทียบสองสิ่ง → **larger** large เป็นขั้นปกติ largest เป็นขั้นสุด more large ผิดรูป · ห้องนี้ใหญ่กว่าห้องนั้น' },
          { title: 'กลาง', desc: 'The new form is not as ___ as the old one. (simple / simpler / simplest / more simple) เห็น **as ... as** ใช้ขั้นปกติ → **simple** · แบบฟอร์มใหม่ไม่ง่ายเท่าแบบเดิม' },
          { title: 'ระดับสอบ', desc: 'Of all the offices, ours is the ___ from the station. (far / farther / farthest / more far) เห็น **Of all** และ **the** เทียบทั้งหมด → **farthest** · ในบรรดาสำนักงานทั้งหมด ของเราไกลสถานีที่สุด' },
          { title: 'ระดับสอบแบบยิ่ง', desc: 'The earlier you apply, ___ you will get an answer. (the sooner / sooner / the soonest / soon) ยิ่ง...ยิ่ง... ใช้ the + ขั้นกว่าทั้งสองข้าง → **the sooner** · ยิ่งสมัครเร็ว ยิ่งได้คำตอบเร็ว' }
        ]
      },
      {
        type: 'steps',
        title: 'ตัวอย่างย่อประโยคขยาย',
        items: [
          { title: 'ง่าย ทำเอง', desc: 'The officers ___ at the gate are new. (stand) เจ้าหน้าที่ยืนเอง ใช้ V-ing → **standing** · เจ้าหน้าที่ที่ยืนตรงประตูเป็นคนใหม่' },
          { title: 'กลาง ถูกทำ', desc: 'The report ___ yesterday has two errors. (submit) รายงานถูกส่ง ใช้ V3 → **submitted** · รายงานที่ส่งเมื่อวานมีที่ผิดสองจุด' },
          { title: 'ระดับสอบ', desc: 'Goods ___ by sea must be checked. (import / importing / imported / are imported) ประโยคมีกริยาหลัก must be แล้ว และสินค้าถูกนำเข้า → **imported** · สินค้าที่นำเข้าทางทะเลต้องถูกตรวจ' },
          { title: 'ทำไมไม่ใช้ are imported', desc: 'จะมีกริยาหลักสองตัวโดยไม่มี which หรือคำเชื่อม' }
        ],
        explain: ['ตัด who/which/that ออก ถ้ามี be ให้ตัดด้วย ถ้าทำเองและไม่มี be ให้เปลี่ยนกริยาเป็น V-ing เช่น who stand เป็น standing เหลือ V-ing หรือ V3 เรียกว่า **reduced relative clause**']
      },
      { type: 'callout', tone: 'tip', title: 'เช็กเร็ว', body: '**relative**: เอาคำหน้าไปใส่ในช่องว่างของประโยคหลัง ถ้าใส่เป็นประธานหรือกรรมได้ ใช้ who/which · **เปรียบเทียบ**: วงคำว่า than, the, as, of all ก่อนเลือก และห้ามซ้อนขั้นกว่าสองครั้ง' },
      {
        type: 'compare',
        title: 'มีจุลภาคกับไม่มี',
        left: {
          title: 'ไม่มีจุลภาค',
          points: ['บอกว่าหมายถึงตัวไหน', 'The car **that** is red is mine.', 'รถคันที่เป็นสีแดงเป็นของฉัน']
        },
        right: {
          title: 'มีจุลภาค',
          points: ['เติมข้อมูลเสริม', 'My car, **which** is red, is old.', 'รถของฉัน ซึ่งเป็นสีแดง เก่าแล้ว']
        },
        verdict: 'มีจุลภาคใช้ who/which ไม่ใช้ that',
        explain: ['แบบเสริมตัดออกแล้วยังรู้ว่าหมายถึงอะไร'],
        level: 'extra'
      },
      {
        type: 'table',
        title: 'เรื่องที่ซ้อนในการเปรียบเทียบ',
        columns: ['รูป', 'ความหมาย', 'ตัวอย่างและคำแปล'],
        rows: [
          ['much / far + ขั้นกว่า', 'กว่ามาก', 'Room B is **much larger** than Room A. ห้อง B ใหญ่กว่าห้อง A มาก'],
          ['one of the + ขั้นสุด + นามพหูพจน์', 'หนึ่งในที่สุด', 'It is **one of the busiest offices**. เป็นหนึ่งในสำนักงานที่ยุ่งที่สุด'],
          ['more + adv', 'ขั้นกว่าของ adv', 'Please speak **more slowly**. โปรดพูดช้าลง'],
          ['that of / those of', 'ใช้แทนคำนามที่เทียบ', 'The size of Room A is larger than **that of** Room B. ขนาดห้อง A ใหญ่กว่าขนาดห้อง B']
        ],
        level: 'extra'
      },
      {
        type: 'table',
        title: 'when และ in which',
        columns: ['รูป', 'ใช้กับ', 'ตัวอย่างและคำแปล'],
        rows: [
          ['**when**', 'เวลา ประโยคหลังครบ', 'the day **when** we met วันที่เราพบกัน'],
          ['**in which**', '= where กับสถานที่', 'the building **in which** we work อาคารที่เราทำงาน'],
          ['**on which**', '= when กับวัน', 'the day **on which** it starts วันที่เริ่ม']
        ],
        level: 'extra'
      }
    ],
    traps: [
      { wrong: 'The new system is more better than the old one.', right: 'better เป็นขั้นกว่าแล้ว: **better than**. ระบบใหม่ดีกว่าระบบเดิม' },
      { wrong: 'The plan, that was approved last year, has changed.', right: 'หลังจุลภาคใช้ **which**. แผนซึ่งอนุมัติปีที่แล้วเปลี่ยนไป' },
      { wrong: 'The report submitting yesterday has errors.', right: 'รายงานถูกส่ง: The report **submitted** yesterday. รายงานที่ส่งเมื่อวาน' },
      { wrong: 'This is the house where I bought.', right: 'ขาดกรรมของ bought: the house **which** I bought. บ้านที่ฉันซื้อ' },
      { wrong: 'Traffic today is worst than yesterday.', right: 'than คู่กับขั้นกว่า: **worse** than yesterday. วันนี้รถติดกว่าเมื่อวาน' },
      { wrong: 'The work is very easier now.', right: 'เน้นขั้นกว่าใช้ **much easier**. ตอนนี้งานง่ายขึ้นมาก' }
    ],
    check: [
      { q: 'หลังช่องเป็นคำนามของคนนั้น ใช้คำใด', a: '**whose**' },
      { q: 'where กับ which หลังสถานที่ ต่างกันอย่างไร', a: 'where ตามด้วย**ประโยคครบ** which ตามด้วยประโยคที่**ขาด**' },
      { q: 'หลังจุลภาคใช้ that ได้ไหม', a: '**ไม่ได้** ในประโยคขยายแบบเสริม' },
      { q: 'as tall as แปลว่าอะไร', a: '**สูงเท่ากับ**' },
      { q: 'bad ขั้นกว่าและขั้นสุดคืออะไร', a: '**worse, worst**' },
      { q: 'คำนามทำเองใช้รูปย่อใด', a: '**V-ing** เช่น people waiting outside คนที่รออยู่ข้างนอก' }
    ],
    quiz: [
      {
        q: 'The trainee ___ desk is near the door starts work at seven.',
        choices: ['who', 'whom', 'which', 'whose'],
        answer: 3,
        why: 'แปล: ผู้ฝึกงานที่โต๊ะอยู่ใกล้ประตูเริ่มงานเจ็ดโมง หลังช่องเป็นคำนาม desk ของเขา who, whom, which ไม่แสดงเจ้าของ'
      },
      {
        q: 'The town ___ the minister visited last week is in the north.',
        choices: ['where', 'which', 'who', 'whose'],
        answer: 1,
        why: 'แปล: เมืองที่รัฐมนตรีไปเยือนสัปดาห์ก่อนอยู่ทางเหนือ visited ขาดกรรม จึงใช้ which where ตามด้วยประโยคครบ who ใช้กับคน whose แสดงเจ้าของ'
      },
      {
        q: 'Today\'s queue is ___ than yesterday\'s.',
        choices: ['shorter', 'shortest', 'short', 'more shorter'],
        answer: 0,
        why: 'แปล: แถววันนี้สั้นกว่าเมื่อวาน than คู่กับขั้นกว่า shortest เป็นขั้นสุด short เป็นขั้นปกติ more shorter ซ้อนขั้นกว่า'
      },
      {
        q: 'Documents ___ in English must have a Thai translation.',
        choices: ['write', 'writing', 'written', 'are written'],
        answer: 2,
        why: 'แปล: เอกสารที่เขียนเป็นภาษาอังกฤษต้องมีคำแปลไทย เอกสารถูกเขียน ใช้ V3 writing คือทำเอง write และ are written จะทำให้มีกริยาหลักซ้อน'
      },
      {
        q: 'Of all the candidates, Mr. Kit gave the ___ answer.',
        choices: ['clear', 'clearer', 'clearest', 'more clear'],
        answer: 2,
        why: 'แปล: ในบรรดาผู้สมัครทั้งหมด คุณกิตตอบได้ชัดที่สุด Of all และ the ใช้ขั้นสุด clear เป็นขั้นปกติ clearer และ more clear เป็นขั้นกว่า'
      },
      {
        q: 'Our old printer is just as ___ as the new one.',
        choices: ['reliability', 'reliable', 'more reliable', 'most reliable'],
        answer: 1,
        why: 'แปล: เครื่องพิมพ์เก่าของเราเชื่อถือได้เท่าเครื่องใหม่ as ... as ใช้รูปปกติ reliability เป็น noun อีกสองข้อเป็นขั้นกว่าและขั้นสุด'
      }
    ],
    summary: '**who** คน · **which** ของ · **whose + คำนาม** · where + ประโยคครบ · มีจุลภาคไม่ใช้ that · ทำเอง V-ing ถูกทำ V3 · than ขั้นกว่า the ขั้นสุด as รูปปกติ'
  },
  {
    slug: 'kp-english-7',
    chapterNo: 7,
    sectionType: 'chapter',
    title: 'Article บุพบท คำเชื่อม',
    kicker: 'บทที่ 7 · คำเล็กที่เปลี่ยนคำตอบ',
    heroTitle: 'Article บุพบท คำเชื่อม',
    lead: 'เลือก a an the, in on at และคำเชื่อมจากคำที่อยู่รอบช่องว่าง',
    goals: ['เลือก a, an, the หรือไม่ใส่ article', 'ใช้ in on at กับเวลาและสถานที่', 'จำคู่คำ preposition ของงานสำนักงาน', 'เลือกคำเชื่อมจากความหมายและโครงหลังช่อง'],
    story: [
      'คำเล็กอย่าง a, in, but เหมือนน็อตในเครื่องจักร ตัวเล็กแต่ถ้าใส่ผิดประโยคก็ฝืด **Article** คือคำนำหน้านาม **Preposition** คือคำบุพบท **Conjunction** คือคำเชื่อม',
      'สามเรื่องนี้ใช้วิธีคิดต่างกัน article ดูว่า**รู้ไหมว่าหมายถึงอันไหน** บุพบทดู**คำหลังช่องและคู่คำ** คำเชื่อมดู**ความสัมพันธ์ของสองความคิด**',
      'คำเชื่อมมีด่านเพิ่ม คือดูว่าหลังช่องเป็น**ประโยค**หรือ**คำนาม** เช่น although กับ despite แปลใกล้กัน แต่ตามด้วยคนละโครง'
    ],
    quick: [
      '**a** หน้าเสียงพยัญชนะ · **an** หน้าเสียงสระ ดูที่เสียง ไม่ใช่ตัวอักษร',
      '**the** รู้กันว่าอันไหน หรือมีหนึ่งเดียว',
      '**in** เดือน ปี · **on** วัน วันที่ · **at** เวลานาฬิกา',
      '**by Friday** ไม่เกินศุกร์ · **until Friday** ทำต่อเนื่องถึงศุกร์',
      '**by bus** ไม่มี article แต่ **on a bus** มี article',
      '**although + ประโยค** · **despite + คำนามหรือ V-ing**',
      '**because + ประโยค** · **because of + คำนาม**',
      '**so + adj + that** · **such + คำนาม + that**'
    ],
    formula: { label: 'กรวยเวลา', value: 'in เดือน/ปี → on วัน → at นาฬิกา', note: 'จากช่วงกว้างไปจุดแคบ' },
    recall: [
      { label: 'an hour', value: 'h ไม่ออกเสียง ใช้ **an**' },
      { label: 'a university', value: 'ขึ้นเสียง ยู ใช้ **a**' },
      { label: 'deadline', value: '**by** = ไม่เกิน' },
      { label: 'however', value: 'ขึ้นความคิดใหม่ มีจุลภาคตาม' },
      { label: 'discuss', value: 'ไม่มี **about**' }
    ],
    blocks: [
      {
        type: 'table',
        title: 'a an the หรือไม่ใส่',
        columns: ['ใช้', 'เมื่อ', 'ตัวอย่างและคำแปล'],
        rows: [
          ['**a**', 'นามนับได้เอกพจน์ พูดครั้งแรก ขึ้นด้วยเสียงพยัญชนะ', '**a** form แบบฟอร์มหนึ่งชุด, **a** university มหาวิทยาลัยแห่งหนึ่ง'],
          ['**an**', 'แบบเดียวกัน แต่ขึ้นด้วยเสียงสระ', '**an** office สำนักงานแห่งหนึ่ง, **an** hour หนึ่งชั่วโมง'],
          ['**the**', 'รู้ว่าอันไหน มีหนึ่งเดียว ลำดับ หรือขั้นสุด', '**the** sun ดวงอาทิตย์, **the** first day วันแรก'],
          ['ไม่ใส่', 'พูดรวม ๆ กับพหูพจน์หรือนับไม่ได้', 'Water is important. น้ำสำคัญ · Forms are free. แบบฟอร์มฟรี']
        ],
        explain: ['**นับได้เอกพจน์** เช่น form ยืนลอย ๆ ไม่ได้ ต้องมี a, the, my หรือคำนำหน้าอื่น']
      },
      {
        type: 'table',
        title: 'บุพบทเวลาและวิธี',
        columns: ['คำ', 'ใช้กับ', 'ตัวอย่างและคำแปล'],
        rows: [
          ['**in**', 'เดือน ปี ช่วงของวัน', 'in May ในเดือนพฤษภาคม, in the morning ตอนเช้า'],
          ['**on**', 'วัน วันที่', 'on Monday วันจันทร์, on 1 October วันที่ 1 ตุลาคม'],
          ['**at**', 'เวลานาฬิกา noon night', 'at 9:30 เวลา 9.30 น., at night ตอนกลางคืน'],
          ['**by**', 'เส้นตาย หรือพาหนะ', 'by Friday ภายในวันศุกร์, by motorcycle โดยรถจักรยานยนต์'],
          ['**until**', 'ต่อเนื่องจนถึง', 'wait until Friday รอจนถึงวันศุกร์'],
          ['**since / for**', 'จุดเริ่ม / ระยะเวลา', 'since 2020 ตั้งแต่ปี 2020, for two days เป็นเวลาสองวัน'],
          ['**during**', 'ระหว่าง + คำนาม', 'during the meeting ระหว่างประชุม']
        ]
      },
      {
        type: 'table',
        title: 'คำเชื่อม: ความหมาย + โครง',
        columns: ['ความสัมพันธ์', 'ตามด้วยประโยค', 'ตามด้วยคำนาม / ขึ้นประโยคใหม่'],
        rows: [
          ['ขัดแย้ง', '**but, although, though, whereas** แต่ แม้ว่า ในขณะที่', '**despite, in spite of** + นาม · **However,** อย่างไรก็ตาม'],
          ['เหตุ', '**because, since, as** เพราะ', '**because of, due to** + นาม'],
          ['ผล', '**so** ดังนั้น', '**Therefore, As a result, Consequently, Thus,** ดังนั้น'],
          ['เพิ่มเติม', '**and** และ', '**Moreover, In addition, Furthermore,** นอกจากนี้'],
          ['เงื่อนไข', '**if, unless** ถ้า ถ้าไม่', '**Otherwise,** มิฉะนั้น'],
          ['ทางเลือก / จุดประสงค์', '**or** หรือ · **so that** เพื่อว่า', '**in order to + V1** เพื่อ']
        ],
        explain: ['คำกลุ่ม However, Therefore ใช้เชื่อมสองประโยคด้วยจุลภาคตัวเดียวไม่ได้ ต้องมี **.** หรือ **;** ข้างหน้า']
      },
      {
        type: 'diagram',
        title: 'วิธีทำข้อคำเล็ก',
        diagram: {
          kind: 'flow',
          steps: [
            { title: 'ดูตัวเลือก', sub: 'article บุพบท หรือคำเชื่อม' },
            { title: 'article', sub: 'รู้ว่าอันไหนไหม แล้วฟังเสียงแรก' },
            { title: 'บุพบท', sub: 'ดูเวลา สถานที่ หรือคู่คำ', tone: 'main' },
            { title: 'คำเชื่อม', sub: 'แปลสองฝั่ง ขัด เหตุ หรือผล' },
            { title: 'ตรวจโครง', sub: 'หลังช่องเป็นประโยคหรือคำนาม', tone: 'warm' }
          ]
        }
      },
      {
        type: 'steps',
        title: 'ตัวอย่างง่าย: article และบุพบท',
        items: [
          { title: 'article', desc: 'He is ___ honest officer. (a / an / these / those) honest ออกเสียงขึ้นด้วยสระ ออ เพราะ h ไม่ออกเสียง → **an** a ใช้เสียงพยัญชนะ these และ those ใช้กับพหูพจน์ · เขาเป็นเจ้าหน้าที่ที่ซื่อสัตย์' },
          { title: 'เวลา', desc: 'The office opens ___ 8:30 a.m. (in / on / at / of) เวลานาฬิกา → **at** in ใช้เดือนปี on ใช้วัน of ไม่ใช้กับเวลานี้ · สำนักงานเปิด 8.30 น.' },
          { title: 'วันที่', desc: 'The rule takes effect ___ 1 October. (in / on / at / until) วันที่ → **on** in และ at ไม่ใช้กับวันที่ until ไม่ใช้บอกวันที่กฎเริ่มใช้แบบนี้ · กฎมีผลวันที่ 1 ตุลาคม' }
        ]
      },
      {
        type: 'steps',
        title: 'ตัวอย่างกลาง: by until และคู่คำ',
        items: [
          { title: 'by หรือ until', desc: 'Send the form ___ Friday at the latest. (by / until / during / since) at the latest คืออย่างช้าที่สุด เป็นเส้นตาย → **by** until คือทำต่อเนื่องถึง during + เหตุการณ์ since เป็นจุดเริ่ม · ส่งแบบฟอร์มอย่างช้าวันศุกร์' },
          { title: 'คู่คำ', desc: 'All units must comply ___ the rule. (to / for / with / on) comply คู่กับ with → **with** คำอื่นไม่ใช่คู่ · ทุกหน่วยต้องปฏิบัติตามกฎ' },
          { title: 'พาหนะ', desc: 'I go to work ___ bus. (by / on / in / at) ไม่มี a/the หน้า bus → **by** on ใช้เมื่อมี article เช่น on a bus · ฉันไปทำงานด้วยรถประจำทาง' }
        ]
      },
      {
        type: 'steps',
        title: 'ตัวอย่างระดับสอบ: คำเชื่อม',
        items: [
          { title: 'โจทย์', desc: '___ the heavy rain, all the guests arrived on time. (Although / Despite / Because of / However)' },
          { title: 'ดูหลังช่อง', desc: '**the heavy rain** เป็นคำนาม ไม่มีกริยา ตัด Although และ However' },
          { title: 'แปลสองฝั่ง', desc: 'ฝนตกหนัก แต่แขกมาตรงเวลา จึง**ขัดแย้ง**' },
          { title: 'ตัดตัวสุดท้าย', desc: 'Because of ตามด้วยคำนามได้ แต่แปลว่าเพราะ ความหมายผิด' },
          { title: 'ตอบ', desc: '**Despite** · แปล: แม้ฝนตกหนัก แขกทุกคนก็มาตรงเวลา' },
          { title: 'so หรือ such', desc: 'It was ___ a long meeting that we missed lunch. มี a + adj + นาม → **such** ถ้าเป็น The meeting was ___ long that ใช้ **so** · ประชุมนานจนเราพลาดมื้อเที่ยง' }
        ]
      },
      { type: 'callout', tone: 'tip', title: 'เช็กเร็ว', body: '**article** อ่านออกเสียงคำถัดไป · **by/until** ถ้าแทนด้วย ไม่เกิน ได้ ใช้ by · **คำเชื่อม** หากริยาหลังช่อง มีประธานและกริยา = ประโยค ไม่มี = คำนาม' },
      {
        type: 'table',
        title: 'คู่คำ preposition',
        columns: ['คู่คำ', 'ความหมาย', 'ตัวอย่างและคำแปล'],
        rows: [
          ['responsible for', 'รับผิดชอบ', 'She is responsible **for** the budget. เธอรับผิดชอบงบ'],
          ['interested in', 'สนใจ', 'He is interested **in** law. เขาสนใจกฎหมาย'],
          ['depend / rely on', 'ขึ้นอยู่กับ พึ่งพา', 'It depends **on** you. ขึ้นอยู่กับคุณ'],
          ['comply with', 'ปฏิบัติตาม', 'We comply **with** the rule. เราทำตามกฎ'],
          ['consist of', 'ประกอบด้วย', 'The team consists **of** six people. ทีมมีหกคน'],
          ['according to', 'ตามที่', '**According to** the report, sales fell. ตามรายงาน ยอดขายลดลง'],
          ['in charge of', 'ดูแล', 'He is in charge **of** the project. เขาดูแลโครงการ'],
          ['increase in / by', 'เพิ่มด้านใด / เท่าไร', 'an increase **in** visitors การเพิ่มของผู้มาเยือน · rose **by** 2% เพิ่มขึ้น 2%'],
          ['apply for / to', 'สมัครสิ่งใด / ยื่นต่อใคร', 'apply **for** a job สมัครงาน'],
          ['participate in', 'เข้าร่วม', 'participate **in** the course เข้าร่วมหลักสูตร']
        ],
        explain: ['จำเป็นวลีพร้อมคำแปล จะดึงออกมาใช้เร็วกว่าแปลบุพบทเดี่ยว ๆ'],
        level: 'extra'
      },
      {
        type: 'table',
        title: 'กริยาที่มีกรรมตามทันที',
        columns: ['ถูก', 'ไม่ใช้', 'แปล'],
        rows: [
          ['**discuss** the plan', 'discuss about the plan', 'หารือเรื่องแผน'],
          ['**attend** the meeting', 'attend to the meeting ในความหมายเข้าร่วม', 'เข้าประชุม'],
          ['**contact** the office', 'contact to the office', 'ติดต่อสำนักงาน'],
          ['**enter** the room', 'enter into the room ในความหมายเข้าห้อง', 'เข้าห้อง'],
          ['**reach** the station', 'reach to the station', 'ถึงสถานี']
        ],
        level: 'extra'
      },
      {
        type: 'table',
        title: 'บุพบทสถานที่',
        columns: ['คำ', 'ภาพ', 'ตัวอย่างและคำแปล'],
        rows: [
          ['in', 'อยู่ในพื้นที่หรือห้อง', 'in the office ในสำนักงาน'],
          ['on', 'อยู่บนพื้นผิวหรือชั้น', 'on the second floor บนชั้นสอง'],
          ['at', 'จุดหรือสถานที่', 'at the entrance ที่ทางเข้า'],
          ['next to', 'ติดกับ', 'next to the lift ข้างลิฟต์'],
          ['between / among', 'ระหว่างสอง / ท่ามกลางหลาย', 'between two rooms ระหว่างสองห้อง · among staff ในหมู่เจ้าหน้าที่']
        ],
        level: 'extra'
      }
    ],
    traps: [
      { wrong: 'Although the rain, we arrived on time.', right: 'หลังช่องเป็นคำนาม: **Despite** the rain. แม้ฝนตก เรามาตรงเวลา' },
      { wrong: 'She is an university student.', right: 'university ขึ้นเสียง ยู: **a** university student. เธอเป็นนักศึกษา' },
      { wrong: 'Please send it until Friday. เมื่อหมายถึงส่งไม่เกินวันศุกร์', right: 'เส้นตายใช้ **by** Friday. โปรดส่งภายในวันศุกร์' },
      { wrong: 'We will discuss about the budget.', right: 'ไม่มี about: **discuss the budget**. เราจะหารือเรื่องงบ' },
      { wrong: 'Although he was tired, but he finished the work.', right: 'ใช้คำเชื่อมขัดแย้งตัวเดียว: **Although** he was tired, he finished. แม้เหนื่อย เขาก็ทำเสร็จ' },
      { wrong: 'It was so a busy day that we had no lunch.', right: 'มีคำนาม day: **such a busy day**. วันนั้นยุ่งจนเราไม่ได้กินข้าว' }
    ],
    check: [
      { q: 'วันที่ใช้ in on หรือ at', a: '**on**' },
      { q: 'by กับ until ต่างกันอย่างไร', a: 'by = **ไม่เกิน** · until = **ต่อเนื่องจนถึง**' },
      { q: 'despite ตามด้วยอะไร', a: '**คำนามหรือ V-ing**' },
      { q: 'so ... that กับ such ... that ต่างกันอย่างไร', a: 'so + **adj/adv** · such + (a/an) (adj) + **คำนาม** · ยกเว้นมี many, much, few, little (น้อย) หน้าคำนาม ใช้ **so** เช่น so many people that คนมากจน...' },
      { q: 'However ใช้จุลภาคเดี่ยวเชื่อมสองประโยคได้ไหม', a: '**ไม่ได้** ใช้จุดหรืออัฒภาค (;) ก่อน However' },
      { q: 'an hour แต่ a house เพราะอะไร', a: 'hour ขึ้น**เสียงสระ** house ขึ้น**เสียง h**' }
    ],
    quiz: [
      {
        q: 'We were late ___ the train had broken down.',
        choices: ['because of', 'because', 'despite', 'therefore'],
        answer: 1,
        why: 'แปล: เราสายเพราะรถไฟเสีย หลังช่องเป็นประโยคและเป็นเหตุ because of และ despite ตามด้วยนาม therefore แปลว่าดังนั้น'
      },
      {
        q: 'The new tax form will be used from January. ___, the old form will still be accepted until March.',
        choices: ['Therefore', 'Because', 'However', 'Despite'],
        answer: 2,
        why: 'แปล: แบบภาษีใหม่ใช้ตั้งแต่มกราคม อย่างไรก็ตาม แบบเดิมยังรับถึงมีนาคม สองความคิดขัดกันและมีจุลภาค Therefore เป็นผล Because ต้องเชื่อมประโยค Despite ตามด้วยนาม'
      },
      {
        q: 'Visitors must hand in their passes ___ 5 p.m. at the latest.',
        choices: ['until', 'since', 'during', 'by'],
        answer: 3,
        why: 'แปล: ผู้มาเยือนต้องคืนบัตรอย่างช้าห้าโมงเย็น เส้นตายใช้ by until คือทำต่อเนื่อง since เป็นจุดเริ่ม during + เหตุการณ์'
      },
      {
        q: 'It took us ___ hour to find the old file.',
        choices: ['a', 'an', 'some', 'many'],
        answer: 1,
        why: 'แปล: เราใช้เวลาหนึ่งชั่วโมงหาแฟ้มเก่า hour ขึ้นเสียงสระและเป็นเอกพจน์ a ใช้เสียงพยัญชนะ some ไม่ใช่คำบอกหนึ่งชั่วโมง many ใช้พหูพจน์'
      },
      {
        q: 'The instructions were ___ clear that nobody had a question.',
        choices: ['so', 'such', 'very', 'too'],
        answer: 0,
        why: 'แปล: คำแนะนำชัดจนไม่มีใครถาม clear เป็น adj และมี that ใช้ so such ต้องมีคำนาม very และ too ไม่ใช้คู่ that แบบนี้'
      },
      {
        q: 'The committee consists ___ seven members.',
        choices: ['in', 'for', 'of', 'by'],
        answer: 2,
        why: 'แปล: คณะกรรมการประกอบด้วยสมาชิกเจ็ดคน จำนวนคนเป็นส่วนประกอบ ใช้ consist of คำอื่นไม่ใช้บอกส่วนประกอบ'
      }
    ],
    summary: '**a/an** ดูเสียง · **the** รู้ว่าอันไหน · **in** เดือน on วัน at เวลา · by เส้นตาย until ต่อเนื่อง · although + ประโยค · despite + นาม · so + adj · such + นาม'
  },
  {
    slug: 'kp-english-8',
    chapterNo: 8,
    sectionType: 'chapter',
    title: 'คำศัพท์และรากศัพท์',
    kicker: 'บทที่ 8 · เดาความหมายอย่างมีหลัก',
    heroTitle: 'คำศัพท์และรากศัพท์',
    lead: 'แยกหน้าคำ รากคำ ท้ายคำ ใช้บริบท และจำศัพท์งานราชการเป็นกลุ่ม',
    goals: ['เดาความหมายจากหน้าคำ รากคำ และท้ายคำ', 'ใช้เหตุผลในประโยคช่วยตัดคำตอบ', 'แยกคำที่หน้าตาคล้ายกัน', 'รู้ศัพท์งานราชการ การประชุม บุคคล และเศรษฐกิจ'],
    story: [
      'คำยาวเหมือนรถไฟหลายตู้ ตู้หน้าคือ **prefix** (หน้าคำ) ตู้กลางคือ **root** (รากคำ) ตู้ท้ายคือ **suffix** (ท้ายคำ) ถอดทีละตู้แล้วประกอบความหมาย',
      'เช่น **un + avoid + able** ไม่ + หลีกเลี่ยง + สามารถ = หลีกเลี่ยงไม่ได้ รู้สามชิ้นก็ไม่ต้องท่องทั้งคำ',
      'บางคำถอดไม่ได้ ให้ใช้**บริบท** คือคำรอบ ๆ มาช่วย เช่น เห็น until next Monday หลัง meeting ก็รู้ว่าเลื่อน ไม่ใช่ยกเลิก'
    ],
    quick: [
      'อ่านก่อนว่าโจทย์ถาม **closest** (ใกล้เคียง) หรือ **opposite** (ตรงข้าม)',
      '**un-, in-, im-, dis-** ไม่ · **re-** อีกครั้ง · **pre-** ก่อน · mis- ผิด',
      '**-less** ไม่มี · **-ful** เต็มไปด้วย · **-able/-ible** สามารถ',
      '**affect** กริยา ส่งผล · **effect** คำนาม ผล',
      '**borrow** ยืมมา · **lend** ให้ยืม',
      '**postpone** เลื่อน · **cancel** ยกเลิก',
      '**agenda** วาระก่อนประชุม · **minutes** รายงานการประชุม',
      '**retire** เกษียณ · **resign** ลาออก'
    ],
    formula: { label: 'ถอดคำ', value: 'หน้าคำ + รากคำ + ท้ายคำ', note: 'แล้วเอาความหมายไปลองในประโยค' },
    recall: [
      { label: 'synonym', value: 'คำความหมาย**ใกล้กัน**' },
      { label: 'antonym', value: 'คำความหมาย**ตรงข้าม**' },
      { label: 'context', value: '**บริบท** คำรอบข้าง' },
      { label: 'confidential', value: '**เป็นความลับ**' },
      { label: 'deadline', value: '**กำหนดส่ง**' }
    ],
    blocks: [
      {
        type: 'table',
        title: 'คำใบ้ → แบบข้อ',
        columns: ['คำในโจทย์', 'แบบข้อ', 'วิธีเริ่ม'],
        rows: [
          ['closest in meaning to', 'คำใกล้เคียง', 'ลองแทนแล้วความหมายต้องเท่าเดิม'],
          ['opposite in meaning to', 'คำตรงข้าม', 'แปลคำก่อน แล้วกลับขั้ว'],
          ['ช่องว่าง + ตัวเลือกคนละคำ', 'เติมศัพท์', 'หาเหตุ ผล หรือคำคู่รอบช่อง'],
          ['คำยาวมีหน้าคำท้ายคำ', 'รากศัพท์', 'ถอดเป็นชิ้น'],
          ['ตัวเลือกสะกดคล้าย', 'คู่สับสน', 'แยกหน้าที่และความหมาย']
        ]
      },
      {
        type: 'table',
        title: 'หน้าคำ รากคำ ท้ายคำ',
        columns: ['ชิ้น', 'ความหมาย', 'ตัวอย่างและคำแปล'],
        rows: [
          ['un-, in-, im-, ir-, dis-', 'ไม่ ตรงข้าม', '**un**able ไม่สามารถ, **im**possible เป็นไปไม่ได้, **dis**agree ไม่เห็นด้วย'],
          ['re-', 'อีกครั้ง', '**re**schedule จัดเวลาใหม่'],
          ['pre- / post-', 'ก่อน / หลัง', '**pre**view ดูก่อน, **post**war หลังสงคราม'],
          ['mis- / over- / under-', 'ผิด / เกิน / ต่ำกว่า', '**mis**understand เข้าใจผิด, **over**load บรรทุกเกิน, **under**estimate ประเมินต่ำไป'],
          ['inter- / trans-', 'ระหว่าง / ข้าม', '**inter**national ระหว่างประเทศ, **trans**port ขนส่ง'],
          ['spect / port / dict', 'ดู / ขน / พูด', 'in**spect** ตรวจดู, ex**port** ส่งออก, pre**dict** ทำนาย'],
          ['-able, -ible / -less', 'สามารถ / ไม่มี', 'read**able** อ่านได้, use**less** ไร้ประโยชน์'],
          ['-er, -or, -ant', 'ผู้ทำ', 'applic**ant** ผู้สมัคร, supervis**or** ผู้บังคับบัญชา']
        ],
        explain: ['รากคำคือชิ้นที่มีความหมายหลัก คำที่ใช้รากเดียวกันจึงมีความหมายเกี่ยวข้องกัน']
      },
      {
        type: 'table',
        title: 'ศัพท์งานสำนักงานและการประชุม',
        columns: ['คำ', 'แปล', 'ใกล้เคียง / คู่ต่าง'],
        rows: [
          ['submit', 'ยื่น ส่ง', 'hand in · คู่ต่าง receive ได้รับ'],
          ['attach / attachment', 'แนบ / สิ่งที่แนบ', 'enclosure สิ่งที่ส่งมาด้วย · attend คือเข้าร่วม'],
          ['approve / approval', 'อนุมัติ / การอนุมัติ', 'คู่ต่าง reject ปฏิเสธ'],
          ['verify', 'ตรวจยืนยัน', 'confirm, check'],
          ['postpone', 'เลื่อน', 'put off · cancel = call off ยกเลิก'],
          ['confidential', 'เป็นความลับ', 'secret · คู่ต่าง public'],
          ['deadline / schedule', 'กำหนดส่ง / ตารางเวลา', 'schedule คือแผนเวลาทั้งชุด'],
          ['agenda / minutes', 'วาระ / รายงานการประชุม', 'agenda ก่อนประชุม minutes บันทึกสิ่งที่ประชุม'],
          ['memorandum (memo)', 'บันทึกภายใน', 'note'],
          ['coordinate / liaise', 'ประสานงาน', 'work together']
        ]
      },
      {
        type: 'table',
        title: 'ศัพท์บริการและงานบุคคล',
        columns: ['คำ', 'แปล', 'หมายเหตุ'],
        rows: [
          ['responsible / available', 'รับผิดชอบ / ว่างพร้อม', 'be responsible for หน้าที่'],
          ['receipt / recipe', 'ใบเสร็จ / สูตรอาหาร', 'สะกดคล้าย'],
          ['compulsory / optional', 'บังคับ / เลือกได้', 'compulsory = required'],
          ['temporary / permanent', 'ชั่วคราว / ถาวร', 'คำตรงข้าม'],
          ['retire / resign', 'เกษียณ / ลาออก', 'retire เช่น ออกเมื่อครบอายุ'],
          ['promote / apply', 'เลื่อนตำแหน่ง / สมัคร', 'ได้รับเลื่อนคือ be promoted'],
          ['salary / complaint', 'เงินเดือน / คำร้องเรียน', 'applicant ผู้สมัคร participant ผู้เข้าร่วม'],
          ['user-friendly / time-consuming', 'ใช้ง่าย / ใช้เวลามาก', 'out-of-date ล้าสมัย'],
          ['increase / decrease / remain', 'เพิ่ม / ลด / คงอยู่', 'ดูทิศทางในประโยค'],
          ['speech', 'คำกล่าว', 'give a speech กล่าวสุนทรพจน์']
        ]
      },
      {
        type: 'steps',
        title: 'ตัวอย่างง่าย: ถอดรากศัพท์',
        items: [
          { title: 'โจทย์', desc: 'The word "unavoidable" means ___. (easy to stop / not useful / impossible to avoid / able to move)' },
          { title: 'ถอดหน้า', desc: '**un-** แปลว่าไม่' },
          { title: 'ถอดกลางและท้าย', desc: '**avoid** หลีกเลี่ยง + **-able** สามารถ' },
          { title: 'ประกอบ', desc: 'ไม่ + สามารถหลีกเลี่ยง = หลีกเลี่ยงไม่ได้' },
          { title: 'ตอบ', desc: '**impossible to avoid** · อีกสามข้อแปลว่า หยุดง่าย ไม่มีประโยชน์ และเคลื่อนที่ได้ · เช่น The delay was unavoidable. ความล่าช้าหลีกเลี่ยงไม่ได้' }
        ]
      },
      {
        type: 'steps',
        title: 'ตัวอย่างกลาง: บริบทและคำตรงข้าม',
        items: [
          { title: 'เติมศัพท์', desc: 'The meeting was ___ until Friday because the chair was ill. (cancelled / postponed / approved / attended)' },
          { title: 'หาคำใบ้', desc: '**until Friday** ยังมีวันใหม่ และ because the chair was ill บอกเหตุว่าประธานป่วย' },
          { title: 'ตอบ', desc: '**postponed** เลื่อน · cancelled คือเลิกจัด approved อนุมัติ attended เข้าร่วม · แปล: ประชุมถูกเลื่อนไปวันศุกร์เพราะประธานป่วย' },
          { title: 'ตรงข้าม', desc: 'Opposite of "temporary" (short / permanent / new / late) temporary แปลว่าชั่วคราว กลับขั้วคือถาวร → **permanent** · short สั้น new ใหม่ late สาย' }
        ]
      },
      {
        type: 'steps',
        title: 'ตัวอย่างระดับสอบ: ใกล้เคียงและคู่สับสน',
        items: [
          { title: 'โจทย์', desc: 'The delay will ___ everyone in the queue. (affect / effect / accept / except)' },
          { title: 'หน้าที่', desc: 'หลัง will ต้องเป็นกริยา ตัด except ที่ใช้เป็นบุพบทว่า ยกเว้น' },
          { title: 'ความหมาย', desc: 'ความล่าช้า**ส่งผลต่อ**ทุกคน' },
          { title: 'ตอบ', desc: '**affect** · effect โดยทั่วไปเป็นคำนามว่า ผล ส่วนกริยา effect แปลว่าทำให้เกิด ใช้ไม่ได้ในความหมายนี้ accept แปลว่ายอมรับ · แปล: ความล่าช้าจะส่งผลต่อทุกคนในแถว' },
          { title: 'ใกล้เคียง', desc: '"implement" in We will implement the plan. (cancel / carry out / review / delay) แปลว่านำไปปฏิบัติ → **carry out** · cancel ยกเลิก review ทบทวน delay ทำให้ช้า · เราจะนำแผนไปปฏิบัติ' }
        ]
      },
      { type: 'callout', tone: 'tip', title: 'เช็กเร็ว', body: 'ขีดใต้ **closest / opposite** ก่อนทุกครั้ง · ติด **บวก (+) หรือลบ (-)** ให้ช่องว่างจากบริบท แล้วตัดคำผิดขั้ว · ลองแทนคำตอบทั้งประโยคหนึ่งครั้ง' },
      {
        type: 'table',
        title: 'คู่คำที่สับสน',
        columns: ['คู่', 'แยกอย่างไร', 'ตัวอย่างและคำแปล'],
        rows: [
          ['affect / effect', 'กริยา ส่งผล / นาม ผล', 'have an **effect** on prices มีผลต่อราคา'],
          ['borrow / lend', 'ยืมมา / ให้ยืม', 'Can you **lend** me a pen? ให้ฉันยืมปากกาได้ไหม'],
          ['accept / except', 'ยอมรับ / ยกเว้น', 'everyone **except** Som ทุกคนยกเว้นส้ม'],
          ['advice / advise', 'นาม / กริยา', 'She **advised** me. เธอให้คำแนะนำฉัน'],
          ['economic / economical', 'เกี่ยวกับเศรษฐกิจ / ประหยัด', 'an **economical** car รถประหยัด'],
          ['effective / efficient', 'ได้ผลตามเป้า / ใช้ทรัพยากรคุ้ม', '**efficient** work งานที่ไม่เปลืองทรัพยากร'],
          ['receipt / recipe', 'ใบเสร็จ / สูตรอาหาร', 'keep your **receipt** เก็บใบเสร็จไว้'],
          ['attend / attach', 'เข้าร่วม / แนบ', '**attach** a copy แนบสำเนา']
        ],
        level: 'extra'
      },
      {
        type: 'table',
        title: 'ศัพท์นโยบายและธรรมาภิบาล',
        columns: ['คำ', 'แปล', 'ใกล้เคียง'],
        rows: [
          ['formulate', 'กำหนด ร่าง', 'draw up'],
          ['implement', 'นำไปปฏิบัติ', 'carry out, execute'],
          ['monitor', 'ติดตามระหว่างทำ', 'track, oversee'],
          ['evaluate / assess', 'ประเมินผล', 'appraise, review'],
          ['allocate', 'จัดสรร', 'assign, distribute'],
          ['policy / regulation', 'นโยบาย / ระเบียบ', 'rule สำหรับ regulation'],
          ['stakeholder', 'ผู้มีส่วนได้ส่วนเสีย', 'interested party'],
          ['objective / target / indicator', 'วัตถุประสงค์ / เป้า / ตัวชี้วัด', 'goal, aim / KPI'],
          ['transparent / accountable', 'โปร่งใส / รับผิดชอบตรวจสอบได้', 'open / answerable'],
          ['sustainable / inequality', 'ยั่งยืน / ความเหลื่อมล้ำ', 'long-lasting / disparity'],
          ['public hearing / master plan', 'รับฟังความเห็น / แผนแม่บท', 'public consultation / overall plan'],
          ['strategy', 'ยุทธศาสตร์', 'long-term plan']
        ],
        explain: ['ลำดับงาน: formulate → approve → implement → monitor → evaluate'],
        level: 'extra'
      },
      {
        type: 'table',
        title: 'ศัพท์เศรษฐกิจ',
        columns: ['คำ', 'แปล', 'คู่ต่าง'],
        rows: [
          ['GDP', 'ผลิตภัณฑ์มวลรวมในประเทศ', 'Gross Domestic Product'],
          ['inflation', 'เงินเฟ้อ ราคาทั่วไปสูงขึ้น', 'deflation เงินฝืด'],
          ['deficit', 'ขาดดุล', 'surplus เกินดุล'],
          ['revenue', 'รายได้รัฐ', 'expenditure รายจ่าย'],
          ['fiscal policy', 'การคลัง ภาษีและรายจ่ายรัฐ', 'monetary policy การเงิน ดอกเบี้ย'],
          ['recession', 'เศรษฐกิจถดถอย', 'growth การเติบโต'],
          ['export', 'ส่งออก', 'import นำเข้า'],
          ['unemployment rate / household debt', 'อัตราว่างงาน / หนี้ครัวเรือน', 'คนละเรื่อง งานกับหนี้'],
          ['forecast', 'การคาดการณ์ล่วงหน้า', 'actual result ผลจริง'],
          ['rise, go up', 'เพิ่มขึ้น', 'fall, decline, drop ลดลง'],
          ['expand, recover, pick up', 'ขยายตัว ฟื้นตัว ดีขึ้น', 'contract หดตัว'],
          ['slow down', 'ยังโตแต่ช้าลง', 'level off ทรงตัว']
        ],
        level: 'extra'
      },
      {
        type: 'table',
        title: 'ศัพท์ในประกาศและอีเมล',
        columns: ['คำ', 'แปล', 'ตัวอย่างและคำแปล'],
        rows: [
          ['maintenance', 'การซ่อมบำรุง', 'closed for **maintenance** ปิดซ่อมบำรุง'],
          ['inconvenience', 'ความไม่สะดวก', 'apologize for any **inconvenience** ขออภัยในความไม่สะดวก'],
          ['urgent / urgently', 'ด่วน / อย่างด่วน', 'an **urgent** message ข้อความด่วน'],
          ['renew', 'ต่ออายุ', '**renew** a card ต่ออายุบัตร'],
          ['priority', 'สิทธิหรือความสำคัญก่อน', 'give **priority** to ให้สิทธิก่อน'],
          ['recognize', 'รู้จัก หรือยกย่อง', 'be **recognized** for good work ได้รับยกย่องในผลงาน'],
          ['ambiguous', 'กำกวม', 'an **ambiguous** answer คำตอบกำกวม'],
          ['requirement / reject', 'ข้อกำหนด / ปฏิเสธ', 'meet the **requirements** ผ่านข้อกำหนด'],
          ['certificate', 'ใบรับรอง ประกาศนียบัตร', 'a degree **certificate** ใบรับรองวุฒิ'],
          ['colleague / participant', 'เพื่อนร่วมงาน / ผู้เข้าร่วม', 'Dear **colleagues** เรียนเพื่อนร่วมงาน'],
          ['division / department / branch', 'กอง / กรมหรือแผนก / สาขา', '**division** head หัวหน้ากอง'],
          ['issue / remove', 'ออกให้ / เอาออก', '**issue** a card ออกบัตร']
        ],
        level: 'extra'
      }
    ],
    traps: [
      { wrong: 'minutes ในบริบทการประชุม = นาที', right: '**minutes of the meeting** = รายงานการประชุม' },
      { wrong: 'fiscal policy = นโยบายดอกเบี้ย', right: '**fiscal** = การคลัง ภาษีและรายจ่าย ส่วนดอกเบี้ยคือ **monetary**' },
      { wrong: 'The new law will effect small shops. เมื่อหมายถึงส่งผลต่อร้าน', right: 'ใช้กริยา **affect**. กฎหมายใหม่จะส่งผลต่อร้านเล็ก' },
      { wrong: 'Can you borrow me your pen?', right: 'ให้ยืมใช้ **lend**: Can you lend me your pen? ให้ฉันยืมปากกาได้ไหม' },
      { wrong: 'slow down = ลดลงเสมอ', right: 'ในรายงานเศรษฐกิจคือ**โตช้าลง** ไม่จำเป็นต้องติดลบ' }
    ],
    check: [
      { q: 'misunderstand แปลจากชิ้นส่วนว่าอะไร', a: '**mis-** ผิด + understand เข้าใจ = เข้าใจผิด' },
      { q: 'agenda กับ minutes ต่างกันอย่างไร', a: '**วาระ** กับ **รายงานการประชุม**' },
      { q: 'คำตรงข้ามของ optional ในความหมายบังคับคืออะไร', a: '**compulsory**' },
      { q: 'retire กับ resign ต่างกันอย่างไร', a: '**เกษียณ** กับ **ลาออก**' },
      { q: 'monitor กับ evaluate ต่างกันอย่างไร', a: '**ติดตามระหว่างทำ** กับ **ประเมินผล**' },
      { q: 'deficit คืออะไร', a: '**การขาดดุล** รายจ่ายมากกว่ารายได้' }
    ],
    quiz: [
      {
        q: 'Choose the word closest in meaning to "verify" in "We must verify your address."',
        choices: ['change', 'hide', 'confirm', 'postpone'],
        answer: 2,
        why: 'แปล: เราต้องตรวจยืนยันที่อยู่คุณ verify ใกล้กับ confirm ส่วน change เปลี่ยน hide ซ่อน postpone เลื่อน'
      },
      {
        q: 'Attendance is ___. You may choose not to come.',
        choices: ['optional', 'required', 'urgent', 'permanent'],
        answer: 0,
        why: 'แปล: จะเข้าร่วมหรือไม่ก็ได้ You may choose บอกว่าเลือกได้ required ต้องทำ urgent ด่วน permanent ถาวร'
      },
      {
        q: 'The bank agreed to ___ the farmers money at a low rate.',
        choices: ['borrow', 'owe', 'lend', 'receive'],
        answer: 2,
        why: 'แปล: ธนาคารตกลงให้ชาวนากู้ดอกเบี้ยต่ำ เงินออกจากธนาคาร borrow คือยืมมา owe เป็นหนี้ receive ได้รับ ทิศทางเงินกลับกัน'
      },
      {
        q: 'Choose the word opposite in meaning to "surplus".',
        choices: ['revenue', 'growth', 'budget', 'deficit'],
        answer: 3,
        why: 'surplus แปลว่าเกินดุลหรือส่วนเกิน คู่ตรงข้ามคือ deficit การขาดดุล revenue รายได้ growth การเติบโต budget งบ'
      },
      {
        q: 'The word "prepayment" most likely means ___.',
        choices: ['late payment', 'advance payment', 'refused payment', 'repeated payment'],
        answer: 1,
        why: 'pre- ก่อน + payment การจ่าย = การจ่ายล่วงหน้า อีกสามข้อคือจ่ายช้า การจ่ายที่ถูกปฏิเสธ และจ่ายซ้ำ'
      },
      {
        q: 'The shop gave me a ___ showing that I had paid 300 baht.',
        choices: ['recipe', 'receipt', 'speech', 'timetable'],
        answer: 1,
        why: 'แปล: ร้านให้ใบเสร็จที่แสดงว่าฉันจ่ายแล้ว 300 บาท receipt คือใบเสร็จ recipe สูตรอาหาร speech คำกล่าว timetable ตารางเวลา'
      }
    ],
    summary: 'ถอด **หน้าคำ + รากคำ + ท้ายคำ** · ใช้บริบทหา**เหตุ ผล และทิศทาง** · อ่าน closest/opposite ก่อน · แยก **affect/effect, borrow/lend, postpone/cancel, agenda/minutes** · จำศัพท์เป็นกลุ่มงาน'
  },
  {
    slug: 'kp-english-9',
    chapterNo: 9,
    sectionType: 'chapter',
    title: 'บทสนทนา',
    kicker: 'บทที่ 9 · ตอบให้ตรงสถานการณ์',
    heroTitle: 'บทสนทนา',
    lead: 'ถามข้อเดียวว่า A กำลังทำอะไร แล้วเลือกคำตอบที่เป็นคู่กัน',
    goals: ['บอกหน้าที่ของประโยค เช่น ขอ ชวน ขอโทษ เสนอ', 'ตอบคำถาม How และ Wh- ให้ตรงชนิดข้อมูล', 'ตอบ Do you mind ได้ถูกทิศ', 'เติมบทสนทนาโดยดูประโยคก่อนและหลังช่อง'],
    story: [
      'มีคนพูดว่าขอบคุณ เราตอบว่ายินดี ถ้าตอบว่าขอแสดงความยินดี ทุกคำถูกไวยากรณ์แต่ฟังแปลก บทสนทนาจึงวัดว่าตอบ**ตรงสถานการณ์**ไหม',
      'ประโยคแต่ละประโยคมีหน้าที่ เช่น **ขอร้อง ชวน เสนอ ขออนุญาต แจ้งข่าว** เมื่อรู้หน้าที่ก็จับคู่คำตอบได้ โดยไม่ต้องแปลทุกคำ',
      'ระวังคำถามที่ต้องการข้อมูล เช่น How long ถามระยะเวลา ถ้าตอบเป็นสถานที่ แม้ประโยคสวยก็ผิด'
    ],
    quick: [
      'ขอบคุณ → **You\'re welcome. / My pleasure.**',
      'ขอโทษ → **That\'s all right. / No problem. / Never mind.**',
      'ชวน Shall we / How about → **Good idea. / Sounds great.**',
      'ขอร้อง Could you → **Sure. / Certainly. / I\'m afraid I can\'t.**',
      'ขออนุญาต May I → **Sure, go ahead.**',
      'Do you mind if อนุญาต → **No, not at all. / Go ahead.**',
      'ข่าวดี → **Congratulations!** · ข่าวร้าย → **I\'m sorry to hear that.**',
      'How often ความถี่ · How long นานเท่าไร · How much ราคาหรือปริมาณ'
    ],
    formula: { label: 'ถามตัวเอง', value: 'A ทำอะไร → B ต้องทำอะไร', note: 'เช่น A เสนอช่วย → B รับหรือปฏิเสธพร้อมขอบคุณ' },
    recall: [
      { label: 'request', value: '**ขอร้อง** ให้อีกฝ่ายทำ' },
      { label: 'offer', value: '**เสนอ** ของหรือความช่วยเหลือ' },
      { label: 'invitation', value: '**เชิญชวน**' },
      { label: 'permission', value: '**ขออนุญาต** ให้ตัวเองทำ' },
      { label: 'Speaking.', value: 'ทางโทรศัพท์แปลว่า **กำลังพูดสายอยู่ คือฉันเอง**' }
    ],
    blocks: [
      {
        type: 'table',
        title: 'หน้าที่ → คำตอบคู่กัน',
        columns: ['A ทำอะไร', 'ตัวอย่างและคำแปล', 'B ตอบ'],
        rows: [
          ['ขอบคุณ', 'Thanks for your help. ขอบคุณที่ช่วย', '**You\'re welcome. / My pleasure.** ยินดี'],
          ['ขอโทษ', 'Sorry I\'m late. ขอโทษที่มาสาย', '**That\'s all right.** ไม่เป็นไร'],
          ['ชวน', 'Shall we have lunch? กินกลางวันกันไหม', '**Good idea.** ความคิดดี · **I\'d love to, but ...** อยากไปแต่...'],
          ['เสนอช่วย', 'Would you like me to help? ให้ฉันช่วยไหม', '**That\'s very kind of you.** ใจดีจัง · **No, thank you.** ไม่เป็นไร ขอบคุณ'],
          ['ขอร้อง', 'Could you sign this? ช่วยลงชื่อได้ไหม', '**Sure. / Certainly.** ได้ · **I\'m afraid I can\'t.** เกรงว่าไม่ได้'],
          ['ขอยืม', 'Could you lend me a pen? ขอยืมปากกาได้ไหม', '**Sure. Here you are.** ได้ นี่ครับ'],
          ['ขออนุญาต', 'May I come in? ขอเข้าไปได้ไหม', '**Yes, please do. / Go ahead.** เชิญ'],
          ['แจ้งข่าวดี / ข่าวร้าย', 'I passed! ฉันสอบผ่าน / I\'m ill. ฉันป่วย', '**Congratulations!** ยินดีด้วย / **I hope you feel better soon.** ขอให้หายเร็ว']
        ]
      },
      {
        type: 'table',
        title: 'คำถาม → ชนิดคำตอบ',
        columns: ['คำถาม', 'ถามอะไร', 'ตัวอย่างคำตอบและคำแปล'],
        rows: [
          ['What / Who / Where', 'อะไร / ใคร / ที่ไหน', 'It\'s on the third floor. อยู่ชั้นสาม'],
          ['When / What time', 'เมื่อไร / กี่โมง', 'At nine. เก้าโมง'],
          ['Why', 'ทำไม', 'Because the lift is broken. เพราะลิฟต์เสีย'],
          ['How often', 'บ่อยแค่ไหน', 'Once a week. สัปดาห์ละครั้ง'],
          ['How long', 'นานเท่าไร', 'About ten minutes. ประมาณสิบนาที'],
          ['How much / How many', 'ราคา ปริมาณ / จำนวน', 'It\'s 50 baht. 50 บาท'],
          ['What does she look like?', 'รูปร่างหน้าตา', 'She\'s tall. เธอสูง'],
          ['What is she like?', 'นิสัย ลักษณะ', 'She\'s friendly. เธอเป็นมิตร']
        ]
      },
      {
        type: 'diagram',
        title: 'วิธีทำข้อบทสนทนา',
        diagram: {
          kind: 'flow',
          steps: [
            { title: 'อ่าน A', sub: 'ขอ ชวน เสนอ ถาม หรือแจ้งข่าว' },
            { title: 'เดาคำตอบเอง', sub: 'ก่อนดูตัวเลือก', tone: 'main' },
            { title: 'อ่านประโยคหลังช่อง', sub: 'อาจบอกว่ายอมรับหรือปฏิเสธ' },
            { title: 'ตัดตัวหลอก', sub: 'ถูกไวยากรณ์แต่ไม่ตอบ' },
            { title: 'เลือกที่สุภาพและเข้าบริบท', sub: 'อ่านทั้งบทอีกครั้ง', tone: 'warm' }
          ]
        }
      },
      {
        type: 'steps',
        title: 'ตัวอย่างง่าย: ขอบคุณ',
        items: [
          { title: 'โจทย์', desc: 'A: Thank you for showing me the way. B: ___ (You\'re welcome. / Same to you. / Help yourself. / Congratulations!)' },
          { title: 'หน้าที่ A', desc: '**Thank you** ขอบคุณ ต้องตอบรับคำขอบคุณ' },
          { title: 'ตัดตัวเลือก', desc: 'Same to you ตอบคำอวยพร · Help yourself เชิญหยิบเอง · Congratulations แสดงความยินดี' },
          { title: 'ตอบ', desc: '**You\'re welcome.** · แปล: A ขอบคุณที่บอกทาง B ยินดี' }
        ]
      },
      {
        type: 'steps',
        title: 'ตัวอย่างกลาง: Do you mind',
        items: [
          { title: 'โจทย์', desc: 'A: Do you mind if I turn on the fan? B: ___ It\'s hot in here. (Yes, I do. / No, not at all. / You\'re welcome. / Yes, please don\'t.)' },
          { title: 'แปล mind', desc: '**mind** แปลว่ารังเกียจ คำถามคือรังเกียจไหมถ้าฉันเปิดพัดลม' },
          { title: 'ดูหลังช่อง', desc: 'It\'s hot ที่นี่ร้อน แปลว่า B อยากให้เปิด' },
          { title: 'ตอบ', desc: '**No, not at all.** ไม่รังเกียจเลย · Yes, I do รังเกียจ · You\'re welcome ตอบขอบคุณ · Yes, please don\'t คือรังเกียจและห้าม' },
          { title: 'ต่างจากขอร้อง', desc: 'Would you mind **closing** the door? ช่วยปิดประตูได้ไหม ถ้ายินดีตอบ **Not at all.**' }
        ]
      },
      {
        type: 'steps',
        title: 'ตัวอย่างระดับสอบ: ช่องกลางทางโทรศัพท์',
        items: [
          { title: 'โจทย์', desc: 'A: May I speak to Ms. Orn? B: ___ A: Yes, please. Could you ask her to call me back? (Speaking. / I\'m Ms. Orn. / She\'s out. Would you like to leave a message? / You have the wrong number.)' },
          { title: 'หน้าที่ A', desc: 'ขอสาย Ms. Orn ขอคุยกับคุณอร' },
          { title: 'ดูประโยคหลังช่อง', desc: 'A ตอบ **Yes, please** แปลว่า B เพิ่งเสนออะไร และ A ฝากให้อรโทรกลับ' },
          { title: 'ตัด', desc: 'Speaking และ I\'m Ms. Orn คืออรรับสายเอง ขัดกับขอให้โทรกลับ · wrong number คือโทรผิด' },
          { title: 'ตอบ', desc: '**She\'s out. Would you like to leave a message?** · แปล: เธอไม่อยู่ จะฝากข้อความไหม' }
        ]
      },
      {
        type: 'steps',
        title: 'ตัวอย่างอีก 6 แบบ',
        items: [
          { title: 'How long', desc: 'A: How long does registration take? B: ___ ถามระยะเวลา → **About ten minutes.** ลงทะเบียนนานเท่าไร ประมาณสิบนาที' },
          { title: 'ชวน', desc: 'A: Shall we share a taxi? B: ___ → **Good idea. It\'ll be cheaper.** นั่งแท็กซี่ด้วยกันไหม ดีเลย จะถูกกว่า' },
          { title: 'ถามทาง', desc: 'A: Could you tell me where the lift is? B: ___ → **It\'s next to the stairs.** ลิฟต์อยู่ไหน อยู่ข้างบันได ไม่ตอบแค่ Yes, I could' },
          { title: 'ที่นั่ง', desc: 'A: Is this seat taken? B: ___ taken แปลว่ามีคนนั่งหรือจองแล้ว ถ้าว่าง → **No, it\'s free.** ที่นั่งนี้มีคนไหม ไม่มี ว่าง' },
          { title: 'ให้คำแนะนำ', desc: 'A: I have a headache. B: ___ → **You should get some rest.** ฉันปวดหัว คุณควรพัก' },
          { title: 'ปฏิเสธชวน', desc: 'A: Can you join us at three? B: ___ I have a meeting. มีเหตุว่าไม่ว่าง → **I\'m afraid I can\'t.** มาร่วมบ่ายสามได้ไหม เกรงว่าไม่ได้ ฉันมีประชุม' }
        ]
      },
      { type: 'callout', tone: 'tip', title: 'เช็กเร็ว', body: '**คำถามข้อมูล** ตัดข้อที่ตอบคนละชนิด · **คำขอ** ตัดข้อที่ตอบเรื่องความสามารถอย่างเดียว เช่น Yes, I could · **ช่องกลางบท** คำตอบต้องเข้ากับทั้งบรรทัดก่อนและบรรทัดหลัง' },
      {
        type: 'table',
        title: 'โทรศัพท์และเคาน์เตอร์',
        columns: ['สถานการณ์', 'ประโยค', 'แปล'],
        rows: [
          ['ขอสาย', 'May I speak to ...?', 'ขอสาย...'],
          ['เป็นคนที่ถูกขอสาย', 'Speaking.', 'กำลังพูดสายอยู่'],
          ['ให้รอ', 'Hold on, please. / Could you hold the line?', 'กรุณาถือสายรอ'],
          ['ไม่อยู่', 'May I take a message?', 'ให้รับข้อความไว้ไหม'],
          ['ลูกค้ามาที่เคาน์เตอร์', 'How can I help you?', 'ให้ช่วยอะไรไหม'],
          ['ยื่นของให้', 'Here you are.', 'นี่ครับ/ค่ะ'],
          ['ขอให้พูดซ้ำ', 'Could you say that again, please?', 'ช่วยพูดอีกครั้งได้ไหม']
        ],
        level: 'extra'
      },
      {
        type: 'table',
        title: 'ทักทายและอวยพร',
        columns: ['A พูด', 'B ตอบ', 'แปล'],
        rows: [
          ['How do you do?', 'How do you do?', 'ทักทายเมื่อพบครั้งแรกแบบทางการ'],
          ['Nice to meet you.', 'Nice to meet you, too.', 'ยินดีที่ได้รู้จักเช่นกัน'],
          ['How are you?', 'I\'m fine, thank you.', 'ฉันสบายดี ขอบคุณ'],
          ['Have a nice weekend.', 'Thanks. Same to you.', 'ขอบคุณ คุณก็เช่นกัน'],
          ['I have an exam tomorrow. (พรุ่งนี้ฉันมีสอบ)', 'Good luck!', 'ขอให้โชคดี ใช้ก่อนเริ่ม ถ้าทำสำเร็จแล้วใช้ Congratulations!'],
          ['I can\'t come to the party.', 'That\'s a pity. Maybe next time.', 'น่าเสียดาย ไว้คราวหน้า']
        ],
        level: 'extra'
      },
      {
        type: 'compare',
        title: 'เห็นด้วยและไม่เห็นด้วยอย่างสุภาพ',
        left: {
          title: 'เห็นด้วย',
          points: ['I agree. ฉันเห็นด้วย', 'You\'re right. คุณพูดถูก', 'So do I. ฉันก็เช่นกัน (ตอบประโยคบอกเล่าที่ใช้ V1)']
        },
        right: {
          title: 'ไม่เห็นด้วย',
          points: ['I\'m not sure about that. ฉันไม่แน่ใจ', 'I see your point, but ... ฉันเข้าใจ แต่...', 'I\'m afraid I disagree. เกรงว่าฉันไม่เห็นด้วย']
        },
        verdict: 'รับฟังก่อนแล้วค่อยแย้ง จะสุภาพกว่า',
        explain: ['So do I ใช้ do เพราะ A พูดด้วย V1 เช่น I like it. ฉันชอบ ถ้า A พูด I am ให้ตอบ So am I'],
        level: 'extra'
      }
    ],
    traps: [
      { wrong: 'Do you mind if I sit here? → Yes, please sit.', right: 'อนุญาตตอบ **No, not at all.** เพราะ Yes แปลว่ารังเกียจ' },
      { wrong: 'Could you lend me a pen? → Yes, I could.', right: 'ตอบแค่ว่าทำได้ ควรตอบ **Sure. Here you are.** ได้ นี่ครับ' },
      { wrong: 'Thank you. → Never mind.', right: 'Never mind ตอบคำขอโทษ ส่วนขอบคุณตอบ **You\'re welcome.**' },
      { wrong: 'How often do you meet? → For two hours.', right: 'How often ถามความถี่: **Once a week.** For two hours ตอบ How long' },
      { wrong: 'Is this seat taken? → Yes, please take it. เมื่อที่ว่าง', right: 'ที่ว่างตอบ **No, it\'s free.** ไม่มีคนนั่ง' }
    ],
    check: [
      { q: 'ตอบคำขอโทษด้วยอะไร', a: '**That\'s all right. / No problem.** ไม่เป็นไร' },
      { q: 'How long does it take ถามอะไร', a: '**ระยะเวลา**' },
      { q: 'What does he look like ถามอะไร', a: '**รูปร่างหน้าตา**' },
      { q: 'รับข้อเสนอช่วยอย่างสุภาพพูดอย่างไร', a: '**Yes, please. / That\'s very kind of you.**' },
      { q: 'ปฏิเสธคำขอสุภาพขึ้นต้นอย่างไร', a: '**I\'m afraid ...** เกรงว่า' },
      { q: 'Same to you ใช้ตอบอะไร', a: '**คำอวยพร** เช่น Have a nice day. ขอให้เป็นวันที่ดี' }
    ],
    quiz: [
      {
        q: 'A: How often is the lift checked? B: ___',
        choices: ['In the basement.', 'For about half an hour.', 'Every three months.', 'By an engineer.'],
        answer: 2,
        why: 'แปล: ตรวจลิฟต์บ่อยแค่ไหน ทุกสามเดือน How often ถามความถี่ อีกสามข้อตอบที่ไหน นานเท่าไร และโดยใคร'
      },
      {
        q: 'A: I\'m sorry I broke your cup. B: ___',
        choices: ['Yes, please.', 'That\'s all right. It was old.', 'Congratulations!', 'You can see my name printed on it.'],
        answer: 1,
        why: 'แปล: ขอโทษที่ทำแก้วคุณแตก ไม่เป็นไร มันเก่าแล้ว Yes, please รับข้อเสนอ Congratulations แสดงยินดี ข้อสุดท้ายบอกว่ามีชื่ออยู่บนแก้ว ไม่ตอบคำขอโทษ'
      },
      {
        q: 'A: Shall I carry that box for you? B: ___',
        choices: ['No, thanks. I can manage.', 'Yes, you carried it.', 'You\'re welcome.', 'The box is on the third shelf.'],
        answer: 0,
        why: 'แปล: ให้ฉันช่วยถือกล่องไหม ไม่เป็นไร ฉันถือไหว Shall I คือเสนอช่วย ข้ออื่นเล่าอดีต ตอบคำขอบคุณ และบอกว่ากล่องอยู่ชั้นที่สาม จึงไม่ตอบข้อเสนอ'
      },
      {
        q: 'A: Do you mind if I borrow this chair? B: ___ I\'m leaving now.',
        choices: ['Yes, I do.', 'Yes, I\'m using it.', 'I\'m sorry to hear that.', 'Not at all. Take it.'],
        answer: 3,
        why: 'แปล: ขอยืมเก้าอี้ได้ไหม ได้เลย เอาไป ฉันกำลังจะไป Not at all คือไม่รังเกียจ สองข้อแรกคือรังเกียจหรือใช้อยู่ ขัดกับจะไป ข้อสามใช้กับข่าวร้าย'
      },
      {
        q: 'A: My application was rejected. B: ___',
        choices: ['Well done! I\'m so happy to hear your good news.', 'Help yourself.', 'I\'m sorry to hear that. Will you try again?', 'Here you are.'],
        answer: 2,
        why: 'แปล: ใบสมัครฉันถูกปฏิเสธ เสียใจด้วย จะลองอีกไหม A แจ้งข่าวร้าย Well done ยินดีกับข่าวดี Help yourself เชิญหยิบ Here you are ยื่นของ'
      },
      {
        q: 'A: What time does the last bus leave? B: ___ A: Oh, then I have only five minutes to get there.',
        choices: ['It costs 15 baht.', 'At half past six.', 'From Gate 2.', 'Twice an hour.'],
        answer: 1,
        why: 'แปล: รถเที่ยวสุดท้ายออกกี่โมง หกโมงครึ่ง งั้นฉันมีเวลาแค่ห้านาที What time ถามเวลา อีกสามข้อตอบราคา สถานที่ และความถี่'
      }
    ],
    summary: 'ถามว่า **A กำลังทำอะไร** · จับคู่ขอบคุณ ขอโทษ ขอ ชวน เสนอ · Do you mind อนุญาต = **No, not at all** · How often **ความถี่** How long ระยะเวลา · ตรวจบรรทัดก่อนและหลังช่อง'
  },
  {
    slug: 'kp-english-10',
    chapterNo: 10,
    sectionType: 'chapter',
    title: 'Reading อ่านจับใจความ',
    kicker: 'บทที่ 10 · ใจความ รายละเอียด อนุมาน ศัพท์',
    heroTitle: 'Reading อ่านจับใจความ',
    lead: 'อ่านคำถามก่อน รู้ชนิดคำถาม แล้วหาเฉพาะหลักฐานที่ต้องใช้',
    goals: ['แยกคำถามใจความ รายละเอียด อนุมาน และศัพท์', 'หาหลักฐานในอีเมล ประกาศ และบทความ', 'ตัดตัวเลือกที่แคบเกิน กว้างเกิน หรือไม่มีในเรื่อง', 'คิดเลขและหาสิ่งที่ this / it หมายถึงได้'],
    story: [
      'อ่านภาษาอังกฤษไม่จำเป็นต้องแปลทุกคำ เหมือนหาเบอร์โทรในแผ่นพับ เราไม่อ่านทุกบรรทัด แต่ไล่หาหัวข้อและตัวเลข',
      'คำถามเป็นเข็มทิศ ถามใจความต้องดู**ทั้งเรื่อง** ถามรายละเอียดดู**จุดที่มีคำสำคัญ** ถามศัพท์ดู**ประโยคนั้น** ถามอนุมานดูสิ่งที่ต้องจริงจากข้อมูล',
      'กติกาสำคัญคือ **คำตอบต้องมีหลักฐานในเรื่อง** ความรู้ส่วนตัวหรือสิ่งที่น่าจะจริงยังใช้ตอบไม่ได้ ถ้าเรื่องไม่ได้บอก'
    ],
    quick: [
      '**Main idea** ใจความที่คลุมทั้งเรื่อง',
      '**Purpose** เขียนเพื่ออะไร เช่น inform แจ้ง, invite เชิญ',
      '**Detail** หาคำสำคัญ แล้วอ่านรอบคำนั้น',
      '**Inference** ไม่ได้เขียนตรง ๆ แต่ต้องจริงจากข้อมูล',
      '**Vocabulary** แทนคำตอบในประโยคเดิม',
      '**Reference** this, it, they ย้อนหาสิ่งที่ถูกแทน',
      '**NOT mentioned** หาสิ่งที่มีแล้วติ๊กออก เหลือสิ่งที่ไม่มี',
      'ระวังตัวเลือกที่ใช้ **all, always, never** เกินข้อมูล'
    ],
    formula: { label: 'ลำดับอ่าน', value: 'คำถาม → คำสำคัญ → หลักฐาน → ตอบ', note: 'คำสำคัญคือชื่อ ตัวเลข วัน หรือคำที่ซ้ำในเรื่อง' },
    recall: [
      { label: 'main idea', value: '**ใจความสำคัญ**' },
      { label: 'detail', value: '**รายละเอียด**' },
      { label: 'inference', value: '**อนุมาน** สรุปจากหลักฐาน' },
      { label: 'according to', value: '**ตามที่** เรื่องบอก' },
      { label: 'mainly about', value: 'เกี่ยวกับ**เรื่องใดเป็นหลัก**' }
    ],
    blocks: [
      {
        type: 'table',
        title: 'คำในคำถาม → ไปหาที่ไหน',
        columns: ['คำถาม', 'ชนิด', 'หาคำตอบ'],
        rows: [
          ['What is it mainly about? / best title', 'ใจความ / ชื่อเรื่อง', 'หัวเรื่อง ประโยคแรก ประโยคสุดท้าย หรือหลัง however แล้วตรวจทั้งเรื่อง'],
          ['What is the purpose?', 'จุดประสงค์', 'inform แจ้ง · invite เชิญ · persuade / encourage ชักชวน · explain อธิบาย · criticize วิจารณ์ · entertain ให้ความบันเทิง'],
          ['When / Who / How much / According to', 'รายละเอียด', 'หาชื่อ วัน ตัวเลข'],
          ['TRUE / NOT mentioned', 'ตรวจทีละข้อ', 'จับคู่แต่ละตัวเลือกกับประโยค'],
          ['inferred / suggests', 'อนุมาน', 'รวมหลักฐาน ห้ามเดาเกิน'],
          ['word X is closest to', 'ศัพท์ในบริบท', 'แทนในประโยค'],
          ['it / this refers to', 'สิ่งที่อ้างถึง', 'ย้อนอ่านก่อนหน้า']
        ]
      },
      {
        type: 'diagram',
        title: 'วิธีทำข้ออ่านทีละขั้น',
        diagram: {
          kind: 'flow',
          steps: [
            { title: 'อ่านคำถาม', sub: 'ขีดคำสำคัญ' },
            { title: 'บอกชนิด', sub: 'ใจความหรือรายละเอียด' },
            { title: 'หาหลักฐาน', sub: 'หนึ่งถึงสองประโยค', tone: 'main' },
            { title: 'ตอบด้วยคำของเรา', sub: 'ก่อนดูตัวเลือก' },
            { title: 'ตัดตัวหลอก', sub: 'แคบ กว้าง สลับ เกิน หรือไม่มี', tone: 'warm' }
          ]
        },
        foot: 'however แปลว่าอย่างไรก็ตาม บอกจุดหัก · therefore แปลว่าดังนั้น บอกผล'
      },
      {
        type: 'table',
        title: 'เรื่องที่ 1: ประกาศ (ข้อมูลสมมติ)',
        columns: ['ประโยค', 'แปล'],
        rows: [
          ['**NOTICE: Library Hours**', 'ประกาศ เวลาทำการห้องสมุด'],
          ['From 3 June, the town library will close at 6 p.m. instead of 8 p.m.', 'ตั้งแต่ 3 มิถุนายน ห้องสมุดเมืองจะปิด 18.00 แทน 20.00 น.'],
          ['The new hours will be in effect for one month while the lights are being replaced.', 'เวลาใหม่ใช้หนึ่งเดือนระหว่างเปลี่ยนไฟ'],
          ['Books may still be returned at any time in the box outside the front door.', 'ยังคืนหนังสือได้ทุกเวลาที่กล่องนอกประตูหน้า']
        ],
        note: 'ข้อมูลสมมติ ทุกชื่อและตัวเลขแต่งขึ้นเพื่อฝึก',
        explain: ['อ่านภาพรวมก่อน ประโยคแรกบอกการเปลี่ยนแปลง ประโยคต่อมาบอกเหตุและทางเลือก']
      },
      {
        type: 'steps',
        title: 'ตัวอย่างง่าย: ใจความและรายละเอียด',
        items: [
          { title: 'ใจความ', desc: 'What is the notice mainly about? (A new library / Shorter opening hours / A lost book / Job openings) ประกาศนี้เกี่ยวกับอะไรเป็นหลัก' },
          { title: 'ทำ', desc: 'หัวเรื่องคือ Library Hours และประโยคแรกบอกปิดเร็วขึ้น → **Shorter opening hours** เวลาทำการสั้นลง · อีกสามข้อไม่มีในเรื่อง' },
          { title: 'จุดประสงค์', desc: 'Why was it written? (To inform readers / To sell books / To thank staff / To invite writers) เขียนเพื่ออะไร → **To inform readers** แจ้งผู้อ่าน ไม่ได้ขาย ขอบคุณ หรือเชิญ' },
          { title: 'รายละเอียด', desc: 'Where can books be returned after closing time? (In the hall / At the station / In the outside box / At the cafe) คืนหลังปิดได้ที่ไหน' },
          { title: 'ทำข้อสอง', desc: 'คำสำคัญ **returned** อยู่ประโยคสุดท้าย at any time in the box outside → **In the outside box** ข้ออื่นไม่มีหลักฐาน' }
        ]
      },
      {
        type: 'table',
        title: 'เรื่องที่ 2: อีเมลธุรกิจ (ข้อมูลสมมติ)',
        columns: ['ประโยค', 'แปล'],
        rows: [
          ['**From:** Dana Reed, Sales Team · **To:** Mr. Wit · **Subject:** Order 518', 'จาก ดาน่า รีด ทีมขาย ถึงคุณวิทย์ เรื่อง คำสั่งซื้อ 518'],
          ['Thank you for ordering 40 chairs.', 'ขอบคุณที่สั่งเก้าอี้ 40 ตัว'],
          ['We planned to deliver all of them on Monday. However, only 25 are in stock.', 'เราวางแผนส่งทั้งหมดวันจันทร์ แต่มีของแค่ 25 ตัว'],
          ['We can deliver these on Monday and the rest on Thursday at no extra charge.', 'ส่งชุดนี้วันจันทร์ ที่เหลือวันพฤหัสบดี ไม่คิดเงินเพิ่ม'],
          ['If you would rather receive everything together, please reply by Friday noon.', 'ถ้าอยากรับพร้อมกันหมด โปรดตอบก่อนเที่ยงวันศุกร์'],
          ['We apologize for the inconvenience.', 'ขออภัยในความไม่สะดวก']
        ],
        note: 'ข้อมูลสมมติ ทุกชื่อและตัวเลขแต่งขึ้นเพื่อฝึก'
      },
      {
        type: 'steps',
        title: 'ตัวอย่างกลาง: เลข ศัพท์ และ this',
        items: [
          { title: 'รายละเอียด + เลข', desc: 'How many chairs will be delivered on Thursday if the order is split? (15 / 25 / 40 / 65) ถ้าแบ่งส่งสองครั้ง วันพฤหัสบดีจะส่งกี่ตัว' },
          { title: 'คิด', desc: 'ทั้งหมด 40 ลบชุดวันจันทร์ 25 = **15** ตัว · 25 คือวันจันทร์ 40 คือทั้งหมด 65 คือบวกกัน' },
          { title: 'ศัพท์', desc: '"charge" is closest in meaning to ___. (cost / chair / order / visit) แทนใน no extra ... → **cost** ค่าใช้จ่าย · chair เก้าอี้ order คำสั่งซื้อ visit การเยี่ยม' },
          { title: 'อ้างถึง', desc: '"these" refers to ___. (the 40 ordered chairs / the 25 chairs in stock / the sales team / the replies) ย้อนประโยคก่อน → **the 25 chairs in stock** เก้าอี้ 25 ตัวที่มีของ · ข้ออื่นเป็นจำนวนเต็ม คน และคำตอบ' },
          { title: 'TRUE', desc: 'Which is TRUE? (The order was cancelled. / The delivery costs extra. / Some chairs are out of stock. / Mr. Wit sells chairs.) ข้อใดจริง → **Some chairs are out of stock.** ของบางส่วนหมด · ไม่ได้ยกเลิก ไม่คิดเพิ่ม และวิทย์เป็นผู้ซื้อ' }
        ]
      },
      {
        type: 'steps',
        title: 'ตัวอย่างระดับสอบ: อนุมานและ NOT',
        items: [
          { title: 'อนุมาน', desc: 'What can be inferred about the email? (The customer is angry. / The seller is offering the buyer a choice. / The factory has closed. / All orders are always late.) อนุมานอะไรได้' },
          { title: 'หาหลักฐาน', desc: 'มีแผนแบ่งส่ง และ **If you would rather receive everything together, please reply** แปลว่าลูกค้าเลือกรับพร้อมกันได้' },
          { title: 'ตอบ', desc: '**The seller is offering the buyer a choice.** ผู้ขายให้ผู้ซื้อเลือก · ไม่ได้บอกว่าลูกค้าโกรธหรือโรงงานปิด และ all กับ always เกินข้อมูล' },
          { title: 'NOT', desc: 'Which is NOT mentioned? (The order number / The number of chairs / The color of the chairs / The reply deadline) ข้อใดไม่ได้กล่าว' },
          { title: 'ติ๊กออก', desc: '518 มี · 40 มี · Friday noon มี → เหลือ **The color of the chairs** สีเก้าอี้ ซึ่งไม่มี' },
          { title: 'ผู้รับ', desc: 'Who most likely is Mr. Wit? (A driver / A customer / A builder / A seller) วิทย์น่าจะเป็นใคร ขอบคุณที่สั่งสินค้า → **A customer** ลูกค้า' }
        ]
      },
      { type: 'callout', tone: 'tip', title: 'เช็กเร็วก่อนตอบ', body: 'ชี้หลักฐานได้ไหม ถ้าไม่ได้ให้ตัด · **ใจความ** ครอบคลุมทั้งเรื่องไหม · **รายละเอียด** คน วัน ตัวเลขสลับกันไหม · **อนุมาน** ต้องจริง ไม่ใช่แค่น่าจะจริง · ทำ grammar ก่อนแล้วแบ่งเวลาให้บทอ่าน' },
      {
        type: 'table',
        title: 'เรื่องที่ 3: บทความ (ข้อมูลสมมติ)',
        columns: ['ประโยค', 'แปล'],
        rows: [
          ['Many towns buy new trash cans to keep parks clean.', 'หลายเมืองซื้อถังขยะใหม่เพื่อให้สวนสะอาด'],
          ['In Lomdi, however, officials moved the old cans instead of buying more.', 'แต่ในลมดี เจ้าหน้าที่ย้ายถังเดิมแทนการซื้อเพิ่ม'],
          ['They placed them near food stands and exits, where people usually throw things away.', 'พวกเขาวางใกล้ร้านอาหารและทางออก ซึ่งคนมักทิ้งของ'],
          ['After two months, litter on the ground fell by half.', 'สองเดือนต่อมา ขยะบนพื้นลดลงครึ่งหนึ่ง'],
          ['The change cost little, but it made a clear difference.', 'การเปลี่ยนแปลงใช้เงินน้อย แต่เห็นผลชัด']
        ],
        note: 'ข้อมูลสมมติ ทุกชื่อและตัวเลขแต่งขึ้นเพื่อฝึก',
        explain: ['เมือง Lomdi เป็นชื่อสมมติ ใจความคือการวางถังให้ถูกที่ช่วยได้โดยใช้เงินน้อย'],
        level: 'extra'
      },
      {
        type: 'steps',
        title: 'ฝึกบทความทีละชนิด',
        items: [
          { title: 'Main idea', desc: '(Moving cans to better places can reduce litter. / Food stands make parks dirty. / Parks need two exits. / Every town should buy more cans.) → **Moving cans to better places can reduce litter.** การย้ายถังไปที่เหมาะลดขยะได้ · ข้ออื่นแคบ ไม่มีหลักฐาน หรือขัดเรื่อง' },
          { title: 'Best title', desc: '(The History of Parks / Better Places, Less Litter / A New Food Stand / How to Make Cans) ชื่อเรื่องที่สั้นและคลุม → **Better Places, Less Litter** ที่เหมาะขึ้น ขยะน้อยลง' },
          { title: 'Vocabulary', desc: '"litter" = (trash / food / cost / space) คำที่คนทิ้งและอยู่บนพื้น → **trash** ขยะ' },
          { title: 'Reference', desc: '"them" ในประโยคสาม = (officials / people / the old cans / parks) สิ่งที่ถูกวาง → **the old cans** ถังเดิม' },
          { title: 'Inference', desc: '(Where cans are placed can matter. / All parks are dirty. / Cans are never bought. / Lomdi has no money.) → **Where cans are placed can matter.** ตำแหน่งวางมีผลได้ · ข้ออื่นเกินข้อมูล' },
          { title: 'Attitude', desc: 'The writer\'s attitude is ___. (positive / angry / afraid / bored) made a clear difference เห็นผลชัด → **positive** ท่าทีเชิงบวก' }
        ],
        level: 'extra'
      },
      {
        type: 'table',
        title: 'ตัวหลอก 5 แบบ',
        columns: ['แบบ', 'หน้าตา', 'ตัวอย่างจากเรื่องที่ 1'],
        rows: [
          ['แคบเกิน', 'จริงแต่ไม่คลุมเรื่อง', 'มีกล่องคืนหนังสือ'],
          ['กว้างเกิน', 'พูดรวมเกินเรื่อง', 'ห้องสมุดทุกแห่งปรับเวลา'],
          ['สลับข้อมูล', 'เอาเลขหรือคนผิด', 'ปิด 20.00 หลัง 3 มิถุนายน'],
          ['ไม่มีหลักฐาน', 'ฟังดูน่าเชื่อ', 'ห้องสมุดไม่มีงบ'],
          ['ตรงข้าม', 'กลับทิศ', 'คืนหนังสือหลังปิดไม่ได้']
        ],
        level: 'extra'
      },
      {
        type: 'table',
        title: 'คำบอกทางและส่วนของเอกสาร',
        columns: ['คำ', 'แปล', 'ใช้หาอะไร'],
        rows: [
          ['however / although', 'อย่างไรก็ตาม / แม้ว่า', 'จุดที่ความคิดหัก'],
          ['therefore / as a result', 'ดังนั้น / ผลคือ', 'ข้อสรุป'],
          ['for example', 'เช่น', 'รายละเอียด ไม่ใช่ใจความหลักเสมอไป'],
          ['should / suggest / recommend', 'ควร / เสนอ / แนะนำ', 'ข้อเสนอของผู้เขียน'],
          ['Subject', 'เรื่อง', 'หัวใจของอีเมลหรือบันทึก'],
          ['To / From', 'ถึง / จาก', 'ผู้รับและผู้เขียน'],
          ['deadline / by', 'กำหนด / ไม่เกิน', 'วันที่ต้องทำ'],
          ['priority', 'สิทธิก่อน', 'ใครได้ก่อน'],
          ['must / may', 'ต้อง / ได้รับอนุญาต', 'หน้าที่กับทางเลือก'],
          ['every Monday and Thursday', 'ทุกวันจันทร์และพฤหัสบดี', 'สัปดาห์ละสองครั้ง = twice a week'],
          ['at least / at most', 'อย่างน้อย / อย่างมาก', 'ขอบเขตตัวเลข']
        ],
        level: 'extra'
      }
    ],
    traps: [
      { wrong: 'ข้อ main idea เลือกตัวเลขที่จริงหนึ่งจุด', right: 'ต้อง**ครอบคลุมทั้งเรื่อง** รายละเอียดจริงอาจแคบเกิน' },
      { wrong: 'อนุมานจากประสบการณ์ของตัวเอง', right: 'ใช้**หลักฐานในเรื่อง**เท่านั้น' },
      { wrong: 'ศัพท์แปลแบบที่คุ้นทันที', right: 'ดูบริบท เช่น The economy **contracted**. เศรษฐกิจหดตัว ไม่ใช่สัญญา' },
      { wrong: 'เห็นตัวเลขในเรื่องแล้วตอบทันที', right: 'ตรวจว่าเลขนั้นตอบ**คำถามเดียวกัน**' },
      { wrong: 'NOT mentioned เลือกสิ่งที่เรื่องกล่าวไว้', right: 'ต้องเลือก**สิ่งที่ไม่มี**' }
    ],
    check: [
      { q: 'คำถาม mainly about ถามอะไร', a: '**ใจความสำคัญ**ของทั้งเรื่อง' },
      { q: 'ข้อ detail เริ่มหาอย่างไร', a: 'หา**คำสำคัญ** ชื่อ วัน หรือตัวเลข' },
      { q: 'ข้อ inference ต้องเขียนตรง ๆ ไหม', a: 'ไม่ต้อง แต่**ต้องจริงจากหลักฐาน**' },
      { q: 'ข้อศัพท์ตรวจอย่างไร', a: '**แทนคำตอบในประโยคเดิม**' },
      { q: 'ผู้เขียนอีเมลดูที่ไหน', a: '**From** และชื่อท้ายอีเมล' },
      { q: 'purpose ต่างจาก main idea อย่างไร', a: 'purpose คือ**เขียนเพื่ออะไร** main idea คือ**พูดเรื่องอะไร**' }
    ],
    quiz: [
      {
        q: '(ข้อมูลสมมติ) "The east gate will be closed this week for painting. Please use the west gate." What is the notice mainly about?',
        choices: ['A painting class for visitors', 'A temporary gate closure', 'A new west gate', 'A lost gate key'],
        answer: 1,
        why: 'แปล: ประตูตะวันออกปิดสัปดาห์นี้เพื่อทาสี โปรดใช้ประตูตะวันตก เรื่องคือการปิดประตูชั่วคราว ไม่ใช่ชั้นเรียนทาสี ประตูใหม่ หรือกุญแจหาย'
      },
      {
        q: '(ข้อมูลสมมติ) "The workshop runs from 9 a.m. to noon. Doors open at 8:30. Lunch is at 12:15." When does the workshop begin?',
        choices: ['8:30 a.m.', '12:00 noon', '12:15 p.m.', '9:00 a.m.'],
        answer: 3,
        why: 'แปล: อบรมเก้าโมงถึงเที่ยง ประตูเปิด 8.30 กลางวัน 12.15 คำถามเวลาเริ่มจึงเป็น 9.00 ข้ออื่นคือเปิดประตู จบ และอาหาร'
      },
      {
        q: '(ข้อมูลสมมติ) "Mali took the stairs because the sign on the lift said OUT OF ORDER." What can be inferred?',
        choices: ['The lift could not be used, according to the sign.', 'Mali never takes the lift.', 'The building has only one floor.', 'Mali broke the lift shortly before taking the stairs.'],
        answer: 0,
        why: 'แปล: มะลิใช้บันไดเพราะป้ายลิฟต์บอกว่าเสีย อนุมานได้ว่าตามป้ายลิฟต์ใช้ไม่ได้ never เกินข้อมูล มีชั้นเดียวขัดกับบันไดและลิฟต์ และไม่มีหลักฐานว่าเธอทำพัง'
      },
      {
        q: '(ข้อมูลสมมติ) "Seats are scarce, so please book early." The word "scarce" is closest in meaning to ___.',
        choices: ['comfortable', 'limited', 'expensive', 'empty'],
        answer: 1,
        why: 'แปล: ที่นั่งมีน้อย โปรดจองล่วงหน้า ต้องรีบจองเพราะมีจำกัด comfortable สบาย expensive แพง empty ว่าง ไม่ตรงเหตุผล'
      },
      {
        q: '(ข้อมูลสมมติ) "The course meets every Monday and Wednesday for six weeks." How many times a week does it meet?',
        choices: ['Once', 'Six times', 'Twice', 'Eight times'],
        answer: 2,
        why: 'แปล: เรียนทุกวันจันทร์และพุธหกสัปดาห์ สองวันต่อสัปดาห์คือ Twice หกคือจำนวนสัปดาห์ Once และ Eight times ไม่ตรงวันเรียน'
      },
      {
        q: '(ข้อมูลสมมติ) "The tour includes a guide, a map and a bottle of water. Bring your own hat." What is NOT included in the tour?',
        choices: ['A guide', 'A map', 'Water', 'A hat'],
        answer: 3,
        why: 'แปล: ทัวร์รวมผู้นำทาง แผนที่ และน้ำ ให้นำหมวกมาเอง สามข้อแรกรวมอยู่ หมวกไม่รวม'
      }
    ],
    summary: 'อ่าน**คำถามก่อน** · main idea **คลุมทั้งเรื่อง** · detail **หาคำสำคัญ** · inference ต้องจริงจากหลักฐาน · vocabulary แทนในประโยค · ตัดตัวเลือกแคบ กว้าง สลับ ไม่มีหลักฐาน หรือตรงข้าม'
  },
  {
    slug: 'kp-english-11',
    chapterNo: 11,
    sectionType: 'chapter',
    title: 'หาจุดผิดในประโยค',
    kicker: 'บทที่ 11 · รวมกฎมาใช้จริง',
    heroTitle: 'หาจุดผิดในประโยค',
    lead: 'ไม่อ่านแล้วเดา แต่ตรวจส่วน A ถึง D ตามรายการทีละจุด',
    goals: ['รู้วิธีอ่านข้อ error identification', 'ตรวจประธาน กริยา tense และ passive ตามลำดับ', 'จับรูปคำ คำเล็ก และโครงขนานที่ผิด', 'แก้จุดผิดและตรวจว่าประโยคถูกทั้งหมด'],
    story: [
      'ข้อ **error identification** แปลว่าหาจุดผิด ให้ประโยคหนึ่งที่มีส่วน A B C D ต้องเลือกส่วนที่ผิดเพียงส่วนเดียว',
      'เหมือนช่างตรวจรถ ช่างไม่ฟังเสียงแล้วเดา แต่ตรวจเครื่อง เบรก ไฟ ยางตามรายการ เราก็ตรวจ **ประธาน → เวลา → รูปกริยา → ชนิดคำ → คำเล็ก → โครง**',
      'เมื่อเจอจุดน่าสงสัย ให้แก้ในใจแล้วอ่านใหม่ ถ้าแก้จุดเดียวประโยคถูกทั้งหมด นั่นคือคำตอบ'
    ],
    quick: [
      'วงกริยาหลัก แล้วหา**ประธานตัวจริง**',
      'เทียบกริยากับ**คำบอกเวลา**',
      'passive ต้องมี **be + V3**',
      'หลัง modal และ to infinitive ใช้ **V1**',
      'หน้าคำนามใช้ **adj** ขยายกริยาใช้ **adv**',
      'ตรวจคู่คำ เช่น responsible **for** และ discuss **ไม่มี about**',
      'หลัง and / or ใช้รูปเดียวกัน เรียกว่า**โครงขนาน**',
      'แก้จุดเดียวแล้วประโยคต้องถูกทั้งประโยค'
    ],
    formula: { label: 'ตรวจ 6 ด่าน', value: 'ประธาน เวลา กริยา คำ คำเล็ก โครง', note: 'ด่านสุดท้ายรวมคำเชื่อม if เปรียบเทียบ และโครงขนาน' },
    recall: [
      { label: 'ด่าน 1', value: 'ประธาน **+ s หรือไม่**' },
      { label: 'ด่าน 2', value: 'คำบอกเวลา' },
      { label: 'ด่าน 3', value: 'V1 V-ing **V3**' },
      { label: 'ด่าน 4', value: 'noun adj adv' },
      { label: 'ด่าน 5-6', value: 'คำเล็ก คู่คำ และโครง' }
    ],
    blocks: [
      {
        type: 'table',
        title: 'รายการตรวจ 6 ด่าน',
        columns: ['ด่าน', 'ถามอะไร', 'สัญญาณที่ต้องดู'],
        rows: [
          ['1 ประธานกับกริยา', 'พวกเดียวกันไหม', 'of ..., each, one of, neither ... nor'],
          ['2 เวลา', 'กริยาตรงเวลาไหม', 'yesterday, ago, since, by next year'],
          ['3 รูปกริยา', 'V1, V-ing, V3 ถูกไหม', 'modal, บุพบท, be, have'],
          ['4 ชนิดคำ', 'noun adj adv ถูกที่ไหม', 'หลังกริยา หน้าคำนาม'],
          ['5 คำเล็กและคู่คำ', 'article บุพบท ถูกไหม', 'a/an, since/for, comply with, discuss'],
          ['6 โครง', 'if คำเชื่อม เปรียบเทียบ ขนานไหม', 'will ใน if, despite, than, and']
        ]
      },
      {
        type: 'diagram',
        title: 'วิธีทำทีละขั้น',
        diagram: {
          kind: 'flow',
          steps: [
            { title: 'อ่านหนึ่งรอบ', sub: 'หาใจความและประธาน' },
            { title: 'ไล่ A ถึง D', sub: 'บอกชนิดของแต่ละส่วน' },
            { title: 'ตรวจ 6 ด่าน', sub: 'เริ่มจากกริยา', tone: 'main' },
            { title: 'แก้จุดสงสัย', sub: 'เปลี่ยนเพียงจุดเดียว' },
            { title: 'อ่านทั้งประโยค', sub: 'ต้องถูกและมีความหมาย', tone: 'warm' }
          ]
        },
        foot: 'ตัวอักษร A B C D ในวงเล็บบอกส่วนที่อยู่ถัดไป'
      },
      {
        type: 'steps',
        title: 'ตัวอย่างง่าย: ประธานและเวลา',
        items: [
          { title: 'โจทย์ประธาน', desc: 'One of my friends (A) are (B) a nurse (C) in (D) Nan. เพื่อนคนหนึ่งของฉันเป็นพยาบาลที่น่าน' },
          { title: 'คิด', desc: 'ประธานคือ **One** ไม่ใช่ friends กริยาต้องเป็น is' },
          { title: 'ตอบ', desc: '**A** แก้ are เป็น **is** · B C D ถูก' },
          { title: 'โจทย์เวลา', desc: 'She (A) has called (B) the office (C) two hours (D) ago. เธอโทรหาสำนักงานเมื่อสองชั่วโมงก่อน' },
          { title: 'คิดเวลา', desc: '**ago** ใช้ V2' },
          { title: 'ตอบเวลา', desc: '**A** แก้ has called เป็น **called** · ส่วนอื่นถูก' }
        ]
      },
      {
        type: 'steps',
        title: 'ตัวอย่างกลาง: รูปกริยาและชนิดคำ',
        items: [
          { title: 'โจทย์ passive', desc: 'The letter (A) was (B) wrote (C) by (D) the manager. จดหมายเขียนโดยผู้จัดการ' },
          { title: 'คิดรูป', desc: 'passive = be + **V3** และ write V3 คือ written' },
          { title: 'ตอบรูป', desc: '**B** แก้ wrote เป็น **written** · A C D ถูก' },
          { title: 'โจทย์ชนิดคำ', desc: 'He (A) drives (B) very (C) careful (D) at night. เขาขับรถอย่างระมัดระวังมากตอนกลางคืน' },
          { title: 'คิดชนิดคำ', desc: 'ขยายกริยา drives ต้องเป็น adv' },
          { title: 'ตอบชนิดคำ', desc: '**C** แก้ careful เป็น **carefully** · A B D ถูก' }
        ]
      },
      {
        type: 'steps',
        title: 'ตัวอย่างกลาง: คำเล็กและ if',
        items: [
          { title: 'โจทย์คู่คำ', desc: 'We (A) will discuss (B) about (C) the plan (D) tomorrow. พรุ่งนี้เราจะหารือแผน' },
          { title: 'คิดคู่คำ', desc: 'discuss มีกรรมตามทันที ไม่ใช้ about' },
          { title: 'ตอบคู่คำ', desc: '**B** ตัด **about** ออก · A C D ถูก' },
          { title: 'โจทย์ if', desc: 'If it (A) will rain, we (B) will hold (C) the event (D) indoors. ถ้าฝนตก เราจะจัดงานในอาคาร' },
          { title: 'คิด if', desc: 'เงื่อนไขแบบ 1 ส่วน if ใช้ present และ it เติม s' },
          { title: 'ตอบ if', desc: '**A** แก้ will rain เป็น **rains** · B C D ถูก' }
        ]
      },
      {
        type: 'steps',
        title: 'ตัวอย่างระดับสอบ: โครงขนาน',
        items: [
          { title: 'โจทย์', desc: 'The new officer is responsible for (A) checking forms, (B) answering calls and (C) to send (D) weekly reports. เจ้าหน้าที่ใหม่รับผิดชอบตรวจแบบฟอร์ม รับสาย และส่งรายงานรายสัปดาห์' },
          { title: 'ด่าน 1-2', desc: 'ประธาน officer ใช้ is ถูก ไม่มีคำบอกเวลาขัดกัน' },
          { title: 'ด่าน 3', desc: 'หลัง **for** ใช้ V-ing จึง checking และ answering ถูก' },
          { title: 'ด่าน 6', desc: 'and เชื่อมสามงาน ต้องใช้รูปเดียวกัน checking, answering, **sending**' },
          { title: 'ตอบ', desc: '**C** แก้ to send เป็น **sending** · weekly ใน D ลงท้าย -ly แต่เป็น adj ได้ หน้า reports จึงถูก' }
        ]
      },
      {
        type: 'steps',
        title: 'ตัวอย่างระดับสอบ: ประธานไกล + เปรียบเทียบ',
        items: [
          { title: 'โจทย์', desc: 'The machines (A) in this room (B) are (C) more faster than (D) those in Room 2. เครื่องในห้องนี้เร็วกว่าเครื่องในห้อง 2' },
          { title: 'ด่าน 1', desc: 'ตัด in this room ประธานคือ machines ใช้ are ถูก' },
          { title: 'ด่าน 5', desc: 'in this room ถูก และ those แทน the machines ซึ่งเป็นพหูพจน์ ถูก' },
          { title: 'ด่าน 6', desc: 'faster เป็นขั้นกว่าแล้ว ห้ามใส่ more ซ้ำ' },
          { title: 'ตอบ', desc: '**C** แก้ more faster than เป็น **faster than** · A B D ถูก' }
        ]
      },
      { type: 'callout', tone: 'tip', title: 'เช็กเร็วและใช้เวลาให้คุ้ม', body: 'มองหา **ago, since, one of, each, by, than, if, and** ก่อน เพราะคำเหล่านี้ชี้ด่านตรวจ · ถ้าตรวจสองรอบแล้วไม่พบ ตัดส่วนที่อธิบายได้ว่าถูก แล้วไปข้ออื่นก่อน · กลับมาตอบให้ครบ' },
      {
        type: 'table',
        title: 'ตัวอย่างสั้นตามด่าน',
        columns: ['ประโยคที่ผิดและคำแปล', 'จุดผิด', 'แก้'],
        rows: [
          ['He has lived here since five years. เขาอยู่ที่นี่มาห้าปี', 'ระยะเวลาใช้ for', '**for** five years'],
          ['Despite it rained, they went out. แม้ฝนตก พวกเขาออกไป', 'หลัง despite เป็นประโยค', '**Although** it rained'],
          ['The staff must wearing ID cards. เจ้าหน้าที่ต้องติดบัตรประจำตัว', 'หลัง must ใช้ V1', 'must **wear**'],
          ['She is an university lecturer. เธอเป็นอาจารย์มหาวิทยาลัย', 'เสียง ยู ใช้ a', '**a** university lecturer'],
          ['The man which called is here. ชายที่โทรมาอยู่ที่นี่', 'คนใช้ who', '**who** called'],
          ['Neither Som nor her sisters was here. ส้มและพี่สาวไม่ได้มา', 'ตาม sisters พหูพจน์', '**were** here'],
          ['I look forward to see you. ฉันรอคอยที่จะพบคุณ', 'to เป็นบุพบท', 'to **seeing** you']
        ],
        level: 'extra'
      },
      {
        type: 'compare',
        title: 'โครงขนานถูกและผิด',
        left: {
          title: 'ถูก',
          points: ['to plan, **to monitor** and **to evaluate**', 'วางแผน ติดตาม และประเมิน', 'fast, **safe** and **cheap**', 'เร็ว ปลอดภัย และถูก']
        },
        right: {
          title: 'ผิด',
          points: ['to plan, monitoring and to evaluate', 'ปน to V1 กับ V-ing', 'fast, safety and cheap', 'ปน adj กับ noun']
        },
        verdict: 'รูปก่อนและหลัง and ต้องเป็นพวกเดียวกัน',
        explain: ['**Parallel structure** คือวางคำที่เชื่อมกันให้เป็นชนิดเดียวกัน'],
        level: 'extra'
      },
      {
        type: 'table',
        title: 'สรรพนามและคำซ้ำ',
        columns: ['เรื่อง', 'ผิด', 'แก้และคำแปล'],
        rows: [
          ['its / it\'s', 'The team lost it\'s file.', 'The team lost **its** file. ทีมทำแฟ้มของทีมหาย · it\'s = it is/has'],
          ['their / they\'re', 'They\'re office is closed.', '**Their** office is closed. สำนักงานของพวกเขาปิด'],
          ['each กับสรรพนาม', 'รูปทางการอาจใช้ its หรือ his or her', 'Each agency has **its** own budget. แต่ละหน่วยงานมีงบของตน'],
          ['คำซ้ำ', 'return back', '**return** คืนหรือกลับ มีความหมายกลับอยู่แล้ว'],
          ['although + but', 'Although ..., but ...', 'ใช้คำใดคำหนึ่ง'],
          ['because + so', 'Because ..., so ...', 'ใช้คำใดคำหนึ่ง']
        ],
        explain: ['คำว่า they/their ใช้กับคนหนึ่งคนแบบไม่ระบุเพศได้ในภาษาปัจจุบัน ต้องดูบริบทก่อนบอกว่าผิด'],
        level: 'extra'
      }
    ],
    traps: [
      { wrong: 'เห็นคำแปลกแล้วเลือกทันที', right: 'ตรวจ**กฎที่ใช้แก้ได้** คำแปลกอาจถูก' },
      { wrong: 'มอง weekly เป็น adv เสมอเพราะลงท้าย -ly', right: 'weekly เป็น **adj** ได้ เช่น weekly report รายงานรายสัปดาห์' },
      { wrong: 'ดูคำนามที่ติดกริยาเป็นประธาน', right: 'ตัด of และส่วนขยาย หา**ประธานจริง**' },
      { wrong: 'คิดว่า to ต้องตามด้วย V1 ทุกครั้ง', right: 'ใน look forward to ใช้ **V-ing**' },
      { wrong: 'แก้สองจุดเพื่อให้ข้อที่เลือกถูก', right: 'คำตอบต้องแก้**จุดเดียว**แล้วถูกทั้งประโยค' }
    ],
    check: [
      { q: 'เห็น ago ต้องตรวจอะไร', a: 'กริยาเป็น **V2** ไหม' },
      { q: 'เห็น each of ต้องตรวจอะไร', a: 'กริยาเป็น**เอกพจน์**ไหม' },
      { q: 'หลัง must ใช้รูปใด', a: '**V1**' },
      { q: 'despite ตามด้วยประโยคได้ไหม', a: '**ไม่ได้** ใช้คำนามหรือ V-ing' },
      { q: 'and เชื่อมสามคำต้องตรวจอะไร', a: '**รูปขนานกัน**ไหม' },
      { q: 'หลังแก้จุดผิดควรทำอะไร', a: '**อ่านทั้งประโยค** ตรวจว่าถูกและมีความหมาย' }
    ],
    quiz: [
      {
        q: 'หาจุดผิด: The list of visitors (A) are (B) on the desk (C) near (D) the door.',
        choices: ['(A) are', '(B) on the desk', '(C) near', '(D) the door'],
        answer: 0,
        why: 'แปล: รายชื่อผู้มาเยือนอยู่บนโต๊ะใกล้ประตู ประธานคือ list ต้องเป็น is ส่วนสถานที่และ near the door ถูก'
      },
      {
        q: 'หาจุดผิด: The road (A) was built (B) by (C) local construction workers (D) since ten years ago.',
        choices: ['(A) was built', '(B) by', '(C) local construction workers', '(D) since ten years ago'],
        answer: 3,
        why: 'แปล: ถนนสร้างโดยคนงานก่อสร้างท้องถิ่นเมื่อสิบปีก่อน ใช้ ten years ago โดยไม่มี since was built และ by local workers ถูก'
      },
      {
        q: 'หาจุดผิด: Unless you (A) will renew your card, you (B) cannot (C) enter (D) the building.',
        choices: ['(A) will renew', '(B) cannot', '(C) enter', '(D) the building'],
        answer: 0,
        why: 'แปล: ถ้าไม่ต่อบัตร คุณจะเข้าอาคารไม่ได้ หลัง unless ที่พูดเงื่อนไขอนาคตใช้ present จึงแก้ A เป็น renew ส่วน cannot + enter และ the building ถูก'
      },
      {
        q: 'หาจุดผิด: The staff answered (A) every question (B) polite (C) and (D) quickly.',
        choices: ['(A) every question', '(B) polite', '(C) and', '(D) quickly'],
        answer: 1,
        why: 'แปล: เจ้าหน้าที่ตอบทุกคำถามอย่างสุภาพและรวดเร็ว ขยาย answered ต้องเป็น politely และขนานกับ quickly ส่วนอื่นถูก'
      },
      {
        q: 'หาจุดผิด: All the (A) new officers (B) must to attend (C) the safety course (D) next week.',
        choices: ['(A) new officers', '(B) must to attend', '(C) the safety course', '(D) next week'],
        answer: 1,
        why: 'แปล: เจ้าหน้าที่ใหม่ทุกคนต้องเข้าอบรมความปลอดภัยสัปดาห์หน้า หลัง must ใช้ V1 ไม่มี to จึงเป็น must attend ส่วนอื่นถูก'
      },
      {
        q: 'หาจุดผิด: He enjoys (A) reading reports, (B) writing letters (C) and (D) to talk with visitors.',
        choices: ['(A) reading', '(B) writing', '(C) and', '(D) to talk'],
        answer: 3,
        why: 'แปล: เขาชอบอ่านรายงาน เขียนจดหมาย และคุยกับผู้มาเยือน หลัง enjoys ใช้ V-ing และต้องขนาน จึงเป็น talking ส่วนอื่นถูก'
      }
    ],
    summary: 'ตรวจ **ประธาน → เวลา → รูปกริยา → ชนิดคำ → คำเล็ก → โครง** · คำชี้ทางคือ ago, since, each, by, than, if, and · แก้**จุดเดียว**แล้วทั้งประโยคต้องถูก · ทวนบท 1 ถึง 7 ตามด่านที่พลาด'
  }
];
