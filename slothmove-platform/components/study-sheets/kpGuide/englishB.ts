import type { SarabanLesson } from '../sarabanLessonData';

// ก.พ. ภาค ก ภาษาอังกฤษ บทที่ 5-12 ไวยากรณ์. All names and examples are invented (ข้อมูลสมมติ).
export const LESSONS: SarabanLesson[] = [
  {
    slug: 'kp-english-5',
    chapterNo: 5,
    sectionType: 'chapter',
    title: 'ชนิดคำ ท้ายคำ โครงประโยค',
    kicker: 'บทที่ 5 · รากฐานไวยากรณ์',
    heroTitle: 'ชนิดคำ ท้ายคำ โครงประโยค',
    lead: 'ดูที่นั่งของช่องว่าง ดูท้ายคำ แล้วให้กริยาตรงกับประธานตัวจริง',
    goals: ['แยก noun verb adjective adverb จากตำแหน่งและท้ายคำ', 'หาประธานกับกริยาหลักของประโยคได้', 'แยกนามนับได้และนับไม่ได้', 'เลือกกริยาให้ตรงกับประธานตัวจริง'],
    story: [
      'ประโยคภาษาอังกฤษเหมือนทีมงานในสำนักงาน มีคนทำงาน (**ประธาน**) มีงานที่ทำ (**กริยา**) และมีสิ่งที่ถูกทำ (**กรรม**) ทุกคนมีที่นั่งของตัวเอง',
      'คำเดียวกันเปลี่ยนท้ายคำแล้วย้ายที่นั่งได้ เช่น **care** ความใส่ใจ, **careful** ระมัดระวัง, **carefully** อย่างระมัดระวัง',
      'เรื่องนับได้ นับไม่ได้ กับประธานและกริยา เป็นเรื่องเดียวกัน คือถามว่า **หนึ่งหรือหลาย** ถ้านับไม่ได้ให้คิดว่าเป็นก้อนเดียว',
      'บทนี้ไม่ต้องแปลทุกคำ แค่รู้ว่า**ที่นั่งนี้เป็นของใคร** และ**ใครเป็นประธานตัวจริง**'
    ],
    quick: [
      '**Noun** คำนาม อยู่หลัง a, the, my และอยู่หน้า of',
      '**Adjective** คำคุณศัพท์ อยู่หน้าคำนาม หรือหลัง be, seem, look',
      '**Adverb** คำกริยาวิเศษณ์ ขยายกริยา adj หรือ adverb อีกตัว',
      'ประโยคหลักต้องมี**กริยาที่ผันแล้ว** V-ing หรือ V3 เดี่ยว ๆ ไม่พอ',
      'นับไม่ได้ เช่น information, advice **ไม่เติม s** ใช้กริยาเอกพจน์',
      'หาประธานจริงโดยตัด of ..., with ..., who ... ออกก่อน',
      '**each, every, one of** ใช้เอกพจน์ · **a number of** ใช้พหูพจน์',
      '**either A or B / neither A nor B** กริยาตาม B'
    ],
    formula: { label: 'ดูที่นั่งของคำ', value: 'the + noun · be + adj · verb + adv', note: 'noun = คำนาม · adj = คำคุณศัพท์ · adv = คำกริยาวิเศษณ์' },
    recall: [
      { label: 'noun', value: 'ท้าย **-tion -ment -ness -ity -ance**' },
      { label: 'adjective', value: 'ท้าย **-ful -ous -ive -able -al -less**' },
      { label: 'adverb', value: 'ส่วนมากท้าย **-ly** แต่ friendly, costly เป็น adj' },
      { label: 'กริยาเอกพจน์', value: '**is, was, has, does, V-s**' },
      { label: 'กริยาพหูพจน์', value: '**are, were, have, do, V1**' }
    ],
    blocks: [
      {
        type: 'table',
        title: 'หน้าตาข้อสอบของบทนี้',
        columns: ['เห็นตัวเลือก', 'โจทย์รอบช่องหน้าตา', 'ถามเรื่องอะไร ทำอย่างไร'],
        rows: [
          ['**use, useful, usefully, usefulness**', 'The ___ of, a ___ way, was ___ written', 'ชนิดคำ ดูคำหน้าและหลังช่อง แล้วดูท้ายคำ'],
          ['**much, many, few, little**', 'ช่องอยู่หน้านาม', 'นับได้ไหม ดูว่านามหลังช่องเติม s ไหม'],
          ['**is, are, has, have**', 'ประธานยาว มี of ... หรือ with ...', 'ประธานจริง ปิดส่วนขยายแล้วดูหนึ่งหรือหลาย'],
          ['**information, informations, an information**', 'ช่องเป็นนามหลังกริยา', 'นับไม่ได้ ตัดตัวที่มี s และ an']
        ],
        explain: ['ตัวโจทย์เป็นประโยคที่มีช่องว่าง ตัวเลือก 4 ข้อคือรูปต่าง ๆ ของคำเดียวกันหรือกลุ่มเดียวกัน **ดูตัวเลือกก่อน** จะรู้ว่าข้อนี้ถามเรื่องไหน']
      },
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
        title: 'ท้ายคำบอกชนิด',
        columns: ['ชนิด', 'ท้ายคำ', 'ตัวอย่าง'],
        rows: [
          ['**noun** นาม', '-tion, -ment, -ness, -ity, -ance, -ence, -al', 'decision การตัดสินใจ, payment การจ่ายเงิน, safety ความปลอดภัย, approval การอนุมัติ'],
          ['**noun** คน', '-er, -or, -ist, -ant, -ee', 'manager ผู้จัดการ, inspector ผู้ตรวจ, applicant ผู้สมัคร, employee ลูกจ้าง'],
          ['**adj** คุณศัพท์', '-ful, -less, -ous, -ive, -able, -al, -ic', 'useful มีประโยชน์, useless ไร้ประโยชน์, effective ได้ผล, legal ตามกฎหมาย'],
          ['**verb** กริยา', '-ize, -ify, -en (และ en- ที่เติมหน้าคำ)', 'organize จัดระเบียบ, simplify ทำให้ง่าย, widen ทำให้กว้าง, enlarge ขยาย'],
          ['**adv** กริยาวิเศษณ์', 'adj + -ly', 'quickly อย่างรวดเร็ว, safely อย่างปลอดภัย']
        ],
        note: 'ท้าย -al เป็นได้ทั้ง noun และ adj ท้าย -ed เป็น V2, V3 หรือ adj ก็ได้ จึงต้อง**ดูที่นั่ง**คู่กับท้ายคำเสมอ',
        explain: ['**ท้ายคำ** (suffix) คือส่วนที่ต่อท้ายแล้วเปลี่ยนชนิดของคำ']
      },
      {
        type: 'steps',
        title: 'ทำให้ดูทีละขั้น: ข้อรูปคำ',
        intro: 'ขั้นตอน: ตัวเลือกเป็นคำเดียวกันคนละท้าย → ดูคำหน้าช่อง → ดูคำหลังช่อง → ตั้งชื่อที่นั่ง → เลือกท้ายคำ',
        items: [
          { title: 'โจทย์', desc: 'The committee made a ___ important decision yesterday. (high / highly / height / heighten)' },
          { title: '1 ดูตัวเลือก', desc: 'ตัวเลือกเป็นคำเดียวกันคนละท้าย จึงเป็น**ข้อรูปคำ** ยังไม่ต้องแปลทั้งประโยค' },
          { title: '2 ดูคำหน้าช่อง', desc: 'หน้าช่องคือ **a** อย่าเพิ่งเลือกนาม เพราะ a อาจเป็นของนามที่อยู่ไกลออกไป' },
          { title: '3 ดูคำหลังช่อง', desc: 'หลังช่องคือ **important** (adj) แล้วจึงเป็น decision (noun) ซึ่งเป็นนามของ a' },
          { title: '4 ตั้งชื่อที่นั่ง', desc: 'คำที่ขยาย adj คือ **adverb** ช่องนี้เป็นที่นั่งของ adv' },
          { title: '5 เลือกท้ายคำ', desc: '**highly** อย่างมาก เป็น adv · high เป็น adj height เป็น noun heighten เป็น verb' },
          { title: '6 ตอบและแปล', desc: '**highly** · แปล: คณะกรรมการตัดสินใจเรื่องสำคัญมากเมื่อวานนี้' },
          { title: 'เช็กเร็ว', desc: 'หลังช่องเป็นนามและหน้าช่องมี a/the → **adj** · หลังช่องเป็น adj → **adv** · ประโยคยังไม่มีกริยาหลัก → **verb**' }
        ]
      },
      {
        type: 'table',
        title: 'นับได้กับนับไม่ได้',
        columns: ['เรื่อง', 'นับได้', 'นับไม่ได้'],
        rows: [
          ['ตัวอย่าง', 'form แบบฟอร์ม, report รายงาน', 'information ข้อมูล, advice คำแนะนำ, equipment อุปกรณ์, furniture เครื่องเรือน'],
          ['หนึ่งหน่วย', 'a form แบบฟอร์มหนึ่งชุด', 'a piece of advice คำแนะนำหนึ่งเรื่อง'],
          ['เติม s', 'two forms แบบฟอร์มสองชุด', '**ไม่เติม** ไม่มี informations'],
          ['มาก', '**many** forms แบบฟอร์มมาก', '**much** information ข้อมูลมาก (ใช้ในคำถามและปฏิเสธเป็นหลัก)'],
          ['น้อย / พอมี', '**few** น้อยมาก, **a few** พอมี', '**little** น้อยมาก, **a little** พอมี'],
          ['ใช้ได้ทั้งคู่', 'some, a lot of, enough + forms', 'some, a lot of, enough + information'],
          ['กริยา', 'ตามจำนวน', '**เอกพจน์** The information is new. ข้อมูลนี้ใหม่']
        ],
        explain: ['**นับได้** คือพูดหนึ่ง สอง สาม หน้าคำนั้นได้ ภาษาอังกฤษมอง information และ advice เป็นก้อนรวม จึงนับไม่ได้']
      },
      {
        type: 'drill',
        title: 'ฝึกข้อนับได้',
        intro: 'ขั้นตอน: ดูคำนามหลังช่อง → มี s หรือไม่ → นับได้หรือก้อนรวม → เลือกคำบอกจำนวน',
        items: [
          { tag: 'ง่าย', q: 'There are not ____ chairs in the hall.', th: 'ในหอประชุมมีเก้าอี้ไม่มาก', choices: ['much', 'many', 'little', 'a'], answer: 1, why: 'chairs เติม s นับได้หลายตัว → **many** · much และ little ใช้กับนับไม่ได้ a ใช้กับหนึ่ง' },
          { tag: 'กลาง', q: 'We do not have ____ furniture yet.', th: 'เรายังมีเครื่องเรือนไม่มาก', choices: ['many', 'few', 'a', 'much'], answer: 3, why: 'furniture นับไม่ได้ → **much** · many, few ใช้กับพหูพจน์ a ใช้กับหนึ่งชิ้นที่นับได้' },
          { tag: 'ระดับสอบ', q: 'Only ____ people came, so most seats were empty.', th: 'มีคนมาเพียงไม่กี่คน ที่นั่งส่วนใหญ่จึงว่าง', choices: ['a few', 'a little', 'much', 'little'], answer: 0, why: 'people เป็นพหูพจน์ นับได้ ตัด a little, much, little ที่ใช้กับนับไม่ได้ → **a few**' }
        ],
        explain: ['เช็กเร็ว: ลองพูด หนึ่ง สอง หน้าคำนั้นเป็นภาษาอังกฤษ ถ้าต้องใช้ piece of ช่วย คำนั้นนับไม่ได้'],
        level: 'extra'
      },
      {
        type: 'table',
        title: 'กริยาตรงกับประธาน',
        columns: ['รูปประธาน', 'กริยา', 'ตัวอย่างและคำแปล'],
        rows: [
          ['คนเดียว สิ่งเดียว', '**เอกพจน์**', 'The officer **works** here. เจ้าหน้าที่ทำงานที่นี่'],
          ['หลายคน หลายสิ่ง', '**พหูพจน์**', 'The officers **work** here. เจ้าหน้าที่หลายคนทำงานที่นี่'],
          ['each of / one of + นามพหูพจน์', '**เอกพจน์**', 'One of the files **is** missing. แฟ้มหนึ่งหายไป'],
          ['every, everyone, nobody', '**เอกพจน์**', 'Everyone **knows** the rule. ทุกคนรู้กฎ'],
          ['A and B (สองสิ่ง)', '**พหูพจน์**', 'The form and the fee **are** required. ต้องใช้แบบฟอร์มและค่าธรรมเนียม'],
          ['A, together with / along with / as well as B', 'ตาม **A**', 'The engineer, along with his workers, **is** on site. วิศวกรอยู่หน้างานพร้อมคนงาน'],
          ['either A or B / neither A nor B', 'ตาม **B**', 'Neither the chairs nor the table **has** arrived. ทั้งเก้าอี้และโต๊ะยังไม่มาถึง'],
          ['the number of + พหูพจน์', '**เอกพจน์** (จำนวน)', 'The number of visitors **is** rising. จำนวนผู้มาเยือนเพิ่มขึ้น'],
          ['a number of + พหูพจน์', '**พหูพจน์** (หลาย)', 'A number of visitors **are** waiting. ผู้มาเยือนหลายคนกำลังรอ'],
          ['most / some / all of', 'ดูนามหลัง of', 'Most of the rooms **are** full. ห้องส่วนใหญ่เต็ม']
        ],
        explain: ['**Subject-verb agreement** คือการทำให้ประธานกับกริยาเป็นพวกเดียวกัน ตัว s อยู่สลับกัน: officers (หลายคน) work แต่ officer (คนเดียว) work**s**']
      },
      {
        type: 'drill',
        title: 'ฝึกรูปคำ และประธานกริยา',
        intro: 'สองข้อแรกเป็นข้อรูปคำ สามข้อหลังเป็นข้อประธานกริยา ขั้นตอนข้อประธานกริยา: ปิดส่วนตั้งแต่ of, with, who จนถึงช่อง → อ่านคำหลัก → ดูกฎพิเศษ → ดูเวลา',
        items: [
          { tag: 'ง่าย', q: 'The ____ of the new road took two years.', th: 'การก่อสร้างถนนสายใหม่ใช้เวลาสองปี', choices: ['construct', 'constructive', 'construction', 'constructively'], answer: 2, why: 'หน้าช่องคือ **The** หลังช่องคือ **of** ที่นั่งนี้เป็นคำนาม ท้าย -tion เป็นนาม → **construction** · construct เป็นกริยา constructive เป็น adj constructively เป็น adv' },
          { tag: 'กลาง', q: 'The officer explained the rules ____.', th: 'เจ้าหน้าที่อธิบายกฎอย่างชัดเจน', choices: ['clear', 'clarity', 'clearly', 'clarify'], answer: 2, why: 'ประธาน กริยา กรรม ครบแล้ว ช่องนี้บอกว่าอธิบาย**อย่างไร** → **clearly** · clear เป็น adj clarity เป็น noun clarify เป็น verb' },
          { tag: 'ง่าย', q: 'The list of applicants ____ on the board.', th: 'รายชื่อผู้สมัครอยู่บนกระดาน', choices: ['is', 'are', 'have', 'were'], answer: 0, why: 'ปิด of applicants เหลือ list ฉบับเดียว → **is** · อีกสามคำใช้กับพหูพจน์' },
          { tag: 'กลาง', q: 'The director, together with two officers, ____ the site every month.', th: 'ผู้อำนวยการพร้อมเจ้าหน้าที่สองคนไปดูสถานที่ทุกเดือน', choices: ['visit', 'are visiting', 'have visited', 'visits'], answer: 3, why: 'ปิดส่วนในจุลภาค เหลือ The director คนเดียว และ every month เป็นเรื่องประจำ → **visits** · อีกสามข้อเป็นพหูพจน์' },
          { tag: 'ระดับสอบ', q: 'Neither the director nor the officers who work upstairs ____ the notice yet.', th: 'ทั้งผู้อำนวยการและเจ้าหน้าที่ชั้นบนยังไม่ได้อ่านประกาศ', choices: ['has read', 'have read', 'is reading', 'reads'], answer: 1, why: 'ปิด who work upstairs · neither A nor B ดู B คือ **the officers** พหูพจน์ · yet (ยัง) ใช้ has/have + V3 → **have read** · อีกสามข้อเป็นเอกพจน์' }
        ],
        explain: ['เช็กเร็ว: คำนามที่อยู่**ติดช่อง**อาจไม่ใช่ประธาน ยกเว้น a number of, most of, some of, all of ที่ต้องดูนามหลัง of']
      },
      { type: 'callout', tone: 'tip', title: 'ประโยคต้องมีกริยาหลักกี่ตัว', body: 'หนึ่งใจความมีกริยาที่ผันแล้ว**หนึ่งชุด** จะมีชุดที่สองได้ต้องมี**คำเชื่อม**หรือ who, which, that (บางครั้งคำนี้ถูกละ เช่น I know he works here. ฉันรู้ว่าเขาทำงานที่นี่) · The officer **checks** forms and **answers** calls. เจ้าหน้าที่ตรวจแบบฟอร์มและรับสาย มีสองกริยาเพราะมี and', level: 'extra' },
      {
        type: 'table',
        title: 'รูปของคำกริยา',
        columns: ['รูป', 'หน้าตา', 'ใช้เมื่อ'],
        rows: [
          ['**V1** รูปพื้นฐาน', 'write เขียน', 'หลัง to ของ infinitive, will, can หรือเรื่องประจำ (ประธานพหูพจน์ I you)'],
          ['**V-s**', 'writes', 'ประธาน he she it หรือคนเดียว สิ่งเดียว ในเรื่องประจำ'],
          ['**V2** ช่องสอง', 'wrote', 'เรื่องอดีตที่จบแล้ว'],
          ['**V3** ช่องสาม', 'written', 'หลัง have/has/had และในประโยคถูกกระทำ'],
          ['**V-ing**', 'writing', 'กำลังทำ (ตาม be) หรือใช้เป็นคำนาม']
        ],
        note: 'กริยาช่วย do/does/did ใช้ทำคำถามและปฏิเสธ แล้วกริยาหลักกลับเป็น V1 เช่น He does not **work** here. เขาไม่ได้ทำงานที่นี่',
        explain: ['กริยาปกติเติม -ed ทั้ง V2 และ V3 เช่น work, worked, worked ส่วน write เป็นกริยาไม่ปกติ ต้องจำ'],
        level: 'extra'
      },
      {
        type: 'drill',
        title: 'ฝึกช่องกริยา และ -ed กับ -ing',
        items: [
          { tag: 'ง่าย', q: 'The government plans to ____ the law.', th: 'รัฐบาลวางแผนทำให้กฎหมายเข้มแข็งขึ้น', choices: ['strengthen', 'strong', 'strength', 'strongly'], answer: 0, why: 'to + V1 และมีกรรม the law → **strengthen** · strong เป็น adj strength เป็น noun strongly เป็น adv' },
          { tag: 'กลาง', q: 'She was ____ by the news.', th: 'เธอประหลาดใจกับข่าว', choices: ['surprise', 'surprised', 'surprising', 'surprises'], answer: 1, why: 'คนเป็นผู้รู้สึก จึงใช้ -ed → **surprised** · surprising ใช้กับสิ่งที่ทำให้รู้สึก · surprise และ surprises ไม่ต่อกับ was แบบนี้' },
          { tag: 'กลาง', q: 'The news was ____.', th: 'ข่าวน่าประหลาดใจ', choices: ['surprised', 'surprisingly', 'surprises', 'surprising'], answer: 3, why: 'ข่าวทำให้คนรู้สึก จึงใช้ -ing → **surprising** · surprised ใช้กับผู้รู้สึก surprisingly เป็น adv surprises เป็น V-s หรือนามพหูพจน์' },
          { tag: 'ระดับสอบ', q: 'The soup tastes ____.', th: 'ซุปรสชาติดี', choices: ['well', 'goodness', 'good', 'goods'], answer: 2, why: 'tastes ทำหน้าที่เหมือน be จึงตามด้วย adj → **good** · well เป็น adv ในความหมายนี้ goodness และ goods เป็น noun' }
        ],
        level: 'extra'
      },
      {
        type: 'table',
        title: 'คำที่ท้ายคำหลอก',
        columns: ['คำ', 'ความหมาย', 'ระวัง'],
        rows: [
          ['friendly, costly, lively, lovely', 'เป็นมิตร ราคาแพง มีชีวิตชีวา น่ารัก', 'ลงท้าย -ly แต่เป็น **adj**'],
          ['daily, weekly, early', 'รายวัน รายสัปดาห์ เร็ว', 'เป็นได้ทั้ง **adj และ adv**'],
          ['hard / hardly', 'หนัก / แทบไม่', '**hardly** ไม่ได้แปลว่าอย่างหนัก'],
          ['late / lately', 'สาย / เมื่อไม่นานมานี้', 'arrive **late** มาสาย'],
          ['fast', 'เร็ว', 'เป็นทั้ง adj และ adv ไม่มี fastly'],
          ['good / well', 'ดี / อย่างดี', 'good เป็น adj · **well** เป็น adv'],
          ['proposal, arrival', 'ข้อเสนอ การมาถึง', 'ท้าย -al แต่เป็น **noun**'],
          ['representative, objective', 'ผู้แทน วัตถุประสงค์', 'ท้าย -ive เป็น **noun** ได้'],
          ['advise / advice', 'ให้คำแนะนำ / คำแนะนำ', 'ตัว **s** เป็นกริยา ตัว **c** เป็นนาม']
        ],
        level: 'extra'
      },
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
        explain: ['**นับได้เอกพจน์** เช่น form ยืนลอย ๆ ไม่ได้ ต้องมี a, the, my หรือคำนำหน้าอื่น'],
        level: 'extra'
      },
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
      },
      {
        type: 'table',
        title: 'จุดผิดของรูปคำและคำซ้ำ',
        columns: ['ผิด', 'ถูกและคำแปล', 'เหตุผล'],
        rows: [
          ['He drives very careful.', 'He drives very **carefully**. เขาขับรถอย่างระมัดระวังมาก', 'ขยายกริยา drives ใช้ adv'],
          ['I am boring with this work.', 'I am **bored** with this work. ฉันเบื่องานนี้', 'คนเป็นผู้รู้สึกใช้ -ed'],
          ['She is an university student.', 'She is **a** university student. เธอเป็นนักศึกษา', 'university ขึ้นด้วยเสียง ยู'],
          ['Each agency have their budget.', 'Each agency **has its** own budget. แต่ละหน่วยงานมีงบของตน', 'each เป็นเอกพจน์'],
          ['Please return back the key.', 'Please **return** the key. โปรดคืนกุญแจ', 'return มีความหมายว่ากลับหรือคืนอยู่แล้ว']
        ],
        level: 'extra'
      },
      {
        type: 'table',
        title: 'สรรพนามที่สับสน',
        columns: ['หน้าที่', 'คำ', 'ตัวอย่างและคำแปล'],
        rows: [
          ['ประธาน หน้ากริยา', 'I, he, she, we, they', '**They** work here. พวกเขาทำงานที่นี่'],
          ['กรรม หลังกริยาหรือบุพบท', 'me, him, her, us, them', 'Please call **them**. โปรดโทรหาพวกเขา'],
          ['เจ้าของ + คำนาม', 'my, his, her, its, our, their', '**Their** office is closed. สำนักงานของพวกเขาปิด'],
          ['เจ้าของ ไม่มีนามตาม', 'mine, his, hers, ours, theirs', 'This file is **ours**. แฟ้มนี้ของเรา'],
          ['ตัวเอง', 'myself, himself, themselves', 'He wrote it **himself**. เขาเขียนเอง'],
          ['its / it\'s', 'ของมัน / มันคือ', 'The team lost **its** file. ทีมทำแฟ้มของทีมหาย · it\'s = it is หรือ it has']
        ],
        level: 'extra'
      }
    ],
    traps: [
      { wrong: 'เห็น -ly แล้วตอบว่าเป็น adverb ทันที', right: '**friendly, costly** เป็น adj: a costly mistake ความผิดพลาดที่ต้องเสียเงินมาก ดูที่นั่งก่อน' },
      { wrong: 'We need many informations.', right: 'information นับไม่ได้: We need **a lot of information**. เราต้องการข้อมูลมาก' },
      { wrong: 'The number of projects have increased.', right: 'the number of เป็นเอกพจน์: **has** increased. จำนวนโครงการเพิ่มขึ้น' },
      { wrong: 'One of my friends are a lawyer.', right: 'ประธานคือ One: One of my friends **is** a lawyer. เพื่อนคนหนึ่งของฉันเป็นทนาย' },
      { wrong: 'The plan looks well. เมื่อจะบอกว่าแผนดูดี', right: 'look แปลว่าดูเหมือน ตามด้วย adj: The plan looks **good**. แผนนี้ดูดี' },
      { wrong: 'She worked hardly all day. เมื่อจะบอกว่าทำงานหนัก', right: '**hardly** แปลว่าแทบไม่ ต้องใช้ She worked **hard** all day. เธอทำงานหนักทั้งวัน' }
    ],
    check: [
      { q: 'หลัง the และหน้า of ใช้คำชนิดใด', a: '**คำนาม** เช่น the development of the city การพัฒนาของเมือง' },
      { q: 'คำที่ขยาย adjective คืออะไร', a: '**adverb** เช่น extremely useful มีประโยชน์อย่างยิ่ง' },
      { q: 'much กับ many ต่างกันอย่างไร', a: '**much** ใช้กับนับไม่ได้ **many** ใช้กับนับได้พหูพจน์' },
      { q: 'as well as นับเป็นประธานเพิ่มไหม', a: '**ไม่นับ** กริยาตามประธานตัวหน้า' },
      { q: 'neither A nor B กริยาตามตัวใด', a: 'ตาม **B** ตัวที่ใกล้กริยา' },
      { q: 'costly เป็นคำชนิดใด', a: '**adjective** แปลว่าราคาแพง แม้ลงท้าย -ly' }
    ],
    quiz: [
      { q: 'The ___ of the new clinic took eighteen months.', choices: ['complete', 'completely', 'completion', 'completes'], answer: 2, why: 'แปล: การสร้างคลินิกใหม่ให้เสร็จใช้เวลาสิบแปดเดือน หลัง The หน้า of ต้องเป็นนาม complete เป็น verb หรือ adj completely เป็น adv completes เป็นกริยา' },
      { q: 'Online payment is a ___ way to save time.', choices: ['conveniently', 'convenient', 'convenience', 'convene'], answer: 1, why: 'แปล: การจ่ายเงินออนไลน์เป็นวิธีที่สะดวกในการประหยัดเวลา หน้านาม way ใช้ adj conveniently เป็น adv convenience เป็น noun convene เป็น verb แปลว่าเรียกประชุม' },
      { q: 'All the equipment in the two rooms ___ checked every Monday.', choices: ['are', 'have', 'were', 'is'], answer: 3, why: 'แปล: อุปกรณ์ทั้งหมดในสองห้องได้รับการตรวจทุกวันจันทร์ all ดูนามหลัก equipment ซึ่งนับไม่ได้ จึงเป็นเอกพจน์ are, have, were เป็นพหูพจน์ตามคำหลอก rooms' },
      { q: 'The manager gave us ___ about filling in the form.', choices: ['some advice', 'an advice', 'many advices', 'a few advice'], answer: 0, why: 'แปล: ผู้จัดการให้คำแนะนำเราเรื่องการกรอกแบบฟอร์ม advice นับไม่ได้ จึงไม่ใช้ an ไม่เติม s และไม่ใช้ a few' },
      { q: 'One of the officers on the third floor ___ your name card.', choices: ['have', 'has', 'are having', 'having'], answer: 1, why: 'แปล: เจ้าหน้าที่คนหนึ่งบนชั้นสามมีบัตรชื่อของคุณ ประธานคือ One have และ are having เป็นพหูพจน์ having เดี่ยว ๆ ไม่ใช่กริยาหลัก' },
      { q: 'The new machine was too ___ for such a small office.', choices: ['cost', 'costs', 'costly', 'costing'], answer: 2, why: 'แปล: เครื่องใหม่แพงเกินไปสำหรับสำนักงานเล็กเช่นนี้ หลัง was too ต้องเป็น adj และ costly เป็น adj แม้ลงท้าย -ly ส่วน cost, costs เป็น noun หรือ verb และ costing ไม่ใช่ adj ที่แปลว่าแพง' }
    ],
    summary: 'ดู**ที่นั่ง**คู่กับ**ท้ายคำ** · the ___ of = noun · หน้านามหรือหลัง be = adj · ขยายกริยาหรือ adj = adv · นับไม่ได้ไม่เติม s และเป็นเอกพจน์ · ปิดส่วนขยายแล้วดูประธานจริง'
  },
  {
    slug: 'kp-english-6',
    chapterNo: 6,
    sectionType: 'chapter',
    title: 'Tenses ดูจากคำบอกเวลา',
    kicker: 'บทที่ 6 · เวลาและรูปกริยา',
    heroTitle: 'Tenses ดูจากคำบอกเวลา',
    lead: 'หาคำบอกเวลาหรือกริยาอีกตัวให้เจอ แล้วเลือกรูปกริยาให้ตรง',
    goals: ['รู้จัก 8 tense ที่ต้องใช้', 'เห็นคำบอกเวลาแล้วเลือกรูปกริยาได้', 'ใช้กริยาอีกตัวเป็นคำใบ้เมื่อไม่มีคำบอกเวลา', 'รู้ว่าเมื่อไรคำอนาคตไม่ใช้ will'],
    story: [
      'ภาษาไทยบอกเวลาด้วยคำเพิ่ม เช่น เมื่อวาน กำลัง แล้ว จะ ส่วนภาษาอังกฤษ**เปลี่ยนรูปคำกริยา** รูปเหล่านี้เรียกว่า **tense** (อ่านว่า เทนส์)',
      'ลองนึกภาพเส้นเวลา ซ้ายคืออดีต ขวาคืออนาคต คำอย่าง yesterday, now, since ช่วยชี้ว่าเหตุการณ์อยู่ตรงไหน เราเรียกว่า **คำบอกเวลา**',
      'ถ้าไม่มีคำบอกเวลา ให้ดู**กริยาอีกตัว**ในประโยค เพราะสองเหตุการณ์วางเทียบกันบนเส้นเดียว'
    ],
    quick: [
      'ประจำ เช่น usually, every day → **V1 / V-s**',
      'กำลังทำ เช่น now, Look! → **is/am/are + V-ing**',
      'อดีตระบุเวลา เช่น yesterday, last week, ago → **V2**',
      'อดีตถึงตอนนี้ เช่น since, so far → **has/have + V3**',
      'กำลังทำแล้วมีเรื่องแทรก → **was/were + V-ing** คู่กับ **V2**',
      'เกิดก่อนอีกเรื่องในอดีต → **had + V3**',
      'จะเสร็จก่อนจุดในอนาคต → **will have + V3**',
      'หลัง when, until, as soon as เรื่องอนาคต ใช้ **present** ไม่ใช้ will'
    ],
    formula: { label: 'เส้นเวลา', value: 'had V3 → V2 → has V3 → V1 → will', note: 'ซ้ายสุดคืออดีตก่อนอดีต ขวาสุดคืออนาคต' },
    recall: [
      { label: 'since', value: 'แปลว่าตั้งแต่ ตามด้วย**จุดเริ่ม**' },
      { label: 'for', value: 'ตามด้วย**ระยะเวลา**' },
      { label: 'ago', value: 'เวลาก่อนหน้านี้ ใช้กับ **V2**' },
      { label: 'by the time', value: 'พอถึงเวลาที่ ไม่ได้แปลว่า**ประมาณ**' },
      { label: '-ed', value: 'เป็นได้ทั้ง V2, **V3** และ adj' }
    ],
    blocks: [
      {
        type: 'table',
        title: 'หน้าตาข้อสอบของบทนี้',
        columns: ['เห็นตัวเลือก', 'โจทย์รอบช่องหน้าตา', 'ถามเรื่องอะไร ทำอย่างไร'],
        rows: [
          ['**work, worked, has worked, will work**', 'มี every day, ago, since, tomorrow', 'คำบอกเวลา จับคู่กับรูปกริยา'],
          ['รูปกริยา 4 แบบ ไม่มีคำบอกเวลา', 'มี when, while, before กับกริยาอีกตัว', 'ลำดับเหตุการณ์ ดูกริยาอีกตัว'],
          ['มีทั้ง **arrives** และ **will arrive**', 'ช่องอยู่หลัง as soon as, until', 'คำเชื่อมเวลา เรื่องอนาคตใช้ present'],
          ['มีทั้ง **has** และ **have**', 'ประธานเดี่ยว พหูพจน์ หรือนับไม่ได้', 'เลือกเวลาก่อน แล้วตรวจประธาน']
        ],
        explain: ['ตัวโจทย์เว้นช่องตรงกริยา ตัวเลือกเป็น**กริยาตัวเดียวกันคนละ tense** ไล่ดูตัวเลือก แล้วกวาดหาคำบอกเวลา']
      },
      {
        type: 'diagram',
        title: 'วิธีทำข้อ tense',
        diagram: {
          kind: 'flow',
          steps: [
            { title: 'หาคำบอกเวลา', sub: 'ไม่มีก็หากริยาอีกตัว' },
            { title: 'ช่องอยู่หลังคำเชื่อมเวลาไหม', sub: 'when, until, as soon as เรื่องอนาคต = present' },
            { title: 'วางบนเส้นเวลา', sub: 'ก่อน พร้อม หรือหลัง', tone: 'main' },
            { title: 'เลือกรูปกริยา', sub: 'ตามตาราง' },
            { title: 'ตรวจประธาน', sub: 'คนเดียวใช้ has, is, was, V-s', tone: 'warm' }
          ]
        },
        foot: 'ประธาน I ใช้ am, was, have ส่วน you we they ใช้ are, were, have'
      },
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
          ['usually, always, often, every day', '**V1 / V-s**', 'She usually **starts** work at eight. ปกติเธอเริ่มงานแปดโมง'],
          ['now, at the moment, currently, Look!', '**is/am/are + V-ing**', 'They **are meeting** now. พวกเขากำลังประชุมอยู่'],
          ['yesterday, last ..., ... ago, in 2020', '**V2**', 'We **moved** here last year. เราย้ายมาที่นี่ปีที่แล้ว'],
          ['since, so far, recently, already, yet, just, ever', '**has/have + V3**', 'He **has worked** here since 2020. เขาทำงานที่นี่ตั้งแต่ปี 2020'],
          ['เรื่องสั้นใน V2 + when / while', '**was/were + V-ing**', 'I **was typing** when he called. ฉันกำลังพิมพ์อยู่ตอนเขาโทรมา'],
          ['by the time, before + V2', '**had + V3**', 'The train **had left** before we arrived. รถไฟออกไปก่อนเราถึง'],
          ['tomorrow, next ..., soon ในประโยคหลัก', '**will + V1**', 'They **will decide** tomorrow. พวกเขาจะตัดสินใจพรุ่งนี้'],
          ['by + จุดในอนาคต', '**will have + V3**', 'By Friday, we **will have finished**. ภายในวันศุกร์เราจะทำเสร็จแล้ว']
        ],
        note: 'ตารางนี้เป็นคำใบ้ ต้องอ่านความหมายด้วย: before เล่าตามลำดับใช้ V2 ทั้งคู่ได้ เช่น He **knocked** before he **entered**. เขาเคาะก่อนเข้า · since ในเรื่องอดีตใช้ had V3 ได้ เช่น In 2020 he **had lived** there since 2015. ตอนปี 2020 เขาอยู่ที่นั่นมาตั้งแต่ปี 2015 · หลัง until, as soon as ใช้ has/have V3 ได้เมื่อเน้นว่าเสร็จก่อน · for + ระยะเวลา ใช้ได้หลาย tense ต้องดูความหมาย: I **lived** there for two years. ฉันเคยอยู่ที่นั่นสองปี (จบแล้ว) · I **have lived** here for two years. ฉันอยู่ที่นี่มาสองปี (ยังอยู่)',
        explain: ['หาคำในช่องซ้าย อ่านช่องกลาง แล้วตรวจว่าประธานเอกพจน์หรือพหูพจน์']
      },
      {
        type: 'steps',
        title: 'ทำให้ดูทีละขั้น: ข้อ tense',
        items: [
          { title: 'โจทย์', desc: 'Since the new system was installed last year, complaints ___ sharply. (fall / fell / have fallen / had fallen)' },
          { title: '1 ดูตัวเลือก', desc: 'กริยา fall ตัวเดียวกันคนละ tense โจทย์จึงถาม**เวลา**' },
          { title: '2 วงคำบอกเวลา', desc: 'มี **Since** และ **last year** อย่าเพิ่งเลือก V2 เพราะเห็น last year' },
          { title: '3 ดูว่าคำนั้นอยู่ส่วนไหน', desc: 'last year อยู่ในส่วน **Since** บอกแค่จุดเริ่ม ส่วนช่องอยู่ในประโยคหลัก' },
          { title: '4 วางบนเส้นเวลา', desc: 'เริ่มปีที่แล้ว ผลต่อมาถึงตอนนี้ → **has/have + V3**' },
          { title: '5 ตรวจประธาน', desc: 'complaints เรื่องร้องเรียน พหูพจน์ → **have fallen**' },
          { title: '6 ตัดตัวอื่นและแปล', desc: 'fell และ had fallen ไม่ต่อถึงตอนนี้ fall เป็นเรื่องประจำ · แปล: ตั้งแต่ติดตั้งระบบใหม่ปีที่แล้ว เรื่องร้องเรียนลดลงมาก' },
          { title: 'เช็กเร็ว', desc: 'เวลาอดีตชัดเจนในประโยคหลัก → **V2** · เวลาอดีตอยู่หลัง since → ประโยคหลักใช้ **has/have + V3**' }
        ]
      },
      {
        type: 'drill',
        title: 'ฝึกปัจจุบัน',
        items: [
          { tag: 'ง่าย', q: 'The canteen ____ at 7 a.m. every day.', th: 'โรงอาหารเปิดเจ็ดโมงเช้าทุกวัน', choices: ['opens', 'open', 'opening', 'are opening'], answer: 0, why: 'every day เป็นเรื่องประจำ canteen แห่งเดียว → **opens** · open ขาด s opening เดี่ยวไม่ใช่กริยาหลัก are ใช้กับพหูพจน์' },
          { tag: 'กลาง', q: 'Please be quiet. The director ____ on the phone at the moment.', th: 'โปรดเงียบ ตอนนี้ผู้อำนวยการกำลังคุยโทรศัพท์', choices: ['talk', 'talked', 'has talk', 'is talking'], answer: 3, why: 'at the moment คือตอนนี้ → **is talking** · talk ขาด s talked เป็นอดีต has talk ผิดรูป' },
          { tag: 'ระดับสอบ', q: 'This section usually ____ passports, but this week it is helping with visas.', th: 'ปกติฝ่ายนี้ออกหนังสือเดินทาง แต่สัปดาห์นี้ช่วยงานวีซ่า', choices: ['issue', 'is issuing', 'issues', 'issuing'], answer: 2, why: 'usually บอกปกติ และ but this week บอกว่าต่างจากปกติ → **issues** · issue ขาด s is issuing คือกำลังทำ ซึ่งขัดกับครึ่งหลัง issuing เดี่ยวไม่ใช่กริยาหลัก' }
        ]
      },
      {
        type: 'drill',
        title: 'ฝึกอดีต perfect และสองเหตุการณ์',
        items: [
          { tag: 'ง่าย', q: 'The staff ____ the survey two days ago.', th: 'เจ้าหน้าที่ทำสำรวจเสร็จเมื่อสองวันก่อน', choices: ['finish', 'finished', 'have finished', 'finishing'], answer: 1, why: '**ago** ใช้ V2 → **finished** · have finished ใช้กับ ago ไม่ได้ finish เป็นปัจจุบัน finishing เดี่ยวไม่ใช่กริยาหลัก' },
          { tag: 'กลาง', q: 'We ____ this software since January.', th: 'เราใช้ซอฟต์แวร์นี้มาตั้งแต่เดือนมกราคม', choices: ['use', 'have used', 'used', 'are using'], answer: 1, why: '**since January** เริ่มในอดีตถึงตอนนี้ → **have used** · used คือจบแล้ว use และ are using ไม่บอกช่วงที่ต่อมาถึงตอนนี้' },
          { tag: 'ง่าย', q: 'When the phone rang, I ____ an email.', th: 'ตอนโทรศัพท์ดัง ฉันกำลังเขียนอีเมล', choices: ['write', 'will write', 'was writing', 'have written'], answer: 2, why: 'เรื่องสั้น rang แทรกเรื่องยาว → **was writing** · write เป็นปัจจุบัน will write เป็นอนาคต have written ผูกกับปัจจุบัน ไม่เข้ากับตอนที่ rang' },
          { tag: 'กลาง', q: 'When the bell rang, everyone ____ up and left.', th: 'พอระฆังดัง ทุกคนก็ลุกขึ้นแล้วออกไป', choices: ['stood', 'stand', 'has stood', 'will stand'], answer: 0, why: 'ทั้งหมดเป็นเรื่องต่อกันในอดีต และ left เป็น V2 → **stood** · stand เป็นปัจจุบัน has stood ผูกกับปัจจุบัน will stand เป็นอนาคต' },
          { tag: 'ระดับสอบ', q: 'By the time the guests arrived, the staff ____ the room.', th: 'พอแขกมาถึง เจ้าหน้าที่ก็จัดห้องเสร็จแล้ว', choices: ['prepare', 'have prepared', 'will have prepared', 'had prepared'], answer: 3, why: '**by the time** คือพอถึงเวลาที่ และ arrived เป็น V2 ห้องเสร็จก่อน → **had prepared** · prepare และ have prepared เป็นปัจจุบัน will have prepared เป็นอนาคต' }
        ],
        explain: ['เช็กเร็ว: เล่าตามลำดับใช้ V2 ต่อกันได้ ใช้ **had + V3** เมื่อจะบอกว่าเรื่องนี้จบก่อนอีกเรื่อง']
      },
      {
        type: 'drill',
        title: 'ฝึกอนาคต',
        items: [
          { tag: 'ง่าย', q: 'The committee ____ its decision tomorrow.', th: 'พรุ่งนี้คณะกรรมการจะประกาศผลการตัดสินใจ', choices: ['announced', 'will announce', 'has announced', 'announcing'], answer: 1, why: 'tomorrow อยู่ในประโยคหลัก → **will announce** · announced เป็นอดีต has announced คือประกาศแล้ว announcing เดี่ยวไม่ใช่กริยาหลัก' },
          { tag: 'กลาง', q: 'I will call you as soon as she ____.', th: 'ฉันจะโทรหาคุณทันทีที่เธอมาถึง', choices: ['arrives', 'will arrive', 'arrived', 'arrive'], answer: 0, why: 'หลัง **as soon as** เรื่องอนาคตใช้ present และ she เติม s → **arrives** · will arrive ใช้หลัง as soon as แบบนี้ไม่ได้ arrived เป็นอดีต arrive ขาด s' },
          { tag: 'ระดับสอบ', q: 'By the end of next month, the team ____ all 400 files.', th: 'ภายในสิ้นเดือนหน้า ทีมจะตรวจครบ 400 แฟ้มแล้ว', choices: ['checks', 'has checked', 'will have checked', 'had checked'], answer: 2, why: '**by + จุดในอนาคต** จะเสร็จก่อนจุดนั้น → **will have checked** · checks เป็นเรื่องประจำ อีกสองข้อไม่ใช่อนาคต' }
        ],
        explain: ['เช็กเร็ว: เห็นคำอนาคต ให้ดูก่อนว่าช่องอยู่**ประโยคหลัก** หรือ**หลังคำเชื่อมเวลา / if**']
      },
      { type: 'callout', tone: 'tip', title: 'เช็กเร็ว 3 จุด', body: '**1** มี ago, yesterday, last ให้ตัด has/have + V3 ยกเว้นคำนั้นอยู่หลัง since · **2** since ที่แปลว่าตั้งแต่ ให้มองหา has/have + V3 · **3** อดีตสองเรื่อง เรื่องที่จบก่อนใช้ had + V3', level: 'extra' },
      {
        type: 'table',
        title: 'when สองแบบ',
        columns: ['แบบ', 'กริยาหลัง when', 'ตัวอย่างและคำแปล'],
        rows: [
          ['**เมื่อ** (คำเชื่อมเวลา)', 'อนาคตใช้ present', 'I will tell you **when he comes**. ฉันจะบอกคุณเมื่อเขามา'],
          ['**เมื่อไร** (ถามทางอ้อม)', 'อนาคตใช้ will ได้', 'I do not know **when he will come**. ฉันไม่รู้ว่าเขาจะมาเมื่อไร'],
          ['**before / after / until**', 'อนาคตใช้ present', 'Wait **until the officer calls** you. รอจนกว่าเจ้าหน้าที่จะเรียก']
        ],
        explain: ['แทน when ด้วยคำว่า**เมื่อไร**ได้ แปลว่าเป็นสิ่งที่ถูกถามหรือถูกรู้ ใช้ will ได้'],
        level: 'extra'
      },
      {
        type: 'table',
        title: 'พูดอนาคตได้หลายรูป',
        columns: ['รูป', 'ใช้เมื่อ', 'ตัวอย่างและคำแปล'],
        rows: [
          ['**will + V1**', 'ตัดสินใจตอนพูด สัญญา คาดเดา', 'I **will help** you. ฉันจะช่วยคุณ'],
          ['**be going to + V1**', 'ตั้งใจไว้ก่อน หรือเห็นหลักฐานตรงหน้า', 'Look at the clouds. It **is going to rain**. ดูเมฆสิ ฝนกำลังจะตก'],
          ['**is/am/are + V-ing**', 'นัดหมายไว้แล้ว', 'We **are meeting** them on Friday. เรานัดพบพวกเขาวันศุกร์'],
          ['**V1 / V-s**', 'ตารางเวลา', 'The train **leaves** at six. รถไฟออกหกโมง']
        ],
        explain: ['will กับ be going to ไม่ได้แบ่งกันด้วยคำว่าแน่หรือไม่แน่อย่างเดียว ให้ดูว่า**คิดไว้ก่อนไหม**และ**มีหลักฐานไหม**'],
        level: 'extra'
      },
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
      },
      {
        type: 'table',
        title: 'กริยาที่ไม่ใช้กำลังทำ',
        columns: ['กลุ่ม', 'คำ', 'ตัวอย่างและคำแปล'],
        rows: [
          ['ความคิด', 'know รู้, believe เชื่อ, understand เข้าใจ', 'I **know** him. ฉันรู้จักเขา ไม่ใช้ am knowing'],
          ['เจ้าของ', 'have มี, own เป็นเจ้าของ, belong เป็นของ', 'This car **belongs** to us. รถคันนี้เป็นของเรา'],
          ['ความต้องการ', 'want ต้องการ, need จำเป็น, prefer ชอบมากกว่า', 'We **need** help now. ตอนนี้เราต้องการความช่วยเหลือ']
        ],
        note: 'have ที่แปลว่า กิน ประชุม หรือจัด ใช้ V-ing ได้ เช่น They **are having** lunch. พวกเขากำลังกินมื้อเที่ยง',
        explain: ['กริยากลุ่มนี้บอกสภาพ เรียกว่า **stative verb** แม้มี now ก็ใช้ present simple'],
        level: 'extra'
      },
      {
        type: 'table',
        title: 'has/have been + V-ing และความจริงทั่วไป',
        columns: ['รูป', 'ใช้เมื่อ', 'ตัวอย่างและคำแปล'],
        rows: [
          ['**has/have been + V-ing**', 'เริ่มในอดีต ทำต่อเนื่อง และยังทำอยู่', 'She **has been waiting** since nine. เธอรอมาตั้งแต่เก้าโมง (ยังรออยู่)'],
          ['**has/have been + V-ing**', 'เพิ่งหยุด แต่เห็นร่องรอย', 'The road is wet. It **has been raining**. ถนนเปียก ฝนเพิ่งตกมา'],
          ['**has/have + V3**', 'เน้นว่าเสร็จ หรือบอกจำนวน', 'She **has checked** ten files. เธอตรวจเสร็จสิบแฟ้มแล้ว'],
          ['**has/have + V3**', 'กริยาบอกสภาพ เช่น know', 'I **have known** him for years. ฉันรู้จักเขามาหลายปี ไม่ใช้ have been knowing'],
          ['**V1 / V-s**', 'ความจริงทั่วไป', 'Water **boils** at 100 degrees Celsius at sea level. น้ำเดือดที่ 100 องศาเซลเซียสที่ระดับน้ำทะเล']
        ],
        explain: ['**Present Perfect Continuous** คือ has/have been + V-ing เน้น**ความต่อเนื่อง** ถ้าใช้ since หรือ for กับ work, live ใช้ได้ทั้งแบบนี้และ has/have + V3 ข้อที่ดีจึงไม่ให้ทั้งสองแบบมาพร้อมกัน'],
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
        title: 'กริยาไม่ปกติชุดที่สอง',
        columns: ['V1 ความหมาย', 'V2', 'V3'],
        rows: [
          ['begin เริ่ม', 'began', 'begun'],
          ['rise ขึ้น', 'rose', 'risen'],
          ['fall ตก ลดลง', 'fell', 'fallen'],
          ['grow เติบโต', 'grew', 'grown'],
          ['know รู้', 'knew', 'known'],
          ['see เห็น', 'saw', 'seen'],
          ['come มา', 'came', 'come'],
          ['meet พบ', 'met', 'met'],
          ['pay จ่าย', 'paid', 'paid'],
          ['spend ใช้เงินหรือเวลา', 'spent', 'spent'],
          ['cut ตัด ลด', 'cut', 'cut'],
          ['put วาง', 'put', 'put']
        ],
        level: 'extra'
      },
      {
        type: 'drill',
        title: 'ฝึกเลือกเวลาแล้วตรวจประธาน',
        items: [
          { tag: 'ง่าย', q: 'Heavy rain ____ in the south every November.', th: 'ฝนตกหนักทางใต้ทุกเดือนพฤศจิกายน', choices: ['fall', 'are falling', 'have fallen', 'falls'], answer: 3, why: 'every November เป็นเรื่องประจำ rain นับไม่ได้ → **falls** · อีกสามข้อเป็นพหูพจน์' },
          { tag: 'กลาง', q: 'The furniture ____ yesterday.', th: 'เครื่องเรือนมาถึงเมื่อวาน', choices: ['arrive', 'arrived', 'arrives', 'has arrived'], answer: 1, why: 'yesterday ใช้ V2 → **arrived** · V2 ใช้กับทุกประธาน · arrive และ arrives เป็นปัจจุบัน has arrived ใช้กับ yesterday ไม่ได้' },
          { tag: 'ระดับสอบ', q: 'The information on these two pages ____ since last May.', th: 'ข้อมูลในสองหน้านี้เปลี่ยนไปตั้งแต่พฤษภาคมที่แล้ว', choices: ['have changed', 'changes', 'changed', 'has changed'], answer: 3, why: 'since → has/have + V3 และ information นับไม่ได้ → **has changed** · have ตามคำหลอก pages · changes เป็นเรื่องประจำ changed ไม่ต่อถึงตอนนี้' }
        ],
        level: 'extra'
      }
    ],
    traps: [
      { wrong: 'We have finished the report yesterday.', right: 'มี yesterday ใช้ V2: We **finished** the report yesterday. เราทำรายงานเสร็จเมื่อวาน' },
      { wrong: 'She has worked here since three years.', right: 'three years เป็นระยะเวลา: **for** three years. เธอทำงานที่นี่มาสามปี' },
      { wrong: 'เห็นคำอนาคตแล้วใช้ will ทุกครั้ง', right: 'หลัง when, until, as soon as และ if ใช้ present: when I **arrive** tomorrow เมื่อฉันไปถึงพรุ่งนี้' },
      { wrong: 'แปล by the time ว่าประมาณเวลา', right: 'แปลว่า**พอถึงเวลาที่** ใช้เทียบว่าอีกเรื่องเสร็จก่อนหรือยัง' },
      { wrong: 'เห็น -ed แล้วตอบว่าเป็น V2', right: 'อาจเป็น V3 หรือ adj: has **worked** ทำงานมา · **experienced** staff เจ้าหน้าที่มีประสบการณ์' },
      { wrong: 'He lives here since 2020.', right: 'since ถึงปัจจุบัน: He **has lived** here since 2020. เขาอยู่ที่นี่ตั้งแต่ปี 2020' }
    ],
    check: [
      { q: 'คำว่า ago ใช้กับรูปกริยาใด', a: '**V2** เช่น He left an hour ago. เขาออกไปเมื่อหนึ่งชั่วโมงก่อน' },
      { q: 'since กับ for ตามด้วยอะไร', a: 'since ตามด้วย**จุดเริ่ม** for ตามด้วย**ระยะเวลา**' },
      { q: 'เรื่องยาวที่ถูกเรื่องสั้นแทรกในอดีตใช้อะไร', a: '**was/were + V-ing** ส่วนเรื่องสั้นใช้ V2' },
      { q: 'by the end of next year ใช้รูปใด', a: '**will have + V3** จะเสร็จก่อนสิ้นปีหน้า' },
      { q: 'ไม่มีคำบอกเวลา ต้องดูอะไร', a: '**กริยาอีกตัว** แล้วดูว่าเรื่องไหนก่อน พร้อม หรือหลัง' },
      { q: 'หลัง when ใช้ will ได้เมื่อไร', a: 'เมื่อ when แปลว่า**เมื่อไร** เช่น I don\'t know when he will come. ฉันไม่รู้ว่าเขาจะมาเมื่อไร' }
    ],
    quiz: [
      { q: 'The clinic ___ over 300 patients so far this month.', choices: ['treats', 'has treated', 'was treating', 'is treated'], answer: 1, why: 'แปล: เดือนนี้คลินิกรักษาผู้ป่วยไปแล้วกว่า 300 คน so far คือจนถึงตอนนี้ ใช้ has + V3 treats เป็นเรื่องประจำ was treating คือกำลังทำในอดีต is treated แปลว่าถูกรักษา' },
      { q: 'While the clerk was printing the forms, the power ___.', choices: ['goes off', 'has gone off', 'will go off', 'went off'], answer: 3, why: 'แปล: ขณะเสมียนกำลังพิมพ์แบบฟอร์ม ไฟก็ดับ เรื่องสั้นที่แทรก was printing ใช้ V2 อีกสามข้อเป็นปัจจุบัน perfect หรืออนาคต' },
      { q: 'Please call me as soon as the parcel ___.', choices: ['will arrive', 'arrived', 'arrives', 'had arrived'], answer: 2, why: 'แปล: โปรดโทรหาฉันทันทีที่พัสดุมาถึง เป็นเรื่องอนาคตหลัง as soon as ใช้ present และ parcel เอกพจน์เติม s will ใช้ตรงนี้ไม่ได้ arrived และ had arrived เป็นอดีต' },
      { q: 'By the time we got to the station, the last bus ___.', choices: ['leaves', 'has left', 'will have left', 'had left'], answer: 3, why: 'แปล: พอเราไปถึงสถานี รถคันสุดท้ายก็ออกไปแล้ว got เป็นอดีตและรถออกก่อน ใช้ had + V3 leaves กับ has left เป็นปัจจุบัน will have left เป็นอนาคต' },
      { q: 'Nobody knows when the new director ___ next week.', choices: ['arrived', 'will arrive', 'arriving', 'has arrived'], answer: 1, why: 'แปล: ไม่มีใครรู้ว่าผู้อำนวยการคนใหม่จะมาถึงเมื่อไรในสัปดาห์หน้า when แปลว่าเมื่อไร จึงใช้ will ได้ arrived กับ has arrived ไม่เข้ากับ next week arriving ไม่ใช่กริยาหลัก' },
      { q: 'Look at those dark clouds! It ___ very soon.', choices: ['is going to rain', 'rained', 'has rained already', 'was raining'], answer: 0, why: 'แปล: ดูเมฆดำพวกนั้นสิ ฝนกำลังจะตกเร็ว ๆ นี้ มีหลักฐานตรงหน้า ใช้ be going to rained กับ was raining เป็นอดีต has rained already แปลว่าตกไปแล้ว' }
    ],
    summary: 'หา**คำบอกเวลา** ไม่มีก็ดู**กริยาอีกตัว** · usually V-s · now be V-ing · ago V2 · since has/have V3 · เรื่องก่อนในอดีต had V3 · by + อนาคต will have V3 · หลังคำเชื่อมเวลาใช้ present'
  },
  {
    slug: 'kp-english-7',
    chapterNo: 7,
    sectionType: 'chapter',
    title: 'Active กับ Passive',
    kicker: 'บทที่ 7 · ทำเองหรือถูกทำ',
    heroTitle: 'Active กับ Passive',
    lead: 'ถามว่าประธานทำเองหรือถูกทำ แล้วดูว่าหลัง be ใส่อะไรได้',
    goals: ['แยกประธานทำเองกับประธานถูกทำ', 'ผัน be + V3 ให้ตรงเวลา', 'รู้ว่าหลัง be ใส่อะไรได้บ้าง', 'รู้กริยาที่ไม่มีรูปถูกทำ'],
    story: [
      '**Active** คือประธานทำเอง เช่น เจ้าหน้าที่ตรวจเอกสาร **Passive** คือประธานถูกทำ เช่น เอกสารถูกตรวจ รูปของมันคือ **be + V3**',
      'คำถามที่ใช้ได้คือ **ใครเป็นคนลงมือ** ไม่ใช่ถามว่าประธานเป็นคนหรือของ เพราะของก็ทำเองได้ เช่น ร้านเปิด ราคาขึ้น',
      'เมื่อเป็น passive ให้แยกงานสองชิ้น **be** บอกเวลาและประธาน ส่วน **V3** คงเดิมตลอด'
    ],
    quick: [
      'ประธานลงมือเอง → **active** · ประธานรับผล → **be + V3**',
      'เปลี่ยนเวลาที่ **be** ส่วนกริยาหลักเป็น **V3** เสมอ',
      'กำลังถูกทำ → **is/are being + V3**',
      'ถูกทำมาแล้ว → **has/have been + V3**',
      'หลัง will, can, must → **be + V3**',
      'หลัง be ใส่ได้: นาม adj วลีสถานที่ **V-ing** (ทำเอง) **V3** (ถูกทำ)',
      'happen, arrive, rise, remain ไม่มีกรรม จึง**ไม่มี passive**',
      'by อาจบอก**ผู้ทำ เวลา วิธี** ต้องดูคำหลัง by'
    ],
    formula: { label: 'ถูกทำ', value: 'be ตามเวลา + V3', note: 'be = is, am, are, was, were, be, being, been' },
    recall: [
      { label: 'active', value: 'ประธาน**ทำเอง**' },
      { label: 'passive', value: 'ประธาน**ถูกทำ** be + V3' },
      { label: 'being + V3', value: '**กำลัง**ถูกทำ' },
      { label: 'been + V3', value: 'ถูกทำ**แล้ว** ใช้หลัง has, have, had' },
      { label: 'by Friday', value: 'ไม่เกินศุกร์ **ไม่ใช่**ผู้ทำ' }
    ],
    blocks: [
      {
        type: 'table',
        title: 'หน้าตาข้อสอบของบทนี้',
        columns: ['เห็นตัวเลือก', 'โจทย์รอบช่องหน้าตา', 'ถามเรื่องอะไร ทำอย่างไร'],
        rows: [
          ['มีทั้ง **sign** และ **be signed**', 'ประธานหน้าช่อง อาจมี by', 'ทำเองหรือถูกทำ ถามว่าใครลงมือ'],
          ['**being closed, been closed, closed**', 'หน้าช่องมี is หรือ has', 'รูป passive ดู be และเวลา'],
          ['**satisfy, satisfied, satisfying**', 'หน้าช่องมี be', 'หลัง be ใส่อะไร adj, V-ing หรือ V3'],
          ['**was happened, happened**', 'กริยาไม่มีกรรม', 'ไม่มี passive เลือก active']
        ],
        explain: ['ตัวเลือกเป็น**กริยาเดียวกันทั้งแบบมี be และไม่มี be** เห็นแบบนี้ให้คิดเรื่อง active กับ passive ทันที']
      },
      {
        type: 'diagram',
        title: 'วิธีทำข้อ active passive',
        diagram: {
          kind: 'flow',
          steps: [
            { title: 'ใครลงมือ', sub: 'อ่านประธานกับความหมายกริยา' },
            { title: 'กริยานี้มีกรรมได้ไหม', sub: 'happen, arrive, rise = ไม่ได้ จึง active' },
            { title: 'หลังช่องมีกรรมไหม', sub: 'มี = โน้มไป active · ไม่มี = สงสัย passive', tone: 'main' },
            { title: 'เลือก be ตามเวลา', sub: 'แล้วตามด้วย V3' },
            { title: 'ตรวจประธาน', sub: 'was / were · has / have', tone: 'warm' }
          ]
        }
      },
      {
        type: 'compare',
        title: 'ทำเองกับถูกทำ',
        left: { title: 'Active ทำเอง', points: ['The officer **checked** the form.', 'เจ้าหน้าที่ตรวจแบบฟอร์ม', 'ประธาน officer เป็นคนลงมือ', 'มีกรรม the form ตามหลัง'] },
        right: { title: 'Passive ถูกทำ', points: ['The form **was checked** by the officer.', 'แบบฟอร์มถูกตรวจโดยเจ้าหน้าที่', 'ประธาน form รับผล', 'กรรมย้ายไปเป็นประธานแล้ว'] },
        verdict: 'กรรมหายไปจากหลังกริยา เพราะย้ายไปเป็นประธาน',
        explain: ['**กรรม** (object) คือสิ่งที่ถูกทำ ถ้าหลังช่องไม่มีกรรมทั้งที่กริยานั้นต้องมี ให้สงสัย passive']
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
          ['หลัง can, must, should', 'V ช่วย + be + V3', 'Seats **can be reserved**. จองที่นั่งได้'],
          ['กำลังทำในอดีต', 'was/were being + V3', 'The hall **was being cleaned** when we came. หอประชุมกำลังถูกทำความสะอาดตอนเรามา'],
          ['ก่อนอดีต', 'had been + V3', 'The road **had been closed** before we came. ถนนถูกปิดก่อนเรามา'],
          ['จะเสร็จก่อนจุดในอนาคต', 'will have been + V3', 'The work **will have been finished** by May. งานจะเสร็จแล้วภายในพฤษภาคม']
        ],
        explain: ['เปลี่ยนแค่ **be** ตามเวลา ส่วนกริยาหลักเป็น **V3** เสมอ']
      },
      {
        type: 'table',
        title: 'หลัง be ใส่อะไรได้',
        columns: ['หลัง be', 'ความหมาย', 'ตัวอย่างและคำแปล'],
        rows: [
          ['**นาม**', 'เป็น คือ', 'She **is an engineer**. เธอเป็นวิศวกร'],
          ['**adj** คุณศัพท์', 'มีลักษณะ', 'The road **is narrow**. ถนนแคบ'],
          ['**วลีสถานที่ หรือ adv สถานที่**', 'อยู่', 'The files **are on the desk**. แฟ้มอยู่บนโต๊ะ · He **is here**. เขาอยู่ที่นี่'],
          ['**V-ing**', 'ประธานกำลังทำเอง', 'They **are waiting**. พวกเขากำลังรอ'],
          ['**V3**', 'ประธานถูกทำ', 'The road **is closed**. ถนนถูกปิด'],
          ['**to + V1**', 'มีกำหนดจะ หรือคือการ', 'Our aim **is to reduce** waste. เป้าหมายของเราคือลดขยะ'],
          ['**ประโยคที่ขึ้นด้วย that**', 'คือการที่', 'The problem **is that** we lack staff. ปัญหาคือเราขาดคน']
        ],
        note: 'หลัง be ปกติใส่ **V1, V-s, V2 เดี่ยว ๆ ไม่ได้** เช่น is go, was went ผิด ถ้า V2 กับ V3 หน้าตาเหมือนกัน เช่น closed ให้ถือว่าหลัง be เป็น V3 · โครงพิเศษที่ตามด้วย V1 ได้: All you have to do is **wait**. คุณแค่ต้องรอ',
        explain: ['เห็น be หน้าช่อง ให้ไล่ตารางนี้ ถ้าตัวเลือกเป็นกริยา ถามว่า**ทำเอง = V-ing** หรือ**ถูกทำ = V3**']
      },
      {
        type: 'steps',
        title: 'ทำให้ดูทีละขั้น: ทำเองหรือถูกทำ',
        items: [
          { title: 'โจทย์', desc: 'Both lifts ___ since the storm last week. (have repaired / were repairing / have been closed / has been closed)' },
          { title: '1 หาประธาน', desc: 'ประธานคือ **Both lifts** ลิฟต์ทั้งสองตัว' },
          { title: '2 ถามว่าทำเองหรือถูกทำ', desc: 'ลิฟต์ไม่ได้ลงมือเอง ตัด have repaired และ were repairing เหลือสองตัวที่เป็น be + V3' },
          { title: '3 ดูเวลา', desc: '**since** the storm last week เริ่มสัปดาห์ที่แล้วถึงตอนนี้ ใช้ has/have + been + V3' },
          { title: '4 ตรวจจำนวน', desc: 'Both lifts พหูพจน์ใช้ **have** · has been closed ไม่ตรงประธาน' },
          { title: '5 ตอบและแปล', desc: '**have been closed** · แปล: ลิฟต์ทั้งสองตัวปิดมาตั้งแต่พายุสัปดาห์ที่แล้ว' }
        ]
      },
      {
        type: 'drill',
        title: 'ฝึกถูกทำ และของที่ทำเองได้',
        items: [
          { tag: 'ง่าย', q: 'The annual report ____ last Monday.', th: 'รายงานประจำปีได้รับการลงนามเมื่อวันจันทร์ที่แล้ว', choices: ['was signed', 'signed', 'signs', 'has signed'], answer: 0, why: 'รายงานเซ็นตัวเองไม่ได้ และ last Monday เป็นอดีต → **was signed** · อีกสามข้อแปลว่ารายงานเป็นผู้เซ็น' },
          { tag: 'กลาง', q: 'The meeting room ____ right now, so please use Room 5.', th: 'ห้องประชุมกำลังถูกทำความสะอาด โปรดใช้ห้อง 5', choices: ['cleans', 'is cleaning', 'is being cleaned', 'has cleaned'], answer: 2, why: 'ห้องถูกทำความสะอาด และ right now คือกำลัง → **is being cleaned** · อีกสามข้อแปลว่าห้องเป็นผู้ทำความสะอาด' },
          { tag: 'ง่าย', q: 'The accident ____ at the main gate.', th: 'อุบัติเหตุเกิดที่ประตูหลัก', choices: ['was happened', 'is happened', 'happened', 'happening'], answer: 2, why: 'happen แปลว่าเกิดขึ้น ไม่มีกรรม → **happened** · was และ is happened ผิดรูป happening เดี่ยวไม่ใช่กริยาหลัก' },
          { tag: 'กลาง', q: 'Food prices ____ sharply last year.', th: 'ปีที่แล้วราคาอาหารสูงขึ้นมาก', choices: ['rose', 'were risen', 'have risen', 'rise'], answer: 0, why: 'ราคา**ขึ้นเอง** และ last year เป็นอดีต → **rose** · rise ไม่มี passive have risen ไม่ใช้กับ last year' },
          { tag: 'ระดับสอบ', q: 'The new branch ____ its doors to the public last Monday.', th: 'สาขาใหม่เปิดประตูรับประชาชนเมื่อวันจันทร์ที่แล้ว', choices: ['was opened', 'has opened', 'opens', 'opened'], answer: 3, why: 'หลังช่องมีกรรม **its doors** และเป็นอดีต → **opened** · was opened รับกรรมต่อไม่ได้ has opened ไม่ใช้กับ last Monday opens เป็นปัจจุบัน' }
        ],
        explain: ['ข้อสังเกต: **open** ใช้ได้ทั้ง The shop opened at nine. ร้านเปิดเก้าโมง และ The shop was opened by the mayor. ร้านถูกเปิดโดยนายกเทศมนตรี ต้องดูว่าโจทย์พูดถึงผู้ลงมือไหม']
      },
      {
        type: 'drill',
        title: 'ฝึก by และ modal',
        items: [
          { tag: 'ง่าย', q: 'The designs ____ by three judges tomorrow.', th: 'พรุ่งนี้กรรมการสามคนจะให้คะแนนแบบเหล่านี้', choices: ['will score', 'will be scored', 'scored', 'are scoring'], answer: 1, why: 'หลัง by เป็น**ผู้ทำ** tomorrow เป็นอนาคต → **will be scored** · อีกสามข้อแปลว่าแบบเป็นผู้ให้คะแนน' },
          { tag: 'กลาง', q: 'We ____ the report by Friday.', th: 'เราต้องทำรายงานให้เสร็จภายในวันศุกร์', choices: ['must complete', 'must be completed', 'must completed', 'must completing'], answer: 0, why: 'by Friday เป็นเวลา เราเป็นผู้ทำ และมีกรรม the report → **must complete** · must be completed แปลว่าเราถูกทำให้เสร็จ อีกสองข้อไม่ใช่ V1 หลัง must' },
          { tag: 'ระดับสอบ', q: 'Identity cards ____ at the gate before entry.', th: 'ต้องแสดงบัตรประจำตัวที่ประตูก่อนเข้า', choices: ['must show', 'must be shown', 'must be showing', 'must shown'], answer: 1, why: 'บัตรถูกแสดง หลัง must ใช้ be + V3 → **must be shown** · must show และ must be showing แปลว่าบัตรเป็นผู้แสดง must shown ขาด be' }
        ],
        explain: ['เช็กเร็ว: ดูคำหลัง by: คนหรือหน่วยงานที่ทำ = **ผู้ทำ** · วันหรือเวลา = **ไม่เกิน** · พาหนะ = **โดยสาร** · V-ing = **ด้วยวิธี**']
      },
      { type: 'callout', tone: 'tip', title: 'เช็กเร็วก่อนตอบ', body: 'passive ต้องมี**ทั้ง be และ V3** ขาดตัวใดตัวหนึ่งตัดทิ้ง · has/have + V3 เฉย ๆ เป็น active ต้องมี **been** จึงเป็น passive · ถ้าหลังช่องมีกรรม ให้ลองอ่านแบบ active ก่อน', level: 'extra' },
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
      },
      {
        type: 'table',
        title: 'กริยาที่ไม่มี passive',
        columns: ['คำ', 'ความหมาย', 'ตัวอย่างและคำแปล'],
        rows: [
          ['happen, occur, take place', 'เกิดขึ้น', 'The meeting **took place** in May. การประชุมมีขึ้นในเดือนพฤษภาคม'],
          ['arrive, come, go', 'มาถึง มา ไป', 'The bus **arrived**. รถมาถึงแล้ว'],
          ['rise, fall', 'ขึ้น ลง', 'Sales **fell**. ยอดขายลดลง'],
          ['remain, seem, appear', 'คงอยู่ ดูเหมือน', 'Prices **remain** stable. ราคายังคงที่'],
          ['exist, disappear', 'มีอยู่ หายไป', 'The file **disappeared**. แฟ้มหายไป'],
          ['consist of, belong to', 'ประกอบด้วย เป็นของ', 'The team **consists of** six people. ทีมมีหกคน']
        ],
        explain: ['กริยาที่ไม่มีกรรมรับโดยตรงเรียกว่า **intransitive verb** · **rise** ขึ้นเอง ไม่มีกรรม ส่วน **raise** ยกขึ้น มีกรรม: They **raised** the fee. พวกเขาขึ้นค่าธรรมเนียม'],
        level: 'extra'
      },
      {
        type: 'table',
        title: 'be + V3 ที่ใช้บุพบทอื่น',
        columns: ['วลี', 'ความหมาย', 'ตัวอย่างและคำแปล'],
        rows: [
          ['be covered with', 'ปกคลุมด้วย', 'The road **was covered with** mud. ถนนเต็มไปด้วยโคลน'],
          ['be satisfied with', 'พอใจกับ', 'We **are satisfied with** the result. เราพอใจกับผล'],
          ['be interested in', 'สนใจ', 'He **is interested in** law. เขาสนใจกฎหมาย'],
          ['be known for', 'เป็นที่รู้จักเรื่อง', 'The town **is known for** silk. เมืองนี้ขึ้นชื่อเรื่องผ้าไหม'],
          ['be made of / from', 'ทำจาก (เห็นวัสดุเดิม / แปรสภาพ)', 'The desk **is made of** wood. โต๊ะทำจากไม้'],
          ['be located in', 'ตั้งอยู่ใน', 'The office **is located in** Nan. สำนักงานตั้งอยู่ที่น่าน'],
          ['be filled with', 'เต็มไปด้วย', 'The hall **was filled with** people. หอประชุมเต็มไปด้วยผู้คน']
        ],
        explain: ['passive ไม่ต้องมี by เสมอ บางคำคู่กับบุพบทอื่น'],
        level: 'extra'
      },
      {
        type: 'table',
        title: 'passive ที่มีกรรมสองตัว',
        columns: ['รูป', 'ประธาน', 'ตัวอย่างและคำแปล'],
        rows: [
          ['active', 'ผู้ให้', 'The office gave him a card. สำนักงานให้บัตรเขา'],
          ['passive แบบ 1', 'คนรับ', 'He **was given** a card. เขาได้รับบัตร'],
          ['passive แบบ 2', 'ของ', 'A card **was given** to him. บัตรถูกมอบให้เขา']
        ],
        explain: ['give, offer, send, show, pay มีกรรมสองตัว passive แบบ 1 จึงมีกรรมเหลือหลังกริยาได้ อย่าใช้คำว่ามีกรรมตัดสินเพียงอย่างเดียว'],
        level: 'extra'
      },
      {
        type: 'table',
        title: 'รูปเชิงทางการและ get',
        columns: ['รูป', 'ความหมาย', 'ตัวอย่างและคำแปล'],
        rows: [
          ['It is said that ...', 'กล่าวกันว่า', '**It is said that** the plan will change. กล่าวกันว่าแผนจะเปลี่ยน'],
          ['ประธาน + is expected to + V1', 'คาดว่าจะ', 'Sales **are expected to rise**. คาดว่ายอดขายจะเพิ่ม'],
          ['get + V3', 'ถูก (ภาษาพูด)', 'The letter **got lost**. จดหมายหาย'],
          ['need + V-ing', 'ต้องได้รับการ', 'The roof **needs repairing**. หลังคาต้องซ่อม']
        ],
        level: 'extra'
      },
      {
        type: 'table',
        title: 'everyone, nobody กับ passive',
        columns: ['ประธาน', 'กริยา', 'ตัวอย่างและคำแปล'],
        rows: [
          ['nobody / no one ไม่มีใคร', 'เอกพจน์ มีความหมายไม่แล้ว', 'Nobody **is allowed** inside. ไม่อนุญาตให้ใครเข้า'],
          ['everyone / everybody ทุกคน', 'เอกพจน์', 'Everyone **was invited**. ทุกคนได้รับเชิญ'],
          ['something / nothing', 'เอกพจน์', 'Nothing **has been decided**. ยังไม่มีการตัดสินใจอะไร'],
          ['anyone ใครก็ตาม', 'เอกพจน์', 'Anyone **can be chosen**. ใครก็ถูกเลือกได้']
        ],
        explain: ['คำกลุ่มนี้เรียกว่า **indefinite pronoun** (สรรพนามไม่เจาะจง) ใช้กริยาเอกพจน์'],
        level: 'extra'
      },
      {
        type: 'table',
        title: 'have / get + ของ + V3',
        columns: ['รูป', 'ความหมาย', 'ตัวอย่างและคำแปล'],
        rows: [
          ['have + ของ + V3', 'ให้ของถูกทำโดยผู้อื่น', 'We **had** the roof **repaired**. เราให้คนมาซ่อมหลังคา'],
          ['get + ของ + V3', 'เหมือนกัน เป็นกันเองกว่า', 'I **got** my card **renewed**. ฉันไปต่ออายุบัตรมา'],
          ['have + คน + V1', 'คนเป็นผู้ทำ', 'We **had** a worker **repair** it. เราให้ช่างซ่อม']
        ],
        explain: ['ดูคำหลัง have: **ของถูกทำ** ใช้ V3 **คนทำ** ใช้ V1'],
        level: 'extra'
      },
      {
        type: 'drill',
        title: 'ฝึกหลัง be และ have done',
        items: [
          { tag: 'ง่าย', q: 'The streets are ____ after the rain.', th: 'ถนนสะอาดหลังฝนตก', choices: ['cleanly', 'cleans', 'cleanliness', 'clean'], answer: 3, why: 'หลัง be บอกลักษณะ → **clean** (adj) · cleanly เป็น adv cleans เป็น V-s ส่วน cleanliness เป็น noun ที่ไม่เข้าความหมาย' },
          { tag: 'กลาง', q: 'Nobody is ____ to enter the server room.', th: 'ไม่อนุญาตให้ใครเข้าห้องเครื่องแม่ข่าย', choices: ['allow', 'allowing', 'allowed', 'allows'], answer: 2, why: 'คนถูกอนุญาต → **allowed** · allow และ allows เป็นกริยาหลัก วางต่อจาก is ไม่ได้ allowing แปลว่าเป็นผู้อนุญาต' },
          { tag: 'ระดับสอบ', q: 'Ms. Ploy had her passport ____ last week.', th: 'คุณพลอยไปต่ออายุหนังสือเดินทางมาเมื่อสัปดาห์ก่อน', choices: ['renewed', 'renew', 'renewing', 'renews'], answer: 0, why: 'have + ของ + V3 เพราะหนังสือเดินทางถูกต่ออายุ → **renewed** · renew แปลว่าหนังสือเดินทางเป็นผู้ต่ออายุ renewing บอกว่ากำลังทำเอง renews เป็น V-s ใช้ตรงนี้ไม่ได้' }
        ],
        level: 'extra'
      }
    ],
    traps: [
      { wrong: 'ประธานไม่ใช่คน จึงต้องเป็น passive', right: 'ของทำเองได้: Prices **rose**. ราคาสูงขึ้น · The shop **opened**. ร้านเปิด' },
      { wrong: 'เห็น by แล้วเลือก passive ทันที', right: 'by bus โดยรถ · by Friday ภายในศุกร์ · by working ด้วยการทำงาน **ไม่ใช่ผู้ทำ**' },
      { wrong: 'The accident was happened last night.', right: 'happen ไม่มี passive: The accident **happened** last night. อุบัติเหตุเกิดเมื่อคืน' },
      { wrong: 'The letter was wrote by the manager.', right: 'ต้องเป็น V3: was **written**. จดหมายถูกเขียนโดยผู้จัดการ' },
      { wrong: 'The results will announce tomorrow.', right: 'ผลถูกประกาศ: will **be announced**. ผลจะประกาศพรุ่งนี้' },
      { wrong: 'The road has closed since May by the police.', right: 'ถนนถูกปิดต่อมาถึงตอนนี้: has **been closed**. ถนนถูกตำรวจปิดตั้งแต่พฤษภาคม' }
    ],
    check: [
      { q: 'passive ต้องมีสองส่วนใด', a: '**be** และ **V3**' },
      { q: 'กำลังถูกทำ ใช้รูปใด', a: '**is/am/are being + V3**' },
      { q: 'has closed กับ has been closed ต่างกันอย่างไร', a: 'has closed ประธาน**ปิดเอง** has been closed ประธาน**ถูกปิด**' },
      { q: 'หลัง be ใส่ V1 เดี่ยว ๆ ได้ไหม', a: '**ไม่ได้** ถ้าเป็นกริยาใช้ V-ing, V3 หรือ to V1' },
      { q: 'rise ทำเป็น passive ได้ไหม', a: '**ไม่ได้** เพราะไม่มีกรรม ถ้ามีคนทำให้ขึ้นใช้ raise' },
      { q: 'by the end of May บอกผู้ทำไหม', a: '**ไม่** บอกเวลา แปลว่าภายในสิ้นเดือนพฤษภาคม' }
    ],
    quiz: [
      { q: 'All visitors\' names ___ in this book every morning.', choices: ['record', 'are recorded', 'are recording', 'have recorded'], answer: 1, why: 'แปล: ชื่อผู้มาเยือนทุกคนถูกบันทึกในสมุดนี้ทุกเช้า ชื่อบันทึกเองไม่ได้ อีกสามข้อเป็น active' },
      { q: 'The price of rice ___ by five percent last month.', choices: ['was risen', 'rises', 'has risen', 'rose'], answer: 3, why: 'แปล: เดือนที่แล้วราคาข้าวสูงขึ้นร้อยละห้า rise ไม่มี passive และ by ตรงนี้บอกเท่าไร last month ใช้ V2 จึงตัด rises กับ has risen' },
      { q: 'The new bridge ___ by the end of next year.', choices: ['will have completed', 'will be completing it', 'will have been completed', 'was completed'], answer: 2, why: 'แปล: สะพานใหม่จะสร้างเสร็จแล้วภายในสิ้นปีหน้า สะพานถูกสร้างและเป็นอนาคต สองข้อแรกแปลว่าสะพานเป็นผู้สร้าง was completed เป็นอดีต' },
      { q: 'The old files ___ moved to the new building right now.', choices: ['are being', 'had already', 'were', 'will'], answer: 0, why: 'แปล: ตอนนี้แฟ้มเก่ากำลังถูกย้ายไปอาคารใหม่ right now และถูกทำ ใช้ are being + V3 had already กับ were ไม่ใช่ตอนนี้ will ต้องตามด้วย V1' },
      { q: 'The staff were very ___ with the new work schedule.', choices: ['satisfy', 'satisfaction', 'satisfying', 'satisfied'], answer: 3, why: 'แปล: เจ้าหน้าที่พอใจมากกับตารางงานใหม่ คนเป็นผู้รู้สึกใช้ satisfied satisfy เป็น V1 ใส่หลัง be ไม่ได้ satisfaction เป็น noun satisfying ใช้กับสิ่งที่ทำให้พอใจ' },
      { q: 'These forms must ___ before Friday.', choices: ['submit', 'be submitted', 'be submitting', 'been submitted'], answer: 1, why: 'แปล: ต้องส่งแบบฟอร์มเหล่านี้ก่อนวันศุกร์ แบบฟอร์มถูกส่ง หลัง must ใช้ be + V3 submit กับ be submitting เป็น active been ใช้หลัง must โดยไม่มี have ไม่ได้' }
    ],
    summary: 'ถามว่า**ใครลงมือ** · ถูกทำ = **be ตามเวลา + V3** · กำลัง being · แล้ว been · หลัง modal ใช้ be + V3 · happen, rise ไม่มี passive · ดูคำหลัง by ก่อนตัดสิน'
  },
  {
    slug: 'kp-english-8',
    chapterNo: 8,
    sectionType: 'chapter',
    title: 'V-ing, to + V1, V1 และ modal',
    kicker: 'บทที่ 8 · กริยาตัวที่สอง',
    heroTitle: 'V-ing, to + V1, V1 และ modal',
    lead: 'ดูคำหน้าช่อง แล้วเลือกว่ากริยาตัวหลังต้องแต่งตัวแบบไหน',
    goals: ['แยก gerund, to infinitive และ bare infinitive', 'รู้ว่ากริยาใดตามด้วยรูปใด', 'แยก to ที่เป็นบุพบทออกจาก to หน้ากริยา', 'ใช้ modal ให้ตรงความหมายและตามด้วย V1'],
    story: [
      'เมื่อกริยาสองตัวมาต่อกัน ตัวแรกผันตามเวลาแล้ว ตัวหลังต้อง**แต่งตัว** มีสามชุดให้เลือก คือ **V-ing**, **to + V1** และ **V1**',
      'V-ing ที่ทำหน้าที่เป็นนามเรียกว่า **gerund** (อ่านว่า เจอรันด์) ส่วน to + V1 เรียกว่า **infinitive** และ V1 เปล่า ๆ เรียกว่า **bare infinitive**',
      'คนเลือกชุดคือ**คำหน้าช่อง** กริยาบางคำชอบ V-ing บางคำชอบ to V1 ส่วน **modal** เช่น can, must ชอบ V1 เท่านั้น',
      'บางคำเลือกได้สองชุด แต่ความหมายเปลี่ยน เช่น remember จึงต้องดูเรื่องว่า**ทำไปแล้ว**หรือ**ยังต้องทำ**'
    ],
    quick: [
      'enjoy, avoid, finish, mind, suggest, consider + **V-ing**',
      'decide, plan, want, agree, hope, refuse + **to V1**',
      'ask, allow, tell, advise + **คน + to V1**',
      'หลังบุพบท in, for, of, without, by ใช้ **V-ing**',
      '**look forward to, be used to** มี to เป็นบุพบท ใช้ V-ing',
      'will, can, must, should, may + **V1**',
      'let, make + คน + **V1** · help + (to) V1',
      'remember, forget, stop, try ใช้ได้สองแบบ **ความหมายต่างกัน**'
    ],
    formula: { label: 'ดูคำหน้าช่อง', value: 'บุพบท → V-ing · modal → V1', note: 'ถ้าหน้าช่องเป็นกริยาธรรมดา ต้องจำกลุ่ม' },
    recall: [
      { label: 'gerund', value: '**V-ing** ที่ใช้เป็นนาม' },
      { label: 'infinitive', value: '**to + V1**' },
      { label: 'bare infinitive', value: '**V1** ไม่มี to' },
      { label: 'modal', value: 'กริยาช่วย เช่น can, must ตามด้วย **V1**' },
      { label: 'to สองแบบ', value: 'to + **V1** หรือ to (บุพบท) + **V-ing**' }
    ],
    blocks: [
      {
        type: 'table',
        title: 'หน้าตาข้อสอบของบทนี้',
        columns: ['เห็นตัวเลือก', 'โจทย์รอบช่องหน้าตา', 'ถามเรื่องอะไร ทำอย่างไร'],
        rows: [
          ['**go, going, to go, went**', 'หน้าช่องเป็นกริยา เช่น avoid, decide', 'กริยาหน้าเลือกตัวหลัง ดูกลุ่ม'],
          ['รูปเดียวกัน', 'หน้าช่องเป็น in, of, for, without', 'บุพบท เลือก V-ing'],
          ['รูปเดียวกัน', 'หน้าช่องเป็น can, must, let us', 'modal และ let เลือก V1'],
          ['รูปเดียวกัน', 'หน้าช่องเป็น allow + คน หรือ be allowed', 'เลือก to V1'],
          ['**must, should, may, can**', 'ช่องอยู่หน้า V1', 'ความหมายของ modal อ่านเรื่องทั้งประโยค']
        ],
        explain: ['ตัวเลือกเป็น**กริยาตัวเดียว 4 รูป** V1, V-ing, to V1, V2 ให้ดู**คำหน้าช่อง**เป็นอย่างแรก']
      },
      {
        type: 'diagram',
        title: 'วิธีเลือกรูป',
        diagram: {
          kind: 'flow',
          steps: [
            { title: 'หน้าช่องเป็น modal', sub: 'can, will, must → V1' },
            { title: 'หน้าช่องเป็นบุพบท', sub: 'in, of, for, by → V-ing' },
            { title: 'หน้าช่องเป็น to', sub: 'to ของกริยา → V1 · to บุพบท → V-ing', tone: 'main' },
            { title: 'หน้าช่องเป็นกริยา', sub: 'ดูกลุ่ม และดูว่ามีคนคั่นไหม' },
            { title: 'ช่องเป็นประธานของกริยาหลัก', sub: 'V-ing · ถ้าแปลว่าเพื่อ = to V1 · คำสั่ง = V1', tone: 'warm' }
          ]
        }
      },
      {
        type: 'diagram',
        title: 'กริยาหน้าเลือกตัวหลัง',
        diagram: {
          kind: 'matrix',
          cols: 2,
          cells: [
            { title: '+ V-ing', points: ['enjoy ชอบ, finish ทำเสร็จ, avoid เลี่ยง', 'mind รังเกียจ, suggest เสนอ, recommend แนะนำ', 'consider พิจารณา, delay / postpone เลื่อน', 'deny ปฏิเสธว่าไม่ได้ทำ, admit ยอมรับ, keep ทำต่อ', 'miss พลาดหรือคิดถึง, practise ฝึก, complete ทำเสร็จ', 'recall นึกได้, discuss หารือ, dislike ไม่ชอบ', 'quit เลิก, risk เสี่ยง'], tone: 'main' },
            { title: '+ to V1', points: ['decide ตัดสินใจ, plan วางแผน, agree ตกลง', 'want ต้องการ, hope หวัง, expect คาด', 'refuse ไม่ยอมทำ, fail ไม่สามารถ, promise สัญญา', 'manage ทำจนได้, afford มีเงินพอ, aim มุ่ง', 'need จำเป็นต้อง, learn เรียนรู้ที่จะ'], tone: 'soft' },
            { title: '+ คน + to V1', points: ['ask ขอ, tell บอก, allow / permit อนุญาต', 'advise แนะนำ, encourage สนับสนุน, want อยากให้, expect คาดให้', 'require กำหนดให้, remind เตือนให้, invite เชิญ'], tone: 'soft' },
            { title: '+ คน + V1', points: ['let ยอมให้, make ทำให้หรือบังคับ', 'have ให้ (คน) ทำ', 'help ช่วย ใช้ V1 หรือ to V1 ก็ได้'], tone: 'warm' }
          ]
        },
        foot: 'จำเป็นวลี เช่น avoid making mistakes หลีกเลี่ยงการทำผิด'
      },
      {
        type: 'steps',
        title: 'ทำให้ดูทีละขั้น: เลือกรูปกริยา',
        items: [
          { title: 'โจทย์', desc: 'I look forward to ___ from you soon. (hear / hearing / heard / be heard)' },
          { title: '1 ดูตัวเลือก', desc: 'กริยา hear ตัวเดียวคนละรูป โจทย์จึงถาม**รูปที่ตามคำหน้าช่อง**' },
          { title: '2 ดูคำหน้าช่อง', desc: 'หน้าช่องคือ **to** อย่าเพิ่งเลือก V1 เพราะ to มีสองหน้าที่' },
          { title: '3 ดูคำก่อน to', desc: 'อ่านเป็นวลี **look forward to** รอคอย' },
          { title: '4 ทดสอบ to', desc: 'ใส่นามหลัง to ได้ เช่น look forward to the trip รอคอยการเดินทาง แปลว่า to เป็น**บุพบท**' },
          { title: '5 เลือกรูป', desc: 'หลังบุพบทใช้ V-ing → **hearing** · hear, heard, be heard วางหลังบุพบทไม่ได้' },
          { title: '6 แปล', desc: 'ฉันรอฟังข่าวจากคุณเร็ว ๆ นี้' },
          { title: 'เช็กเร็ว', desc: 'ลองใส่คำนามหลัง to ใส่ได้ → **V-ing** · ใส่ไม่ได้ → **V1**' }
        ]
      },
      {
        type: 'drill',
        title: 'ฝึก V-ing และ to + V1',
        items: [
          { tag: 'ง่าย', q: 'He is afraid of ____ the last train.', th: 'เขากลัวพลาดรถไฟเที่ยวสุดท้าย', choices: ['miss', 'misses', 'to miss', 'missing'], answer: 3, why: 'หน้าช่องคือ **of** บุพบท → **missing** · อีกสามรูปวางหลังบุพบทไม่ได้' },
          { tag: 'กลาง', q: 'Do you mind ____ outside for a few minutes?', th: 'รบกวนรอข้างนอกสักครู่ได้ไหม', choices: ['wait', 'to wait', 'waiting', 'waited'], answer: 2, why: '**mind** อยู่กลุ่ม V-ing → **waiting** · mind ไม่ตามด้วย V1, to V1 หรือ V2' },
          { tag: 'ระดับสอบ', q: '____ the new forms correctly saves a lot of time.', th: 'การกรอกแบบฟอร์มใหม่ให้ถูกช่วยประหยัดเวลามาก', choices: ['Fill in', 'Filling in', 'Filled in', 'Fills in'], answer: 1, why: 'กริยาหลักคือ **saves** ช่องเป็นประธาน → **Filling in** · Fill in และ Fills in เป็นกริยา Filled in เป็น V2 หรือ V3 ใช้เป็นประธานแบบนี้ไม่ได้' },
          { tag: 'ง่าย', q: 'The town council agreed ____ the market road.', th: 'สภาเมืองตกลงขยายถนนตลาด', choices: ['widen', 'to widen', 'widening', 'widened'], answer: 1, why: '**agree** อยู่กลุ่ม to V1 → **to widen** · agreed ไม่ตามด้วย V1, V-ing หรือ V2 ตรง ๆ' },
          { tag: 'กลาง', q: 'The guard does not allow visitors ____ here.', th: 'เจ้าหน้าที่รักษาความปลอดภัยไม่อนุญาตให้ผู้มาเยือนจอดรถที่นี่', choices: ['park', 'parking', 'to park', 'parked'], answer: 2, why: 'allow + **คน** + to V1 → **to park** · มีคน visitors คั่นแล้ว จึงไม่ใช้ V1, V-ing หรือ V2' }
        ]
      },
      {
        type: 'drill',
        title: 'ฝึก V1 และ modal',
        items: [
          { tag: 'ง่าย', q: 'All drivers must ____ a licence.', th: 'ผู้ขับรถทุกคนต้องพกใบอนุญาต', choices: ['carry', 'carries', 'to carry', 'carrying'], answer: 0, why: 'หลัง must ใช้ V1 → **carry** · carries มี s, to carry มี to, carrying เป็น V-ing วางหลัง must ไม่ได้' },
          { tag: 'กลาง', q: 'The director let us ____ early on Friday.', th: 'ผู้อำนวยการยอมให้เราออกเร็ววันศุกร์', choices: ['to leave', 'leaving', 'left', 'leave'], answer: 3, why: 'let + คน + V1 → **leave** · let + คน ไม่ตามด้วย to V1, V-ing หรือ left ในความหมายนี้' },
          { tag: 'ระดับสอบ', q: 'You ____ bring your own laptop because the center has one for everyone, but you are free to use yours.', th: 'คุณไม่จำเป็นต้องเอาแล็ปท็อปมาเพราะศูนย์มีให้ทุกคน แต่จะใช้ของตัวเองก็ได้', choices: ['must', 'do not have to', 'must not', 'should'], answer: 1, why: 'มีให้ทุกคนแต่ใช้ของตัวเองก็ได้ จึง**ไม่จำเป็น** → **do not have to** · must ต้อง และ should ควร ขัดกับเหตุผลว่ามีให้ · must not ห้าม ขัดกับที่ใช้ของตัวเองได้' }
        ]
      },
      {
        type: 'table',
        title: 'สองแบบ ความหมายต่างกัน',
        columns: ['คำ', '+ V-ing', '+ to V1'],
        rows: [
          ['**remember**', 'I remember **sending** it. ฉันจำได้ว่าส่งแล้ว', 'Remember **to send** it. อย่าลืมส่ง'],
          ['**forget**', 'I will never forget **meeting** her. ฉันไม่มีวันลืมที่เคยพบเธอ', 'I forgot **to send** it. ฉันลืมส่ง (ยังไม่ได้ส่ง)'],
          ['**stop**', 'He stopped **smoking**. เขาเลิกสูบ', 'He stopped **to rest**. เขาหยุดเพื่อพัก'],
          ['**try**', 'Try **restarting** it. ลองเริ่มใหม่ดู', 'We try **to finish** on time. เราพยายามทำให้เสร็จตรงเวลา'],
          ['**regret**', 'I regret **saying** that. ฉันเสียใจที่พูดไป', 'We regret **to inform** you ... เราเสียใจที่ต้องแจ้งคุณ']
        ],
        explain: ['ถามว่าเรื่องนั้น**ทำไปแล้ว**หรือ**กำลังจะทำ** แล้วจึงเลือก สี่คำแรกไม่ได้ใช้ V-ing อย่างเดียว']
      },
      {
        type: 'drill',
        title: 'ฝึก remember และ stop',
        items: [
          { tag: 'ง่าย', q: 'Please remember ____ the door when you leave.', th: 'โปรดอย่าลืมล็อกประตูตอนออก', choices: ['to lock', 'lock', 'locking', 'locked'], answer: 0, why: 'ยังไม่ได้ทำ เป็นการเตือน → **to lock** · locking คือจำได้ว่าล็อกไปแล้ว lock และ locked วางหลัง remember ตรงนี้ไม่ได้' },
          { tag: 'กลาง', q: 'I clearly remember ____ the form last week; here is the receipt.', th: 'ฉันจำได้ชัดว่ายื่นแบบฟอร์มสัปดาห์ก่อน นี่คือใบรับ', choices: ['submit', 'to submit', 'submitting', 'submits'], answer: 2, why: 'ทำไปแล้ว มีใบเสร็จยืนยัน → **submitting** · to submit คือยังไม่ได้ทำ submit และ submits วางหลัง remember ตรงนี้ไม่ได้' },
          { tag: 'ระดับสอบ', q: 'After driving for three hours, they stopped ____ the map.', th: 'หลังขับรถสามชั่วโมง พวกเขาหยุดเพื่อดูแผนที่', choices: ['check', 'checked', 'checks', 'to check'], answer: 3, why: 'ขับอยู่แล้วหยุดรถ**เพื่อ**ทำอีกอย่าง → **to check** · stopped checking แปลว่าเลิกดูแผนที่ ซึ่งไม่เข้ากับเรื่อง จึงไม่อยู่ในตัวเลือก ส่วน check, checked, checks ไม่ใช่รูปหลัง stop' }
        ]
      },
      {
        type: 'table',
        title: 'modal แต่ละคำ',
        columns: ['คำ', 'ความหมาย', 'ตัวอย่างและคำแปล'],
        rows: [
          ['**can / could**', 'สามารถ · ขอร้อง (could สุภาพกว่า)', 'Could you **help** me? ช่วยฉันได้ไหม'],
          ['**may / might**', 'อาจจะ · ขออนุญาต (may)', 'It may **rain**. ฝนอาจตก'],
          ['**must / have to**', 'ต้อง', 'You must **sign** here. คุณต้องเซ็นตรงนี้'],
          ['**must not**', 'ห้าม', 'You must not **enter**. ห้ามเข้า'],
          ['**do not have to**', 'ไม่จำเป็นต้อง', 'You do not have to **pay**. คุณไม่ต้องจ่าย'],
          ['**should / ought to**', 'ควร', 'You should **rest**. คุณควรพัก'],
          ['**had better**', 'ควรจะ (เตือน)', 'You had better **hurry**. คุณรีบดีกว่า'],
          ['**would rather**', 'อยาก ... มากกว่า', 'I would rather **wait**. ฉันอยากรอมากกว่า']
        ],
        explain: ['**modal** คือกริยาช่วยที่เพิ่มความหมาย ไม่เติม s และตามด้วย V1'],
        level: 'extra'
      },
      { type: 'callout', tone: 'tip', title: 'เช็กเร็ว', body: 'หลัง **modal** ห้ามมี to, s, -ed, -ing (ยกเว้น have to และ ought to ที่มี to ติดมา) · หลัง**บุพบท**ใช้ V-ing (ยกเว้น but, except ที่แปลว่านอกจาก เช่น We can do nothing but **wait**. เราทำได้แค่รอ) · เห็น to ให้ลองใส่**คำนาม**ก่อน', level: 'extra' },
      {
        type: 'table',
        title: 'to เป็นบุพบท + V-ing',
        columns: ['วลี', 'ความหมาย', 'ตัวอย่างและคำแปล'],
        rows: [
          ['look forward to', 'รอคอย', 'We look forward to **meeting** you. เรารอคอยที่จะพบคุณ'],
          ['be / get used to', 'ชินกับ', 'She is used to **working** late. เธอชินกับการทำงานดึก'],
          ['object to', 'คัดค้าน', 'They object to **paying** more. พวกเขาคัดค้านการจ่ายเพิ่ม'],
          ['be committed to', 'มุ่งมั่น', 'We are committed to **improving** service. เรามุ่งมั่นปรับปรุงบริการ'],
          ['in addition to', 'นอกจาก', 'In addition to **checking** forms, he answers calls. นอกจากตรวจแบบฟอร์ม เขายังรับสาย'],
          ['be devoted to', 'อุทิศให้', 'The day is devoted to **training** staff. วันนั้นใช้ฝึกอบรมเจ้าหน้าที่']
        ],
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
        title: 'รายการกริยา + V-ing พร้อมตัวอย่าง',
        columns: ['กริยา', 'ความหมาย', 'ตัวอย่างและคำแปล'],
        rows: [
          ['avoid / enjoy', 'เลี่ยง / ชอบ', 'Avoid **making** noise. เลี่ยงการส่งเสียงดัง · We enjoy **reading**. เราชอบอ่าน'],
          ['admit / deny', 'ยอมรับ / ปฏิเสธ', 'He admitted **losing** it. เขายอมรับว่าทำหาย · He denied **taking** it. เขาปฏิเสธว่าไม่ได้เอาไป'],
          ['keep / finish / complete', 'ทำต่อ / ทำเสร็จ', 'Keep **walking**. เดินต่อไป · She finished **typing**. เธอพิมพ์เสร็จ · We completed **checking** the list. เราตรวจรายการเสร็จ'],
          ['delay / postpone', 'เลื่อน', 'They delayed **opening** it. พวกเขาเลื่อนการเปิด · We postponed **moving**. เราเลื่อนการย้าย'],
          ['mind / dislike', 'รังเกียจ / ไม่ชอบ', 'I do not mind **waiting**. ฉันรอได้ · He dislikes **driving**. เขาไม่ชอบขับรถ'],
          ['miss / practise', 'คิดถึงหรือพลาด / ฝึก', 'I miss **working** there. ฉันคิดถึงการทำงานที่นั่น · Practise **speaking** daily. ฝึกพูดทุกวัน'],
          ['suggest / recommend', 'เสนอ / แนะนำ', 'I recommend **booking** early. ฉันแนะนำให้จองแต่เนิ่น ๆ'],
          ['recall / consider / discuss', 'นึกได้ / พิจารณา / หารือ', 'I recall **seeing** it. ฉันนึกได้ว่าเคยเห็น · They are considering **moving**. พวกเขากำลังพิจารณาย้าย · We discussed **hiring** staff. เราหารือเรื่องรับคน'],
          ['quit / risk', 'เลิก / เสี่ยง', 'He quit **smoking**. เขาเลิกสูบบุหรี่ · Do not risk **losing** data. อย่าเสี่ยงทำข้อมูลหาย'],
          ['look forward to', 'รอคอย', 'I look forward to **seeing** you. ฉันรอคอยที่จะพบคุณ']
        ],
        level: 'extra'
      },
      {
        type: 'table',
        title: 'รายการกริยา + to V1 พร้อมตัวอย่าง',
        columns: ['กริยา', 'ความหมาย', 'ตัวอย่างและคำแปล'],
        rows: [
          ['agree / refuse', 'ตกลง / ไม่ยอม', 'They agreed **to help**. พวกเขาตกลงช่วย · He refused **to sign**. เขาไม่ยอมเซ็น'],
          ['decide / plan', 'ตัดสินใจ / วางแผน', 'We decided **to stay**. เราตัดสินใจอยู่ต่อ · They plan **to expand**. พวกเขาวางแผนขยาย'],
          ['hope / expect', 'หวัง / คาด', 'I hope **to pass**. ฉันหวังจะผ่าน · We expect **to arrive** at six. เราคาดว่าจะถึงหกโมง'],
          ['want / need', 'ต้องการ / จำเป็นต้อง', 'She wants **to apply**. เธอต้องการสมัคร · You need **to rest**. คุณจำเป็นต้องพัก'],
          ['learn / promise / afford', 'เรียน / สัญญา / มีเงินพอ', 'He learned **to swim**. เขาหัดว่ายน้ำ · She promised **to call**. เธอสัญญาว่าจะโทร · We cannot afford **to buy** it. เราไม่มีเงินพอซื้อ'],
          ['ought to', 'ควร (to ติดมาแล้ว + V1)', 'You ought to **check** it. คุณควรตรวจ'],
          ['begin, start, continue, like, love, hate', 'ได้ทั้ง to V1 และ V-ing ความหมายใกล้กัน', 'It began **to rain** / **raining**. ฝนเริ่มตก ข้อที่ดีจะไม่ให้เลือกทั้งสองรูป'],
          ['see / hear + คน', 'V1 เห็นทั้งเหตุการณ์ · V-ing เห็นขณะกำลังทำ', 'I saw him **leave**. ฉันเห็นเขาออกไป · I saw him **leaving**. ฉันเห็นเขากำลังออกไป']
        ],
        explain: ['โครงหลักของรายการนี้คือกริยา + to V1 สามแถวท้ายเป็นกรณีที่ต้องแยก'],
        level: 'extra'
      },
      {
        type: 'table',
        title: 'วลีอื่นที่ตามด้วย V-ing',
        columns: ['วลี', 'ความหมาย', 'ตัวอย่างและคำแปล'],
        rows: [
          ['be worth', 'คุ้มค่าที่จะ', 'The book is worth **reading**. หนังสือน่าอ่าน'],
          ['be busy', 'ยุ่งกับ', 'They are busy **preparing** the room. พวกเขายุ่งกับการจัดห้อง'],
          ['spend time / money', 'ใช้เวลา / เงิน', 'We spent an hour **waiting**. เราใช้เวลารอหนึ่งชั่วโมง'],
          ['have difficulty', 'ลำบากในการ', 'He has difficulty **reading** small print. เขาอ่านตัวเล็กลำบาก'],
          ['it is no use', 'ไม่มีประโยชน์ที่จะ', 'It is no use **complaining**. บ่นไปก็ไม่มีประโยชน์'],
          ['cannot help', 'อดไม่ได้ที่จะ', 'I cannot help **laughing**. ฉันอดหัวเราะไม่ได้'],
          ['instead of / without', 'แทนที่จะ / โดยไม่', 'He left without **signing**. เขาออกไปโดยไม่เซ็น']
        ],
        level: 'extra'
      },
      {
        type: 'table',
        title: 'รูปอื่นของ to + V1',
        columns: ['รูป', 'ความหมาย', 'ตัวอย่างและคำแปล'],
        rows: [
          ['to V1 บอกจุดประสงค์', 'เพื่อ', 'She called **to ask** about the fee. เธอโทรมาเพื่อถามค่าธรรมเนียม'],
          ['adj + to V1', 'adj ที่จะ', 'It is easy **to use**. มันใช้ง่าย'],
          ['too + adj + to V1', 'เกินกว่าจะ', 'The box is too heavy **to lift**. กล่องหนักเกินกว่าจะยก'],
          ['adj + enough + to V1', 'พอที่จะ', 'The room is large enough **to hold** 50 people. ห้องใหญ่พอจะจุ 50 คน'],
          ['wh + to V1', 'ว่าจะ ... อย่างไร', 'I know how **to apply**. ฉันรู้วิธีสมัคร'],
          ['not to V1', 'ที่จะไม่', 'They decided **not to go**. พวกเขาตัดสินใจไม่ไป']
        ],
        level: 'extra'
      },
      {
        type: 'table',
        title: 'ให้คนทำ ให้ของถูกทำ',
        columns: ['รูป', 'ความหมาย', 'ตัวอย่างและคำแปล'],
        rows: [
          ['have + คน + V1', 'ให้คนทำ', 'I had the clerk **check** it. ฉันให้เสมียนตรวจ'],
          ['get + คน + to V1', 'ให้คนทำ', 'I got him **to sign** it. ฉันให้เขาเซ็น'],
          ['have / get + ของ + V3', 'ให้ของถูกทำ', 'I had my car **repaired**. ฉันเอารถไปให้ซ่อม'],
          ['be made + to V1', 'ถูกบังคับให้', 'We were made **to wait**. เราถูกให้รอ']
        ],
        explain: ['make ใน active ใช้ V1 แต่พอเป็น passive กลับใช้ **to V1**'],
        level: 'extra'
      },
      {
        type: 'table',
        title: 'modal + have + V3',
        columns: ['รูป', 'ความหมาย', 'ตัวอย่างและคำแปล'],
        rows: [
          ['should have + V3', 'ควรทำแต่ไม่ได้ทำ', 'You should have **called**. คุณน่าจะโทรมา'],
          ['must have + V3', 'คงจะทำไปแล้ว (มั่นใจ)', 'He must have **left**. เขาคงออกไปแล้ว'],
          ['may / might have + V3', 'อาจทำไปแล้ว', 'She might have **forgotten**. เธออาจลืม'],
          ['could have + V3', 'ดูบริบท: **อาจ**เกิดไปแล้ว หรือ**ทำได้**แต่ไม่ได้ทำ', 'He could have **missed** the bus. เขาอาจตกรถไปแล้ว (ยังไม่รู้ผล) · We could have **won**, but we made a mistake. เราชนะได้ แต่เราพลาด (รู้ว่าไม่ชนะ)']
        ],
        explain: ['พูดถึงอดีต หลัง modal ยังเป็น V1 คือ have แล้วตามด้วย V3 · **could have + V3** เดี่ยว ๆ ยังสรุปไม่ได้ว่าไม่ได้ทำ ต้องอ่านบริบท เช่น but, if หรือผลที่บอกไว้'],
        level: 'extra'
      },
      {
        type: 'table',
        title: 'allow, advise, permit สามโครง',
        columns: ['โครง', 'รูปหลัง', 'ตัวอย่างและคำแปล'],
        rows: [
          ['allow / permit / advise + **คน**', 'to V1', 'They allow visitors **to park** here. เขาอนุญาตให้ผู้มาเยือนจอดรถที่นี่'],
          ['allow / permit / advise **ไม่มีคน**', 'V-ing', 'They do not allow **parking** here. เขาไม่อนุญาตให้จอดรถที่นี่'],
          ['คน + **be allowed / advised**', 'to V1', 'Visitors are not allowed **to park** here. ผู้มาเยือนจอดรถที่นี่ไม่ได้'],
          ['suggest / recommend', 'V-ing หรือ that + ประธาน + V1', 'He suggested **waiting**. เขาเสนอให้รอ · He suggested that she **wait**. เขาเสนอให้เธอรอ']
        ],
        explain: ['ดูว่า**มีคนคั่นไหม** และเป็น passive ไหม'],
        level: 'extra'
      },
      {
        type: 'drill',
        title: 'ฝึก allow และ permit',
        items: [
          { tag: 'ง่าย', q: 'The guard allowed us ____ the hall.', th: 'เจ้าหน้าที่รักษาความปลอดภัยอนุญาตให้เราเข้าหอประชุม', choices: ['enter', 'to enter', 'entering', 'entered'], answer: 1, why: 'มี us คั่น → **to enter** · allow + คน ไม่ตามด้วย V1, V-ing หรือ V2' },
          { tag: 'กลาง', q: 'The library does not permit ____ in the reading room.', th: 'ห้องสมุดไม่อนุญาตให้กินในห้องอ่านหนังสือ', choices: ['eat', 'to eat', 'eaten', 'eating'], answer: 3, why: 'ไม่มีคนคั่น → **eating** · permit ไม่ตามด้วย eat หรือ to eat ตรง ๆ eaten เป็น V3 ไม่ใช่สิ่งที่ถูกห้าม' },
          { tag: 'ระดับสอบ', q: 'Nobody is allowed ____ photos in this area.', th: 'ไม่อนุญาตให้ใครถ่ายภาพในบริเวณนี้', choices: ['to take', 'take', 'taking', 'took'], answer: 0, why: 'be allowed เป็น passive → **to take** · be allowed ไม่ตามด้วย V1, V-ing หรือ V2' }
        ],
        level: 'extra'
      }
    ],
    traps: [
      { wrong: 'คิดว่า to ต้องตามด้วย V1 ทุกครั้ง', right: 'ใน look forward to และ be used to ที่แปลว่าชิน to เป็น**บุพบท** ใช้ V-ing' },
      { wrong: 'จำว่า remember, forget, stop, try ใช้ V-ing เท่านั้น', right: 'ใช้ได้สองแบบ: Remember **to call**. อย่าลืมโทร · I remember **calling**. ฉันจำได้ว่าโทรแล้ว' },
      { wrong: 'The staff must to wear ID cards.', right: 'หลัง must ใช้ V1: must **wear**. เจ้าหน้าที่ต้องติดบัตรประจำตัว' },
      { wrong: 'He suggested to change the date.', right: 'suggest ใช้ V-ing: suggested **changing** the date. เขาเสนอให้เปลี่ยนวัน' },
      { wrong: 'They made us to wait outside.', right: 'make + คน + V1: made us **wait**. พวกเขาให้เรารอข้างนอก' },
      { wrong: 'แปล must not ว่าไม่จำเป็นต้อง', right: '**must not** คือห้าม ส่วนไม่จำเป็นคือ **do not have to**' }
    ],
    check: [
      { q: 'หลังบุพบทใช้กริยารูปใด', a: '**V-ing**' },
      { q: 'หลัง can, may, should ใช้รูปใด', a: '**V1** ไม่มี to ไม่เติม s' },
      { q: 'ทดสอบ to ว่าเป็นบุพบทอย่างไร', a: 'ลองใส่**คำนาม** หลัง to ถ้าใส่ได้ ใช้ V-ing' },
      { q: 'stop smoking กับ stop to smoke ต่างกันอย่างไร', a: 'stop smoking **เลิกสูบ** · stop to smoke **หยุดเพื่อสูบ**' },
      { q: 'used to work กับ be used to working ต่างกันอย่างไร', a: 'used to work **เคย**ทำงาน · be used to working **ชิน**กับการทำงาน' },
      { q: 'allow + คน ตามด้วยรูปใด', a: '**to V1** เช่น allow us to enter อนุญาตให้เราเข้า' }
    ],
    quiz: [
      { q: 'Mr. Wit is good at ___ difficult rules in simple words.', choices: ['explain', 'to explain', 'explaining', 'explained'], answer: 2, why: 'แปล: คุณวิทย์เก่งในการอธิบายกฎยากด้วยคำง่าย ๆ หลังบุพบท at ใช้ V-ing explain เป็น V1 to explain เป็น infinitive explained เป็น V2/V3' },
      { q: 'The new software helps us ___ errors quickly.', choices: ['find', 'finding', 'found', 'finds'], answer: 0, why: 'แปล: ซอฟต์แวร์ใหม่ช่วยให้เราหาจุดผิดได้เร็ว help + คน + V1 (หรือ to V1) finding, found, finds ใช้ในโครงนี้ไม่ได้' },
      { q: 'Don\'t forget ___ the lights before you go home tonight.', choices: ['turning off', 'to turn off', 'turned off', 'turn off'], answer: 1, why: 'แปล: คืนนี้อย่าลืมปิดไฟก่อนกลับบ้าน ยังไม่ได้ทำ ใช้ to V1 turning off คือลืมว่าเคยปิด อีกสองข้อไม่ใช่รูปหลัง forget' },
      { q: 'Every applicant should ___ a recent photo to the form.', choices: ['attaches', 'attaching', 'to attach', 'attach'], answer: 3, why: 'แปล: ผู้สมัครทุกคนควรแนบรูปถ่ายล่าสุดกับแบบฟอร์ม หลัง should ใช้ V1 ตัวเลือกอื่นเติม s, -ing หรือ to จึงผิด' },
      { q: 'After two years abroad, she is used to ___ alone.', choices: ['live', 'living', 'lived', 'lives'], answer: 1, why: 'แปล: หลังอยู่ต่างประเทศสองปี เธอชินกับการอยู่คนเดียว be used to ที่แปลว่าชิน to เป็นบุพบท ใช้ V-ing live ใช้กับ used to ที่แปลว่าเคย' },
      { q: 'The manager allowed the staff ___ home early.', choices: ['go', 'going', 'went', 'to go'], answer: 3, why: 'แปล: ผู้จัดการอนุญาตให้เจ้าหน้าที่กลับบ้านเร็ว allow + คน + to V1 go ใช้หลัง let ส่วน going และ went ไม่ใช่รูปของโครงนี้' }
    ],
    summary: 'ดู**คำหน้าช่อง** · บุพบท → V-ing · modal, let, make → **V1** · decide, plan → **to V1** · enjoy, avoid → V-ing · ask, allow + คน + to V1 · remember, stop ดูว่าทำแล้วหรือยัง'
  },
  {
    slug: 'kp-english-9',
    chapterNo: 9,
    sectionType: 'chapter',
    title: 'Relative และ wh-clause',
    kicker: 'บทที่ 9 · คำเชื่อมขยายนาม',
    heroTitle: 'Relative และ wh-clause',
    lead: 'ดูคำหน้าช่อง แล้วดูว่าประโยคหลังช่องขาดอะไร',
    goals: ['เลือก who whom whose which that ได้', 'แยก where when why ออกจาก which', 'ใช้ what และ how เมื่อไม่มีนามข้างหน้า', 'เรียงคำหลัง wh ในประโยคบอกเล่าได้'],
    story: [
      'เวลาพูดว่า เจ้าหน้าที่**ที่**ช่วยฉัน คำว่า ที่ เชื่อมคนกับประโยคขยาย ภาษาอังกฤษใช้ **who, which, whose, where** ประโยคนี้เรียกว่า **relative clause** (ประโยคขยายนาม)',
      'ภาษาไทยมีคำว่า ที่ คำเดียว แต่ภาษาอังกฤษถามสองข้อ **หน้าช่องเป็นอะไร** และ **หลังช่องขาดอะไร** ข้อสองสำคัญกว่า',
      'ถ้าหน้าช่อง**ไม่มีนามให้ขยาย** เช่น I know ___ เป็นอีกเรื่องหนึ่ง เรียกว่า **noun clause** (ประโยคที่ทำหน้าที่เป็นนาม) ใช้ what, how, where, when, why, who'
    ],
    quick: [
      'คน + ขาดประธาน → **who** · คน + ขาดกรรม → **whom** (who ก็ใช้ได้)',
      'ของหรือสถานที่ + ขาดประธานหรือกรรม → **which**',
      '**that** แทน who, which ได้ ยกเว้นหลังจุลภาคและหลังบุพบท',
      '**whose** + คำนามที่เป็นของคำหน้า ไม่มี a, the, my คั่น',
      'ประโยคหลังครบ: สถานที่ **where** · เวลา **when** · เหตุผล **why**',
      'ไม่มีนามข้างหน้า + ขาดประธานหรือกรรม → **what**',
      'ไม่มีนามข้างหน้า + ครบ บอกวิธี → **how**',
      'หลัง wh ในประโยคบอกเล่า เรียง **ประธาน + กริยา**'
    ],
    formula: { label: 'สองคำถาม', value: 'หน้าช่องคืออะไร · หลังช่องขาดอะไร', note: 'ขาด = ไม่มีประธาน หรือไม่มีกรรมของกริยาหรือบุพบท' },
    recall: [
      { label: 'who', value: 'คน ทำหน้าที่**ประธาน**' },
      { label: 'whom', value: 'คน ทำหน้าที่**กรรม** และใช้หลังบุพบท' },
      { label: 'whose', value: 'ของใคร + **คำนาม**' },
      { label: 'what', value: '= the thing that **สิ่งที่** ไม่มีนามนำหน้า' },
      { label: 'where', value: '= in which / at which **ประโยคหลังครบ**' }
    ],
    blocks: [
      {
        type: 'table',
        title: 'หน้าตาข้อสอบของบทนี้',
        columns: ['เห็นตัวเลือก', 'โจทย์รอบช่องหน้าตา', 'ถามเรื่องอะไร ทำอย่างไร'],
        rows: [
          ['**who, which, whose, where**', 'นาม + ___ + **กริยา**', 'ขาดประธาน คน who ของ which'],
          ['รูปเดียวกัน', 'นาม + ___ + **ประธาน + กริยา**', 'ดูว่าขาดกรรมไหม ขาด = whom, which · ครบ = where, when, why'],
          ['รูปเดียวกัน', 'นาม + ___ + **นามเปล่า + กริยา**', 'นามนั้นเป็นของคำหน้าไหม ใช่ = whose'],
          ['**what, that, how, where**', 'กริยา + ___ ไม่มีนามข้างหน้า', 'ขาด = what · ครบ = how, where, that ดูความหมาย'],
          ['**that, which** คู่กัน', 'มีจุลภาคหรือบุพบทหน้าช่อง', 'ตัด that'],
          ['**where is it, where it is**', 'Tell me ___', 'ลำดับคำ ไม่สลับกริยา']
        ],
        explain: ['ตัวเลือกเป็น**คำ wh 4 คำ** เห็นแล้วอย่าเพิ่งแปล ให้ดูคำหน้าช่อง แล้วดูชนิดของคำหลังช่อง']
      },
      {
        type: 'diagram',
        title: 'ลำดับตัดสินใจ',
        diagram: {
          kind: 'flow',
          steps: [
            { title: 'หน้าช่องมีนามให้ขยายไหม', sub: 'ไม่มี = what, how, who, where' },
            { title: 'หลังช่องเป็นนามเปล่าของคำหน้าไหม', sub: 'ใช่ = whose' },
            { title: 'ประโยคหลังครบไหม', sub: 'ครบ = where, when, why', tone: 'main' },
            { title: 'ขาด', sub: 'คน = who / whom · ของ สถานที่ = which' },
            { title: 'ดูจุลภาคและบุพบท', sub: 'มี = ตัด that', tone: 'warm' }
          ]
        }
      },
      {
        type: 'table',
        title: 'มีนามข้างหน้า',
        columns: ['คำ', 'คำหน้า / หลังช่อง', 'ตัวอย่างและคำแปล'],
        rows: [
          ['**who**', 'คน / ขาดประธาน', 'The guide **who** met us was friendly. มัคคุเทศก์ที่มารับเราเป็นมิตร'],
          ['**whom**', 'คน / ขาดกรรม หรือหลังบุพบท', 'The man **whom** John met is here. ชายที่จอห์นพบอยู่ที่นี่'],
          ['**which**', 'ของ สถานที่ / ขาดประธานหรือกรรม', 'The form **which** you need is here. แบบฟอร์มที่คุณต้องใช้อยู่นี่'],
          ['**that**', 'คนหรือของ / ไม่มีจุลภาคและบุพบทนำ', 'The map **that** he looked for is here. แผนที่ที่เขาหาอยู่นี่ (ขาดกรรมของ for)'],
          ['**whose**', 'เจ้าของ / ตามด้วยคำนามเปล่า', 'The man **whose** car was stolen called us. ชายที่รถถูกขโมยโทรหาเรา'],
          ['**where**', 'สถานที่ / ครบ', 'This is the room **where** we meet. นี่คือห้องที่เราประชุมกัน'],
          ['**when**', 'เวลา / ครบ', 'Monday is the day **when** we meet. วันจันทร์คือวันที่เราประชุม'],
          ['**why**', 'the reason / ครบ', 'That is the reason **why** he left. นั่นคือเหตุผลที่เขาออกไป']
        ],
        explain: ['**ขาดประธาน** คือหลังช่องเป็นกริยา **ขาดกรรม** คือมีคนทำและกริยาแล้ว แต่ไม่มีสิ่งที่ถูกทำ หรือไม่มีนามหลังบุพบท **ครบ** คือไม่ขาดทั้งสองอย่าง กริยา passive หรือกริยาไม่มีกรรมก็ครบได้ เช่น the hotel where the party was held โรงแรมที่จัดงานเลี้ยง']
      },
      {
        type: 'table',
        title: 'ไม่มีนามข้างหน้า',
        columns: ['คำ', 'หลังช่อง', 'ตัวอย่างและคำแปล'],
        rows: [
          ['**what** สิ่งที่ อะไร', 'ขาดประธานหรือกรรม', 'I know **what** you need. ฉันรู้สิ่งที่คุณต้องการ'],
          ['**what / which / whose + นาม**', 'นามนั้นรวมกับ wh', 'I know **which bus** goes there. ฉันรู้ว่ารถคันไหนไปที่นั่น · Ask **whose pen** it is. ถามว่าปากกาของใคร'],
          ['**who** ใคร', 'ขาดประธานหรือกรรมที่เป็นคน', 'Ask **who** signed it. ถามว่าใครเซ็น'],
          ['**where / when / why**', 'ครบ', 'Tell me **where** you work. บอกฉันว่าคุณทำงานที่ไหน'],
          ['**how** อย่างไร', 'ครบ บอกวิธี', 'She showed us **how** the system works. เธอแสดงให้เราเห็นว่าระบบทำงานอย่างไร'],
          ['**how + adj/adv**', 'ระดับ', 'Do you know **how far** it is? คุณรู้ไหมว่าไกลแค่ไหน'],
          ['**that** ว่า', 'ครบ ไม่มีคำถาม', 'I know **that** he is busy. ฉันรู้ว่าเขายุ่ง'],
          ['**whether / if** หรือไม่', 'ครบ', 'Ask **whether** the office is open. ถามว่าสำนักงานเปิดหรือไม่']
        ],
        explain: ['ประโยคแบบนี้ทำหน้าที่แทนนาม เป็นกรรมหรือประธานของประโยคใหญ่ เรียกว่า **noun clause**']
      },
      {
        type: 'steps',
        title: 'ทำให้ดูทีละขั้น: ดูส่วนที่ขาด',
        items: [
          { title: 'โจทย์', desc: 'The town ___ the minister visited is in the north. (where / which / who / whose)' },
          { title: '1 ดูหน้าช่อง', desc: 'หน้าช่องมีนาม **The town** เมือง เป็นสถานที่ อย่าเพิ่งเลือก where' },
          { title: '2 ดูหลังช่อง', desc: 'หลังช่องคือ **the minister visited** มีประธาน the minister และกริยา visited' },
          { title: '3 หาส่วนที่ขาด', desc: 'ไปเยือน**อะไร** visited ยังขาดกรรม' },
          { title: '4 เลือกคำ', desc: 'ของหรือสถานที่ที่เป็นกรรมใช้ **which** · where ต้องตามด้วยประโยคครบ' },
          { title: '5 ตัดตัวอื่น', desc: 'whose ตามด้วย the ไม่ได้ who ใช้กับคน' },
          { title: '6 เช็กเร็ว', desc: 'เอาคำหน้าไปวางท้ายประโยคหลังช่อง วางได้ตรง ๆ → **which** (visited the town) · ต้องเติม in หรือ at → **where** (works in the office)' },
          { title: '7 ตอบและแปล', desc: '**which** แม้คำหน้าเป็นสถานที่ · แปล: เมืองที่รัฐมนตรีไปเยือนอยู่ทางเหนือ' }
        ]
      },
      {
        type: 'drill',
        title: 'ฝึก who whom whose',
        items: [
          { tag: 'ง่าย', q: 'The woman ____ answered the phone is my boss.', th: 'ผู้หญิงที่รับโทรศัพท์คือหัวหน้าฉัน', choices: ['which', 'whose', 'who', 'where'], answer: 2, why: 'คน และหลังช่องเป็นกริยา answered ขาดประธาน → **who** · which ใช้กับของ whose ต้องมีนาม where ใช้กับสถานที่' },
          { tag: 'กลาง', q: 'The agency ____ budget was cut asked for help.', th: 'หน่วยงานที่ถูกตัดงบขอความช่วยเหลือ', choices: ['who', 'which', 'whose', 'where'], answer: 2, why: 'หลังช่องเป็นนามเปล่า **budget** เป็นงบของหน่วยงาน → **whose** · who และ which ไม่แสดงความเป็นเจ้าของ where ต้องตามด้วยประโยคบอกสถานที่ที่ครบ' },
          { tag: 'ระดับสอบ', q: 'The man ____ the committee selected last week starts work today.', th: 'ชายที่คณะกรรมการเลือกสัปดาห์ก่อนเริ่มงานวันนี้', choices: ['whom', 'whose', 'which', 'where'], answer: 0, why: 'หลังช่องคือ the committee selected ขาดกรรม (เลือกใคร) คำหน้าเป็นคน → **whom** · whose ตามด้วย the ไม่ได้ which ใช้กับของ where ใช้กับสถานที่' }
        ],
        explain: ['ข้อสังเกต: หลัง whom เป็นได้ทั้งสรรพนาม (whom I met) และคำนาม (whom the committee selected) ดูที่**ขาดกรรม** ไม่ใช่ดูชนิดของคำถัดไป']
      },
      {
        type: 'drill',
        title: 'ฝึก which where when why',
        items: [
          { tag: 'ง่าย', q: 'This is the office ____ my brother works.', th: 'นี่คือสำนักงานที่พี่ชายฉันทำงาน', choices: ['which', 'who', 'whose', 'where'], answer: 3, why: 'my brother works ครบ (work ไม่ต้องมีกรรม) → **where** · which ต้องมีส่วนที่ขาด who ใช้กับคน whose ต้องมีนามเปล่าตามเป็นของของคำหน้า' },
          { tag: 'ระดับสอบ', q: 'The building in ____ we hold meetings will be repaired.', th: 'อาคารที่เราใช้ประชุมจะได้รับการซ่อม', choices: ['where', 'which', 'that', 'whom'], answer: 1, why: 'หน้าช่องมีบุพบท **in** คำหน้าเป็นอาคาร → **which** · where ใช้หลัง in ตรงนี้ไม่ได้ that ตามหลังบุพบทไม่ได้ whom ใช้กับคน' },
          { tag: 'ง่าย', q: '2019 was the year ____ the new office opened.', th: 'ปี 2019 เป็นปีที่สำนักงานใหม่เปิด', choices: ['when', 'which', 'who', 'whose'], answer: 0, why: 'the new office opened ครบ คำหน้าเป็นเวลา → **when** · which และ who ต้องมีส่วนที่ขาด whose ต้องตามด้วยนามเปล่า' },
          { tag: 'กลาง', q: 'Please give the reason ____ you were late.', th: 'โปรดบอกเหตุผลที่คุณมาสาย', choices: ['which', 'why', 'where', 'what'], answer: 1, why: 'you were late ครบ คำหน้าคือ reason → **why** · which ต้องมีส่วนที่ขาด where ใช้กับสถานที่ what ไม่วางหลังนาม reason แบบนี้' },
          { tag: 'ระดับสอบ', q: 'The reason ____ he gave was not clear.', th: 'เหตุผลที่เขาให้ไม่ชัดเจน', choices: ['why', 'where', 'when', 'which'], answer: 3, why: 'he gave ขาดกรรม (ให้อะไร) → **which** แม้คำหน้าเป็น reason · why, where, when ต้องตามด้วยประโยคครบ' }
        ]
      },
      {
        type: 'drill',
        title: 'ฝึก what how และลำดับคำ',
        intro: 'สามข้อแรกเป็น what กับ how สามข้อหลังเป็นลำดับคำ',
        items: [
          { tag: 'ง่าย', q: 'I do not understand ____ he said.', th: 'ฉันไม่เข้าใจสิ่งที่เขาพูด', choices: ['that', 'where', 'what', 'which'], answer: 2, why: 'หน้าช่องเป็นกริยา ไม่มีนาม และ he said ขาดกรรม → **what** · that ต้องตามด้วยประโยคครบ where ต้องครบ which ตรงนี้ไม่มีกลุ่มให้เลือก' },
          { tag: 'กลาง', q: 'The video shows ____ the machine is cleaned.', th: 'วิดีโอแสดงวิธีทำความสะอาดเครื่อง', choices: ['how', 'what', 'who', 'whom'], answer: 0, why: 'the machine is cleaned ครบ บอกวิธี → **how** · what, who, whom ต้องมีส่วนที่ขาด' },
          { tag: 'ระดับสอบ', q: '____ the public needs most is clear information.', th: 'สิ่งที่ประชาชนต้องการที่สุดคือข้อมูลที่ชัดเจน', choices: ['That', 'Which', 'How', 'What'], answer: 3, why: 'ช่องกับ the public needs รวมกันเป็น**ประธานของ is** และ needs ขาดกรรม → **What** · That และ How ต้องตามด้วยประโยคครบ Which ต้องมีกลุ่มให้เลือก' },
          { tag: 'ง่าย', q: 'Do you know what ____?', th: 'คุณรู้ไหมว่ากี่โมงแล้ว', choices: ['time is it', 'is it time', 'time it is', 'it time is'], answer: 2, why: 'หลัง what time เรียงประธาน it + กริยา is → **time it is** · time is it และ is it time สลับกริยาแบบคำถามตรง it time is เรียงผิด' },
          { tag: 'กลาง', q: 'She asked me where ____.', th: 'เธอถามฉันว่าฉันทำงานที่ไหน', choices: ['did I work', 'I worked', 'do I work', 'worked I'], answer: 1, why: 'ไม่ใช้ did และไม่สลับ → **I worked** · did I work และ do I work ใช้กริยาช่วยแบบคำถามตรง worked I สลับที่' },
          { tag: 'ระดับสอบ', q: 'Could you tell me how long ____ to get a new card?', th: 'ช่วยบอกได้ไหมว่าทำบัตรใหม่ใช้เวลานานแค่ไหน', choices: ['does it take', 'it takes', 'is it taking', 'it taking'], answer: 1, why: 'เป็นคำถามอ้อม เรียงประธาน it + กริยา takes → **it takes** · does it take และ is it taking สลับกริยา it taking ไม่มีกริยาหลัก' }
        ],
        explain: ['กฎลำดับคำ: ประโยคถามตรง: Where **is the exit**? ทางออกอยู่ไหน · ถามทางอ้อม: Tell me where **the exit is**. บอกฉันว่าทางออกอยู่ไหน ไม่สลับกริยา และไม่ใช้ do, does, did']
      },
      { type: 'callout', tone: 'tip', title: 'ถ้ามีทั้ง that และ which', body: 'ข้อที่ดีจะไม่ให้ตัวเลือกสองตัวที่ถูกทั้งคู่ ดังนั้นถ้าเห็นทั้งสองตัว ให้หา**จุลภาค** **บุพบทหน้าช่อง** หรือดูว่าทั้งสองตัวผิดเพราะควรเป็น where หรือ what · ห้ามเดาว่าตัวไหนดีกว่า', level: 'extra' },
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
        type: 'drill',
        title: 'ฝึกย่อประโยคขยาย',
        items: [
          { tag: 'ง่าย', q: 'The officers ____ at the gate are new.', th: 'เจ้าหน้าที่ที่ยืนตรงประตูเป็นคนใหม่', choices: ['stand', 'stands', 'standing', 'are standing'], answer: 2, why: 'ประโยคมีกริยาหลัก are แล้ว เจ้าหน้าที่ยืนเอง ใช้ V-ing → **standing** · stand, stands และ are standing เป็นกริยาหลักอีกตัวโดยไม่มีคำเชื่อม' },
          { tag: 'กลาง', q: 'The report ____ yesterday has two errors.', th: 'รายงานที่ส่งเมื่อวานมีที่ผิดสองจุด', choices: ['submitted', 'submitting', 'submits', 'was submitted'], answer: 0, why: 'ประโยคมีกริยาหลัก has แล้ว รายงานถูกส่ง ใช้ V3 → **submitted** · submitting แปลว่ารายงานเป็นผู้ส่ง · submits และ was submitted เป็นกริยาหลักอีกตัวโดยไม่มีคำเชื่อม' },
          { tag: 'ระดับสอบ', q: 'Goods ____ by sea must be checked.', th: 'สินค้าที่นำเข้าทางทะเลต้องถูกตรวจ', choices: ['import', 'importing', 'are imported', 'imported'], answer: 3, why: 'ประโยคมีกริยาหลัก must be แล้ว และสินค้าถูกนำเข้า → **imported** · import เป็นกริยาหลัก importing แปลว่าสินค้าเป็นผู้นำเข้า · ทำไมไม่ใช้ are imported: จะมีกริยาหลักสองตัวโดยไม่มี which หรือคำเชื่อม' }
        ],
        explain: ['ตัด who/which/that ออก ถ้ามี be ให้ตัดด้วย ถ้าทำเองและไม่มี be ให้เปลี่ยนกริยาเป็น V-ing เช่น who stand เป็น standing เหลือ V-ing หรือ V3 เรียกว่า **reduced relative clause**'],
        level: 'extra'
      },
      {
        type: 'table',
        title: 'บุพบท + which / whom',
        columns: ['รูป', 'ใช้กับ', 'ตัวอย่างและคำแปล'],
        rows: [
          ['**in which**', '= where กับสถานที่', 'the building **in which** we work อาคารที่เราทำงาน'],
          ['**on which**', '= when กับวัน', 'the day **on which** it starts วันที่เริ่ม'],
          ['**for which**', '= why กับ reason', 'the reason **for which** he left เหตุผลที่เขาออก'],
          ['**to whom**', 'คน หลังบุพบท', 'the officer **to whom** I spoke เจ้าหน้าที่ที่ฉันคุยด้วย'],
          ['**most of whom / which**', 'ส่วนใหญ่ของ', 'We have 20 staff, **most of whom** are new. เรามีเจ้าหน้าที่ 20 คน ส่วนใหญ่เป็นคนใหม่']
        ],
        explain: ['หลังบุพบทใช้ **whom** กับคน และ **which** กับของ ไม่ใช้ who หรือ that'],
        level: 'extra'
      },
      {
        type: 'table',
        title: 'ละคำเชื่อมได้เมื่อไร',
        columns: ['กรณี', 'ละได้ไหม', 'ตัวอย่างและคำแปล'],
        rows: [
          ['เป็นกรรม ไม่มีจุลภาค', '**ได้**', 'The form (which) you need is here. แบบฟอร์มที่คุณต้องใช้อยู่นี่'],
          ['เป็นประธาน', '**ไม่ได้**', 'The man **who** called is here. ชายที่โทรมาอยู่ที่นี่'],
          ['หลังจุลภาค', '**ไม่ได้**', 'Mr. Kit, **whom** you met, is ill. คุณกิตที่คุณพบป่วย']
        ],
        explain: ['รู้ไว้ตอนอ่านบทความ ถ้าเห็นนามสองกลุ่มต่อกัน อาจมี which หรือ that ถูกละไว้'],
        level: 'extra'
      },
      {
        type: 'table',
        title: 'คำลงท้าย -ever',
        columns: ['คำ', 'ความหมาย', 'ตัวอย่างและคำแปล'],
        rows: [
          ['whoever', 'ใครก็ตามที่', '**Whoever** arrives first opens the door. ใครมาถึงก่อนเปิดประตู'],
          ['whatever', 'อะไรก็ตามที่', 'Take **whatever** you need. เอาอะไรก็ได้ที่คุณต้องใช้'],
          ['wherever', 'ที่ไหนก็ตาม', 'Sit **wherever** you like. นั่งตรงไหนก็ได้ตามชอบ'],
          ['whenever', 'เมื่อไรก็ตาม', 'Call **whenever** you need help. โทรเมื่อไรก็ได้ที่ต้องการความช่วยเหลือ'],
          ['however + adj', 'ไม่ว่าจะ ... แค่ไหน', '**However hard** it is, we must try. ไม่ว่ายากแค่ไหน เราต้องลอง']
        ],
        level: 'extra'
      },
      {
        type: 'table',
        title: 'how สองโครง และ wh + to V1',
        columns: ['โครง', 'ความหมาย', 'ตัวอย่างและคำแปล'],
        rows: [
          ['how + to V1', 'วิธีที่จะ', 'He taught me **how to use** it. เขาสอนวิธีใช้ให้ฉัน'],
          ['how + ประธาน + กริยา', 'วิธีที่ใครทำ', 'He showed me **how he uses** it. เขาแสดงวิธีที่เขาใช้'],
          ['what / where / when + to V1', 'ว่าจะทำอะไร ที่ไหน เมื่อไร', 'I do not know **what to say**. ฉันไม่รู้ว่าจะพูดอะไร'],
          ['the way + ประธาน + กริยา', 'วิธีที่ (ไม่ใช้ the way how)', 'I like **the way** he works. ฉันชอบวิธีที่เขาทำงาน']
        ],
        explain: ['หลังช่องเป็น to V1 หรือเป็นประโยค ก็ใช้ how ได้ทั้งคู่'],
        level: 'extra'
      }
    ],
    traps: [
      { wrong: 'จำว่า whom ตามด้วยสรรพนามเท่านั้น', right: 'ตามด้วยนามก็ได้: the man **whom John met** ชายที่จอห์นพบ ดูว่าขาดกรรม' },
      { wrong: 'คำหน้าเป็นสถานที่ จึงตอบ where ทุกครั้ง', right: 'ขาดกรรมใช้ **which**: the house which I bought บ้านที่ฉันซื้อ' },
      { wrong: 'The plan, that was approved last year, has changed.', right: 'หลังจุลภาคใช้ **which**. แผนซึ่งอนุมัติปีที่แล้วเปลี่ยนไป' },
      { wrong: 'ถ้า that กับ which ใช้ได้ทั้งคู่ ให้เลือกตัวที่คุ้น', right: 'ข้อที่ดีไม่มีคำตอบถูกสองตัว ให้กลับไปหา**จุลภาค บุพบท** หรือส่วนที่ขาด' },
      { wrong: 'Please tell me where is the exit.', right: 'ถามทางอ้อมไม่สลับ: where **the exit is**. โปรดบอกฉันว่าทางออกอยู่ไหน' },
      { wrong: 'The thing what you need is here.', right: 'มีนามแล้วใช้ **that/which**: The thing that you need. สิ่งที่คุณต้องการอยู่ที่นี่' }
    ],
    check: [
      { q: 'ประโยคหลังช่องขาดกรรม คำหน้าเป็นสถานที่ ใช้คำใด', a: '**which** (หรือ that ถ้าไม่มีจุลภาคและบุพบท)' },
      { q: 'ประโยคหลังช่องครบ คำหน้าเป็นสถานที่ ใช้คำใด', a: '**where**' },
      { q: 'whose ตามด้วยอะไร', a: '**คำนามเปล่า** ที่เป็นของคำหน้า' },
      { q: 'what ต่างจาก which ที่ขยายนามอย่างไร', a: 'what **ไม่มีนามข้างหน้า** เพราะแปลว่าสิ่งที่อยู่แล้ว' },
      { q: 'หลังบุพบทใช้ that ได้ไหม', a: '**ไม่ได้** ใช้ whom กับคน which กับของ' },
      { q: 'หลัง wh ในประโยคบอกเล่า เรียงคำอย่างไร', a: '**ประธาน + กริยา** ไม่สลับ ไม่ใช้ do, does, did' }
    ],
    quiz: [
      { q: 'The company ___ products won the award is from Lampang.', choices: ['who', 'which', 'whose', 'where'], answer: 2, why: 'แปล: บริษัทที่ผลิตภัณฑ์ได้รับรางวัลมาจากลำปาง หลังช่องเป็นนามเปล่า products ของบริษัท who ใช้กับคน which กับ where ไม่แสดงเจ้าของ' },
      { q: 'The trainer ___ our section invited last month was excellent.', choices: ['whom', 'whose', 'which', 'where'], answer: 0, why: 'แปล: วิทยากรที่ฝ่ายเราเชิญเดือนก่อนเยี่ยมมาก invited ขาดกรรมและเป็นคน whose ตามด้วย our ไม่ได้ which ใช้กับของ where ใช้กับสถานที่' },
      { q: 'Nobody knows ___ the new director will say tomorrow.', choices: ['that', 'what', 'where', 'whether'], answer: 1, why: 'แปล: ไม่มีใครรู้ว่าผู้อำนวยการคนใหม่จะพูดอะไรพรุ่งนี้ ไม่มีนามข้างหน้าและ say ขาดกรรม that, where, whether ต้องตามด้วยประโยคครบ' },
      { q: 'May is the month ___ the new rules take effect.', choices: ['which', 'whose', 'what', 'when'], answer: 3, why: 'แปล: พฤษภาคมคือเดือนที่กฎใหม่มีผล ประโยคหลังครบและคำหน้าเป็นเวลา which ต้องมีส่วนที่ขาด whose แสดงเจ้าของ what ใช้เมื่อไม่มีนามข้างหน้า' },
      { q: 'Could you tell me ___?', choices: ['where is the registration desk', 'where the registration desk is', 'where does the registration desk', 'the registration desk where is it'], answer: 1, why: 'แปล: ช่วยบอกได้ไหมว่าโต๊ะลงทะเบียนอยู่ไหน ถามทางอ้อมเรียงประธาน + กริยา ตัวแรกสลับ is ตัวที่สามใช้ does ตัวสุดท้ายเรียงผิด' },
      { q: 'Her office, ___ has a large window, faces the river.', choices: ['that', 'where', 'which', 'who'], answer: 2, why: 'แปล: ห้องทำงานของเธอซึ่งมีหน้าต่างบานใหญ่หันหน้าไปทางแม่น้ำ หลังช่องเป็นกริยา has ขาดประธาน และมีจุลภาค จึงตัด that ส่วน where ต้องครบ who ใช้กับคน' }
    ],
    summary: 'ถาม**หน้าช่องคืออะไร** และ**หลังช่องขาดอะไร** · ขาด = who, whom, which · ครบ = where, when, why · นามเปล่า = whose · ไม่มีนามหน้า = what, how · ถามทางอ้อมไม่สลับกริยา'
  },
  {
    slug: 'kp-english-10',
    chapterNo: 10,
    sectionType: 'chapter',
    title: 'การเปรียบเทียบ',
    kicker: 'บทที่ 10 · เท่า กว่า ที่สุด',
    heroTitle: 'การเปรียบเทียบ',
    lead: 'หาป้าย than, the, as แล้วเลือกรูปคำให้ตรงป้าย',
    goals: ['เลือกขั้นปกติ ขั้นกว่า และขั้นสุด', 'เติม -er/-est หรือใช้ more/most ได้ถูก', 'ใช้ as ... as และ the ... the ได้', 'เทียบของชนิดเดียวกันด้วย that of, those of'],
    story: [
      'ภาษาไทยใช้คำว่า เท่า กว่า ที่สุด ต่อท้าย ภาษาอังกฤษเปลี่ยนที่**ตัวคำ** เช่น tall สูง, tall**er** สูงกว่า, the tall**est** สูงที่สุด',
      '**ขั้นปกติ** คือคำเดิม **ขั้นกว่า** (comparative) เทียบสองฝ่าย **ขั้นสุด** (superlative) เทียบทั้งกลุ่ม',
      'ในประโยคมีป้ายบอกทาง **than** ชี้ขั้นกว่า **the ... of all / in** ชี้ขั้นสุด **as ... as** ชี้ขั้นปกติ เห็นป้ายแล้วค่อยเลือกรูป'
    ],
    quick: [
      '**than** → ขั้นกว่า · **the + of all / in** → ขั้นสุด',
      '**as + ขั้นปกติ + as** แปลว่าเท่ากับ',
      'หนึ่งพยางค์ส่วนมากเติม **-er / -est**',
      'สองพยางค์ท้าย y เช่น easy ใช้ **easier** และ narrow ใช้ **narrower**',
      'คำยาวใช้ **more / the most** เช่น more useful',
      'เน้นขั้นกว่าด้วย **much, far, a little** ไม่ใช้ very',
      '**The + ขั้นกว่า, the + ขั้นกว่า** แปลว่ายิ่ง ... ยิ่ง ...',
      'ต้องเทียบ**ของชนิดเดียวกัน** ใช้ that of / those of'
    ],
    formula: { label: 'ป้ายบอกทาง', value: 'than = กว่า · the = สุด · as = ปกติ', note: 'ห้ามซ้อนสองชั้น เช่น more better' },
    recall: [
      { label: 'good', value: 'better, **best** ดี' },
      { label: 'bad', value: 'worse, **worst** แย่' },
      { label: 'many / much', value: 'more, **most** มาก' },
      { label: 'little', value: 'less, **least** น้อย (นับไม่ได้)' },
      { label: 'few', value: 'fewer, **fewest** น้อย (นับได้)' }
    ],
    blocks: [
      {
        type: 'table',
        title: 'หน้าตาข้อสอบของบทนี้',
        columns: ['เห็นตัวเลือก', 'โจทย์รอบช่องหน้าตา', 'ถามเรื่องอะไร ทำอย่างไร'],
        rows: [
          ['**large, larger, largest, more large**', 'มี than, the, as', 'ขั้นของคำ วงป้ายก่อน'],
          ['**quick, quickly, more quickly**', 'ขยายกริยา', 'adj หรือ adv ก่อน แล้วดูขั้น'],
          ['**very, much, more, so**', 'ช่องอยู่หน้าขั้นกว่า', 'คำเน้น เลือก much'],
          ['**that, those, it, them**', 'หลัง than และมี of หรือ in ตาม', 'ของชนิดเดียวกัน ดูว่าแทนเอกหรือพหูพจน์'],
          ['**office, offices** กับขั้นสุด', 'one of the ___', 'ขั้นสุด + นามพหูพจน์']
        ],
        explain: ['ตัวเลือกเป็น**คำเดียวกันคนละขั้น** บางข้อมีรูปซ้อนสองชั้นที่ผิดปนมาให้ตัดทิ้ง']
      },
      {
        type: 'diagram',
        title: 'วิธีทำข้อเปรียบเทียบ',
        diagram: {
          kind: 'flow',
          steps: [
            { title: 'วงป้าย', sub: 'than, the, as, of all, of the two' },
            { title: 'เลือกขั้น', sub: 'ปกติ กว่า หรือสุด' },
            { title: 'adj หรือ adv', sub: 'ขยายนามหรือกริยา', tone: 'main' },
            { title: 'สร้างรูป', sub: '-er/-est หรือ more/most ไม่ซ้อน' },
            { title: 'ตรวจคู่เทียบ', sub: 'ของชนิดเดียวกันไหม', tone: 'warm' }
          ]
        }
      },
      {
        type: 'table',
        title: 'ป้าย → รูปคำ',
        columns: ['ป้าย', 'รูปคำ', 'ตัวอย่างและคำแปล'],
        rows: [
          ['**than** กว่า', 'ขั้นกว่า', 'This room is **larger than** that one. ห้องนี้ใหญ่กว่าห้องนั้น'],
          ['**of the two** ในสองอัน', 'the + ขั้นกว่า', 'A is **the cheaper of the two**. A ถูกกว่าในสองอัน'],
          ['**the ... of all / in / ever**', 'ขั้นสุด', 'It is **the oldest** building **in** town. เป็นอาคารเก่าแก่ที่สุดในเมือง'],
          ['**as ... as** เท่ากับ', 'ขั้นปกติ', 'He is **as tall as** his father. เขาสูงเท่าพ่อ'],
          ['**not as / so ... as** ไม่เท่า', 'ขั้นปกติ', 'It is **not as easy as** it looks. มันไม่ง่ายเท่าที่เห็น'],
          ['**The ..., the ...** ยิ่ง', 'ขั้นกว่าทั้งสองข้าง', '**The more** you read, **the better** you write. ยิ่งอ่านมาก ยิ่งเขียนดี'],
          ['**less ... than** น้อยกว่า', 'less + ขั้นปกติ', 'It is **less useful than** before. มันมีประโยชน์น้อยกว่าเดิม']
        ]
      },
      {
        type: 'table',
        title: 'วิธีสร้างรูป',
        columns: ['ชนิดคำ', 'เติมอะไร', 'ตัวอย่าง'],
        rows: [
          ['หนึ่งพยางค์ส่วนมาก', '-er / -est', 'fast, fast**er**, the fast**est** เร็ว · แต่ **more** fun สนุกกว่า'],
          ['ลงท้าย e', '-r / -st', 'large, large**r**, the large**st** ใหญ่'],
          ['หนึ่งพยางค์ สระเดี่ยว + พยัญชนะท้ายเดี่ยว', 'ซ้ำพยัญชนะ + -er / -est (ไม่ซ้ำ w, x, y เช่น lower ต่ำกว่า)', 'big, big**ger**, the big**gest** ใหญ่'],
          ['สองพยางค์ ท้าย y', 'y เป็น i + -er / -est', 'easy, eas**ier**, the eas**iest** ง่าย · happy, happ**ier** มีความสุข'],
          ['สองพยางค์ ท้าย -ow, -le', '-er / -est', 'narrow, narrow**er** แคบ · simple, simple**r** ง่าย'],
          ['สองพยางค์อื่นส่วนมาก', 'more / the most', '**more** useful มีประโยชน์กว่า, **more** careful ระวังกว่า'],
          ['สามพยางค์ขึ้นไป', 'more / the most', '**more** expensive แพงกว่า, the **most** important สำคัญที่สุด'],
          ['adv ท้าย -ly', 'more / most', '**more** quickly เร็วกว่า, **more** clearly ชัดกว่า'],
          ['ผันพิเศษ', 'จำเป็นคำ', 'good/well better best · bad/badly worse worst · far farther farthest / further furthest'],
          ['น้อยที่สุด', 'the least + ขั้นปกติ', 'the **least** expensive plan แผนที่แพงน้อยที่สุด']
        ],
        note: 'บางคำสองพยางค์ใช้ได้ทั้งสองแบบ เช่น clever, quiet และ early เป็น adj กับ adv ใช้ **earlier**',
        explain: ['**พยางค์** คือช่วงเสียง เช่น fast มีหนึ่ง use-ful มีสอง im-por-tant มีสาม']
      },
      {
        type: 'steps',
        title: 'ทำให้ดูทีละขั้น: หาป้ายก่อนเลือก',
        items: [
          { title: 'โจทย์', desc: 'It is one of the ___ in the city. (busy office / busier office / busiest office / busiest offices)' },
          { title: '1 ดูตัวเลือก', desc: 'ต่างกันสองจุด คือ**ขั้นของ busy** และ **office มี s หรือไม่** ต้องตัดทีละจุด' },
          { title: '2 วงป้าย', desc: 'เห็น **one of the** หน้าช่อง และ **in the city** หลังช่อง บอกว่าเทียบในกลุ่มทั้งเมือง' },
          { title: '3 เลือกขั้น', desc: 'the + กลุ่มทั้งเมือง เป็นขั้นสุด busy ตัด y เติม iest → **busiest** ตัด busy office และ busier office' },
          { title: '4 ตรวจนาม', desc: 'one of คือหนึ่งใน**หลายแห่ง** นามต้องเป็นพหูพจน์ ตัด busiest office' },
          { title: '5 ตอบและแปล', desc: '**busiest offices** · แปล: เป็นหนึ่งในสำนักงานที่ยุ่งที่สุดในเมือง' }
        ]
      },
      {
        type: 'drill',
        title: 'ฝึกขั้นกว่าและขั้นสุด',
        items: [
          { tag: 'ง่าย', q: 'This room is ____ than that one.', th: 'ห้องนี้ใหญ่กว่าห้องนั้น', choices: ['large', 'larger', 'largest', 'more large'], answer: 1, why: 'เห็น **than** → **larger** · large เป็นขั้นปกติ largest เป็นขั้นสุด more large ผิดรูป' },
          { tag: 'กลาง', q: 'The new staff work ____ than the old team.', th: 'เจ้าหน้าที่ใหม่ทำงานเร็วกว่าทีมเดิม', choices: ['more quickly', 'quick', 'quickly', 'most quickly'], answer: 0, why: 'ขยายกริยา work และมี than → **more quickly** · quick กับ quickly เป็นขั้นปกติ most quickly เป็นขั้นสุด' },
          { tag: 'ระดับสอบ', q: 'The cost of the new system is ____ lower than we expected.', th: 'ค่าใช้จ่ายของระบบใหม่ต่ำกว่าที่เราคาดมาก', choices: ['very', 'more', 'much', 'most'], answer: 2, why: 'หน้าช่องว่างเป็นคำเน้น lower ซึ่งเป็นขั้นกว่าแล้ว → **much** · very ใช้กับขั้นปกติ more และ most ซ้อนขั้น' },
          { tag: 'ง่าย', q: 'Doi Inthanon is the ____ mountain in Thailand.', th: 'ดอยอินทนนท์เป็นภูเขาที่สูงที่สุดในประเทศไทย', choices: ['high', 'higher', 'most high', 'highest'], answer: 3, why: 'the ... in → **highest** · high เป็นขั้นปกติ higher เป็นขั้นกว่า most high ผิดรูป' },
          { tag: 'กลาง', q: 'Of all the offices, ours is the ____ from the station.', th: 'ในบรรดาสำนักงานทั้งหมด ของเราไกลสถานีที่สุด', choices: ['far', 'farthest', 'farther', 'more far'], answer: 1, why: '**Of all** และ the → **farthest** · far เป็นปกติ farther เป็นขั้นกว่า more far ผิดรูป' }
        ]
      },
      {
        type: 'drill',
        title: 'ฝึกเท่ากัน as ... as',
        items: [
          { tag: 'ง่าย', q: 'The new form is not as ____ as the old one.', th: 'แบบฟอร์มใหม่ไม่ง่ายเท่าแบบเดิม', choices: ['simpler', 'simplest', 'more simple', 'simple'], answer: 3, why: 'as ... as ใช้ขั้นปกติ → **simple** · simpler เป็นขั้นกว่า simplest เป็นขั้นสุด more simple เป็นรูปขั้นกว่า' },
          { tag: 'กลาง', q: 'She types as ____ as a professional.', th: 'เธอพิมพ์เร็วเท่ามืออาชีพ', choices: ['fast', 'faster', 'fastest', 'more fast'], answer: 0, why: 'as ... as ใช้ขั้นปกติ และ fast เป็น adv ได้ → **fast** · faster เป็นขั้นกว่า fastest เป็นขั้นสุด more fast ผิดรูป' },
          { tag: 'ระดับสอบ', q: 'The new hall is twice as ____ as the old one.', th: 'หอประชุมใหม่ใหญ่เป็นสองเท่าของหลังเดิม', choices: ['larger', 'largest', 'large', 'largely'], answer: 2, why: 'จำนวนเท่า + as ... as ยังใช้ขั้นปกติ และหลัง is ใช้ adj → **large** · largely เป็น adv แปลว่าส่วนใหญ่ · larger เป็นขั้นกว่า largest เป็นขั้นสุด' }
        ]
      },
      {
        type: 'drill',
        title: 'ฝึกยิ่ง ... ยิ่ง และคู่เทียบ',
        items: [
          { tag: 'ง่าย', q: 'The earlier you apply, ____ you will get an answer.', th: 'ยิ่งสมัครเร็ว ยิ่งได้คำตอบเร็ว', choices: ['sooner', 'the soonest', 'the sooner', 'soon'], answer: 2, why: 'the + ขั้นกว่าทั้งสองข้าง → **the sooner** · sooner ขาด the, the soonest เป็นขั้นสุด soon เป็นขั้นปกติ' },
          { tag: 'กลาง', q: 'The size of Room A is larger than ____ of Room B.', th: 'ขนาดห้อง A ใหญ่กว่าขนาดห้อง B', choices: ['that', 'it', 'those', 'one'], answer: 0, why: 'เทียบ**ขนาดกับขนาด** size เอกพจน์ → **that** · those ใช้แทนพหูพจน์ it และ one ไม่ใช้แทนนามเจาะจงที่ตามด้วย of แบบนี้' },
          { tag: 'ระดับสอบ', q: 'Salaries in the capital are higher than ____ in small towns.', th: 'เงินเดือนในเมืองหลวงสูงกว่าในเมืองเล็ก', choices: ['that', 'it', 'them', 'those'], answer: 3, why: 'เทียบเงินเดือนกับเงินเดือน salaries พหูพจน์ → **those** · that เป็นเอกพจน์ it และ them ตามด้วย in ... เพื่อขยายแบบนี้ไม่ได้' }
        ]
      },
      { type: 'callout', tone: 'tip', title: 'เช็กเร็ว', body: 'วง**ป้าย**ก่อน · ตัดตัวเลือกที่ซ้อน เช่น more easier, most fastest · สองตัวใช้ขั้นกว่า สามตัวขึ้นไปใช้ขั้นสุด · ถ้ามี **of the two** ใช้ the + ขั้นกว่า', level: 'extra' },
      {
        type: 'table',
        title: 'คำเน้นการเปรียบเทียบ',
        columns: ['คำ', 'ใช้กับ', 'ตัวอย่างและคำแปล'],
        rows: [
          ['much, far, a lot', 'ขั้นกว่า แปลว่ามาก', '**much** cheaper ถูกกว่ามาก'],
          ['a little, slightly', 'ขั้นกว่า แปลว่าเล็กน้อย', '**slightly** longer ยาวกว่าเล็กน้อย'],
          ['even', 'ขั้นกว่า แปลว่ายิ่งกว่า', '**even** better ดียิ่งกว่า'],
          ['by far', 'ขั้นสุด แปลว่าทิ้งห่าง', '**by far** the largest ใหญ่ที่สุดแบบทิ้งห่าง'],
          ['very', 'ขั้นปกติ', '**very** large ใหญ่มาก'],
          ['ตัวเลข + by', 'ต่างกันเท่าไร', 'higher **by** five percent สูงกว่าร้อยละห้า']
        ],
        level: 'extra'
      },
      {
        type: 'table',
        title: 'คำที่ใช้ to แทน than',
        columns: ['คำ', 'ความหมาย', 'ตัวอย่างและคำแปล'],
        rows: [
          ['superior to', 'เหนือกว่า', 'This model is **superior to** the old one. รุ่นนี้เหนือกว่ารุ่นเก่า'],
          ['inferior to', 'ด้อยกว่า', 'It is **inferior to** ours. มันด้อยกว่าของเรา'],
          ['senior / junior to', 'อาวุโสกว่า / อ่อนกว่า', 'She is **senior to** me. เธออาวุโสกว่าฉัน'],
          ['prefer A to B', 'ชอบ A มากกว่า B', 'I **prefer** tea **to** coffee. ฉันชอบชามากกว่ากาแฟ'],
          ['would rather A than B', 'อยาก A มากกว่า B', 'I **would rather** walk **than** drive. ฉันอยากเดินมากกว่าขับรถ']
        ],
        level: 'extra'
      },
      {
        type: 'table',
        title: 'เหมือนและต่าง',
        columns: ['รูป', 'ความหมาย', 'ตัวอย่างและคำแปล'],
        rows: [
          ['the same as', 'เหมือนกับ', 'Your form is **the same as** mine. แบบของคุณเหมือนของฉัน'],
          ['similar to', 'คล้ายกับ', 'It is **similar to** ours. มันคล้ายของเรา'],
          ['different from', 'ต่างจาก', 'It is **different from** ours. มันต่างจากของเรา'],
          ['like / alike', 'เหมือน', 'A is **like** B. A เหมือน B · A and B are **alike**. A กับ B เหมือนกัน'],
          ['as many / much ... as', 'มากเท่ากับ', 'We have **as many** staff **as** they do. เรามีคนมากเท่าพวกเขา']
        ],
        level: 'extra'
      },
      {
        type: 'table',
        title: 'fewer, less และ farther, further',
        columns: ['คำ', 'ใช้กับ', 'ตัวอย่างและคำแปล'],
        rows: [
          ['fewer', 'นับได้', '**fewer** forms แบบฟอร์มน้อยลง'],
          ['less', 'นับไม่ได้', '**less** time เวลาน้อยลง'],
          ['farther', 'ระยะทาง', 'two kilometers **farther** ไกลไปอีกสองกิโลเมตร'],
          ['further', 'ระยะทางหรือเพิ่มเติม', '**further** information ข้อมูลเพิ่มเติม'],
          ['later / latter', 'ทีหลัง / อย่างหลัง', 'see you **later** เจอกันทีหลัง · the **latter** plan แผนอย่างหลัง']
        ],
        level: 'extra'
      }
    ],
    traps: [
      { wrong: 'สองพยางค์ต้องใช้ more เสมอ', right: 'happy, easy, narrow ใช้ **happier, easier, narrower** มีความสุขกว่า ง่ายกว่า แคบกว่า' },
      { wrong: 'The new system is more better than the old one.', right: 'better เป็นขั้นกว่าแล้ว: **better than**. ระบบใหม่ดีกว่าระบบเดิม' },
      { wrong: 'Traffic today is worst than yesterday.', right: 'than คู่กับขั้นกว่า: **worse** than. วันนี้รถติดกว่าเมื่อวาน' },
      { wrong: 'The work is very easier now.', right: 'เน้นขั้นกว่าใช้ **much easier**. ตอนนี้งานง่ายขึ้นมาก' },
      { wrong: 'The weather here is hotter than Nan. เมื่อจะเทียบอากาศกับอากาศ', right: 'เทียบของชนิดเดียวกัน: hotter than **that in Nan**. อากาศที่นี่ร้อนกว่าที่น่าน' },
      { wrong: 'It is one of the largest office in Asia.', right: 'one of the + ขั้นสุด + พหูพจน์: **offices**. เป็นหนึ่งในสำนักงานที่ใหญ่ที่สุดในเอเชีย' }
    ],
    check: [
      { q: 'เห็น than ใช้ขั้นใด', a: '**ขั้นกว่า**' },
      { q: 'ระหว่าง as กับ as ใช้ขั้นใด', a: '**ขั้นปกติ**' },
      { q: 'easy มีขั้นกว่าและขั้นสุดอย่างไร', a: '**easier, easiest**' },
      { q: 'เน้นขั้นกว่าใช้คำใด', a: '**much, far, a lot, even** ไม่ใช้ very' },
      { q: 'one of the + ขั้นสุด ตามด้วยนามแบบใด', a: '**พหูพจน์** เช่น one of the oldest schools หนึ่งในโรงเรียนที่เก่าที่สุด' },
      { q: 'that of กับ those of ต่างกันอย่างไร', a: '**that** แทนเอกพจน์หรือนับไม่ได้ **those** แทนพหูพจน์' }
    ],
    quiz: [
      { q: 'The morning train is ___ than the afternoon one.', choices: ['cheap', 'cheaper', 'cheapest', 'more cheaper'], answer: 1, why: 'แปล: รถไฟรอบเช้าถูกกว่ารอบบ่าย than ใช้ขั้นกว่า cheap เป็นปกติ cheapest เป็นขั้นสุด more cheaper ซ้อนขั้น' },
      { q: 'Of the four branches, the one in Nan is the ___.', choices: ['busy', 'busier', 'most busier', 'busiest'], answer: 3, why: 'แปล: ในสี่สาขา สาขาน่านยุ่งที่สุด สี่สาขาและ the ใช้ขั้นสุด busy ท้าย y เป็น busiest ส่วน busier เป็นขั้นกว่า most busier ซ้อนขั้น' },
      { q: 'Printing at home is not as ___ as using the shared printer.', choices: ['convenient', 'more convenient', 'most convenient', 'conveniently'], answer: 0, why: 'แปล: การพิมพ์ที่บ้านไม่สะดวกเท่าใช้เครื่องพิมพ์ส่วนกลาง as ... as ใช้ขั้นปกติ และหลัง is ใช้ adj อีกสองข้อเป็นขั้นกว่าและขั้นสุด conveniently เป็น adv' },
      { q: 'The population of Town A is larger than ___ of Town B.', choices: ['those', 'it', 'this one', 'that'], answer: 3, why: 'แปล: ประชากรเมือง A มากกว่าประชากรเมือง B แทน the population ซึ่งเป็นเอกพจน์ ใช้ that those เป็นพหูพจน์ it กับ this one ตามด้วย of แบบนี้ไม่ได้' },
      { q: 'The more carefully you check, ___ mistakes you will find later.', choices: ['fewer', 'fewest', 'the fewer', 'the fewest'], answer: 2, why: 'แปล: ยิ่งตรวจละเอียด ภายหลังยิ่งพบข้อผิดพลาดน้อย โครง the + ขั้นกว่า ทั้งสองข้าง fewer ขาด the ส่วน fewest เป็นขั้นสุด' },
      { q: 'The new lift is ___ quieter than the old one.', choices: ['very', 'much', 'more', 'too'], answer: 1, why: 'แปล: ลิฟต์ใหม่เงียบกว่าลิฟต์เก่ามาก quieter เป็นขั้นกว่า เน้นด้วย much very กับ too ใช้กับขั้นปกติ more ซ้อนขั้น' }
    ],
    summary: 'วง**ป้าย**ก่อน · than ขั้นกว่า · the + of all/in **ขั้นสุด** · as ... as ขั้นปกติ · ท้าย y ใช้ -ier · คำยาวใช้ more · เน้นด้วย much · เทียบของชนิดเดียวกันด้วย that of / those of'
  },
  {
    slug: 'kp-english-11',
    chapterNo: 11,
    sectionType: 'chapter',
    title: 'บุพบท',
    kicker: 'บทที่ 11 · คำเล็กหน้านาม',
    heroTitle: 'บุพบท',
    lead: 'ดูคำหลังช่อง ดูคำหน้าช่อง แล้วนึกภาพเวลา ที่ตั้ง หรือการเคลื่อนที่',
    goals: ['ใช้ in on at กับเวลาและสถานที่', 'แยก by until within during for since', 'เลือกบุพบทการเคลื่อนที่และวิธี', 'จำคู่คำบุพบทของงานสำนักงาน'],
    story: [
      '**บุพบท** (preposition) คือคำเล็กที่วาง**หน้านาม** บอกเวลา ที่ตั้ง ทิศทาง วิธี หรือความเกี่ยวข้อง เช่น **in** May ในเดือนพฤษภาคม',
      'ภาษาไทยคำว่า ใน ใช้ได้กับเดือน วัน ห้อง แต่ภาษาอังกฤษแยกคำ จึงแปลคำต่อคำไม่ได้ ต้อง**นึกภาพ**',
      'บางครั้งบุพบทไม่ได้มาจากภาพ แต่มาจาก**คู่ประจำ** เช่น responsible **for** รับผิดชอบ ต้องดูคำหน้าช่องด้วย'
    ],
    quick: [
      'เวลา: **in** เดือน ปี · **on** วัน วันที่ · **at** เวลานาฬิกา',
      'ที่: **in** ในพื้นที่ · **on** บนผิวหรือชั้น · **at** จุด',
      '**by** ไม่เกิน · **until** ต่อเนื่องถึง · **within** ภายในช่วง',
      '**for** ระยะเวลา · **since** จุดเริ่ม · **during** ระหว่างเหตุการณ์',
      'เคลื่อนที่: **to** ไปยัง · **into** เข้าไปใน · **across** ข้าม · **through** ผ่าน',
      'วิธี: **by** bus โดยรถ · **with** a pen ด้วยเครื่องมือ · **by** working ด้วยการทำ',
      'หลังบุพบทเป็น**นาม สรรพนามกรรม หรือ V-ing**',
      'คู่คำ: responsible **for**, comply **with**, depend **on**'
    ],
    formula: { label: 'สามที่ให้ดู', value: 'คำหลังช่อง → คำหน้าช่อง → ภาพ', note: 'คำหลังบอกเวลาหรือที่ คำหน้าบอกคู่ประจำ ภาพใช้ตัดสินตอนสุดท้าย' },
    recall: [
      { label: 'in May', value: 'เดือนเดี่ยว ๆ ใช้ **in**' },
      { label: 'on 5 May', value: 'มีวันที่ใช้ **on**' },
      { label: 'at noon', value: 'จุดเวลาใช้ **at**' },
      { label: 'in time / on time', value: 'ทันเวลา / **ตรงเวลา**' },
      { label: 'ไม่มีบุพบท', value: '**discuss, attend, contact** + นามทันที' }
    ],
    blocks: [
      {
        type: 'table',
        title: 'หน้าตาข้อสอบของบทนี้',
        columns: ['เห็นตัวเลือก', 'โจทย์รอบช่องหน้าตา', 'ถามเรื่องอะไร ทำอย่างไร'],
        rows: [
          ['**in, on, at, by**', 'หลังช่องเป็นวัน เดือน เวลา', 'บุพบทเวลา'],
          ['**in, on, at, between**', 'หลังช่องเป็นสถานที่', 'บุพบทสถานที่ นึกภาพ'],
          ['**across, through, into, along**', 'หน้าช่องเป็น walk, go', 'การเคลื่อนที่'],
          ['**for, with, of, on**', 'หน้าช่องเป็น adj หรือ verb', 'คู่คำ ดูคำหน้าช่อง'],
          ['**for, since, during, within**', 'หลังช่องเป็นช่วงหรือเหตุการณ์', 'จุด ช่วง หรือเหตุการณ์']
        ],
        explain: ['ตัวเลือกเป็น**คำเล็ก 4 คำ** ช่องอยู่หน้านาม ดูคำหลังช่องก่อน แล้วดูคำหน้าช่อง']
      },
      {
        type: 'diagram',
        title: 'วิธีทำข้อบุพบท',
        diagram: {
          kind: 'flow',
          steps: [
            { title: 'ดูคำหลังช่อง', sub: 'เวลา ที่ คน เครื่องมือ หรือ V-ing' },
            { title: 'ดูคำหน้าช่อง', sub: 'เป็นคู่ประจำไหม', tone: 'main' },
            { title: 'นึกภาพ', sub: 'จุด ผิว พื้นที่ หรือการเคลื่อน' },
            { title: 'ตัดตัวที่ผิด', sub: 'ลองแปลทั้งวลี' },
            { title: 'ระวังคำที่ไม่ใช้บุพบท', sub: 'discuss, attend, contact', tone: 'warm' }
          ]
        }
      },
      {
        type: 'table',
        title: 'บุพบทเวลา',
        columns: ['คำ', 'ใช้กับ', 'ตัวอย่างและคำแปล'],
        rows: [
          ['**in**', 'เดือน ปี ช่วงของวัน อีก (นานเท่าใด)', 'in May เดือนพฤษภาคม, in the morning ตอนเช้า, in two days อีกสองวัน'],
          ['**on**', 'วัน วันที่ วันบวกช่วง', 'on Monday วันจันทร์, on 1 October วันที่ 1 ตุลาคม, on Friday morning เช้าวันศุกร์'],
          ['**at**', 'เวลานาฬิกา noon night', 'at 9:30 เวลา 9.30 น., at night ตอนกลางคืน'],
          ['**by**', 'ไม่เกิน เส้นตาย', 'by Friday ภายในวันศุกร์'],
          ['**until**', 'ต่อเนื่องจนถึง', 'wait until Friday รอจนถึงวันศุกร์'],
          ['**within**', 'ภายในช่วงยาวเท่าใด', 'within seven days ภายในเจ็ดวัน'],
          ['**for**', 'ระยะเวลา', 'for two days เป็นเวลาสองวัน'],
          ['**since**', 'จุดเริ่ม', 'since 2020 ตั้งแต่ปี 2020'],
          ['**during**', 'ระหว่าง + นาม', 'during the meeting ระหว่างประชุม'],
          ['**before / after**', 'ก่อน / หลัง', 'before noon ก่อนเที่ยง'],
          ['**from ... to**', 'ตั้งแต่ ... ถึง', 'from May to July พฤษภาคมถึงกรกฎาคม']
        ],
        explain: ['คิดเป็นกรวย **in** ช่วงกว้าง **on** วัน **at** จุดแคบ แต่ at night เป็นวลีที่ต้องจำ']
      },
      {
        type: 'table',
        title: 'บุพบทสถานที่และการเคลื่อนที่',
        columns: ['คำ', 'ภาพ', 'ตัวอย่างและคำแปล'],
        rows: [
          ['**in / on / at**', 'ในพื้นที่ / บนผิว / ที่จุด', 'in the office ในสำนักงาน, on the second floor บนชั้นสอง, at the entrance ที่ทางเข้า'],
          ['**above / below**', 'เหนือ / ใต้ ไม่ต้องติดกัน', 'above the door เหนือประตู'],
          ['**over / under**', 'ข้ามเหนือหรือคลุม / ข้างใต้', 'under the desk ใต้โต๊ะ'],
          ['**next to / beside**', 'ติดกับ', 'next to the lift ข้างลิฟต์'],
          ['**opposite / in front of**', 'ตรงข้าม / ข้างหน้า', 'opposite the bank ตรงข้ามธนาคาร'],
          ['**between / among**', 'ระหว่างแต่ละสิ่ง / ท่ามกลางกลุ่ม', 'between A and B ระหว่าง A กับ B, among the staff ในหมู่เจ้าหน้าที่'],
          ['**to / from**', 'ไปยัง / จาก', 'walk to the station เดินไปสถานี'],
          ['**into / out of**', 'เข้าไปใน / ออกจาก', 'walk into the hall เดินเข้าหอประชุม'],
          ['**across / through**', 'ข้ามผิว / ทะลุผ่านข้างใน', 'across the road ข้ามถนน, through the tunnel ผ่านอุโมงค์'],
          ['**along / past**', 'ไปตามแนว / เลยผ่าน', 'along the river ไปตามแม่น้ำ, past the bank เลยธนาคาร'],
          ['**toward**', 'มุ่งไปทาง ยังไม่ถึง', 'walk toward the gate เดินไปทางประตู'],
          ['**near / onto**', 'ใกล้ / ขึ้นไปบน', 'near the station ใกล้สถานี, step onto the platform ก้าวขึ้นบนชานชาลา'],
          ['**up / down / around**', 'ขึ้น / ลง / รอบ', 'down the stairs ลงบันได']
        ]
      },
      {
        type: 'steps',
        title: 'ทำให้ดูทีละขั้น: ข้อบุพบท',
        items: [
          { title: 'โจทย์', desc: 'We reduced waiting time ___ opening two more counters. (with / by / for / at)' },
          { title: '1 ดูตัวเลือก', desc: 'เป็นบุพบททั้งหมด โจทย์จึงถาม**ความสัมพันธ์**ของสองฝั่งช่อง' },
          { title: '2 ดูคำหลังช่อง', desc: 'หลังช่องคือ **opening** V-ing ไม่ใช่เวลา สถานที่ หรือของที่ถือในมือ' },
          { title: '3 ดูคำหน้าช่อง', desc: 'หน้าช่องคือ reduced waiting time ลดเวลารอ เป็น**ผล**' },
          { title: '4 ตั้งคำถาม', desc: 'ลดเวลารอ**ด้วยวิธีใด** คำตอบคือเปิดช่องเพิ่ม ช่องนี้บอก**วิธี**' },
          { title: '5 เลือกและตัด', desc: 'บอกวิธีด้วย V-ing → **by** · with, for, at ไม่บอกวิธีที่ทำให้เกิดผลแบบนี้' },
          { title: '6 แปล', desc: 'เราลดเวลารอด้วยการเปิดช่องบริการเพิ่มสองช่อง' },
          { title: 'เช็กเร็ว', desc: 'by + พาหนะเปล่า / V-ing บอกวิธี / ผู้ทำ / เวลา · with + เครื่องมือ หรือพร้อมกับ' }
        ]
      },
      {
        type: 'drill',
        title: 'ฝึกบุพบทเวลา',
        items: [
          { tag: 'ง่าย', q: 'The office opens ____ 8:30 a.m.', th: 'สำนักงานเปิด 8.30 น.', choices: ['in', 'at', 'on', 'of'], answer: 1, why: 'เวลานาฬิกา → **at** · in ใช้เดือนปี on ใช้วัน of ไม่ใช้กับเวลานี้' },
          { tag: 'กลาง', q: 'Return the key ____ noon at the latest.', th: 'คืนกุญแจอย่างช้าตอนเที่ยง', choices: ['by', 'until', 'during', 'since'], answer: 0, why: 'at the latest คืออย่างช้าที่สุด เป็นเส้นตาย → **by** · until คือทำต่อเนื่องถึง during + เหตุการณ์ since เป็นจุดเริ่ม' },
          { tag: 'ระดับสอบ', q: 'Appeals must be submitted ____ 15 days of the announcement.', th: 'ต้องยื่นอุทธรณ์ภายใน 15 วันนับจากประกาศ (ข้อมูลสมมติ)', choices: ['by', 'within', 'since', 'until'], answer: 1, why: 'หลังช่องเป็น**ช่วงยาว** 15 days ... of → **within** · by ต้องตามด้วยจุด since เป็นจุดเริ่ม until เป็นการทำต่อเนื่อง' }
        ]
      },
      {
        type: 'drill',
        title: 'ฝึกสถานที่และการเคลื่อนที่',
        intro: 'สามข้อแรกเป็นสถานที่ สามข้อหลังเป็นการเคลื่อนที่',
        items: [
          { tag: 'ง่าย', q: 'The finance section is ____ the third floor.', th: 'ฝ่ายการเงินอยู่ชั้นสาม', choices: ['in', 'at', 'into', 'on'], answer: 3, why: 'ชั้นเป็นผิว → **on** · in ใช้ในพื้นที่ at ใช้จุด into ใช้กับการเคลื่อนเข้า' },
          { tag: 'กลาง', q: 'Please wait ____ the main entrance.', th: 'โปรดรอที่ทางเข้าหลัก', choices: ['into', 'across', 'at', 'through'], answer: 2, why: 'ยืนรอที่จุดหนึ่ง → **at** · อีกสามคำเป็นการเคลื่อนที่' },
          { tag: 'ระดับสอบ', q: 'The post office is ____ the bank and the school.', th: 'ที่ทำการไปรษณีย์อยู่ระหว่างธนาคารกับโรงเรียน', choices: ['between', 'among', 'across', 'along'], answer: 0, why: 'มี **and** เชื่อมสองสิ่งแยกกัน → **between** · among ใช้กับกลุ่มรวม across และ along ต้องตามด้วยสิ่งที่ข้ามหรือแนวยาว' },
          { tag: 'ง่าย', q: 'She walked ____ the room and sat down.', th: 'เธอเดินเข้าห้องแล้วนั่งลง', choices: ['at', 'among', 'between', 'into'], answer: 3, why: 'จากนอกเข้าใน → **into** · at เป็นจุด among และ between ต้องมีหลายสิ่ง' },
          { tag: 'กลาง', q: 'Use the footbridge to go ____ the road.', th: 'ใช้สะพานลอยเพื่อข้ามถนน', choices: ['through', 'into', 'across', 'between'], answer: 2, why: 'จากฝั่งหนึ่งไปอีกฝั่งบนผิว → **across** · through คือทะลุข้างใน into คือเข้าไปใน' },
          { tag: 'ระดับสอบ', q: 'Walk ____ the bank, and you will see our office on the left.', th: 'เดินเลยธนาคารไป แล้วคุณจะเห็นสำนักงานเราทางซ้าย', choices: ['between', 'past', 'among', 'during'], answer: 1, why: 'เดินเลยธนาคารแล้วจึงเห็น → **past** · between, among ต้องมีหลายสิ่ง during ใช้กับเวลา' }
        ]
      },
      {
        type: 'drill',
        title: 'ฝึกวิธี เครื่องมือ และคู่คำ',
        items: [
          { tag: 'ง่าย', q: 'Many visitors travel to the island ____ ferry.', th: 'นักท่องเที่ยวจำนวนมากไปเกาะด้วยเรือข้ามฟาก', choices: ['on', 'by', 'with', 'in'], answer: 1, why: 'พาหนะไม่มี a/the → **by** · on ใช้เมื่อพูดว่า on a ferry หรือ on the ferry with ใช้กับเครื่องมือ in ใช้กับ in a car ซึ่งต้องมี a/the' },
          { tag: 'กลาง', q: 'Please sign the form ____ a black pen.', th: 'โปรดลงชื่อในแบบฟอร์มด้วยปากกาสีดำ', choices: ['by', 'from', 'with', 'of'], answer: 2, why: 'เครื่องมือในมือ → **with** · by a pen ไม่ใช้กับเครื่องมือแบบนี้ · from และ of ไม่บอกเครื่องมือ' },
          { tag: 'ง่าย', q: 'Mr. Kan is capable ____ leading the team.', th: 'คุณกานต์สามารถนำทีมได้', choices: ['of', 'with', 'at', 'from'], answer: 0, why: 'คู่ capable of → **of** · with, at, from ไม่ใช่คู่ของ capable' },
          { tag: 'กลาง', q: 'All units must comply ____ the new rule.', th: 'ทุกหน่วยต้องปฏิบัติตามกฎใหม่', choices: ['to', 'for', 'on', 'with'], answer: 3, why: 'คู่ comply with → **with** · to, for, on ไม่ใช่คู่ของ comply' },
          { tag: 'ระดับสอบ', q: 'There has been a sharp increase ____ online applications this year.', th: 'ปีนี้ใบสมัครออนไลน์เพิ่มขึ้นมาก', choices: ['of', 'in', 'at', 'for'], answer: 1, why: 'หลังช่องเป็น**เรื่องที่เพิ่ม** → increase **in** · increase of ตามด้วยตัวเลข เช่น an increase of 5% · at และ for ไม่ใช้บอกเรื่องที่เพิ่มแบบนี้' }
        ],
        explain: ['เช็กเร็ว: จำเป็น**วลีสองคำ**พร้อมคำแปล เช่น comply with = ปฏิบัติตาม']
      },
      {
        type: 'table',
        title: 'คู่คำ adj + บุพบท',
        columns: ['คู่คำ', 'ความหมาย', 'ตัวอย่างและคำแปล'],
        rows: [
          ['responsible for', 'รับผิดชอบ', 'She is responsible **for** the budget. เธอรับผิดชอบงบ'],
          ['interested in', 'สนใจ', 'He is interested **in** law. เขาสนใจกฎหมาย'],
          ['familiar with', 'คุ้นเคย', 'I am familiar **with** the form. ฉันคุ้นกับแบบฟอร์มนี้'],
          ['available for / to', 'ว่างสำหรับ / มีให้ใคร', 'It is available **to** all staff. เปิดให้เจ้าหน้าที่ทุกคน'],
          ['eligible for', 'มีสิทธิได้รับ', 'You are eligible **for** leave. คุณมีสิทธิลา'],
          ['aware of', 'รับรู้', 'We are aware **of** the problem. เรารับรู้ปัญหา'],
          ['capable of', 'สามารถ', 'She is capable **of** leading. เธอสามารถนำทีม'],
          ['different from', 'ต่างจาก', 'It is different **from** ours. มันต่างจากของเรา'],
          ['similar to', 'คล้ายกับ', 'It is similar **to** ours. มันคล้ายของเรา'],
          ['satisfied with', 'พอใจ', 'They are satisfied **with** it. พวกเขาพอใจ'],
          ['good / bad at', 'เก่ง / ไม่เก่ง', 'He is good **at** math. เขาเก่งเลข'],
          ['full of', 'เต็มไปด้วย', 'The hall is full **of** people. หอประชุมเต็มไปด้วยคน']
        ],
        level: 'extra'
      },
      {
        type: 'table',
        title: 'คู่คำ verb + บุพบท',
        columns: ['คู่คำ', 'ความหมาย', 'ตัวอย่างและคำแปล'],
        rows: [
          ['depend / rely on', 'ขึ้นอยู่กับ พึ่งพา', 'It depends **on** you. ขึ้นอยู่กับคุณ'],
          ['comply with', 'ปฏิบัติตาม', 'We comply **with** the rule. เราทำตามกฎ'],
          ['consist of', 'ประกอบด้วย', 'The team consists **of** six people. ทีมมีหกคน'],
          ['apply for / to', 'สมัครสิ่งใด / ยื่นต่อใคร', 'apply **for** a job สมัครงาน'],
          ['participate in', 'เข้าร่วม', 'participate **in** the course เข้าร่วมหลักสูตร'],
          ['result in / from', 'ส่งผลให้ / เกิดจาก', 'It resulted **in** delay. มันทำให้ล่าช้า'],
          ['focus / concentrate on', 'มุ่งเน้น', 'We focus **on** service. เรามุ่งเน้นบริการ'],
          ['deal with', 'จัดการ', 'She deals **with** complaints. เธอดูแลเรื่องร้องเรียน'],
          ['refer to', 'อ้างถึง', 'Please refer **to** page two. โปรดดูหน้าสอง'],
          ['ask for', 'ขอ', 'ask **for** help ขอความช่วยเหลือ'],
          ['increase / rise by', 'เพิ่มขึ้นเท่าไร', 'Sales increased **by** 2%. ยอดขายเพิ่มขึ้น 2% · an increase **in** sales ยอดขายที่เพิ่มขึ้น'],
          ['provide คน with ของ', 'จัดของให้คน', 'We provide staff **with** uniforms. เราจัดเครื่องแบบให้เจ้าหน้าที่'],
          ['prevent คน from V-ing', 'ป้องกันไม่ให้', 'Rain prevented us **from** going. ฝนทำให้เราไปไม่ได้']
        ],
        level: 'extra'
      },
      {
        type: 'table',
        title: 'วลีบุพบทในงานเขียน',
        columns: ['วลี', 'ความหมาย', 'ตัวอย่างและคำแปล'],
        rows: [
          ['according to', 'ตามที่', '**According to** the report, sales fell. ตามรายงาน ยอดขายลดลง'],
          ['in charge of', 'ดูแล', 'He is **in charge of** the project. เขาดูแลโครงการ'],
          ['on behalf of', 'ในนามของ', 'I write **on behalf of** the team. ฉันเขียนในนามของทีม'],
          ['in accordance with', 'ให้เป็นไปตาม', '**in accordance with** the law ตามกฎหมาย'],
          ['instead of', 'แทนที่', 'Use email **instead of** paper. ใช้อีเมลแทนกระดาษ'],
          ['regardless of', 'ไม่คำนึงถึง', '**regardless of** age ไม่คำนึงถึงอายุ'],
          ['in case of', 'ในกรณี', '**In case of** fire, use the stairs. ในกรณีไฟไหม้ ใช้บันได'],
          ['with regard to', 'เกี่ยวกับ', '**with regard to** your letter เกี่ยวกับจดหมายของคุณ'],
          ['except / besides', 'ยกเว้น / นอกจาก (รวมด้วย)', 'all **except** one ทั้งหมดยกเว้นหนึ่ง']
        ],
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
        title: 'วันหยุดและวลีเวลา',
        columns: ['วลี', 'ความหมาย', 'ข้อสังเกต'],
        rows: [
          ['at Christmas', 'ช่วงคริสต์มาส', 'ทั้งเทศกาลใช้ **at**'],
          ['on Christmas Day', 'ในวันคริสต์มาส', 'มี Day เป็นวันใช้ **on**'],
          ['at / on the weekend', 'ช่วงสุดสัปดาห์', 'อังกฤษใช้ at อเมริกันใช้ on **ถูกทั้งคู่**'],
          ['next Monday, last week, every day', 'จันทร์หน้า สัปดาห์ก่อน ทุกวัน', '**ไม่ใส่** in on at'],
          ['on time / in time', 'ตรงเวลา / ทันเวลา', 'arrive **on time** ถึงตรงเวลา'],
          ['at the moment / in the future', 'ตอนนี้ / ในอนาคต', 'จำเป็นวลี'],
          ['in the 1990s', 'ช่วงทศวรรษ 1990', 'ช่วงกว้างใช้ in']
        ],
        level: 'extra'
      },
      { type: 'callout', tone: 'tip', title: 'เช็กเร็ว', body: 'เห็นเดือน **พร้อมวันที่** ใช้ on · เห็นตัวเลขหน่วยวันหรือเดือน ถามว่าเป็น**จุด** (by 5 May) หรือ**ช่วง** (within 5 days) · แทนด้วยคำว่า ไม่เกิน ได้ ใช้ by · แทนด้วย จนถึง แบบทำต่อเนื่อง ใช้ until', level: 'extra' },
      {
        type: 'table',
        title: 'of, about, with, by ที่ต้องแยก',
        columns: ['คำ', 'ใช้บอก', 'ตัวอย่างและคำแปล'],
        rows: [
          ['of', 'ของ หรือส่วนของ', 'the end **of** the month สิ้นเดือน'],
          ['about', 'เกี่ยวกับ หรือประมาณ', 'a talk **about** safety การบรรยายเรื่องความปลอดภัย'],
          ['with', 'เครื่องมือ พร้อมกับ มี', 'a room **with** a view ห้องที่มีวิว'],
          ['without', 'ไม่มี โดยไม่', '**without** a card โดยไม่มีบัตร'],
          ['by + คน', 'ผู้ทำ', 'written **by** the staff เขียนโดยเจ้าหน้าที่'],
          ['by + พาหนะเปล่า', 'วิธีเดินทาง', '**by** train โดยรถไฟ · แต่ **on foot** เดินเท้า'],
          ['by + เวลา', 'ไม่เกิน', '**by** noon ภายในเที่ยง'],
          ['by + สถานที่', 'ข้าง ๆ', 'a desk **by** the window โต๊ะข้างหน้าต่าง']
        ],
        level: 'extra'
      },
      {
        type: 'drill',
        title: 'ฝึกเวลาแบบผสม',
        items: [
          { tag: 'ง่าย', q: 'The guard works ____ night.', th: 'เจ้าหน้าที่รักษาความปลอดภัยทำงานตอนกลางคืน', choices: ['at', 'in', 'of', 'into'], answer: 0, why: 'at night เป็นวลีประจำ → **at** · in ใช้กับ in the morning หรือ in the night ต้องมี the · of และ into ไม่บอกเวลาแบบนี้' },
          { tag: 'กลาง', q: 'The training starts ____ Monday morning.', th: 'การอบรมเริ่มเช้าวันจันทร์', choices: ['in', 'at', 'on', 'of'], answer: 2, why: 'มีชื่อวันนำ morning → **on** แม้ in the morning ใช้ in · at และ of ไม่ใช้กับเช้าของวันที่มีชื่อ' },
          { tag: 'ระดับสอบ', q: 'The office opened ____ Friday, 3 May, at 9 a.m.', th: 'สำนักงานเปิดวันศุกร์ที่ 3 พฤษภาคม เวลา 9 โมงเช้า (ข้อมูลสมมติ)', choices: ['in', 'at', 'of', 'on'], answer: 3, why: 'มีทั้งวันและวันที่ ใช้ **on** ครั้งเดียว · in ใช้กับเดือนหรือปี at ใช้กับเวลานาฬิกา of ไม่ใช้นำวัน' }
        ],
        level: 'extra'
      }
    ],
    traps: [
      { wrong: 'Please send it until Friday. เมื่อหมายถึงไม่เกินวันศุกร์', right: 'เส้นตายใช้ **by** Friday. โปรดส่งภายในวันศุกร์' },
      { wrong: 'We will discuss about the budget.', right: 'ไม่มี about: **discuss the budget**. เราจะหารือเรื่องงบ' },
      { wrong: 'The course starts in 5 May.', right: 'มีวันที่ใช้ **on** 5 May. หลักสูตรเริ่ม 5 พฤษภาคม' },
      { wrong: 'เห็น by แล้วแปลว่าโดย (ผู้ทำ) ทุกครั้ง', right: '**by bus** โดยรถ · **by Friday** ภายในศุกร์ · **by working** ด้วยการทำงาน' },
      { wrong: 'จำบุพบทของ Christmas หรือ weekend คำเดียวตายตัว', right: 'at Christmas แต่ **on** Christmas Day · at/on the weekend ใช้ได้ตามสำเนียง' },
      { wrong: 'We waited during two hours.', right: 'ระยะเวลาใช้ **for** two hours. เรารอสองชั่วโมง' }
    ],
    check: [
      { q: 'วันที่ใช้ in on หรือ at', a: '**on**' },
      { q: 'by กับ until ต่างกันอย่างไร', a: 'by = **ไม่เกิน** · until = **ต่อเนื่องจนถึง**' },
      { q: 'within ตามด้วยอะไร', a: '**ช่วงเวลา** เช่น within three days ภายในสามวัน' },
      { q: 'across กับ through ต่างกันอย่างไร', a: 'across **ข้ามผิว** · through **ทะลุข้างใน**' },
      { q: 'หลังบุพบทใช้กริยารูปใด', a: '**V-ing**' },
      { q: 'during กับ for ต่างกันอย่างไร', a: 'during + **เหตุการณ์** · for + **ความยาวเวลา**' }
    ],
    quiz: [
      { q: 'The annual seminar will take place ___ 14 August.', choices: ['in', 'at', 'for', 'on'], answer: 3, why: 'แปล: สัมมนาประจำปีจะจัดวันที่ 14 สิงหาคม มีวันที่ใช้ on in ใช้เดือนหรือปี at ใช้เวลานาฬิกา for ใช้ระยะเวลา' },
      { q: 'The pool will stay closed ___ the end of May because of repairs.', choices: ['until', 'by', 'within', 'since'], answer: 0, why: 'แปล: สระว่ายน้ำจะปิดจนถึงสิ้นเดือนพฤษภาคมเพราะซ่อม ปิดต่อเนื่องใช้ until by คือไม่เกิน within ตามด้วยช่วง since เป็นจุดเริ่มในอดีต' },
      { q: 'We walked ___ the bridge to reach the market on the other side.', choices: ['into', 'among', 'across', 'during'], answer: 2, why: 'แปล: เราเดินข้ามสะพานไปตลาดที่อีกฝั่ง into คือเข้าข้างใน among คือท่ามกลาง during ใช้กับเวลา' },
      { q: 'You can open the box ___ a small key.', choices: ['by', 'with', 'from', 'of'], answer: 1, why: 'แปล: คุณเปิดกล่องได้ด้วยกุญแจเล็ก เครื่องมือใช้ with by ใช้กับพาหนะเปล่า วิธี V-ing หรือผู้ทำ from และ of ไม่บอกเครื่องมือ' },
      { q: 'This year\'s application form is different ___ last year\'s.', choices: ['with', 'for', 'from', 'of'], answer: 2, why: 'แปล: แบบใบสมัครปีนี้ต่างจากปีที่แล้ว คู่คำคือ different from คำอื่นไม่ใช่คู่' },
      { q: 'The committee consists ___ seven members.', choices: ['of', 'in', 'for', 'by'], answer: 0, why: 'แปล: คณะกรรมการประกอบด้วยสมาชิกเจ็ดคน คู่คำคือ consist of ส่วน consist in มีความหมายว่าอยู่ที่ ไม่ใช้บอกจำนวนสมาชิก อีกสองคำไม่ใช่คู่' }
    ],
    summary: 'ดู**คำหลัง** แล้วดู**คำหน้า** · in เดือน on วัน at เวลา · by ไม่เกิน until ต่อเนื่อง within ช่วง · across ข้าม through ทะลุ · by วิธี with เครื่องมือ · คู่คำจำเป็นวลี'
  },
  {
    slug: 'kp-english-12',
    chapterNo: 12,
    sectionType: 'chapter',
    title: 'คำเชื่อม คู่คำเชื่อม If',
    kicker: 'บทที่ 12 · เชื่อมความคิด',
    heroTitle: 'คำเชื่อม คู่คำเชื่อม If',
    lead: 'แปลสองฝั่งให้รู้ความสัมพันธ์ แล้วดูโครงหลังช่องก่อนเลือก',
    goals: ['เลือกคำเชื่อมจากความหมายและโครง', 'ใช้คู่คำเชื่อมและโครงขนาน', 'แยก If 4 แบบและเติมครึ่งที่ขาด', 'หาจุดผิดในประโยคตามรายการตรวจ'],
    story: [
      '**คำเชื่อม** (conjunction) เหมือนป้ายระหว่างสองถนน บอกว่าถนนข้างหน้าจะ**หักเลี้ยว** (แต่) **ตรงไป** (และ) หรือเป็น**ผล** (ดังนั้น)',
      'คำที่แปลเหมือนกันอาจใช้ไม่เหมือนกัน เช่น although กับ despite แปลว่าแม้ทั้งคู่ แต่ตัวแรกตามด้วย**ประโยค** ตัวหลังตามด้วย**นาม**',
      'บางคำมาเป็นคู่ เช่น both ... and เห็นตัวแรกก็รู้ตัวที่สอง ส่วน **if** ก็เหมือนรองเท้าหนึ่งคู่ เห็นกริยาข้างหนึ่งก็รู้อีกข้าง'
    ],
    quick: [
      'ขัดแย้ง: **although + ประโยค** · **despite + นาม** · **However,**',
      'เหตุ: **because + ประโยค** · **because of / due to + นาม**',
      'ผล: **so + ประโยค** · **Therefore,** ขึ้นประโยคใหม่',
      'คู่: both ... **and** · either ... **or** · neither ... **nor**',
      'คู่: not only ... **but also** · so / such ... **that**',
      'If 1: **V1, will + V1** · If 0: **V1, V1**',
      'If 2: **V2 / were, would + V1** · If 3: **had V3, would have V3**',
      '**unless = if ... not** · **otherwise** = มิฉะนั้น'
    ],
    formula: { label: 'สองด่าน', value: 'ความหมายสองฝั่ง → โครงหลังช่อง', note: 'โครงหลังช่องมี 3 แบบ คือ ประโยค คำนาม และจุลภาค' },
    recall: [
      { label: 'ประโยค', value: 'มี**ประธานและกริยาที่ผันแล้ว**' },
      { label: 'although', value: 'แม้ว่า + **ประโยค**' },
      { label: 'despite', value: 'แม้ว่า + **นาม / V-ing**' },
      { label: 'โครงขนาน', value: 'สองข้างคำเชื่อมใช้**รูปเดียวกัน**' },
      { label: 'were', value: 'If แบบ 2 ใช้ **were** ได้กับทุกประธาน' }
    ],
    blocks: [
      {
        type: 'table',
        title: 'หน้าตาข้อสอบของบทนี้',
        columns: ['เห็นตัวเลือก', 'โจทย์รอบช่องหน้าตา', 'ถามเรื่องอะไร ทำอย่างไร'],
        rows: [
          ['**because, although, so, despite**', 'ช่องเชื่อมสองใจความ', 'ความสัมพันธ์ แล้วดูโครงหลังช่อง'],
          ['**Therefore, However, Moreover**', 'หลังจุดหรือ ; และมีจุลภาคตาม', 'คำเชื่อมขึ้นใจความใหม่'],
          ['**and, or, nor, but also**', 'ข้างหน้ามี both, either, neither, not only', 'คู่คำเชื่อม'],
          ['**is, are, has, have**', 'ประธานเป็นคู่คำเชื่อม', 'both = พหูพจน์ · คู่อื่นตาม B'],
          ['**go, goes, will go, went**', 'มี If หรือ unless', 'คู่กริยาของ if'],
          ['ส่วน A B C D ในประโยค', 'ขีดหรือใส่ตัวอักษรไว้ 4 ส่วน', 'หาจุดผิด ดูส่วนอ่านเพิ่ม']
        ],
        explain: ['ตัวเลือกเป็น**คำเชื่อม 4 คำ** หรือ**กริยา 4 รูปในประโยค if** ดูตัวเลือกแล้วแยกให้ออกก่อนว่าเป็นแบบไหน']
      },
      {
        type: 'diagram',
        title: 'วิธีทำข้อคำเชื่อม',
        diagram: {
          kind: 'flow',
          steps: [
            { title: 'แปลสองฝั่ง', sub: 'ไม่ต้องละเอียด' },
            { title: 'บอกความสัมพันธ์', sub: 'ขัด เหตุ ผล เพิ่ม เงื่อนไข เวลา', tone: 'main' },
            { title: 'ดูหลังช่อง', sub: 'ประโยค / นาม / จุลภาค' },
            { title: 'มองหาคู่', sub: 'both, either, neither, not only' },
            { title: 'อ่านทวน', sub: 'คำเชื่อมซ้ำไหม เช่น although ... but', tone: 'warm' }
          ]
        }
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
        type: 'steps',
        title: 'ทำให้ดูทีละขั้น: ข้อคำเชื่อม',
        items: [
          { title: 'โจทย์', desc: '___ the heavy rain, all the guests arrived on time. (Although / Despite / Because of / However)' },
          { title: '1 ดูหลังช่อง', desc: 'หลังช่องคือ **the heavy rain** เป็นนาม ไม่มีกริยา' },
          { title: '2 ตัดด้วยโครง', desc: 'Although ต้องตามด้วยประโยค ส่วน However ต้องมีจุลภาคและประโยค ตัดทั้งสองตัว เหลือ Despite กับ Because of' },
          { title: '3 แปลสองฝั่ง', desc: 'ฝั่งหนึ่ง ฝนตกหนัก · อีกฝั่ง แขกทุกคนมาตรงเวลา' },
          { title: '4 ถามความสัมพันธ์', desc: 'ฝนหนักแต่มาตรงเวลา **ขัดแย้ง** ไม่ใช่เหตุกับผล ตัด Because of' },
          { title: '5 ตอบและแปล', desc: '**Despite** · แปล: แม้ฝนตกหนัก แขกทุกคนก็มาตรงเวลา' }
        ]
      },
      {
        type: 'table',
        title: 'คู่คำเชื่อม',
        columns: ['คู่', 'ความหมาย / กริยา', 'ตัวอย่างและคำแปล'],
        rows: [
          ['**both A and B**', 'ทั้งสอง / พหูพจน์', 'Both the form and the fee **are** required. ต้องใช้ทั้งแบบฟอร์มและค่าธรรมเนียม'],
          ['**either A or B**', 'อย่างใดอย่างหนึ่ง / ตาม B', 'Either the clerks or the manager **has** it. เสมียนหรือผู้จัดการมีมัน'],
          ['**neither A nor B**', 'ไม่ทั้งสอง / ตาม B', 'Neither he nor his friends **were** late. ทั้งเขาและเพื่อนไม่มาสาย'],
          ['**not only A but also B**', 'ไม่เพียง ... แต่ยัง / ตาม B', 'Not only the rooms but also the hall **is** new. ไม่เพียงห้องแต่หอประชุมก็ใหม่'],
          ['**whether A or B**', 'ไม่ว่า / หรือไม่', 'I do not know **whether** to stay **or** leave. ฉันไม่รู้จะอยู่หรือไป'],
          ['**so + adj/adv + that**', 'มากจน', 'It was **so hot that** we moved. ร้อนจนเราย้าย'],
          ['**such + (a) adj + นาม + that**', 'มากจน', 'It was **such a hot day that** we moved. วันนั้นร้อนจนเราย้าย'],
          ['**no sooner ... than**', 'ทันทีที่', 'No sooner had we sat down **than** it rained. พอเรานั่งลง ฝนก็ตกทันที'],
          ['**not A but B**', 'ไม่ใช่ A แต่เป็น B', 'It is **not** Monday **but** Tuesday. ไม่ใช่วันจันทร์แต่เป็นวันอังคาร']
        ],
        note: 'many, much, few, little (น้อย) หน้านามใช้ **so**: so many people that คนมากจน...',
        explain: ['A กับ B ต้องเป็น**รูปเดียวกัน** เรียกว่า **โครงขนาน** (parallel) เช่น not only **fast** but also **safe** เร็วและปลอดภัยด้วย']
      },
      {
        type: 'drill',
        title: 'ฝึกคำเชื่อมและคู่คำเชื่อม',
        items: [
          { tag: 'ง่าย', q: 'The printer is very old, ____ it still works well.', th: 'เครื่องพิมพ์เก่ามาก แต่ยังใช้งานได้ดี', choices: ['so', 'but', 'because', 'or'], answer: 1, why: 'เก่าแต่ยังใช้ดี **ขัดแย้ง** → **but** · so เป็นผล because เป็นเหตุ or เป็นทางเลือก' },
          { tag: 'กลาง', q: 'The road was closed. ____, we took the train.', th: 'ถนนปิด เราจึงขึ้นรถไฟ', choices: ['Because', 'Although', 'Despite', 'Therefore'], answer: 3, why: 'ช่องตามด้วยจุลภาคและประโยคใหม่ เป็น**ผล** → **Therefore** · Because และ Although ต้องเชื่อมสองประโยค Despite ตามด้วยนาม' },
          { tag: 'ง่าย', q: 'You can pay either by card ____ in cash.', th: 'คุณจ่ายด้วยบัตรหรือเงินสดก็ได้', choices: ['or', 'and', 'nor', 'but'], answer: 0, why: 'เห็น **either** → **or** · and คู่กับ both, nor คู่กับ neither, but คู่กับ not only' },
          { tag: 'กลาง', q: 'The line was ____ long that some people left.', th: 'แถวยาวจนบางคนออกไป', choices: ['such', 'very', 'so', 'too'], answer: 2, why: 'ช่องตามด้วย adj **long** และมี that → **so** · such ต้องมีนาม very และ too ไม่คู่กับ that แบบนี้' },
          { tag: 'ระดับสอบ', q: 'The new service is not only cheaper but also ____ than the old one.', th: 'บริการใหม่ไม่เพียงถูกกว่า แต่ยังเร็วกว่าเดิม', choices: ['fast', 'fastest', 'faster', 'more fast'], answer: 2, why: 'คู่ not only A but also B ต้องขนาน A เป็น**ขั้นกว่า** cheaper และมี than → **faster** · fast เป็นปกติ fastest เป็นขั้นสุด more fast ผิดรูป' }
        ],
        explain: ['เช็กเร็ว: วงตัวแรกของคู่ แล้วกวาดหาตัวที่สอง · ถ้าช่องเป็น**กริยาหลังคู่** ให้ดูประธาน B ยกเว้น both']
      },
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
        explain: ['แบบ 1 ใช้ can, may, must หรือคำสั่งในส่วนผลได้ เช่น If you need help, **call** me. ถ้าต้องการความช่วยเหลือ โทรหาฉัน · แบบ 2 และ 3 ใช้ could, might แทน would ได้ · ครึ่ง if มี will ได้เมื่อเป็นคำขอสุภาพ เช่น If you **will** wait here, I will call her. หากคุณกรุณารอที่นี่ ฉันจะเรียกเธอ']
      },
      {
        type: 'drill',
        title: 'ฝึก If และ unless',
        intro: 'ขั้นตอน: ขีดเส้นใต้กริยาครึ่งที่ครบ → บอกแบบ → เติมคู่ → ตรวจประธานและ passive',
        items: [
          { tag: 'ง่าย', q: 'If she ____ the form today, she will get the card tomorrow.', th: 'ถ้าเธอยื่นแบบฟอร์มวันนี้ เธอจะได้บัตรพรุ่งนี้', choices: ['submits', 'will submit', 'submitted', 'had submitted'], answer: 0, why: 'ครึ่งผลมี **will get** → ครึ่ง if ใช้ V1 และ she เติม s → **submits** · will submit ไม่ใช้ในครึ่ง if แบบนี้ submitted คู่ would, had submitted คู่ would have' },
          { tag: 'กลาง', q: 'If I ____ the director, I would hire more staff.', th: 'ถ้าฉันเป็นผู้อำนวยการ ฉันจะรับคนเพิ่ม', choices: ['am', 'will be', 'being', 'were'], answer: 3, why: 'ครึ่งผลมี **would + V1** และไม่จริงตอนนี้ → **were** · am คู่ will, will be ไม่ใช้ในครึ่ง if แบบนี้ being เดี่ยวไม่ใช่กริยาหลัก' },
          { tag: 'ระดับสอบ', q: 'If the problem had been reported last week, the accident ____ last night.', th: 'ถ้ามีการแจ้งปัญหาเมื่อสัปดาห์ก่อน อุบัติเหตุเมื่อคืนคงหลีกเลี่ยงได้', choices: ['will be avoided', 'would have been avoided', 'would avoid', 'would have avoided'], answer: 1, why: 'ครึ่ง if เป็น **had been reported** และผลคือ last night → would have + V3 · อุบัติเหตุถูกหลีกเลี่ยง จึงต้องมี been → **would have been avoided** · will be avoided คู่กับแบบ 1 would avoid คู่กับแบบ 2 would have avoided ขาด been' },
          { tag: 'ง่าย', q: '____ you show your ID, you cannot enter.', th: 'คุณเข้าไม่ได้ เว้นแต่แสดงบัตร', choices: ['Unless', 'Because', 'So', 'Despite'], answer: 0, why: 'ถ้าไม่แสดงบัตรก็เข้าไม่ได้ → **Unless** · Because และ So ความหมายไม่เข้า Despite ตามด้วยนาม' },
          { tag: 'กลาง', q: 'Please register today; ____, you will lose your seat.', th: 'โปรดลงทะเบียนวันนี้ มิฉะนั้นจะเสียที่นั่ง', choices: ['unless', 'otherwise', 'therefore', 'although'], answer: 1, why: 'ถ้าไม่ทำจะเกิดผลเสีย และมี ; กับจุลภาค → **otherwise** · unless ต้องตามด้วยประโยคโดยไม่มีจุลภาคทันที therefore บอกผลที่ตามตรง ๆ although บอกความขัดแย้ง' },
          { tag: 'ระดับสอบ', q: '____ we known the truth, we would have acted.', th: 'ถ้าเรารู้ความจริง เราคงลงมือทำ', choices: ['Should', 'Were', 'Have', 'Had'], answer: 3, why: 'มี known (V3) และ would have → เต็ม ๆ คือ If we had known → **Had** · Should ตามด้วย V1 Were ไม่ตามด้วย known ในความหมายนี้ Have ไม่คู่กับ would have' }
        ],
        explain: ['เช็กเร็ว: ครึ่ง if ของแบบเหล่านี้**ไม่มี will / would** · คู่ต้องตรง V1 กับ will, V2 กับ would, had V3 กับ would have', 'ตัด if อีกแบบ: **Should** you need help, please call us. = If you should need help หากต้องการความช่วยเหลือ โปรดโทรหาเรา ไม่ใช่ประโยคถาม']
      },
      {
        type: 'table',
        title: 'คำเชื่อมความหมายใกล้กัน',
        columns: ['คำ', 'ความหมาย', 'ตัวอย่างและคำแปล'],
        rows: [
          ['since / as', 'เพราะ (หรือ ตั้งแต่ / ขณะที่)', '**Since** it is late, we should stop. เพราะดึกแล้ว เราควรหยุด'],
          ['while / whereas', 'ในขณะที่ (เทียบต่าง)', 'A rose, **while** B fell. A เพิ่ม ขณะที่ B ลด'],
          ['so that', 'เพื่อว่า + ประโยค', 'Speak up **so that** all can hear. พูดดังขึ้นเพื่อให้ทุกคนได้ยิน'],
          ['even though / even if', 'ทั้งที่ / ต่อให้', '**Even if** it rains, we will go. ต่อให้ฝนตก เราก็จะไป'],
          ['once', 'ทันทีที่ เมื่อ', '**Once** you sign, send it back. เมื่อเซ็นแล้วให้ส่งกลับ'],
          ['nevertheless', 'ถึงกระนั้น', 'It is costly. **Nevertheless**, we need it. มันแพง ถึงกระนั้นเราก็จำเป็น'],
          ['for example / for instance', 'ตัวอย่างเช่น', '**For example**, bring your ID. เช่น เอาบัตรมา'],
          ['in contrast', 'ในทางตรงข้าม', '**In contrast**, B is cheap. ตรงข้าม B ถูก']
        ],
        level: 'extra'
      },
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
        title: 'คำที่แปลใกล้ if และ wish',
        columns: ['คำ', 'ความหมาย', 'ตัวอย่างและคำแปล'],
        rows: [
          ['provided that', 'โดยมีเงื่อนไขว่า', 'You may enter **provided that** you have a pass. คุณเข้าได้หากมีบัตรผ่าน'],
          ['as long as', 'ตราบเท่าที่', 'You can stay **as long as** you are quiet. คุณอยู่ได้ตราบที่เงียบ'],
          ['in case', 'เผื่อว่า', 'Take an umbrella **in case** it rains. เอาร่มไปเผื่อฝนตก'],
          ['if ปนเวลา', 'had V3 + would V1 now', 'If I **had studied** law, I **would be** a lawyer now. ถ้าฉันเรียนกฎหมาย ตอนนี้คงเป็นทนาย'],
          ['wish + V2', 'ไม่จริงตอนนี้', 'I wish I **knew** him. ฉันอยากรู้จักเขา (ตอนนี้ไม่รู้จัก)'],
          ['wish + had V3', 'ไม่จริงในอดีต', 'I wish I **had called**. ฉันน่าจะโทรไป']
        ],
        level: 'extra'
      },
      {
        type: 'table',
        title: 'หาจุดผิด: ตรวจ 6 ด่าน',
        columns: ['ด่าน', 'ถามอะไร', 'สัญญาณที่ต้องดู'],
        rows: [
          ['1 ประธานกับกริยา (บท 5)', 'พวกเดียวกันไหม', 'of ..., each, one of, neither ... nor'],
          ['2 เวลา (บท 6)', 'กริยาตรงเวลาไหม', 'yesterday, ago, since, by next year'],
          ['3 รูปกริยา (บท 7, 8)', 'V1, V-ing, V3 ถูกไหม', 'modal, บุพบท, be, have'],
          ['4 ชนิดคำ (บท 5)', 'noun adj adv ถูกที่ไหม', 'หลังกริยา หน้าคำนาม'],
          ['5 คำเล็กและ wh (บท 9, 11)', 'a/an บุพบท who which ถูกไหม', 'since/for, comply with, discuss'],
          ['6 โครง (บท 10, 12)', 'if คำเชื่อม เปรียบเทียบ ขนานไหม', 'will ใน if, despite, than, and']
        ],
        explain: ['ข้อหาจุดผิด (**error identification**) ให้ประโยคที่แบ่งเป็น A B C D ต้องหา**ส่วนเดียว**ที่ผิด แก้จุดนั้นแล้วทั้งประโยคต้องถูก'],
        level: 'extra'
      },
      {
        type: 'steps',
        title: 'ทำให้ดูทีละขั้น: หาจุดผิด',
        items: [
          { title: 'โจทย์', desc: 'The new officer is responsible for (A) checking forms, (B) answering calls and (C) to send (D) weekly reports. เจ้าหน้าที่ใหม่รับผิดชอบตรวจแบบฟอร์ม รับสาย และส่งรายงานรายสัปดาห์' },
          { title: 'ด่าน 1 ประธานกับกริยา', desc: 'officer is ถูก' },
          { title: 'ด่าน 3 รูปกริยา', desc: 'หลัง for ใช้ V-ing checking กับ answering ถูก' },
          { title: 'ด่าน 6 โครงขนาน', desc: 'and เชื่อมสามงาน ต้องขนาน แต่ to send ไม่เป็น V-ing เหมือนสองงานแรก' },
          { title: 'ตอบ', desc: '**C** แก้ to send เป็น **sending** · weekly ลงท้าย -ly แต่เป็น adj หน้า reports จึงถูก' },
          { title: 'เช็กเร็ว', desc: 'แก้ได้**จุดเดียว** แล้วอ่านใหม่ทั้งประโยค ถ้ายังผิดอยู่ แปลว่าเลือกผิดส่วน' }
        ],
        level: 'extra'
      },
      {
        type: 'drill',
        title: 'ฝึกหาจุดผิด ชุด 1',
        intro: 'ตัวอักษรในวงเล็บบอกส่วนที่อยู่ถัดไป เลือกส่วนที่ผิด',
        items: [
          { tag: 'ง่าย', q: 'One of my friends (A) are (B) a nurse (C) in (D) Nan.', th: 'เพื่อนคนหนึ่งของฉันเป็นพยาบาลที่น่าน', choices: ['(A) are', '(B) a nurse', '(C) in', '(D) Nan'], answer: 0, why: 'ประธานคือ One → **A** แก้ are เป็น **is** · B C D ถูก' },
          { tag: 'ง่าย', q: 'She (A) has called (B) the office (C) two hours (D) ago.', th: 'เธอโทรหาสำนักงานเมื่อสองชั่วโมงก่อน', choices: ['(A) has called', '(B) the office', '(C) two hours', '(D) ago'], answer: 0, why: 'ago ใช้ V2 → **A** แก้เป็น **called** · B C D ถูก' },
          { tag: 'ง่าย', q: 'All staff (A) who (B) work (C) in this office must (D) to wear ID cards.', th: 'เจ้าหน้าที่ทุกคนที่ทำงานในสำนักงานนี้ต้องติดบัตรประจำตัว', choices: ['(A) who', '(B) work', '(C) in this office', '(D) to wear'], answer: 3, why: 'หลัง must ใช้ V1 → **D** แก้เป็น **wear** · A B C ถูก' }
        ],
        level: 'extra'
      },
      {
        type: 'drill',
        title: 'ฝึกหาจุดผิด ชุด 2',
        items: [
          { tag: 'กลาง', q: 'The letter (A) was (B) wrote (C) by (D) the manager.', th: 'จดหมายเขียนโดยผู้จัดการ', choices: ['(A) was', '(B) wrote', '(C) by', '(D) the manager'], answer: 1, why: 'passive = be + V3 → **B** แก้ wrote เป็น **written** · A C D ถูก' },
          { tag: 'กลาง', q: 'We (A) will discuss (B) about (C) the plan (D) tomorrow.', th: 'พรุ่งนี้เราจะหารือแผน', choices: ['(A) will discuss', '(B) about', '(C) the plan', '(D) tomorrow'], answer: 1, why: 'discuss มีกรรมทันที → **B** ตัด about ออก · A C D ถูก' },
          { tag: 'กลาง', q: 'If it (A) will rain, we (B) will hold (C) the event (D) indoors.', th: 'ถ้าฝนตก เราจะจัดงานในอาคาร', choices: ['(A) will rain', '(B) will hold', '(C) the event', '(D) indoors'], answer: 0, why: 'ครึ่ง if แบบ 1 ใช้ present → **A** แก้เป็น **rains** · B C D ถูก' },
          { tag: 'กลาง', q: 'This is (A) the house (B) where my uncle bought (C) from his friend (D) last year.', th: 'นี่คือบ้านที่ลุงของฉันซื้อจากเพื่อนเมื่อปีที่แล้ว', choices: ['(A) the house', '(B) where', '(C) from his friend', '(D) last year'], answer: 1, why: 'bought ขาดกรรม → **B** แก้ where เป็น **which** · A C D ถูก' },
          { tag: 'ระดับสอบ', q: 'The machines (A) in this room (B) are (C) more faster than (D) those in Room 2.', th: 'เครื่องในห้องนี้เร็วกว่าเครื่องในห้อง 2', choices: ['(A) in this room', '(B) are', '(C) more faster', '(D) those in Room 2'], answer: 2, why: 'ด่าน 1 machines are ถูก · ด่าน 5 in this room ถูก · those แทน machines พหูพจน์ ถูก · ด่าน 6 faster เป็นขั้นกว่าแล้ว → **C** แก้ more faster เป็น **faster**' }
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
      { type: 'callout', tone: 'tip', title: 'เช็กเร็วทั้งบท', body: 'คำเชื่อม: หากริยาหลังช่อง มีประธานและกริยา = **ประโยค** · However กับ Therefore ต้องมีจุดหรือ **;** ข้างหน้า · Although กับ but, Because กับ so ใช้ตัวเดียวพอ · if ดูคู่กริยา', level: 'extra' },
      {
        type: 'table',
        title: 'เทียบคำเชื่อมที่แปลใกล้กัน',
        columns: ['ความหมาย', 'เชื่อมในประโยคเดียว', 'ขึ้นประโยคใหม่'],
        rows: [
          ['แม้ แต่', 'Although it was late, he worked. แม้ดึก เขาก็ทำงาน', 'It was late. **However**, he worked. ดึกแล้ว แต่เขาก็ทำงาน'],
          ['เพราะ ดังนั้น', 'Because it was late, he left. เพราะดึก เขาจึงกลับ', 'It was late. **Therefore**, he left. ดึกแล้ว เขาจึงกลับ'],
          ['ถ้าไม่', 'Unless you pay, you cannot enter. ถ้าไม่จ่าย เข้าไม่ได้', 'Please pay. **Otherwise**, you cannot enter. โปรดจ่าย มิฉะนั้นเข้าไม่ได้']
        ],
        level: 'extra'
      }
    ],
    traps: [
      { wrong: 'Although the rain, we arrived on time.', right: 'หลังช่องเป็นคำนาม: **Despite** the rain. แม้ฝนตก เรามาตรงเวลา' },
      { wrong: 'Although he was tired, but he finished the work.', right: 'ใช้ตัวเดียว: **Although** he was tired, he finished. แม้เหนื่อย เขาก็ทำเสร็จ' },
      { wrong: 'It was so a busy day that we had no lunch.', right: 'มีนาม day: **such a busy day**. วันนั้นยุ่งจนเราไม่ได้กินข้าว' },
      { wrong: 'If it will rain tomorrow, the event will be cancelled.', right: 'ครึ่ง if ใช้ present: If it **rains** tomorrow. ถ้าพรุ่งนี้ฝนตก งานจะถูกยกเลิก' },
      { wrong: 'Unless you do not hurry, you will be late.', right: 'unless มี not แล้ว: **Unless you hurry**. ถ้าไม่รีบจะสาย' },
      { wrong: 'If she had studied, she would passed.', right: 'แบบ 3: she **would have passed**. ถ้าเธออ่านหนังสือ เธอคงสอบผ่าน' }
    ],
    check: [
      { q: 'despite ตามด้วยประโยคได้ไหม', a: '**ไม่ได้** ใช้คำนามหรือ V-ing' },
      { q: 'However ใช้จุลภาคเดี่ยวเชื่อมสองประโยคได้ไหม', a: '**ไม่ได้** ใช้จุดหรืออัฒภาค (;) ก่อน However' },
      { q: 'not only A but also B กริยาตามตัวใด', a: 'ตาม **B** ตัวที่ใกล้กริยา' },
      { q: 'เห็น would have + V3 ครึ่ง if ใช้อะไร', a: '**had + V3** (If แบบ 3)' },
      { q: 'เห็น would + V1 ครึ่ง if ใช้อะไร', a: '**V2** หรือ were' },
      { q: 'so ... that กับ such ... that ต่างกันอย่างไร', a: 'so + **adj/adv** (หรือ many, much + นาม) · such + (a) adj + **นาม**' },
      { q: 'หลังแก้จุดผิดควรทำอะไร', a: '**อ่านทั้งประโยค** ต้องถูกและมีความหมาย' }
    ],
    quiz: [
      { q: '___ the road was flooded, the doctor reached the village on time.', choices: ['Despite', 'Because of', 'Although', 'However'], answer: 2, why: 'แปล: แม้น้ำท่วมถนน แพทย์ก็ไปถึงหมู่บ้านตรงเวลา หลังช่องเป็นประโยคและขัดแย้ง Despite กับ Because of ตามด้วยนาม However ไม่ใช้เชื่อมสองประโยคแบบนี้' },
      { q: 'Not only the tables but also the lamp ___ new.', choices: ['are', 'were', 'have been', 'is'], answer: 3, why: 'แปล: ไม่เพียงโต๊ะ แต่โคมไฟก็ใหม่ด้วย กริยาตาม B คือ the lamp เอกพจน์ อีกสามข้อเป็นพหูพจน์' },
      { q: 'If I ___ the answer, I would tell you now.', choices: ['know', 'knew', 'have known', 'will know'], answer: 1, why: 'แปล: ถ้าฉันรู้คำตอบ ฉันจะบอกคุณตอนนี้ (จริง ๆ ไม่รู้) would + V1 คู่กับ V2 know คู่กับ will ส่วน have known กับ will know ไม่ใช้ในแบบนี้' },
      { q: 'The office was closed for the holiday; ___, we had to come back the next day.', choices: ['therefore', 'although', 'despite', 'because of'], answer: 0, why: 'แปล: สำนักงานปิดวันหยุด ดังนั้นเราต้องกลับมาวันรุ่งขึ้น เป็นผล และมี ; กับจุลภาค although ต้องเชื่อมประโยค despite กับ because of ตามด้วยนาม' },
      { q: 'For safety, you cannot enter the lab ___ you wear a mask.', choices: ['so', 'unless', 'because', 'despite'], answer: 1, why: 'แปล: เพื่อความปลอดภัย คุณเข้าห้องทดลองไม่ได้เว้นแต่สวมหน้ากาก so กับ because ความหมายไม่เข้า despite ตามด้วยนาม' },
      { q: 'หาจุดผิด: If the office (A) had received the form last week, (B) it (C) would sent (D) the card on Monday.', choices: ['(A) had received', '(B) it', '(C) would sent', '(D) the card'], answer: 2, why: 'แปล: ถ้าสำนักงานได้รับแบบฟอร์มสัปดาห์ก่อน ก็คงส่งบัตรเมื่อวันจันทร์ If แบบ 3 ต้องเป็น would have sent ส่วน A B D ถูก' }
    ],
    summary: 'แปล**สองฝั่ง** แล้วดู**โครงหลังช่อง** · although + ประโยค despite + นาม · both-and either-or neither-nor not only-but also · If: V1-will, V2-would, had V3-would have · หาจุดผิดไล่ **6 ด่าน**'
  }
];
