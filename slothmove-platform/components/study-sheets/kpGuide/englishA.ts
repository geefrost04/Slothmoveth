import type { SarabanLesson } from '../sarabanLessonData';

// ก.พ. ภาษาอังกฤษรอบสอง: แผน บทสนทนา และคำศัพท์ เนื้อเรื่องและตัวอย่างแต่งขึ้นเอง (ข้อมูลสมมติ)
export const LESSONS: SarabanLesson[] = [
  {
    slug: 'kp-english-1', chapterNo: 1, sectionType: 'chapter',
    title: 'แผนสอบอังกฤษและวินิจฉัยตัวเอง',
    kicker: 'บทที่ 1 · รู้สนามก่อนลงมือ',
    heroTitle: 'แผนสอบอังกฤษและวินิจฉัยตัวเอง',
    lead: 'รู้ว่า 25 ข้อหน้าตาเป็นอย่างไร เก็บ 13 ข้อไหนก่อน และตัวเองอ่อนส่วนใด',
    goals: ['บอกได้ว่าข้อนี้เป็นบทสนทนา ศัพท์ ไวยากรณ์ หรือการอ่าน', 'แยกข้อไวยากรณ์กับข้อศัพท์ได้จากตัวเลือก', 'วางเวลาและเลือก 13 ข้อแรกที่จะเก็บ', 'ทำแบบวินิจฉัย 8 ข้อแล้วรู้ว่าควรอ่านบทไหนก่อน'],
    story: [
      'คะแนนเต็มวิชานี้ **50 คะแนน** ต้องได้ **50%** คือ 25 คะแนน ถ้ามี 25 ข้อ ข้อละ 2 คะแนน ถูก 12 ข้อได้ 24 ยังไม่ถึง จึงต้องถูก **13 ข้อ** ได้ 26 คะแนน',
      'ให้คิดเหมือนไปตลาดด้วยเงินจำกัด หยิบของที่จำเป็นก่อน บทสนทนา ศัพท์ ไวยากรณ์ใช้เวลาสั้นต่อข้อ ส่วนบทอ่านยาวใช้เวลามาก จึงวางไว้ท้าย',
      'ถ้าลืมอังกฤษไปหมดแล้วก็เริ่มได้ ข้อส่วนหนึ่งถาม **หน้าที่ของประโยค** และ**ตำแหน่งคำ** ซึ่งฝึกเป็นขั้นตอนได้ ไม่ต้องรู้ศัพท์ทุกคำ',
      'บทนี้มีแบบวินิจฉัย 8 ข้อ ทำก่อนอ่านเฉลย เพื่อเลือกลำดับบทที่เหมาะกับตัวเอง'
    ],
    quick: [
      'เต็ม **50** ผ่าน **25** คะแนน ถ้ามี 25 ข้อเท่ากันต้องถูก **13 ข้อ**',
      'โดยประมาณ สนทนา 5 ศัพท์ 5 ไวยากรณ์ 5 อ่าน 10 **ก.พ. ไม่ได้ประกาศจำนวนข้อรายส่วน**',
      'ตัวเลือกเป็น**คำเดิมต่างรูป** เช่น go went gone = ไวยากรณ์',
      'ตัวเลือกเป็น**คนละคำ ชนิดคำเดียวกัน** = ศัพท์',
      'ตัวเลือกเป็น**คำเล็ก** เช่น in on at หรือ who which = ไวยากรณ์',
      'เก็บก่อน: สนทนา **4** ศัพท์ **3** ไวยากรณ์ **3** อ่านสั้น **3** รวม 13',
      'ติดเกิน **1 นาที** ในข้อเดี่ยว ให้ทำเครื่องหมายแล้วไปต่อ',
      'ก่อนเดา **ตัดตัวเลือก** ก่อน เหลือ 2 ข้อมีโอกาสมากกว่าเหลือ 4'
    ],
    formula: { label: 'แผน 13 ข้อแรก', value: '4 สนทนา + 3 ศัพท์ + 3 ไวยากรณ์ + 3 อ่าน', note: '4 + 3 + 3 + 3 = 13 เป็นแผนฝึก ไม่ใช่เกณฑ์รายส่วนของ ก.พ. เก็บส่วนที่ถนัดมากกว่านี้ได้' },
    recall: [
      { label: 'conversation', value: '**บทสนทนา** เติมคำพูดของ A หรือ B' },
      { label: 'vocabulary', value: '**คำศัพท์** เลือกคำที่ความหมายเข้า' },
      { label: 'grammar', value: '**ไวยากรณ์** เลือกรูปคำที่โครงสร้างเข้า' },
      { label: 'reading', value: '**การอ่าน** ตอบจากเนื้อเรื่อง' },
      { label: 'blank', value: '**ช่องว่าง** เขียนเป็น ___' }
    ],
    blocks: [
      {
        type: 'table', title: 'หน้าตาในข้อสอบ: 25 ข้อ',
        columns: ['ส่วน (โดยประมาณ)', 'หน้าตา', 'ทักษะที่วัด'],
        rows: [
          ['**บทสนทนา** 5 ข้อ', 'เรื่องเดียว คนพูด 2 คน เว้น 5 ช่องต่อเนื่อง', 'อ่านบรรทัดก่อนและหลังช่อง'],
          ['**ศัพท์** 5 ข้อ', 'ประโยคสั้น ตัวเลือกคนละความหมาย', 'คำใบ้ คำคู่ รากศัพท์'],
          ['**ไวยากรณ์** 5 ข้อ', 'ประโยคสั้น ตัวเลือกต่างรูปหรือเป็นคำเชื่อม', 'ตำแหน่งและโครงประโยค'],
          ['**อ่านสั้น** 5 ข้อ', 'ประกาศ โฆษณา จดหมาย อีเมล บันทึก', 'ใครถึงใคร เรื่องอะไร วันเวลา'],
          ['**อ่านยาว** 5 ข้อ', 'บทความหรือข่าว', 'ใจความหลัก รายละเอียด อนุมาน']
        ],
        note: 'โดยประมาณ ก.พ. ไม่ได้ประกาศจำนวนข้อรายส่วน ถ้าสนามจริงต่างไป ให้ใช้วิธีแยกชนิดข้อเหมือนเดิม',
        explain: ['รู้รูปร่างของข้อก่อน จะไม่เสียเวลาถามตัวเองว่าต้องใช้ความรู้ส่วนไหน']
      },
      {
        type: 'table', title: 'แยกไวยากรณ์กับศัพท์จากตัวเลือก',
        columns: ['ตัวเลือกเป็นแบบนี้', 'ชนิดข้อ', 'ทำอะไรต่อ'],
        rows: [
          ['send / sends / sent / sending', '**ไวยากรณ์** คำเดิมต่างรูป', 'หาประธาน เวลา และคำหน้าช่อง'],
          ['careful / carefully / care / caring', '**ไวยากรณ์** ชนิดคำ', 'ดูคำหน้าและหลังช่อง'],
          ['in / on / at / by', '**ไวยากรณ์** บุพบท คือคำบอกเวลา ที่ หรือทาง', 'ดูคำนามที่ตามหลัง'],
          ['because / although / so / unless', '**ไวยากรณ์** คำเชื่อม', 'หาความสัมพันธ์ของสองส่วน'],
          ['approve / borrow / repair / invite', '**ศัพท์** คนละคำ รูปเดียวกัน', 'หาคำใบ้และลองแปล'],
          ['receipt / recipe / record / report', '**ศัพท์** คำนามล้วน', 'หาคำใบ้และคำคู่']
        ],
        explain: ['กวาดตาดู**ตัวเลือกก่อนโจทย์** 2 วินาที ก็รู้ว่าควรหาโครงสร้างหรือหาความหมาย']
      },
      {
        type: 'steps', title: 'ดูวิธีคิดทีละขั้น: ข้อหน้าตาก้ำกึ่ง',
        items: [
          { title: 'โจทย์', desc: 'The staff were ____ with the new system. · ตัวเลือก satisfied / satisfying / satisfaction / satisfy' },
          { title: 'กวาดตัวเลือก', desc: 'รากเดียวกันต่างท้าย = **ไวยากรณ์ชนิดคำ** ไม่ต้องเทียบความหมายทั้งสี่คำ' },
          { title: 'ดูหน้าช่อง', desc: 'ประธานคือ The staff พนักงาน ตามด้วย were ช่องจึงบอกว่าพนักงาน**รู้สึก**อย่างไร' },
          { title: 'ดูหลังช่อง', desc: 'มี with และคนเป็นผู้รู้สึก ใช้ adjective (คำคุณศัพท์) ท้าย **-ed** → **satisfied**' },
          { title: 'ตรวจ', desc: 'The staff were satisfied with the new system. แปล: พนักงานพอใจกับระบบใหม่' },
          { title: 'เช็กเวลา', desc: 'ข้อไวยากรณ์ดู**รอบช่อง**ก่อน ข้อศัพท์อ่าน**ทั้งประโยค** เพราะคำใบ้อาจอยู่ไกล' }
        ]
      },
      {
        type: 'drill', title: 'ลองเอง: ดูชนิดข้อแล้วตอบ',
        items: [
          { tag: 'ง่าย', q: 'We must ____ the form today.', th: 'เราต้องลงชื่อในแบบฟอร์มวันนี้', choices: ['sign', 'signs', 'signed', 'signing'], answer: 0, why: 'คำเดิมต่างรูป = **ไวยากรณ์** หลัง must ใช้ V1 คือกริยารูปพื้นฐาน จึงตัด signs signed signing' },
          { tag: 'กลาง', q: 'Please ____ the form at Window 2.', th: 'กรุณายื่นแบบฟอร์มที่ช่อง 2', choices: ['repair', 'invite', 'submit', 'cook'], answer: 2, why: 'เป็นกริยา V1 ทั้งหมด = **ศัพท์** สิ่งที่ทำกับแบบฟอร์มที่ช่องบริการคือยื่น · repair ซ่อม invite เชิญ cook ปรุงอาหาร' }
        ]
      },
      {
        type: 'table', title: 'แผนเวลา 45 นาทีสำหรับฝึก',
        columns: ['ลำดับ', 'เวลา', 'กติกาของตัวเอง'],
        rows: [
          ['1 สนทนา 5 ข้อ', '7 นาที', 'อ่านทั้งบทหนึ่งรอบก่อนเลือก'],
          ['2 ศัพท์ 5 ข้อ', '5 นาที', 'ไม่รู้คำก็ใช้ขั้ว + หรือ - ตัดตัวเลือก'],
          ['3 ไวยากรณ์ 5 ข้อ', '5 นาที', 'เกิน 1 นาทีทำเครื่องหมายแล้วข้าม'],
          ['4 อ่านสั้น 5 ข้อ', '9 นาที', 'อ่านคำถามก่อน แล้วหาคำหลัก'],
          ['5 อ่านยาว 5 ข้อ', '14 นาที', 'อ่านประโยคแรกของแต่ละย่อหน้าก่อน'],
          ['6 กลับข้อที่ข้าม', '5 นาที', 'ตัดตัวเลือก เลือก แล้วตรวจว่าครบ']
        ],
        note: '7 + 5 + 5 + 9 + 14 + 5 = 45 นาที เป็นแผนฝึก ไม่ใช่เวลาที่ ก.พ. กำหนดแยกวิชา ให้ปรับตามเวลารวมในคำชี้แจงวันสอบ',
        explain: ['ถ้ามีเวลาน้อยกว่านี้ ให้ลดเวลาอ่านยาวก่อน เพราะใช้เวลาต่อข้อมากที่สุด']
      },
      {
        type: 'drill', title: 'แบบวินิจฉัย ข้อ 1 ถึง 6', intro: 'จับเวลา 10 นาทีรวมข้อ 7 ถึง 8 ทำก่อนอ่านเฉลย',
        items: [
          { tag: 'ข้อ 1 สนทนา', q: 'A: I\'m sorry I forgot your book. B: ____', th: 'A: ขอโทษที่ลืมหนังสือของคุณ B: ไม่ต้องกังวล', choices: ['Congratulations.', 'Don\'t worry about it.', 'Here you are.', 'You\'re welcome.'], answer: 1, why: 'A ขอโทษที่ลืมหนังสือ ต้องตอบว่าไม่เป็นไร · Congratulations. ยินดีด้วย Here you are. ยื่นของ You\'re welcome. ตอบคำขอบคุณ' },
          { tag: 'ข้อ 2 สนทนา', q: 'A: ____ B: By bus.', th: 'A: คุณไปทำงานอย่างไร B: โดยรถเมล์', choices: ['How often do you go?', 'Why do you go?', 'How do you get to work?', 'How far is it?'], answer: 2, why: 'คำตอบ By bus โดยรถเมล์ บอก**วิธีเดินทาง** · How often ความถี่ Why เหตุผล How far ระยะทาง' },
          { tag: 'ข้อ 3 ศัพท์', q: 'The flight was ____ because of the storm, so we left two hours late.', th: 'เที่ยวบินล่าช้าเพราะพายุ เราจึงออกช้าสองชั่วโมง', choices: ['delayed', 'repaired', 'invited', 'explained'], answer: 0, why: 'left two hours late ออกช้าสองชั่วโมง → **delayed** ล่าช้า · repaired ซ่อม invited เชิญ explained อธิบาย' },
          { tag: 'ข้อ 4 ศัพท์', q: 'The word "reusable" means ____.', th: 'คำว่า reusable แปลว่า ใช้ซ้ำได้', choices: ['used only once', 'hard to use', 'not useful', 'able to be used again'], answer: 3, why: '**re-** อีกครั้ง + use ใช้ + **-able** สามารถ = ใช้ซ้ำได้ · used only once ใช้ครั้งเดียว hard to use ใช้ยาก not useful ไม่มีประโยชน์' },
          { tag: 'ข้อ 5 ไวยากรณ์', q: 'The report ____ by the team yesterday.', th: 'รายงานถูกเขียนโดยทีมเมื่อวาน', choices: ['writes', 'was written', 'has written', 'is writing'], answer: 1, why: 'รายงานเขียนเองไม่ได้ ทีมเป็นผู้เขียน ต้องใช้ be + V3 (กริยาช่อง 3) และ yesterday เป็นอดีต' },
          { tag: 'ข้อ 6 ไวยากรณ์', q: 'She speaks English very ____.', th: 'เธอพูดอังกฤษชัดมาก', choices: ['clear', 'clearness', 'clearly', 'clearest'], answer: 2, why: 'ขยายกริยา speaks ต้องใช้ adverb (คำกริยาวิเศษณ์)' }
        ]
      },
      {
        type: 'passage', title: 'แบบวินิจฉัย ข้อ 7 ถึง 8', kind: 'ประกาศ',
        lines: [
          { en: 'The library will close at 4 p.m. on Friday for cleaning.', th: 'ห้องสมุดจะปิด 16.00 น. วันศุกร์เพื่อทำความสะอาด' },
          { en: 'Books may be returned in the box outside.', th: 'คืนหนังสือในกล่องด้านนอกได้' }
        ],
        questions: [
          { q: 'Why will the library close early?', th: 'ทำไมห้องสมุดจะปิดเร็ว: เพื่อทำความสะอาด', choices: ['For a meeting', 'For a holiday', 'For cleaning', 'For repairs'], answer: 2, why: 'ประโยคที่ 1 for cleaning **เพื่อทำความสะอาด** · meeting ประชุม holiday วันหยุด repairs ซ่อม', skill: 'ข้อ 7 อ่าน' },
          { q: 'What can people do after it closes?', th: 'หลังปิดแล้วทำอะไรได้: คืนหนังสือ', choices: ['Read inside', 'Return books', 'Borrow books', 'Meet the staff'], answer: 1, why: 'ประโยคที่ 2 Books may be returned in the box outside คืนหนังสือ**ในกล่องด้านนอกได้** · Read inside อ่านข้างใน Borrow books ยืมหนังสือ Meet the staff พบเจ้าหน้าที่', skill: 'ข้อ 8 อ่าน' }
        ]
      },
      {
        type: 'table', title: 'อ่านผลแล้วเลือกลำดับบท',
        columns: ['ผล', 'แปลว่า', 'ทำอะไรก่อน'],
        rows: [
          ['ข้อ 1-2 ผิด', 'ยังไม่คุ้นหน้าที่ประโยค', 'เริ่ม**บท 2** แล้ว 3 และ 4'],
          ['ข้อ 3-4 ผิด', 'ยังไม่ใช้คำใบ้หรือรากคำ', 'เริ่ม**บท 13** แล้ว 14 และ 15'],
          ['ข้อ 5-6 ผิด', 'ยังไม่เห็นโครงประโยค', 'เริ่ม**บท 5** ชนิดคำ แล้ว 6 ถึง 12'],
          ['ข้อ 7-8 ผิด', 'อ่านแล้วหาคำตอบไม่เจอ', 'เริ่ม**บท 16** เอกสารสั้น แล้ว 17 ถึง 19'],
          ['ถูก 0-3 ข้อ', 'เริ่มจากฐาน', 'เก็บสนทนา ชนิดคำ และอ่านสั้นก่อน'],
          ['ถูก 4-6 ข้อ', 'มีฐานบ้าง', 'ซ่อมส่วนที่ผิด แล้วฝึกจับเวลา'],
          ['ถูก 7-8 ข้อ', 'ฐานดี', 'เน้นบทอ่านยาวและศัพท์ข่าว']
        ],
        note: 'แบบวินิจฉัยมีเพียงส่วนละ 2 ข้อ ใช้เลือกจุดเริ่ม ไม่ใช่คะแนนทำนายผลสอบ'
      },
      { type: 'callout', level: 'extra', tone: 'tip', title: 'เว้นว่างหรือเดา', body: 'อ่านคำชี้แจงก่อน ถ้า**ไม่หักคะแนน**ข้อผิด ให้ตอบทุกข้อ เพราะเว้นว่างไม่มีโอกาสได้คะแนน · เดาจาก 4 ตัวเลือกมีโอกาส 1 ใน 4 ตัดได้สองข้อเหลือ **1 ใน 2** · อย่าเปลี่ยนคำตอบเพราะตัวอักษรเดิมซ้ำหลายข้อ ให้เปลี่ยนเมื่อ**พบหลักฐานใหม่**' },
      {
        type: 'drill', title: 'เดาอย่างมีเหตุผล 3 ระดับ', level: 'extra',
        items: [
          { tag: 'ง่าย', q: 'He can ____ it.', th: 'เขาทำได้', choices: ['does', 'did', 'do', 'doing'], answer: 2, why: 'ตัดรูปคำที่ใส่ไม่ได้: หลัง can ใช้ V1 ตัดได้สามข้อ' },
          { tag: 'กลาง', q: 'Sadly, the team ____ the contract.', th: 'น่าเศร้า ทีมเสียสัญญาไป', choices: ['won', 'gained', 'saved', 'lost'], answer: 3, why: 'ตัดขั้ว: Sadly น่าเศร้า เป็นขั้วลบ ตัด won ชนะ gained ได้มา saved รักษาไว้' },
          { tag: 'ระดับสอบ', q: 'A: ____ B: No, it starts at ten.', th: 'A: เรียนเริ่มเก้าโมงไหม B: ไม่ เริ่มสิบโมง', choices: ['Does the class start at nine?', 'Where is the class?', 'How long is the class?', 'Who teaches it?'], answer: 0, why: 'ตัดจากบรรทัดถัดไป: B ขึ้นต้น No ต้องเป็นคำถามใช่หรือไม่ ตัด wh- และ how สามข้อ · Where ที่ไหน How long นานเท่าไร Who teaches ใครสอน' }
        ]
      },
      {
        type: 'table', title: 'เส้นทาง 4 สัปดาห์สำหรับคนเวลาน้อย', level: 'extra',
        columns: ['สัปดาห์', 'เรียน', 'ฝึก'],
        rows: [
          ['1', 'บท 1 ถึง 5', 'บทสนทนา 5 ช่องวันละ 1 ชุด'],
          ['2', 'ไวยากรณ์บท 6 ถึง 12 เริ่มจากส่วนที่อ่อน', 'วันละ 10 ข้อ พร้อมบอกเหตุผล'],
          ['3', 'บท 13 ถึง 16', 'ศัพท์วันละ 15 คำ อ่าน 1 ฉบับ'],
          ['4', 'บท 17 ถึง 19 และทวนข้อผิด', 'จับเวลา 25 ข้อ 2 ถึง 3 รอบ']
        ]
      }
    ],
    traps: [
      { wrong: 'ถูก 12 จาก 25 ข้อก็ผ่าน เพราะเกือบครึ่ง', right: 'ข้อละ 2 คะแนน ได้ **24** ไม่ถึง 25 ต้องถูก **13**' },
      { wrong: 'ตัวเลือกลงท้าย -ed แปลว่าเป็น V2 (กริยาอดีต) แน่นอน', right: 'อาจเป็น **V3** หรือ adjective เช่น a closed door **ประตูที่ปิดอยู่** ต้องดูตำแหน่ง' },
      { wrong: 'คำลงท้าย -ly เป็น adverb ทุกคำ', right: '**friendly** เป็นมิตร และ **costly** ราคาสูง เป็น adjective เช่น a friendly officer เจ้าหน้าที่ที่เป็นมิตร' },
      { wrong: 'เห็นคำว่า by แล้วตอบ passive (ประธานถูกกระทำ) ทันที', right: '**by bus** โดยรถเมล์ **by Friday** ภายในวันศุกร์ ไม่ใช่สัญญาณ passive' },
      { wrong: 'ต้องทำข้อ 1 ถึง 25 ตามลำดับเสมอ', right: 'ถ้าระบบให้ข้าม ให้**เก็บข้อสั้นก่อน** แล้วกลับมาทำข้อยาว' }
    ],
    check: [
      { q: 'ทำไมต้อง 13 ข้อ ไม่ใช่ 12', a: '12 × 2 = 24 ยังไม่ถึง 25 แต่ 13 × 2 = **26**' },
      { q: 'ตัวเลือก decide decided deciding decision เป็นข้ออะไร', a: '**ไวยากรณ์** คำเดิมต่างรูปและชนิดคำ' },
      { q: 'ตัวเลือก approve reject delay repair เป็นข้ออะไร', a: '**ศัพท์** คนละคำแต่เป็นกริยา V1 เหมือนกัน' },
      { q: '13 ข้อแรกตามแผนประกอบด้วยอะไร', a: 'สนทนา **4** ศัพท์ **3** ไวยากรณ์ **3** อ่านสั้น **3**' },
      { q: 'เจอข้อเดี่ยวติดเกิน 1 นาทีทำอย่างไร', a: '**ทำเครื่องหมายแล้วข้าม** กลับมาตอนท้าย' },
      { q: 'ก่อนตัดสินใจตอบทุกข้อ ต้องอ่านอะไร', a: '**คำชี้แจง** ว่าหักคะแนนข้อผิดหรือไม่' }
    ],
    quiz: [
      { q: 'ตัวเลือก 4 ข้อคือ work / works / worked / working ควรทำอะไรก่อน', choices: ['แปลตัวเลือกทุกคำแล้วหาคำที่ไพเราะที่สุด', 'ดูประธานและคำบอกเวลา', 'หารากศัพท์ละติน', 'หาคำตรงข้าม'], answer: 1, why: 'คำเดิมต่างรูปคือไวยากรณ์ ต้องดูโครงและเวลา การแปลไม่ช่วยเพราะแปลว่า ทำงาน เหมือนกัน รากศัพท์และคำตรงข้ามใช้กับข้อศัพท์' },
      { q: 'ผ่านที่ 25 จาก 50 คะแนน ถ้าข้อละ 2 คะแนน ต้องถูกอย่างน้อยกี่ข้อ', choices: ['10 ข้อ', '11 ข้อ', '12 ข้อ', '13 ข้อ'], answer: 3, why: '10 11 12 ข้อได้ 20 22 24 คะแนน ยังไม่ถึง 25 ส่วน 13 ข้อได้ 26 คะแนน' },
      { q: 'The staff will ___ your documents before they are approved. (check / buy / teach / paint) เป็นข้อชนิดใด', choices: ['ศัพท์จากบริบท', 'ไวยากรณ์เรื่องเวลา', 'บทสนทนาโต้ตอบ', 'การอ่านหาใจความหลัก'], answer: 0, why: 'ตัวเลือกเป็น V1 คนละความหมายจึงเป็นศัพท์ คำตอบคือ check ตรวจ แปล: เจ้าหน้าที่จะตรวจเอกสารก่อนอนุมัติ ไม่ใช่เรื่องเวลา เพราะรูปกริยาเหมือนกันหมด' },
      { q: 'A: Thanks for waiting. B: ___', choices: ['Yes, I was waiting in the line.', 'No problem.', 'Get well soon.', 'Congratulations.'], answer: 1, why: 'แปล: ขอบคุณที่รอ ไม่เป็นไร ข้อแรกเล่าว่ารออยู่ Get well soon อวยพรคนป่วย Congratulations แสดงความยินดี' },
      { q: 'ตัดตัวเลือกผิดได้ 2 จาก 4 ข้อแล้วเดา โอกาสถูกเท่าไร', choices: ['1 ใน 8', '1 ใน 4', '1 ใน 2', '1 ใน 3'], answer: 2, why: 'เหลือ 2 ข้อ มีถูก 1 ข้อ จึงเป็น 1 ใน 2 ถ้ายังไม่ตัดเลยเป็น 1 ใน 4 ถ้าตัดได้ข้อเดียวเป็น 1 ใน 3' },
      { q: 'ข้อใดเป็นข้อมูลที่ถูกเกี่ยวกับสัดส่วนสนทนา ศัพท์ ไวยากรณ์ อ่าน', choices: ['ก.พ. ประกาศ 5 5 5 10 ทุกปีอย่างเป็นทางการ', 'ต้องผ่านครึ่งของทุกส่วนย่อย', 'อ่านต้องทำก่อนเสมอ', 'ใช้ 5 5 5 10 เป็นแผนโดยประมาณ'], answer: 3, why: 'ก.พ. ไม่ได้ประกาศจำนวนข้อรายส่วน ข้อแรกจึงผิด เกณฑ์ผ่านคิดทั้งวิชา และลำดับทำเป็นแผนของผู้สอบ' }
    ],
    summary: 'ดู**ตัวเลือก**เพื่อแยกชนิดข้อ · เก็บ **13 ข้อแรก** แล้วค่อยทำอ่านยาว · ติดเกิน 1 นาทีให้ข้าม · ใช้ผลวินิจฉัยเลือกบท · อ่านคำชี้แจงก่อนเดา'
  },
  {
    slug: 'kp-english-2', chapterNo: 2, sectionType: 'chapter',
    title: 'บทสนทนา: หน้าที่ประโยค',
    kicker: 'บทที่ 2 · อีกฝ่ายกำลังทำอะไร',
    heroTitle: 'บทสนทนา: หน้าที่ประโยค',
    lead: 'ตั้งชื่อสิ่งที่ A ทำ เช่น ขอ เสนอ ขอโทษ แล้วเลือกคำตอบที่เป็นคู่กัน',
    goals: ['ตั้งชื่อหน้าที่ประโยคได้ 10 แบบ', 'ตอบ Do you mind และ Would you mind ถูกทิศ', 'แยกคำขอ คำเสนอ และขออนุญาต', 'รับและปฏิเสธได้อย่างสุภาพ'],
    story: [
      'เพื่อนถามว่า ช่วยเปิดหน้าต่างได้ไหม ถ้าเราตอบว่า ได้ ฉันมีมือ แต่ไม่ลุกไปเปิด ก็แปลกทันที เพราะเขาไม่ได้ถามความสามารถ เขากำลัง**ขอให้ทำ**',
      'ภาษาอังกฤษก็เหมือนกัน **Could you ...?** มักเป็นคำขอ คำตอบที่เข้าคือ Sure แน่นอน ไม่ใช่ Yes, I could ใช่ ฉันทำได้ เฉย ๆ',
      'จึงให้ถามตัวเองก่อนว่า **A กำลังทำอะไร** และ **A อยากได้อะไรจาก B** แล้วค่อยดูตัวเลือก',
      'สุดท้ายดูบรรทัดหลังช่องเสมอ เพราะจะบอกว่า B **รับหรือปฏิเสธ**'
    ],
    quick: [
      '10 หน้าที่: ทักทาย ลา ขอบคุณ ขอโทษ แนะนำคน ขอ เสนอ เชิญ ให้คำแนะนำ ตอบรับหรือปฏิเสธ',
      '**Could you + V1** ขอให้อีกฝ่ายทำ · **Could I / May I** ขอให้ตัวเองทำ',
      '**Shall I / Would you like me to** ฉันเสนอทำให้ · **Shall we** ชวนทำด้วยกัน',
      'ขอบคุณ → **You\'re welcome. / Not at all. / Don\'t mention it.**',
      'ขอโทษ → **That\'s all right. / Never mind. / Don\'t worry.**',
      'ขออนุญาตด้วย mind และยอมให้ทำ → **No, not at all. / Go ahead.**',
      'ปฏิเสธสุภาพ → **I\'m afraid ... / I\'d love to, but ...** + เหตุผล',
      'ตรวจบรรทัด**หลังช่อง** ว่ารับ ปฏิเสธ หรือถามต่อ'
    ],
    formula: { label: 'ถามสามคำถาม', value: 'A ทำอะไร → ต้องการอะไร → B รับไหม', note: 'A คือผู้พูดคนแรก B คือผู้พูดคนที่สอง' },
    recall: [
      { label: 'request', value: '**คำขอ** ให้อีกฝ่ายทำ' },
      { label: 'offer', value: '**คำเสนอ** จะทำหรือให้ของ' },
      { label: 'permission', value: '**การอนุญาต** ให้ตัวเองทำ' },
      { label: 'refusal', value: '**การปฏิเสธ**' },
      { label: 'mind', value: '**รังเกียจ ขัดข้อง** No จึงแปลว่าทำได้' }
    ],
    blocks: [
      {
        type: 'steps', title: 'หน้าตาในข้อสอบ: หน้าที่ประโยค',
        items: [
          { title: 'โจทย์', desc: 'อยู่ในบทสนทนาต่อเนื่อง เช่น A: Could you open the door? · B: ___ · A: Thank you. (A: ช่วยเปิดประตูได้ไหม · B: ... · A: ขอบคุณ)' },
          { title: 'ตัวเลือก', desc: 'เป็น**สำนวนเต็ม** 4 ประโยค เช่น Of course. ได้แน่นอน / Get well soon. หายเร็ว ๆ / I\'m afraid not. เกรงว่าไม่ได้ / Never mind. ไม่เป็นไร' },
          { title: 'มองตัวเลือก', desc: 'ถ้าเป็นคำขอบคุณ ขอโทษ รับ ปฏิเสธ แปลว่าวัด**หน้าที่ประโยค** ไม่ได้วัดรูปกริยา' },
          { title: 'มองหน้าช่อง', desc: 'Could you = **ขอร้อง** ต้องรับหรือปฏิเสธ ตัด Get well soon และ Never mind' },
          { title: 'มองหลังช่อง', desc: 'A พูด Thank you แปลว่า B **ยอม** ตัด I\'m afraid not → **Of course.**' }
        ]
      },
      {
        type: 'table', title: 'คำขึ้นต้นบอกหน้าที่',
        columns: ['เห็นแบบนี้', 'A กำลัง', 'ตัวอย่างและคำแปล'],
        rows: [
          ['Could you / Can you + V1', '**ขอร้อง**', 'Could you copy this? ช่วยถ่ายเอกสารนี้ได้ไหม'],
          ['Could I / May I + V1', '**ขออนุญาต**', 'May I use your phone? ขอใช้โทรศัพท์ได้ไหม'],
          ['Shall I / Would you like me to', '**เสนอช่วย**', 'Shall I call a taxi? ให้ฉันเรียกแท็กซี่ไหม'],
          ['Would you like + noun (คำนาม)', '**เสนอของ**', 'Would you like some tea? รับชาไหม'],
          ['Would you like to / Shall we', '**เชิญหรือชวน**', 'Shall we sit here? เรานั่งตรงนี้กันไหม'],
          ['How about / What about / Why don\'t we', '**เสนอความคิด**', 'How about tomorrow? พรุ่งนี้ดีไหม'],
          ['You should / Why don\'t you', '**แนะนำ**', 'Why don\'t you see a doctor? ทำไมไม่ลองไปหาหมอ'],
          ['I think / Don\'t you think', '**บอกหรือขอความเห็น**', 'I think it\'s too late. ฉันคิดว่าสายไปแล้ว']
        ],
        explain: ['ดู**คำขึ้นต้นคู่กับคนทำ** Could you คือขอร้อง Could I / May I คือขออนุญาต Shall I คือเสนอ Shall we คือชวน ส่วน You should คือแนะนำ']
      },
      {
        type: 'table', title: 'ทักทาย แนะนำ ลา ขอบคุณ ขอโทษ',
        columns: ['A พูด', 'B ตอบ', 'อย่าสับสนกับ'],
        rows: [
          ['How do you do? ทักครั้งแรกแบบทางการ', '**How do you do?**', 'ไม่ใช่คำถามว่าทำอะไร'],
          ['How are you? สบายดีไหม', '**I\'m fine, thanks. And you?** สบายดี แล้วคุณล่ะ', 'How old are you ถามอายุ'],
          ['Nice to meet you. ยินดีที่รู้จัก', '**Nice to meet you, too.** เช่นกัน', 'พบคนที่รู้จักแล้วใช้ Nice to see you'],
          ['This is my friend, Nan. นี่แนน เพื่อนฉัน (แนะนำคน)', '**Hello, Nan. Pleased to meet you.** ยินดีที่รู้จัก', 'Good luck ใช้อวยพรก่อนทำเรื่องยาก'],
          ['I must be going now. ฉันต้องไปแล้ว (ลา)', '**See you tomorrow. / Take care.** พบกันพรุ่งนี้ / ดูแลตัวเอง', 'Nice to meet you ใช้ตอนเริ่มรู้จัก'],
          ['Thank you. ขอบคุณ', '**You\'re welcome. / My pleasure.** ยินดี', 'Never mind ใช้ปลอบ ไม่ใช้รับคำขอบคุณในข้อ'],
          ['I\'m sorry I\'m late. ขอโทษที่สาย', '**That\'s all right.** ไม่เป็นไร', 'You\'re welcome ตอบคำขอบคุณ'],
          ['I passed! ฉันผ่านแล้ว', '**Congratulations! / Well done!** ยินดีด้วย เก่งมาก', 'Good luck ใช้ก่อนทำ'],
          ['My father is ill. พ่อฉันป่วย', '**I\'m sorry to hear that.** เสียใจที่ได้ยิน', 'sorry ตรงนี้ไม่ใช่ขอโทษ'],
          ['Have a nice weekend. สุดสัปดาห์นี้ขอให้สนุก', '**Thanks. Same to you.** ขอบคุณ คุณก็เช่นกัน', 'Have a nice trip ถ้าอีกฝ่ายไม่ได้ไปด้วย ตอบแค่ Thank you']
        ]
      },
      {
        type: 'table', title: 'ขอ เสนอ ชวน ขออนุญาต แนะนำ',
        columns: ['A ทำ', 'B รับ', 'B ปฏิเสธสุภาพ'],
        rows: [
          ['**ขอร้อง** Could you help me? ช่วยได้ไหม', 'Sure. / Certainly. / Of course. ได้แน่นอน', 'I\'m afraid I can\'t. I\'m busy. เกรงว่าไม่ได้ ฉันยุ่ง'],
          ['**ขอยืม** Could you lend me a pen? ให้ยืมปากกาได้ไหม', 'Here you are. นี่ครับ/ค่ะ', 'Sorry, I\'m using it. ขอโทษ กำลังใช้อยู่'],
          ['**เสนอช่วย** Shall I carry it? ให้ฉันถือไหม', 'Yes, please. / That\'s very kind of you. ใจดีจัง', 'No, thanks. I can manage. ไม่เป็นไร จัดการเองได้'],
          ['**เสนอของ** Would you like some coffee? รับกาแฟไหม', 'Yes, please. รับครับ/ค่ะ', 'No, thank you. ไม่รับ ขอบคุณ'],
          ['**เชิญ** Would you like to join us? มาร่วมกับเราไหม', 'I\'d love to. อยากไปมาก', 'I\'d love to, but I have to work. อยากไป แต่ต้องทำงาน'],
          ['**ชวน** Shall we go? ไปกันไหม', 'Good idea. / Let\'s go. ความคิดดี ไปกัน', 'I\'d rather stay here. ฉันอยากอยู่ที่นี่มากกว่า'],
          ['**ขออนุญาต** May I come in? ขอเข้าได้ไหม', 'Please do. / Go ahead. เชิญ', 'I\'m afraid not. เกรงว่าไม่ได้'],
          ['**แนะนำ** You should rest. คุณควรพัก', 'You\'re right. I will. คุณพูดถูก ฉันจะทำ', 'Thanks, but I have to finish this. ขอบคุณ แต่ต้องทำให้เสร็จ']
        ],
        explain: ['ปฏิเสธให้สุภาพมีสูตร **ขอโทษหรือขอบคุณ + เหตุผล** เช่น Thanks, but I\'m full. ขอบคุณ แต่ฉันอิ่ม']
      },
      {
        type: 'compare', title: 'mind สองแบบ',
        left: { title: 'Do you mind if I ...? ฉันเป็นคนทำ', points: ['ถามว่า **คุณขัดข้องไหมถ้าฉันทำ** แบบสุภาพกว่าคือ Would you mind if I + V2 ไม่ใช่อดีต', 'ให้ทำ: **No, not at all. / Go ahead.**', 'ไม่ให้ทำ: **I\'m sorry, but ...** เช่น but my baby is sleeping แต่ลูกหลับอยู่'] },
        right: { title: 'Would you mind + V-ing? คุณเป็นคนทำ', points: ['ถามว่า **คุณช่วยทำได้ไหม** V-ing คือกริยาเติม -ing', 'ยินดีทำ: **Not at all. / Of course not.**', 'ไม่ทำ: **I\'m afraid I can\'t right now.** เกรงว่าตอนนี้ไม่ได้'] },
        verdict: 'ปฏิเสธคำว่า **รังเกียจ** เท่ากับยอม ดูบรรทัดหลังช่องเพื่อยืนยันทิศ'
      },
      {
        type: 'steps', title: 'ดูวิธีคิดทีละขั้น: รับหรือปฏิเสธ',
        items: [
          { title: 'โจทย์', desc: 'A: Do you mind if I open the door? · B: ____ I was going to do it myself. · ตัวเลือก Yes, I do. / Not at all. / I\'m afraid so. / Please don\'t.' },
          { title: 'A กำลังทำอะไร', desc: 'Do you mind if I ... = **ขออนุญาต** ขอเปิดประตูได้ไหม คำว่า mind แปลว่า ขัดข้อง' },
          { title: 'อ่านหลังช่อง', desc: 'I was going to do it myself ฉันก็กำลังจะทำเอง แปลว่า B **ยอม** ใส่เครื่องหมาย +' },
          { title: 'กลับทิศของ mind', desc: 'ยอม = ไม่ขัดข้อง ต้องเป็นคำตอบฝั่ง No' },
          { title: 'ตัดตัวเลือก', desc: 'Yes, I do. ใช่ ฉันขัดข้อง · I\'m afraid so. เกรงว่าใช่ (ขัดข้อง) · Please don\'t. กรุณาอย่าทำ ทั้งสามข้อ**ไม่ยอม**' },
          { title: 'ตอบและตรวจ', desc: '**Not at all.** ไม่ขัดข้องเลย · แปลทั้งคู่: ขอเปิดประตูได้ไหม ได้เลย ฉันก็กำลังจะเปิดเอง' },
          { title: 'ประหยัดเวลา', desc: 'อ่านบรรทัดหลังช่องก่อน ใส่เครื่องหมาย **+ รับ** หรือ **- ปฏิเสธ** แล้วตัดตัวเลือกผิดทิศ' }
        ]
      },
      {
        type: 'drill', title: 'ฝึก: ง่ายและกลาง', intro: 'ลองพูดเป็นไทยทั้งคู่ก่อนเลือก ขอบคุณ คู่กับ ยินดี ขอโทษ คู่กับ **ไม่เป็นไร**',
        items: [
          { tag: 'ง่าย', q: 'A: Thank you for checking my form. B: ____', th: 'A: ขอบคุณที่ตรวจแบบฟอร์ม B: ยินดีครับ/ค่ะ', choices: ['Never mind.', 'My pleasure.', 'Get well soon.', 'Here it is.'], answer: 1, why: 'A ขอบคุณ ต้องคู่กับยินดี · Never mind. ช่างเถอะ ไม่เป็นไร (ปลอบ) · Get well soon. หายเร็ว ๆ · Here it is. นี่ไง (ยื่นของ)' },
          { tag: 'ง่าย', q: 'A: I\'m sorry I called you by the wrong name. B: ____', th: 'A: ขอโทษที่เรียกชื่อผิด B: ไม่เป็นไร', choices: ['That\'s all right.', 'My pleasure.', 'Well done.', 'Yes, please.'], answer: 0, why: 'A ขอโทษ ต้องคู่กับไม่เป็นไร · My pleasure. ด้วยความยินดี (รับคำขอบคุณ) · Well done. เก่งมาก · Yes, please. เอาครับ/ค่ะ (รับคำเสนอ)' },
          { tag: 'ง่าย', q: 'A: My sister got the job! B: ____', th: 'A: น้องสาวได้งานแล้ว B: ข่าวดีมาก', choices: ['Better luck next time.', 'What a pity.', 'That\'s great news!', 'I\'m sorry to hear that.'], answer: 2, why: 'A แจ้งข่าวดี · Better luck next time. คราวหน้าขอให้โชคดีกว่านี้ (ปลอบคนไม่สำเร็จ) · What a pity. น่าเสียดาย · I\'m sorry to hear that. เสียใจที่ได้ยิน' },
          { tag: 'กลาง', q: 'A: Could you move your car, please? B: ____', th: 'A: ช่วยเลื่อนรถหน่อยได้ไหม B: ได้ จะทำเดี๋ยวนี้', choices: ['Yes, I have a car.', 'Yes, it is moving.', 'You\'re welcome.', 'Sure, I\'ll do it now.'], answer: 3, why: 'A ขอร้อง ต้องตอบการกระทำ · Yes, I have a car. ใช่ ฉันมีรถ · Yes, it is moving. ใช่ มันกำลังเคลื่อน · You\'re welcome. ด้วยความยินดี (รับคำขอบคุณ)' },
          { tag: 'กลาง', q: 'A: Would you like me to print it for you? B: ____', th: 'A: ให้ฉันพิมพ์ให้ไหม B: ช่วยด้วยครับ', choices: ['Yes, please.', 'I print it.', 'You\'re welcome.', 'Not at all.'], answer: 0, why: 'A เสนอช่วย · I print it. ฉันพิมพ์มัน · You\'re welcome. ด้วยความยินดี (รับคำขอบคุณ) · Not at all. ไม่เลย (ตอบ mind หรือคำขอบคุณ)' },
          { tag: 'กลาง', q: 'A: May I leave early today? B: ____ Your work is finished.', th: 'A: วันนี้ขอกลับก่อนได้ไหม B: กลับได้แน่นอน งานคุณเสร็จแล้ว', choices: ['I\'m afraid not.', 'Of course you may.', 'Yes, I left.', 'Never mind it.'], answer: 1, why: 'บรรทัดหลังว่างานเสร็จแล้ว จึงอนุญาต · I\'m afraid not. เกรงว่าไม่ได้ · Yes, I left. ใช่ ฉันออกไปแล้ว · Never mind it. อย่าใส่ใจมันเลย' },
          { tag: 'กลาง', q: 'A: I\'ve had a toothache for days. B: ____', th: 'A: ฉันปวดฟันมาหลายวัน B: คุณควรไปหาหมอฟัน', choices: ['Help yourself.', 'Congratulations.', 'So do I.', 'You should see a dentist.'], answer: 3, why: 'A เล่าปัญหา ต้องแนะนำ · Help yourself. เชิญหยิบเอง · Congratulations. ยินดีด้วย · So do I. ฉันก็เหมือนกัน (ใช้กับ V1 ไม่ใช่ have had)' },
          { tag: 'กลาง', q: 'A: The new form is much easier. B: ____ It took me only a minute.', th: 'A: แบบฟอร์มใหม่ง่ายกว่ามาก B: เห็นด้วย ฉันใช้เวลาแค่นาทีเดียว', choices: ['I don\'t think so.', 'Never mind.', 'I agree.', 'I\'m afraid not.'], answer: 2, why: 'บรรทัดหลังว่าใช้เวลานาทีเดียว จึงเห็นด้วย · I don\'t think so. ฉันไม่คิดอย่างนั้น · Never mind. ไม่เป็นไร · I\'m afraid not. เกรงว่าไม่' }
        ]
      },
      {
        type: 'drill', title: 'ฝึก: ระดับสอบ ทิศรับหรือปฏิเสธ',
        items: [
          { tag: 'ระดับสอบ', q: 'A: Would you mind if I smoked here? B: ____ This is a hospital.', th: 'A: ขอสูบบุหรี่ตรงนี้ได้ไหม B: ขอโทษ สูบไม่ได้ ที่นี่โรงพยาบาล', choices: ['No, go ahead.', 'Not at all.', 'I\'m sorry, but you can\'t.', 'Of course not.'], answer: 2, why: 'mind + หลังช่อง**ไม่ยอม**: ที่นี่โรงพยาบาล แปลว่าห้าม · No, go ahead. ไม่ขัดข้อง เชิญเลย · Not at all. ไม่ขัดข้องเลย · Of course not. ไม่ขัดข้องแน่นอน สามข้อนี้อนุญาต' },
          { tag: 'ระดับสอบ', q: 'A: Why don\'t you come with us on Sunday? B: ____ My parents are visiting.', th: 'A: วันอาทิตย์ไปกับเราไหม B: อยากไป แต่ไปไม่ได้ พ่อแม่จะมาหา', choices: ['I\'d love to, but I can\'t.', 'Sure, what time?', 'That\'s a good plan.', 'Yes, I\'ll be there.'], answer: 0, why: 'คำปฏิเสธซ่อนใน**เหตุผล**: พ่อแม่จะมาหา เป็นเหตุที่ไปไม่ได้ · Sure, what time? ได้เลย กี่โมง · That\'s a good plan. แผนดี · Yes, I\'ll be there. ได้ ฉันจะไป สามข้อนี้รับ' },
          { tag: 'ระดับสอบ', q: 'A: We should cancel the event. B: ____ We have already sold 200 tickets.', th: 'A: เราควรยกเลิกงาน B: ฉันไม่แน่ใจว่าควร เราขายตั๋วแล้ว 200 ใบ', choices: ['You\'re absolutely right.', 'So should we.', 'Good idea.', 'I\'m not sure about that.'], answer: 3, why: 'ไม่เห็นด้วยสุภาพ: ขายตั๋วแล้ว 200 ใบ เป็น**เหตุแย้ง** · You\'re absolutely right. คุณพูดถูกที่สุด · So should we. เราก็ควรเหมือนกัน · Good idea. ความคิดดี สามข้อนี้เห็นด้วย' }
        ]
      },
      { type: 'callout', level: 'extra', tone: 'tip', title: 'ระดับความสุภาพ', body: 'คำสั่งห้วน **Give me the form.** ส่งแบบฟอร์มมา · สุภาพขึ้น **Can you give me the form?** · สุภาพมาก **Could you give me the form, please?** · กับหัวหน้า ลูกค้า คนไม่รู้จัก เลือกแบบสุภาพ และใช้ **I\'m afraid** นำข่าวที่อีกฝ่ายไม่อยากฟัง ซึ่งแปลว่า เกรงว่า ไม่ใช่ กลัว' },
      {
        type: 'table', title: 'เห็นด้วย ไม่เห็นด้วย และ So / Neither', level: 'extra',
        columns: ['A พูด', 'B เห็นพ้อง', 'แปลและวิธีเลือกกริยาช่วย'],
        rows: [
          ['I like it.', '**So do I.**', 'ฉันก็ชอบ · V1 ใช้ do'],
          ['She works here.', '**So does he.**', 'เขาก็เช่นกัน · ประธาน he ใช้ does'],
          ['I was late.', '**So was I.**', 'ฉันก็สาย · was คง was'],
          ['I can swim.', '**So can I.**', 'ฉันก็ว่ายได้ · can คง can'],
          ['I don\'t smoke.', '**Neither do I.**', 'ฉันก็ไม่สูบ · ประโยคปฏิเสธใช้ neither'],
          ['I can\'t go.', '**Neither can I.**', 'ฉันก็ไปไม่ได้'],
          ['I think so.', '**I don\'t think so.** (แย้ง)', 'ฉันคิดว่าใช่ / ฉันไม่คิดอย่างนั้น'],
          ['It\'s too expensive.', '**I see your point, but ...** (แย้ง)', 'แพงไป / เข้าใจนะ แต่...'],
          ['This plan is best.', '**I\'m afraid I disagree.** (แย้ง)', 'แผนนี้ดีที่สุด / เกรงว่าฉันไม่เห็นด้วย'],
          ['I can\'t come tonight.', '**That\'s a pity. Maybe next time.**', 'คืนนี้ฉันไปไม่ได้ / น่าเสียดาย ไว้คราวหน้า']
        ]
      },
      {
        type: 'table', title: 'คำตอบที่หน้าตาคล้ายกัน', level: 'extra',
        columns: ['สำนวน', 'ใช้เมื่อ', 'ตัวอย่างและคำแปล'],
        rows: [
          ['Here you are.', 'ยื่นของ', 'Pass me the salt. ส่งเกลือหน่อย → Here you are. นี่ครับ'],
          ['Help yourself.', 'เชิญหยิบเอง', 'May I have some cake? ขอเค้กได้ไหม → Help yourself. เชิญเลย'],
          ['Go ahead.', 'อนุญาตให้ทำ', 'May I ask you something? ขอถามอะไรหน่อยได้ไหม → Go ahead. ว่ามาเลย'],
          ['After you.', 'เชิญอีกฝ่ายก่อน', 'ที่ประตู → After you. เชิญก่อน'],
          ['It\'s up to you.', 'ให้อีกฝ่ายตัดสิน', 'Shall we go by bus or train? ไปบัสหรือรถไฟ → It\'s up to you. แล้วแต่คุณ'],
          ['Take your time.', 'ไม่ต้องรีบ', 'I need a minute. ขอเวลาหน่อย → Take your time. ตามสบาย'],
          ['Cheer up! / What a pity!', 'ปลอบ / เสียดาย', 'I failed. ฉันตก → Cheer up! อย่าเสียใจ'],
          ['Take care. / Get well soon.', 'ลา / อวยพรคนป่วย', 'I have the flu. ฉันเป็นไข้หวัดใหญ่ → Get well soon. หายเร็ว ๆ']
        ]
      }
    ],
    traps: [
      { wrong: 'Do you mind if I sit here? ตอบ Yes, please sit. เมื่ออนุญาต', right: 'ใช้ **No, not at all.** ไม่ขัดข้อง เชิญนั่ง' },
      { wrong: 'Could you lend me your stapler? ตอบ Yes, I could. แล้วจบ', right: 'คำขอต้องตอบการกระทำ **Sure. Here you are.** ได้ นี่ครับ' },
      { wrong: 'I\'m afraid he is out. แปลว่า ฉันกลัวเขาออกไป', right: '**เกรงว่าเขาไม่อยู่** เป็นวิธีแจ้งข่าวไม่สมหวังอย่างสุภาพ' },
      { wrong: 'Good luck ใช้ยินดีกับคนที่สอบผ่านแล้ว', right: 'ผลออกแล้วใช้ **Congratulations** ส่วน Good luck ใช้**ก่อน**รู้ผล' },
      { wrong: 'Shall I กับ Shall we มีหน้าที่เดียวกัน', right: '**Shall I** เสนอทำให้ **Shall we** ชวนทำด้วยกัน' },
      { wrong: 'I\'m sorry to hear that เป็นการขอโทษ', right: 'เป็นการ**เห็นใจ**เมื่อฟังข่าวร้าย' }
    ],
    check: [
      { q: 'May I กับ Could you ใครเป็นคนทำ', a: 'May I **ฉัน** ทำ ส่วน Could you **คุณ** ทำ' },
      { q: 'Would you mind closing the window ถ้ายินดีทำตอบอย่างไร', a: '**Not at all. / Of course not.** ได้เลย' },
      { q: 'ปฏิเสธคำเชิญสุภาพพูดอย่างไร', a: '**I\'d love to, but ...** อยากไป แต่...' },
      { q: 'I don\'t like it. ถ้าเราก็ไม่ชอบตอบอย่างไร', a: '**Neither do I.** ฉันก็ไม่ชอบ' },
      { q: 'Shall I help you? รับความช่วยเหลือตอบอย่างไร', a: '**Yes, please. / That\'s very kind of you.**' },
      { q: 'Help yourself ใช้เมื่อไร', a: 'เชิญให้**หยิบหรือทำเอง** เช่นตักอาหาร' }
    ],
    quiz: [
      { q: 'A: Would you like me to book the tickets? B: ___', choices: ['Yes, that would be great.', 'You\'re welcome. It was no trouble.', 'No, I don\'t mind.', 'Yes, I would book.'], answer: 0, why: 'แปล: ให้ฉันจองตั๋วให้ไหม ดีเลย เป็นคำเสนอ · ข้อสอง ด้วยความยินดี ไม่ลำบากเลย ตอบคำขอบคุณ · ข้อสาม ไม่ ฉันไม่ขัดข้อง ตอบ mind · ข้อสี่ ใช่ ฉันจะจอง กลับคนทำเป็น B' },
      { q: 'A: Do you mind if I take this chair? B: ___ My friend is coming back.', choices: ['Not at all.', 'Go ahead, please. Nobody uses it.', 'Sorry, it\'s taken.', 'No, I don\'t mind.'], answer: 2, why: 'แปล: ขอเก้าอี้นี้ได้ไหม ขอโทษ มีคนนั่งแล้ว เพื่อนกำลังกลับมา · Not at all. ไม่ขัดข้องเลย · Go ahead, please. Nobody uses it. เชิญเลย ไม่มีใครใช้ · No, I don\'t mind. ไม่ ฉันไม่ขัดข้อง ทั้งสามข้ออนุญาต จึงขัดกับเหตุผลหลังช่อง' },
      { q: 'A: I have a job interview this afternoon. B: ___', choices: ['Congratulations on your new job!', 'What a pity.', 'Never mind.', 'Good luck!'], answer: 3, why: 'แปล: บ่ายนี้ฉันมีสัมภาษณ์งาน ขอให้โชคดี · Congratulations on your new job! ยินดีกับงานใหม่ ใช้ไม่ได้เพราะยังไม่รู้ผล · What a pity. น่าเสียดาย · Never mind. ไม่เป็นไร ใช้ปลอบ' },
      { q: 'A: ___ B: Certainly, sir. I\'ll bring it right away.', choices: ['Could I have a glass of water?', 'Would you like a glass of iced water?', 'Is this your glass of water?', 'Where is my water from?'], answer: 0, why: 'แปล: ขอน้ำแก้วหนึ่งได้ไหม ได้ครับ จะนำมาทันที Certainly และ I\'ll bring ตอบคำขอ · ข้อสอง รับน้ำเย็นสักแก้วไหม เป็นคำเสนอ · ข้อสาม นี่แก้วน้ำของคุณไหม ถามเจ้าของ · ข้อสี่ น้ำของฉันมาจากไหน ถามแหล่งที่มา' },
      { q: 'A: I don\'t think this plan will work. B: ___ It costs too much.', choices: ['So do I.', 'I don\'t agree with you at all.', 'Neither do I.', 'It\'s a good plan.'], answer: 2, why: 'แปล: ฉันไม่คิดว่าแผนนี้จะได้ผล ฉันก็ไม่คิด มันแพงเกินไป ประโยคปฏิเสธใช้ Neither · So do I. ฉันก็เหมือนกัน ใช้กับบอกเล่า · ข้อสอง ฉันไม่เห็นด้วยกับคุณเลย และข้อสี่ เป็นแผนที่ดี สองข้อนี้แย้ง ขัดกับเหตุผลหลังช่อง' },
      { q: 'A: Why don\'t you take the train? B: ___ It\'s faster and I hate traffic jams.', choices: ['I\'d rather drive my own car there.', 'That\'s a good idea.', 'I\'m afraid I can\'t.', 'Because I like trains.'], answer: 1, why: 'แปล: ลองนั่งรถไฟสิ ความคิดดี เร็วกว่าและฉันไม่ชอบรถติด เหตุผลหลังช่องสนับสนุนรถไฟ · ข้อแรก ฉันอยากขับรถของตัวเองไปมากกว่า และข้อสาม เกรงว่าฉันทำไม่ได้ สองข้อนี้ปฏิเสธ · ข้อสี่ เพราะฉันชอบรถไฟ ตอบเหมือน A ถามสาเหตุ แต่ A แนะนำ' }
    ],
    summary: 'ถาม **A กำลังทำอะไร** ก่อน · Could you **ขอร้อง** May I **ขออนุญาต** Shall we **ชวน** · mind ตอบ No เมื่อยอม · ปฏิเสธด้วย I\'m afraid หรือ but + เหตุผล · ดูหลังช่องว่ารับหรือปฏิเสธ'
  },
  {
    slug: 'kp-english-3', chapterNo: 3, sectionType: 'chapter',
    title: 'บทสนทนา: คำถามกับคำตอบ',
    kicker: 'บทที่ 3 · ถามอะไรต้องตอบสิ่งนั้น',
    heroTitle: 'บทสนทนา: คำถามกับคำตอบ',
    lead: 'ดูคำแรกของคำถามเพื่อรู้ชนิดคำตอบ และย้อนจากคำตอบไปหาคำถาม',
    goals: ['ตอบ yes/no ด้วยกริยาช่วยตัวเดียวกับคำถาม', 'จับคู่ wh- และ how + คำ กับชนิดคำตอบ', 'ตอบคำถามปฏิเสธและ question tag ตามความจริง', 'เลือกคำถามจากคำตอบได้'],
    story: [
      'คำถามเหมือนแบบฟอร์มที่มีช่องเดียว ถ้าช่องเขียนว่า เวลา แต่เรากรอก สถานที่ ต่อให้ลายมือสวยก็ผิดช่อง',
      'คำแรกของคำถามคือชื่อช่อง **Where** สถานที่ **When** เวลา **Why** เหตุผล **How long** ระยะเวลา',
      'ถ้าคำแรกเป็นกริยาช่วย เช่น Do Is Have Can ช่องนั้นคือ **ใช่หรือไม่** คำตอบใช้กริยาช่วยตัวเดิม',
      'คนไทยสับสนที่คำถามปฏิเสธ Don\'t you like it? ภาษาอังกฤษดู**ความจริงของคำตอบ** ชอบตอบ Yes ไม่ชอบตอบ No'
    ],
    quick: [
      'ขึ้นต้น **Do Is Have Can Will** = คำถามใช่หรือไม่ ตอบ Yes/No',
      'ตอบสั้นใช้**กริยาช่วยตัวเดิม** Does he ...? → Yes, he does.',
      'ขึ้นต้น **wh-** ตอบข้อมูล ไม่ขึ้นต้นด้วย Yes/No',
      '**How long** นานเท่าไร · **How often** บ่อยแค่ไหน · **How soon** อีกนานไหม',
      '**How far** ไกล · **How much** ราคาหรือนับไม่ได้ · **How many** จำนวนนับได้',
      '**look like** รูปร่าง · **What is ... like?** ลักษณะ · **What does ... like?** ชอบอะไร',
      'คำถามปฏิเสธหรือ tag: เรื่องจริง **Yes** ไม่จริง **No** ไม่ดูรูปคำถาม',
      'เลือกคำถาม: ดูว่าคำตอบเป็น**เวลา ที่ คน เหตุ วิธี จำนวน** หรือ Yes/No'
    ],
    formula: { label: 'จับคู่', value: 'คำแรกของคำถาม = ชนิดของคำตอบ', note: 'กริยาช่วย = คำช่วยสร้างคำถามและปฏิเสธ เช่น do does did is are have can will' },
    recall: [
      { label: 'yes/no question', value: '**คำถามใช่หรือไม่**' },
      { label: 'wh-question', value: '**คำถามข้อมูล** who what when where why which how' },
      { label: 'question tag', value: '**คำถามต่อท้าย** เช่น isn\'t it?' },
      { label: 'negative question', value: '**คำถามปฏิเสธ** เช่น Aren\'t you ...?' },
      { label: 'indirect question', value: '**คำถามอ้อม** เช่น Could you tell me where ...?' }
    ],
    blocks: [
      {
        type: 'steps', title: 'หน้าตาในข้อสอบ: คำถามกับคำตอบ',
        items: [
          { title: 'โจทย์แบบที่ 1', desc: 'ให้คำถาม เว้นคำตอบ เช่น A: Where do you live? B: ___ (A: คุณอยู่ที่ไหน) ตัวเลือกเป็นข้อมูลต่างชนิด ที่ เวลา ราคา เหตุผล' },
          { title: 'โจทย์แบบที่ 2', desc: 'ให้คำตอบ เว้นคำถาม เช่น A: ___ B: Twice. (B: สองครั้ง) ตัวเลือกเป็น**คำถาม 4 แบบ**' },
          { title: 'มองตัวเลือกก่อน', desc: 'เป็นคำตอบ → ดู**คำแรกของคำถาม** · เป็นคำถาม → ดู**ชนิดของคำตอบ** · เป็น Yes/No สี่แบบ → ดูกริยาช่วยกับความจริง' },
          { title: 'มองหน้าช่อง', desc: 'แบบที่ 1: Where ต้องการ**ที่** จึงตัดเวลา ราคา เหตุผล' },
          { title: 'มองหลังช่อง', desc: 'แบบที่ 2: Twice คือจำนวนครั้ง แล้วอ่านบรรทัดถัดไปตรวจประธานและเวลา' }
        ]
      },
      {
        type: 'table', title: 'Yes/No: กริยาช่วยหน้าไหน ตอบหน้านั้น',
        columns: ['คำถามและคำแปล', 'ตอบรับ', 'ตอบปฏิเสธ'],
        rows: [
          ['**Are** you ready? พร้อมไหม', 'Yes, I **am**.', 'No, I\'**m not**.'],
          ['**Is** there a lift? มีลิฟต์ไหม', 'Yes, there **is**.', 'No, there **isn\'t**.'],
          ['**Do** you work here? ทำงานที่นี่ไหม', 'Yes, I **do**.', 'No, I **don\'t**.'],
          ['**Does** it open on Sunday? เปิดวันอาทิตย์ไหม', 'Yes, it **does**.', 'No, it **doesn\'t**.'],
          ['**Did** they call? พวกเขาโทรมาไหม', 'Yes, they **did**.', 'No, they **didn\'t**.'],
          ['**Have** you eaten? กินแล้วหรือยัง', 'Yes, I **have**.', 'No, not **yet**. ยัง'],
          ['**Can** I park here? จอดตรงนี้ได้ไหม', 'Yes, you **can**.', 'No, you **can\'t**.'],
          ['**Will** she come? เธอจะมาไหม', 'Yes, she **will**.', 'No, she **won\'t**.']
        ],
        note: 'คำตอบอาจไม่มี Yes/No แต่ให้ข้อมูลแทน เช่น Did they call? → Not that I know of. เท่าที่รู้ยังไม่โทร',
        explain: ['ประธานในคำตอบต้องเปลี่ยนตามคนพูด ถาม **you** คนเดียว ตอบ **I** ถาม **your sister** ตอบ **she**']
      },
      {
        type: 'table', title: 'Wh- ต้องการข้อมูลอะไร',
        columns: ['คำถาม', 'ต้องการ', 'ตัวอย่างถามตอบและคำแปล'],
        rows: [
          ['**Who**', 'คน', 'Who signed it? My manager. ใครลงชื่อ ผู้จัดการ'],
          ['**Whose**', 'เจ้าของ', 'Whose bag is this? It\'s mine. กระเป๋าใคร ของฉัน'],
          ['**What**', 'สิ่ง เรื่อง', 'What happened? The bus broke down. เกิดอะไรขึ้น รถเสีย'],
          ['**Which**', 'เลือกจากกลุ่ม', 'Which size? The small one. ขนาดไหน อันเล็ก'],
          ['**When / What time**', 'เมื่อไร / กี่โมง', 'When is it? On Monday. เมื่อไร วันจันทร์'],
          ['**Where**', 'สถานที่', 'Where is it? Across from the bank. ที่ไหน ตรงข้ามธนาคาร'],
          ['**Why**', 'เหตุผล จุดประสงค์', 'Why did you come? To renew my card. มาทำไม มาต่ออายุบัตร'],
          ['**How**', 'วิธี สภาพ', 'How did you get here? By boat. มาอย่างไร โดยเรือ']
        ],
        explain: ['**Why** ตอบด้วย Because + ประโยค หรือ To + V1 เพื่อทำสิ่งหนึ่งก็ได้']
      },
      {
        type: 'table', title: 'How + คำ และคู่ที่คล้ายกัน',
        columns: ['คำถาม', 'ถามอะไร', 'ตัวอย่างคำตอบ'],
        rows: [
          ['How long', 'ระยะเวลา หรือความยาว', 'For two hours. สองชั่วโมง / Three metres. สามเมตร'],
          ['How often', 'ความถี่', 'Twice a week. สัปดาห์ละสองครั้ง'],
          ['How soon', 'อีกนานเท่าไรจะเกิด', 'In ten minutes. อีกสิบนาที'],
          ['How far', 'ระยะทาง', 'About two kilometres. ราวสองกิโลเมตร'],
          ['How much / How many', 'ราคา ปริมาณ / จำนวนนับ', '50 baht. ห้าสิบบาท / Six people. หกคน'],
          ['How old / How tall / How fast', 'อายุ / สูง / เร็ว', 'Ten years old. สิบขวบ'],
          ['How come + ประธาน + กริยา', 'ทำไม (กันเอง)', 'How come you\'re late? ทำไมมาสาย → I missed the bus. ตกรถ'],
          ['How is she? / What is she like?', 'สบายดีไหม / นิสัยลักษณะ', 'She\'s better. ดีขึ้น / She\'s kind. ใจดี'],
          ['What does she look like? / What does she like?', 'หน้าตา / ชอบอะไร', 'Tall. สูง / Music. ดนตรี'],
          ['What does she do? / What is she doing?', 'อาชีพ / กำลังทำอะไร', 'She\'s a nurse. พยาบาล / She\'s cooking. กำลังทำอาหาร']
        ]
      },
      {
        type: 'compare', title: 'คำถามปฏิเสธและ question tag',
        left: { title: 'สร้าง tag', points: ['หน้าเป็นบอกเล่า ท้าย**ปฏิเสธ**: It\'s late, isn\'t it? สายแล้วใช่ไหม', 'หน้าปฏิเสธ ท้าย**บอกเล่า**: You don\'t smoke, do you? คุณไม่สูบใช่ไหม', 'ใช้กริยาช่วยตัวเดิม และสรรพนาม: Som has left, hasn\'t she? ส้มไปแล้วใช่ไหม', 'V1 ใช้ do/does V2 ใช้ did: He called, didn\'t he? เขาโทรมาใช่ไหม'] },
        right: { title: 'ตอบตามความจริง', points: ['Isn\'t it open? ไม่เปิดเหรอ ถ้าเปิด: **Yes, it is.**', 'ถ้าไม่เปิด: **No, it isn\'t.** ไม่เปิด', 'You aren\'t hungry, are you? ไม่หิวใช่ไหม ถ้าไม่หิว: **No, I\'m not.**', 'ถ้าหิว: **Yes, I am.** หิว'] },
        verdict: 'Yes ตามด้วยบอกเล่า No ตามด้วยปฏิเสธ ไม่ตอบ Yes, I\'m not แบบแปลไทย'
      },
      {
        type: 'steps', title: 'ดูวิธีคิดทีละขั้น: หาคำถาม',
        items: [
          { title: 'โจทย์', desc: 'A: ____ · B: No, I came by taxi. · A: Oh, so your car is still at the garage. · ตัวเลือก Did you drive here today? / How did you come today? / Is your taxi outside? / When will you drive?' },
          { title: 'ขั้น 1 ชนิดคำตอบ', desc: 'คำตอบเป็นข้อมูลชนิดใด B ขึ้นต้น **No** ต้องเป็นคำถามใช่หรือไม่ ตัด How did you come today? วันนี้มาอย่างไร และ When will you drive? จะขับเมื่อไร' },
          { title: 'ขั้น 2 ประธานและเวลา', desc: 'B ตอบ I came เป็นอดีต และ**ฉัน**เป็นคนทำ คำถามจึงถาม you ในอดีต ตัด Is your taxi outside? แท็กซี่คุณอยู่ข้างนอกไหม' },
          { title: 'ขั้น 3 บรรทัดถัดไป', desc: 'A พูดว่ารถคุณยังอยู่อู่ แปลว่าเดิมถามเรื่อง**ขับรถส่วนตัว** → **Did you drive here today?**' },
          { title: 'ตรวจ', desc: 'แปล: วันนี้ขับรถมาไหม ไม่ มาแท็กซี่ อ้อ รถคุณยังอยู่อู่สินะ' },
          { title: 'เช็ก', desc: 'ถ้าโจทย์ให้คำถามแทน เอานิ้วปิดทั้งข้อ ยกเว้น**คำแรกหรือสองคำแรก** แล้วพูดชนิดคำตอบก่อนดูตัวเลือก' }
        ]
      },
      {
        type: 'drill', title: 'ฝึก: ง่ายและกลาง',
        items: [
          { tag: 'ง่าย', q: 'A: Does this bus go to the airport? B: ____', th: 'A: รถนี้ไปสนามบินไหม B: ไม่ไป', choices: ['Yes, it is.', 'No, it doesn\'t.', 'At the airport.', 'Yes, I do.'], answer: 1, why: 'คำแรก **Does** ประธาน this bus · Yes, it is. ใช่ มันเป็น (is ไม่ใช่กริยาช่วยตัวเดิม) · At the airport. ที่สนามบิน · Yes, I do. ใช่ ฉันทำ (I ผิดประธาน)' },
          { tag: 'ง่าย', q: 'A: How long is the course? B: ____', th: 'A: หลักสูตรนานเท่าไร B: หกสัปดาห์', choices: ['In Room 4.', 'Every week.', '900 baht.', 'Six weeks.'], answer: 3, why: 'ถามระยะเวลา · In Room 4. ในห้อง 4 (ที่) · Every week. ทุกสัปดาห์ (ความถี่) · 900 baht. 900 บาท (ราคา)' },
          { tag: 'ง่าย', q: 'A: What does the new manager look like? B: ____', th: 'A: ผู้จัดการใหม่หน้าตาเป็นอย่างไร B: เขาสูงผมหงอก', choices: ['He\'s tall with grey hair.', 'He likes tea.', 'He\'s fine.', 'He\'s a lawyer.'], answer: 0, why: 'look like ถามหน้าตา · He likes tea. เขาชอบชา (ความชอบ) · He\'s fine. เขาสบายดี (อาการ) · He\'s a lawyer. เขาเป็นทนายความ (อาชีพ)' },
          { tag: 'กลาง', q: 'A: Didn\'t you get my email? B: ____ I answered it this morning.', th: 'A: ไม่ได้รับอีเมลฉันเหรอ B: ได้รับแล้ว ฉันตอบไปเมื่อเช้า', choices: ['No, I didn\'t.', 'Yes, I did.', 'Yes, I didn\'t.', 'No, I did.'], answer: 1, why: 'คำถามปฏิเสธ: หลังช่องบอกว่าตอบแล้ว แปลว่า**ได้รับ** · No, I didn\'t. ไม่ได้รับ ขัดกับหลังช่อง · Yes, I didn\'t. และ No, I did. ผสมใช่กับไม่ ผิดหลัก' },
          { tag: 'กลาง', q: 'A: The office is closed on Monday, isn\'t it? B: ____ It\'s open every day.', th: 'A: สำนักงานปิดวันจันทร์ใช่ไหม B: ไม่ปิด เปิดทุกวัน', choices: ['Yes, it is.', 'No, it doesn\'t.', 'No, it isn\'t.', 'Yes, it does.'], answer: 2, why: 'question tag: เปิดทุกวัน จึงไม่ปิด และกริยาคือ **is** · Yes, it is. ใช่ ปิด ขัดกับหลังช่อง · No, it doesn\'t. ไม่ (กริยาช่วยผิด) · Yes, it does. ใช่ (กริยาช่วยผิด)' },
          { tag: 'กลาง', q: 'A: Could you tell me what time it opens? B: ____', th: 'A: ช่วยบอกได้ไหมว่าเปิดกี่โมง B: แปดโมงครึ่ง', choices: ['Yes, I could tell.', 'Near the gate.', 'For two hours.', 'At half past eight.'], answer: 3, why: 'คำถามอ้อม: ข้อมูลจริงที่ขอคือ**เวลา** · Yes, I could tell. ได้ ฉันบอกได้ (ตอบแค่ความสามารถ) · Near the gate. ใกล้ประตู (ที่) · For two hours. เป็นเวลาสองชั่วโมง (ระยะเวลา)' },
          { tag: 'กลาง', q: 'A: Would you like tea or coffee? B: ____', th: 'A: รับชาหรือกาแฟ B: ขอกาแฟ', choices: ['Yes, please.', 'Coffee, please.', 'No, I\'m not.', 'I\'m making tea.'], answer: 1, why: 'มี **or** ต้องเลือก · Yes, please. รับครับ/ค่ะ (ไม่บอกว่าอย่างไหน) · No, I\'m not. ไม่ ฉันไม่ได้เป็น · I\'m making tea. ฉันกำลังชงชา' }
        ]
      },
      {
        type: 'drill', title: 'ฝึก: ระดับสอบ หาคำถามจากคำตอบ',
        items: [
          { tag: 'ระดับสอบ', q: 'A: ____ B: Twice a day, after breakfast and dinner.', th: 'A: ต้องกินยานี้บ่อยแค่ไหน B: วันละสองครั้ง หลังอาหารเช้าและเย็น', choices: ['How long should I rest?', 'How much is this medicine?', 'How often should I take this?', 'When did I take it?'], answer: 2, why: 'Twice a day คือ**ความถี่** · How long should I rest? ต้องพักนานเท่าไร · How much is this medicine? ยานี้ราคาเท่าไร · When did I take it? ฉันกินไปเมื่อไร (อดีต)' },
          { tag: 'ระดับสอบ', q: 'A: ____ B: She has been there since 2020.', th: 'A: นิดาทำงานที่ตรังนานเท่าไรแล้ว B: อยู่ตั้งแต่ปี 2020', choices: ['How long did she work here?', 'How long has Nida worked in Trang?', 'When will Nida move?', 'Where are you working?'], answer: 1, why: 'ประธานและเวลา: **has been** และ since คือยังอยู่จนปัจจุบัน · How long did she work here? เธอเคยทำงานที่นี่นานเท่าไร (จบแล้ว) · When will Nida move? นิดาจะย้ายเมื่อไร (อนาคต) · Where are you working? คุณทำงานที่ไหน (ผิดประธาน)' },
          { tag: 'ระดับสอบ', q: 'A: ____ B: To report a lost card.', th: 'A: วันนี้มาทำไม B: มาแจ้งบัตรหาย', choices: ['Why are you here today?', 'How did you lose it?', 'Where is your card?', 'Who lost the card?'], answer: 0, why: 'To + V1 คือ**จุดประสงค์** · How did you lose it? ทำหายอย่างไร (วิธี) · Where is your card? บัตรอยู่ไหน (ที่) · Who lost the card? ใครทำบัตรหาย (คน)' }
        ]
      },
      { type: 'callout', level: 'extra', tone: 'tip', title: 'เช็กใน 5 วินาที', body: 'เห็น **Yes/No** ในคำตอบ ตัดคำถาม wh- ทันที · เห็น**จำนวนครั้ง** คือ How often · เห็น **for + ช่วงเวลา** คือ How long · เห็น **to + V1** อาจเป็น Why · แล้วตรวจประธาน เวลา และบรรทัดหลัง' },
      {
        type: 'table', title: 'เวลา เงิน ระยะทาง: อ่านคำตอบให้ออก', level: 'extra',
        columns: ['คำตอบ', 'แปล', 'คำถามที่เข้ากัน'],
        rows: [
          ['At a quarter to nine.', '08.45 น.', 'What time ...?'],
          ['In two weeks.', 'อีกสองสัปดาห์', 'When ...? / How soon ...?'],
          ['For two weeks.', 'เป็นเวลาสองสัปดาห์', 'How long ...?'],
          ['Every other day.', 'วันเว้นวัน', 'How often ...?'],
          ['Since last May.', 'ตั้งแต่พฤษภาคมปีที่แล้ว', 'How long have you ...?'],
          ['By the end of May.', 'ภายในสิ้นพฤษภาคม', 'When is it due? กำหนดเมื่อไร'],
          ['A ten-minute walk.', 'เดินสิบนาที', 'How far is it?'],
          ['It comes to 350 baht.', 'รวม 350 บาท', 'How much is it?']
        ],
        note: 'in two weeks ไม่ใช่คำตอบของ How long does it last? (มันกินเวลานานเท่าไร) ซึ่งใช้ **for two weeks**'
      },
      {
        type: 'table', title: 'คำตอบอ้อมที่ยังตอบคำถาม', level: 'extra',
        columns: ['A ถาม', 'B ตอบ', 'ความหมายจริง'],
        rows: [
          ['Is Mr. Wit in? คุณวิทย์อยู่ไหม', 'He\'s just left. เพิ่งออกไป', '**ไม่อยู่**'],
          ['Do you know the code? รู้รหัสไหม', 'You\'d better ask Fah. ถามฟ้าดีกว่า', '**ไม่รู้**'],
          ['Can we meet at two? พบกันบ่ายสองได้ไหม', 'I\'m free all afternoon. ว่างทั้งบ่าย', '**ได้**'],
          ['Did you like the film? ชอบหนังไหม', 'I fell asleep. ฉันหลับ', '**ไม่ค่อยชอบ**'],
          ['Will it rain? ฝนจะตกไหม', 'I hope not. หวังว่าไม่', '**ไม่อยากให้ตก**'],
          ['Is this seat taken? มีคนนั่งไหม', 'No, it\'s free. ไม่มี ว่าง', '**นั่งได้**']
        ]
      }
    ],
    traps: [
      { wrong: 'Don\'t you have a pen? ถ้ามีตอบ No, I have.', right: 'มีจริงตอบ **Yes, I do.** ดูความจริง ไม่ดูคำว่า don\'t' },
      { wrong: 'How long ถามความถี่', right: '**How long** นานเท่าไร ส่วนความถี่คือ **How often**' },
      { wrong: 'What is he like? ตอบ He likes football.', right: 'ถามลักษณะ ตอบ **He\'s friendly.** เขาเป็นมิตร คำ like ตรงนี้ไม่ได้แปลว่าชอบ' },
      { wrong: 'Could you tell me where the lift is? ตอบแค่ Yes, I could.', right: 'ต้องให้ข้อมูล **It\'s next to the stairs.** อยู่ข้างบันได' },
      { wrong: 'by the time แปลว่า ประมาณเวลา', right: 'แปลว่า**กว่าจะถึงตอนที่** เช่น By the time I arrived, he had left. ตอนฉันมาถึง เขาไปแล้ว' },
      { wrong: 'Is this seat taken? ตอบ Yes, please sit. เมื่อที่ว่าง', right: 'ว่างตอบ **No, it\'s free. Please sit down.** เชิญนั่ง' }
    ],
    check: [
      { q: 'Has she paid? ตอบสั้นว่าจ่ายแล้วอย่างไร', a: '**Yes, she has.**' },
      { q: 'In ten minutes ตอบคำถามใด', a: '**How soon / When** อีกสิบนาที' },
      { q: 'He called you, ___? เติม tag', a: '**didn\'t he** เพราะ called เป็นอดีต' },
      { q: 'What does he do? ถามอะไร', a: '**อาชีพ** เช่น He\'s an engineer. เขาเป็นวิศวกร' },
      { q: 'คำตอบขึ้นต้น Yes ตัดคำถามแบบใด', a: 'ตัดคำถาม **wh-** และ how ที่ขอข้อมูล' },
      { q: 'Aren\'t you tired? ถ้าไม่เหนื่อยตอบอย่างไร', a: '**No, I\'m not.** ไม่เหนื่อย' }
    ],
    quiz: [
      { q: 'A: How soon will the doctor be back? B: ___', choices: ['In half an hour.', 'Twice a week at this hospital.', 'For three years.', 'By motorcycle.'], answer: 0, why: 'แปล: อีกนานไหมหมอจะกลับมา อีกครึ่งชั่วโมง · ข้อสอง สัปดาห์ละสองครั้งที่โรงพยาบาลนี้ บอกความถี่ · ข้อสาม เป็นเวลาสามปี บอกระยะเวลา · ข้อสี่ โดยรถมอเตอร์ไซค์ บอกพาหนะ' },
      { q: 'A: ___ B: It\'s Napa\'s. She left it on the table.', choices: ['Who is on the table over there?', 'Where is the bag?', 'Whose bag is this?', 'What colour is it?'], answer: 2, why: 'แปล: กระเป๋าใคร ของนภา เธอลืมไว้บนโต๊ะ Napa\'s บอกเจ้าของ จึงใช้ Whose · ข้อแรก ใครอยู่บนโต๊ะตรงนั้น ถามคน · ข้อสอง กระเป๋าอยู่ที่ไหน ถามที่ · ข้อสี่ สีอะไร ถามสี' },
      { q: 'A: You haven\'t sent the report, have you? B: ___ I\'ll do it after lunch.', choices: ['Yes, I have.', 'No, I haven\'t.', 'Yes, I haven\'t sent it yet.', 'No, I don\'t.'], answer: 1, why: 'แปล: ยังไม่ได้ส่งรายงานใช่ไหม ยัง จะทำหลังอาหารกลางวัน · ข้อแรก ส่งแล้ว ขัดกับหลังช่อง · ข้อสาม ใช่ ฉันยังไม่ได้ส่ง แบบแปลไทย ผสม Yes กับปฏิเสธ · ข้อสี่ ไม่ ฉันไม่ทำ ใช้กริยาช่วยผิด' },
      { q: 'A: What is your new office like? B: ___', choices: ['I like working with my old team.', 'It moved last month.', 'I work there every day.', 'It\'s bright and quiet.'], answer: 3, why: 'แปล: สำนักงานใหม่เป็นอย่างไร สว่างและเงียบ What is ... like ถามลักษณะ · ข้อแรก ฉันชอบทำงานกับทีมเดิม บอกความชอบ · ข้อสอง มันย้ายเมื่อเดือนก่อน บอกเวลาที่ย้าย · ข้อสาม ฉันทำงานที่นั่นทุกวัน บอกความถี่' },
      { q: 'A: ___ B: Yes, there\'s one behind the post office.', choices: ['Where can I find the nearest ATM?', 'How far is the bank?', 'Is there an ATM near here?', 'Who uses that ATM?'], answer: 2, why: 'แปล: แถวนี้มีเอทีเอ็มไหม มี อยู่หลังไปรษณีย์ คำตอบมี Yes จึงตัดคำถาม wh- และ how ทั้งสามข้อ · ข้อแรก เอทีเอ็มใกล้สุดอยู่ที่ไหน · ข้อสอง ธนาคารไกลแค่ไหน · ข้อสี่ ใครใช้เอทีเอ็มนั้น' },
      { q: 'A: Could you tell me how much the fee is? B: ___', choices: ['It\'s at the second counter.', '200 baht per person.', 'Yes, I could tell it.', 'Until 4 p.m.'], answer: 1, why: 'แปล: ช่วยบอกได้ไหมว่าค่าธรรมเนียมเท่าไร คนละ 200 บาท · ข้อแรก อยู่ที่ช่องบริการที่สอง บอกที่ · ข้อสาม ได้ ฉันบอกได้ ตอบแค่ความสามารถ · ข้อสี่ จนถึงสี่โมงเย็น บอกเวลา' }
    ],
    summary: 'คำแรกของคำถามบอก**ชนิดคำตอบ** · yes/no ใช้**กริยาช่วยตัวเดิม** · ปฏิเสธและ tag ตอบ**ตามความจริง** · How long นาน How often บ่อย How soon อีกนานไหม · เลือกคำถามโดยดูชนิดข้อมูล ประธาน เวลา และบรรทัดถัดไป'
  },
  {
    slug: 'kp-english-4', chapterNo: 4, sectionType: 'chapter',
    title: 'บทสนทนายาว 5 ช่อง',
    kicker: 'บทที่ 4 · สถานการณ์จริงทีละบรรทัด',
    heroTitle: 'บทสนทนายาว 5 ช่อง',
    lead: 'อ่านทั้งบทเป็นเรื่องเดียว แล้วใช้บรรทัดก่อนและหลังแก้ทีละช่อง',
    goals: ['รู้ประโยคหลักของ 13 สถานการณ์', 'หาคนพูด สถานที่ และเป้าหมายได้จากสองบรรทัดแรก', 'แก้บทสนทนา 5 ช่องโดยใช้หลักฐานหน้าและหลัง', 'ตรวจทั้งเรื่องโดยไม่ให้ช่องหนึ่งขัดอีกช่อง'],
    story: [
      'บทสนทนายาวเหมือนสะพานที่ไม้หายไป 5 แผ่น เราไม่ต้องสร้างสะพานใหม่ แค่หาไม้ที่**ต่อแผ่นก่อนกับแผ่นหลัง**ได้พอดี',
      'ถ้าแผ่นหลังเป็น Yes, please ใช่ รบกวนด้วย แผ่นที่หายต้องเป็น**คำเสนอ** ถ้าแผ่นหลังเป็น 500 baht แผ่นที่หายต้อง**ถามราคา**',
      'สองบรรทัดแรกบอกฉาก เช่น Good morning, City Clinic คือโทรเข้าคลินิก พอรู้ฉากก็คาดได้ว่าจะถามวัน เวลา และชื่อ',
      'ช่องที่ยากให้ข้ามก่อน เมื่อช่องรอบ ๆ เต็มแล้ว เรื่องจะบอกคำตอบเอง'
    ],
    quick: [
      'อ่านบรรทัด**สถานการณ์**และทั้งบทหนึ่งรอบ ตอบ 3 อย่าง: ใคร ที่ไหน อยากได้อะไร',
      'แต่ละช่องดู**บรรทัดหลังก่อน** แล้วตรวจด้วยบรรทัดหน้า',
      'ใครเป็นคนพูดช่องนั้น เจ้าหน้าที่หรือลูกค้า ตัดคำพูด**ผิดบทบาท**',
      'หลังช่องเป็น **Yes/No** ช่องต้องเป็นคำถามใช่ไม่ คำขอ หรือคำเสนอ',
      'หลังช่องเป็น**ข้อมูล** ให้ย้อนหาคำถาม wh- หรือ how',
      'ข้อเท็จจริงเดิมห้ามขัดกัน เช่น วัน เวลา ราคา จำนวนคน',
      'ช่องยากข้ามก่อน เติมช่องง่ายครบแล้วกลับมา'
    ],
    formula: { label: 'แก้หนึ่งช่อง', value: 'บทบาท + บรรทัดหลัง + บรรทัดก่อน', note: 'บทบาท = ใครพูด เช่น เจ้าหน้าที่ ลูกค้า ผู้เช่า' },
    recall: [
      { label: 'appointment', value: '**นัดหมาย**' },
      { label: 'available', value: '**ว่าง มีให้ใช้**' },
      { label: 'fully booked', value: '**เต็ม จองหมด**' },
      { label: 'hold the line', value: '**ถือสายรอ**' },
      { label: 'deposit', value: '**เงินมัดจำ**' },
      { label: 'boarding', value: '**การขึ้นเครื่อง**' }
    ],
    blocks: [
      {
        type: 'steps', title: 'หน้าตาในข้อสอบและขั้นตอน 5 ช่อง',
        items: [
          { title: 'หน้าตา', desc: 'มี**บรรทัดบอกสถานการณ์** เช่น Situation: Malee is calling a dental clinic. (มาลีกำลังโทรหาคลินิกทันตกรรม) ตามด้วยบทพูดสองคน เว้น 5 ช่อง ช่องละ 4 ตัวเลือก' },
          { title: '1 อ่านสถานการณ์', desc: 'รู้ทันทีว่า**ใคร ที่ไหน อยากได้อะไร** แล้วอ่านข้ามช่องทั้งบทหนึ่งรอบ' },
          { title: '2 มองตัวเลือก', desc: 'เป็นคำถามหรือคำตอบ ใครควรเป็นคนพูด ตัด**ผิดบทบาท**' },
          { title: '3 มองหลังช่อง', desc: 'Yes/No คำขอบคุณ ราคา เวลา หรือการปฏิเสธ บอกชนิดของช่อง' },
          { title: '4 มองหน้าช่อง', desc: 'ต้องต่อจากคำพูดก่อนหน้า และไม่ถามสิ่งที่รู้แล้ว' },
          { title: '5 อ่านทั้งเรื่อง', desc: 'ตรวจ**วัน เวลา ราคา คน** ให้ไม่ขัดกันทั้งห้าช่อง' }
        ]
      },
      {
        type: 'table', title: '13 สถานการณ์ ประโยคเปิดและคำตอบ',
        columns: ['สถานการณ์', 'ประโยคและคำแปล', 'คำตอบที่เข้าคู่'],
        rows: [
          ['**นัดหมาย**', 'Would ten o\'clock suit you? สิบโมงสะดวกไหม', 'Yes, that\'s fine. ได้'],
          ['**โทรศัพท์**', 'May I speak to Mr. Korn? ขอสายคุณกร', 'Speaking. กำลังพูดอยู่ / Hold on, please. ถือสายรอ'],
          ['**ถามทาง**', 'How can I get to the museum? ไปพิพิธภัณฑ์อย่างไร', 'Go straight and turn left. ตรงไปแล้วเลี้ยวซ้าย'],
          ['**ร้านค้า**', 'Can I try it on? ขอลองใส่ได้ไหม', 'The fitting room is over there. ห้องลองอยู่ตรงนั้น'],
          ['**ร้านอาหาร**', 'Are you ready to order? พร้อมสั่งหรือยัง', 'Yes, I\'ll have the soup. ขอซุป'],
          ['**โรงแรม**', 'Do you have a reservation? จองไว้ไหม', 'Yes, under the name Arun. จองในชื่ออรุณ'],
          ['**สนามบิน**', 'How many bags are you checking in? โหลดกี่ใบ', 'Just one. ใบเดียว'],
          ['**เดินทาง**', 'Single or return? เที่ยวเดียวหรือไปกลับ', 'Return, please. ไปกลับ'],
          ['**วันหยุด**', 'How was your holiday? วันหยุดเป็นอย่างไร', 'It was great. We went to the beach. ดีมาก ไปทะเลมา'],
          ['**จราจร**', 'May I see your driving licence? ขอดูใบขับขี่', 'Here it is, officer. นี่ครับคุณตำรวจ'],
          ['**สัมภาษณ์งาน**', 'What are your strengths? จุดแข็งคืออะไร', 'I work well in a team. ทำงานเป็นทีมได้ดี'],
          ['**เคาน์เตอร์ราชการ**', 'How may I help you? ให้ช่วยอะไรไหม', 'I\'d like to renew my ID card. ต้องการต่อบัตรประชาชน'],
          ['**เช่าห้อง**', 'How much is the deposit? มัดจำเท่าไร', 'Two months\' rent. ค่าเช่าสองเดือน']
        ],
        explain: ['อ่านเป็นคู่ถามตอบ จะจำได้ง่ายกว่าท่องประโยคเดี่ยว']
      },
      {
        type: 'steps', title: 'ดูวิธีคิดทีละขั้น: หนึ่งช่อง',
        items: [
          { title: 'โจทย์', desc: 'Situation: Ploy is at a post office. (พลอยอยู่ที่ไปรษณีย์ ข้อมูลสมมติ) Ploy: I want to send this box to Trang. Clerk: ____ Ploy: By express, please. It must arrive tomorrow. (พลอย: อยากส่งกล่องนี้ไปตรัง ... พลอย: ขอส่งด่วน ต้องถึงพรุ่งนี้)' },
          { title: 'ตัวเลือก', desc: 'Where are you sending it? จะส่งไปที่ไหน / How would you like to send it? อยากส่งแบบไหน / How can I send it? ฉันจะส่งได้อย่างไร / When did you send it? ส่งไปเมื่อไร' },
          { title: 'บทบาท', desc: 'ช่องเป็นของพนักงาน ตัด How can I send it? เพราะเป็น**คำพูดของลูกค้า**' },
          { title: 'บรรทัดหลัง', desc: 'By express, please บอก**วิธีส่ง** คำถามจึงเป็น How ตัด Where และ When' },
          { title: 'บรรทัดก่อน', desc: 'พลอยบอก Trang ไปแล้ว ยืนยันว่าไม่ต้องถาม Where และกล่อง**ยังไม่ได้ส่ง** จึงไม่ใช่ When did' },
          { title: 'ตอบ', desc: '**How would you like to send it?** อ่านรวม: อยากส่งแบบไหน ขอส่งด่วน ต้องถึงพรุ่งนี้' }
        ]
      },
      {
        type: 'dialogue', title: 'ชุดที่ 1 ง่าย: นัดหมอฟันทางโทรศัพท์', intro: 'ลองทำเองก่อนดูเฉลย', situation: 'Malee is calling a dental clinic to make an appointment. (มาลีโทรนัดคลินิกทันตกรรม ข้อมูลสมมติ)',
        lines: [
          { who: 'Staff', text: 'Good morning, Riverside Dental Clinic. (1) ____', th: 'สวัสดีค่ะ คลินิกทันตกรรมริเวอร์ไซด์ ...' },
          { who: 'Malee', text: 'Yes, please. I\'d like to see Dr. Nok.', th: 'ค่ะ ฉันอยากพบหมอนก' },
          { who: 'Staff', text: '(2) ____', th: '...' },
          { who: 'Malee', text: 'Is Thursday morning possible?', th: 'เช้าวันพฤหัสได้ไหม' },
          { who: 'Staff', text: 'I\'m sorry, she\'s fully booked then. (3) ____', th: 'ขอโทษค่ะ ช่วงนั้นคิวเต็ม ...' },
          { who: 'Malee', text: 'That\'s fine. I\'m free after lunch on Thursdays.', th: 'ได้ วันพฤหัสหลังเที่ยงฉันว่าง' },
          { who: 'Staff', text: 'Two o\'clock, then. (4) ____', th: 'ถ้าอย่างนั้นบ่ายสอง ...' },
          { who: 'Malee', text: 'Malee Suksan. M-A-L-E-E.', th: 'มาลี สุขสันต์' },
          { who: 'Staff', text: 'Thank you. (5) ____', th: 'ขอบคุณค่ะ ...' },
          { who: 'Malee', text: 'I will. Goodbye.', th: 'ค่ะ สวัสดีค่ะ' }
        ],
        blanks: [
          { choices: ['How may I help you?', 'May I help you?', 'Is this your first visit?', 'Which doctor would you like to see?'], answer: 1, why: 'แปล: ให้ช่วยอะไรไหมคะ · หลังช่อง **Yes, please** รับข้อเสนอ ช่องจึงเสนอช่วย · How may I help you? ให้ช่วยอย่างไรดี ขอข้อมูล จึงไม่ตอบ Yes, please · Is this your first visit? มาครั้งแรกไหม ต้องตอบ Yes, it is · Which doctor ...? อยากพบหมอคนไหน ตอบชื่อหมอได้ แต่ไม่ขึ้นต้น Yes, please' },
          { choices: ['When would you like to come?', 'When did you last see her?', 'Why do you need to see her?', 'Would you like to come on Thursday morning?'], answer: 0, why: 'แปล: อยากมาเมื่อไร · หลังช่องเสนอ **Thursday morning** เป็นเวลา · When did you last see her? พบหมอครั้งล่าสุดเมื่อไร ถามอดีต · Why ...? ทำไมต้องพบหมอ ต้องตอบเหตุผล · Would you like ... Thursday morning? อยากมาเช้าวันพฤหัสไหม ถ้าถามแล้ว มาลีไม่ต้องขอเวลาเดิมซ้ำ และหมอคิวเต็ม' },
          { choices: ['How about Friday afternoon?', 'Would Thursday at ten suit you?', 'Would you like another doctor that morning?', 'How about Thursday afternoon?'], answer: 3, why: 'แปล: บ่ายวันพฤหัสดีไหม · ก่อนช่องเช้าเต็ม หลังช่อง That\'s fine และ **after lunch on Thursdays** · How about Friday afternoon? บ่ายวันศุกร์ดีไหม ผิดวัน · Would Thursday at ten suit you? พฤหัสสิบโมงสะดวกไหม ยังเป็นเช้าที่เต็ม · Would you like another doctor that morning? เช้านั้นพบหมอคนอื่นไหม ขัดกับหลังเที่ยง' },
          { choices: ['May I have your phone number?', 'Have you been here before?', 'May I have your full name?', 'Who is the appointment with?'], answer: 2, why: 'แปล: ขอชื่อเต็มค่ะ · หลังช่องบอก**ชื่อและสะกด** · May I have your phone number? ขอเบอร์โทร ต้องตอบเลข · Have you been here before? เคยมาไหม ต้องตอบใช่หรือไม่ · Who is the appointment with? นัดพบใคร ต้องตอบหมอนก ซึ่งบอกไปแล้ว' },
          { choices: ['Please come ten minutes early.', 'Please don\'t be late.', 'Would you like to come earlier?', 'Shall I call you on Wednesday?'], answer: 0, why: 'แปล: กรุณามาก่อนสิบนาที · หลังช่อง **I will** ตอบรับว่าจะทำ · Please don\'t be late. กรุณาอย่าสาย ต้องตอบ I won\'t · Would you like to come earlier? อยากมาเร็วกว่านี้ไหม ต้องตอบ would หรือ Yes, please · Shall I call you ...? ให้ฉันโทรหาวันพุธไหม คนทำคือพนักงาน มาลีจึงไม่ตอบ I will · ตรวจทั้งเรื่อง: เช้าเต็ม → บ่าย → สองโมง → ชื่อ → **มาก่อน** ต่อกันไม่ขัด' }
        ]
      },
      {
        type: 'dialogue', title: 'ชุดที่ 2 กลาง: เช็กอินที่สนามบิน', intro: 'ลองทำเองก่อนดูเฉลย', situation: 'Wit is checking in at the airport. (วิทย์กำลังเช็กอินที่สนามบิน ข้อมูลสมมติ)',
        lines: [
          { who: 'Agent', text: 'Good afternoon. (1) ____', th: 'สวัสดีค่ะ ...' },
          { who: 'Wit', text: 'Certainly. Here\'s my passport and here\'s my booking.', th: 'ได้ครับ นี่พาสปอร์ตและใบจอง' },
          { who: 'Agent', text: 'Thank you. (2) ____', th: 'ขอบคุณค่ะ ...' },
          { who: 'Wit', text: 'Just this one. I\'m carrying the small one with me.', th: 'ใบนี้ใบเดียว ใบเล็กถือขึ้นเครื่อง' },
          { who: 'Agent', text: 'I\'m afraid it\'s two kilos over the limit. (3) ____', th: 'เกรงว่าเกินกำหนดสองกิโล ...' },
          { who: 'Wit', text: 'OK. I\'ll put these books in my small bag.', th: 'ได้ ผมจะย้ายหนังสือไปใบเล็ก' },
          { who: 'Agent', text: 'It\'s fine now. (4) ____', th: 'ตอนนี้ผ่านแล้ว ...' },
          { who: 'Wit', text: 'An aisle seat, please. I often need to get up.', th: 'ขอติดทางเดิน ผมต้องลุกบ่อย' },
          { who: 'Agent', text: 'Here\'s your boarding pass. (5) ____', th: 'นี่บัตรขึ้นเครื่อง ...' },
          { who: 'Wit', text: 'Good. I still have time for a coffee.', th: 'ดีเลย ยังมีเวลาดื่มกาแฟ' }
        ],
        blanks: [
          { choices: ['Could I see your boarding pass?', 'May I ask where you are flying?', 'Could I see your travel documents?', 'Could you put your bag on the scale?'], answer: 2, why: 'แปล: ขอดูเอกสารเดินทางค่ะ · หลังช่อง **Certainly** รับคำขอ แล้วยื่นพาสปอร์ตกับใบจอง · Could I see your boarding pass? ขอดูบัตรขึ้นเครื่อง แต่บรรทัดท้ายเพิ่งให้บัตรนี้ · May I ask where you are flying? ขอถามว่าบินไปไหน ต้องตอบปลายทาง · Could you put your bag on the scale? ช่วยวางกระเป๋าบนตาชั่ง แต่วิทย์ยื่นเอกสาร' },
          { choices: ['How many bags are you checking in?', 'How many bags do you have in all?', 'Which bag are you taking on board?', 'How heavy is your bag?'], answer: 0, why: 'แปล: โหลดกระเป๋ากี่ใบ · หลังช่อง **Just this one** และใบเล็กถือเอง · How many bags do you have in all? มีกระเป๋าทั้งหมดกี่ใบ ต้องตอบสองใบ · Which bag are you taking on board? ถือใบไหนขึ้นเครื่อง คือใบเล็ก ไม่ใช่ใบนี้ · How heavy is your bag? กระเป๋าหนักเท่าไร ต้องตอบน้ำหนัก' },
          { choices: ['Please wait until we weigh it.', 'Could you add your books to it?', 'Could you check in the small bag, too?', 'Could you take some things out?'], answer: 3, why: 'แปล: ช่วยเอาของบางอย่างออกได้ไหม · ก่อนช่อง**หนักเกิน** หลังช่องย้ายหนังสือออก · Please wait until we weigh it. รอเราชั่งก่อน แต่รู้แล้วว่าเกินสองกิโล · Could you add your books to it? ช่วยใส่หนังสือเพิ่ม ยิ่งหนัก และหลังช่องเอาหนังสือออก · Could you check in the small bag, too? โหลดใบเล็กด้วย แต่วิทย์ตอบ OK แล้วย้ายของ ไม่ได้ส่งใบเล็กให้' },
          { choices: ['Do you have an aisle seat?', 'Window or aisle?', 'Is this seat taken?', 'Where did you sit last time?'], answer: 1, why: 'แปล: ริมหน้าต่างหรือทางเดิน · หลังช่องเลือก **aisle** และมี please คือขอ · Do you have an aisle seat? มีที่นั่งติดทางเดินไหม เป็นคำถามของผู้โดยสาร · Is this seat taken? ที่นี่มีคนนั่งไหม ต้องตอบใช่หรือไม่ · Where did you sit last time? ครั้งก่อนนั่งตรงไหน ถามอดีต ไม่ตอบด้วย please' },
          { choices: ['Boarding has already started.', 'You should go straight to the gate.', 'Boarding starts in two minutes.', 'Boarding starts in an hour.'], answer: 3, why: 'แปล: เริ่มขึ้นเครื่องอีกหนึ่งชั่วโมง · หลังช่อง Good และ**มีเวลา**ดื่มกาแฟ · Boarding has already started. เริ่มขึ้นเครื่องแล้ว · You should go straight to the gate. ควรตรงไปที่ประตูขึ้นเครื่อง · Boarding starts in two minutes. เริ่มอีกสองนาที ทั้งสามข้อขัดกับการมีเวลา' }
        ]
      },
      {
        type: 'dialogue', title: 'ชุดที่ 3 ระดับสอบ: เช่าห้อง', intro: 'มีตัวหลอกคำถามปฏิเสธและ mind ลองทำเองก่อน', situation: 'Fon is calling the owner of a room for rent. (ฝนโทรหาเจ้าของห้องเช่า ข้อมูลสมมติ)',
        lines: [
          { who: 'Fon', text: 'Hello. I\'m calling about the room you advertised. (1) ____', th: 'สวัสดีค่ะ โทรมาเรื่องห้องที่ลงประกาศ ...' },
          { who: 'Owner', text: 'Yes, it is. Someone came yesterday, but she didn\'t take it.', th: 'ค่ะ เมื่อวานมีคนมา แต่ไม่ได้เช่า' },
          { who: 'Fon', text: 'Great. (2) ____', th: 'ดีเลย ...' },
          { who: 'Owner', text: '4,500 a month, plus water and electricity.', th: 'เดือนละ 4,500 บวกค่าน้ำค่าไฟ' },
          { who: 'Fon', text: 'I see. (3) ____', th: 'เข้าใจแล้ว ...' },
          { who: 'Owner', text: 'A bed, a wardrobe and a desk. You\'d need your own fridge.', th: 'เตียง ตู้ โต๊ะ ตู้เย็นต้องมีเอง' },
          { who: 'Fon', text: 'Do you mind if I keep a cat?', th: 'ขอเลี้ยงแมวได้ไหม' },
          { who: 'Owner', text: '(4) ____ The last tenant\'s dog damaged the floor.', th: '... หมาของผู้เช่าคนก่อนทำพื้นเสีย' },
          { who: 'Fon', text: 'I understand. The cat can stay with my sister. (5) ____', th: 'เข้าใจค่ะ แมวอยู่กับพี่สาวได้ ...' },
          { who: 'Owner', text: 'I\'m at work until five, but any time after that is fine.', th: 'ฉันทำงานถึงห้าโมง หลังจากนั้นได้ตลอด' }
        ],
        blanks: [
          { choices: ['Is it still available?', 'Isn\'t it already taken?', 'Where is the room?', 'Has anyone rented it?'], answer: 0, why: 'แปล: ยังว่างไหม · หลังช่อง **Yes, it is** ต้องถามด้วย Is และข้อเท็จจริงคือยังไม่มีใครเช่า · Isn\'t it already taken? มีคนเช่าแล้วไม่ใช่หรือ ถ้าตอบ Yes, it is แปลว่ามีคนเช่าแล้ว ขัดเรื่อง · Where is the room? ห้องอยู่ที่ไหน ต้องตอบที่ · Has anyone rented it? มีใครเช่าหรือยัง ต้องตอบ has' },
          { choices: ['How large is it?', 'How long is the contract?', 'How many rooms are there?', 'How much is the rent?'], answer: 3, why: 'แปล: ค่าเช่าเท่าไร · หลังช่อง **4,500 a month** เป็นราคา · How large is it? ใหญ่แค่ไหน ถามขนาด · How long is the contract? สัญญานานเท่าไร · How many rooms are there? มีกี่ห้อง ถามจำนวนห้อง' },
          { choices: ['Who lived there before?', 'What furniture is there?', 'What do you need?', 'Which floor is it on?'], answer: 1, why: 'แปล: มีเฟอร์นิเจอร์อะไรบ้าง · หลังช่องเป็นรายการ**เตียง ตู้ โต๊ะ** · Who lived there before? ก่อนหน้านี้ใครอยู่ ถามคน · What do you need? คุณต้องการอะไร ซึ่งเจ้าของไม่ใช่คนหาห้อง · Which floor is it on? อยู่ชั้นไหน ถามชั้น' },
          { choices: ['Not at all.', 'No, I don\'t mind cats.', 'I\'m afraid I do.', 'Go ahead.'], answer: 2, why: 'แปล: เกรงว่าฉันขัดข้อง · mind = ขัดข้อง หลังช่องบอกว่าสัตว์เคยทำ**พื้นเสีย** และฝนจะฝากแมว จึงไม่อนุญาต · Not at all. ไม่ขัดข้องเลย · No, I don\'t mind cats. ไม่ ฉันไม่ว่าเรื่องแมว · Go ahead. เชิญเลย ทั้งสามข้ออนุญาต · ประหยัดเวลา: คำตอบช่องนี้ยืนยันด้วยบรรทัดถัดไปอีกหนึ่งบรรทัด ถ้าลังเล **อ่านต่อ** อย่าแปลตัวเลือกซ้ำ' },
          { choices: ['Would you like a cat?', 'What time do you get up?', 'Could I see the room tomorrow?', 'Did you see it?'], answer: 2, why: 'แปล: พรุ่งนี้ขอดูห้องได้ไหม · หลังช่องบอก**เวลาที่สะดวก** · Would you like a cat? อยากได้แมวไหม เสนอแมว · What time do you get up? ตื่นกี่โมง ถามเวลาตื่น · Did you see it? เห็นมันไหม ถามอดีต ไม่เข้ากับหลังห้าโมงได้ตลอด' }
        ]
      },
      { type: 'callout', tone: 'tip', level: 'extra', title: 'เช็กทั้งบทใน 30 วินาที', body: 'อ่านซ้ำเฉพาะบรรทัดที่มีช่อง แล้วถาม **คนนี้พูดได้ไหม · บรรทัดหลังตอบตรงไหม · ข้อเท็จจริงขัดไหม** · ถ้าสองตัวเลือกคล้ายกัน ให้ดูประธาน กริยาช่วย และคำบอกเวลา' },
      {
        type: 'table', title: 'โทรศัพท์ นัดหมาย ถามทาง', level: 'extra',
        columns: ['ประโยค', 'แปล', 'ใครพูดหรือใช้เมื่อ'],
        rows: [
          ['Who\'s calling, please?', 'ใครโทรมาคะ', 'ผู้รับสายถาม'],
          ['This is Nan from the bank.', 'นี่แนนจากธนาคาร', 'ผู้โทร ไม่ใช้ I am แทนในการแนะนำตัวทางสาย'],
          ['I\'ll put you through.', 'จะโอนสายให้', 'ผู้รับสาย'],
          ['The line is busy.', 'สายไม่ว่าง', 'ผู้รับสาย'],
          ['Would you like to leave a message? / Can I take a message?', 'จะฝากข้อความไหม / ให้รับข้อความไว้ไหม', 'คนที่ขอสายไม่อยู่'],
          ['Could you say that again, please?', 'ช่วยพูดอีกครั้งได้ไหม', 'ฟังไม่ทัน'],
          ['You have the wrong number.', 'โทรผิดแล้ว', 'ผู้รับสาย'],
          ['I\'m afraid I have to cancel.', 'เกรงว่าต้องยกเลิก', 'ยกเลิกนัด'],
          ['Could we make it Friday instead?', 'เปลี่ยนเป็นวันศุกร์ได้ไหม', 'เลื่อนนัด'],
          ['Take the second turning on the right.', 'เลี้ยวขวาที่ทางแยกที่สอง', 'บอกทาง'],
          ['You can\'t miss it.', 'เห็นแน่นอน หาไม่ยาก', 'บอกทาง'],
          ['I\'m a stranger here myself.', 'ฉันก็ไม่ใช่คนแถวนี้', 'ตอบว่าไม่รู้ทาง']
        ]
      },
      {
        type: 'table', title: 'ร้าน อาหาร โรงแรม เดินทาง', level: 'extra',
        columns: ['ประโยค', 'แปล', 'ตอบ'],
        rows: [
          ['I\'m just looking, thanks.', 'ขอดูก่อน ขอบคุณ', 'Let me know if you need help. ต้องการอะไรบอกได้'],
          ['Do you have this in a larger size?', 'มีไซซ์ใหญ่กว่านี้ไหม', 'I\'ll check. จะดูให้'],
          ['How would you like to pay?', 'จ่ายแบบไหน', 'In cash. / By card. เงินสด / บัตร'],
          ['Can I get a refund?', 'ขอคืนเงินได้ไหม', 'Do you have the receipt? มีใบเสร็จไหม'],
          ['A table for two, please.', 'ขอโต๊ะสองคน', 'This way, please. เชิญทางนี้'],
          ['How would you like your steak?', 'สเต๊กสุกแค่ไหน', 'Medium, please. สุกปานกลาง'],
          ['Could I have the bill, please?', 'เช็กบิลด้วย', 'I\'ll bring it right away. จะนำมาทันที'],
          ['What time is check-out?', 'เช็กเอาต์กี่โมง', 'By noon. ภายในเที่ยง'],
          ['The air conditioner isn\'t working.', 'แอร์ไม่ทำงาน', 'I\'ll send someone up. จะส่งคนขึ้นไป'],
          ['Where can I collect my luggage?', 'รับกระเป๋าที่ไหน', 'At Belt 3. สายพาน 3'],
          ['What\'s the purpose of your visit?', 'มาด้วยจุดประสงค์อะไร', 'Business. / Sightseeing. ธุระ / เที่ยว'],
          ['Is this train direct?', 'รถไฟนี้ตรงไหม', 'No, you have to change at Central. ต้องเปลี่ยนที่เซ็นทรัล']
        ]
      },
      {
        type: 'table', title: 'จราจร สัมภาษณ์ เคาน์เตอร์ เช่าห้อง', level: 'extra',
        columns: ['ประโยค', 'แปล', 'ตอบ'],
        rows: [
          ['You were driving over the speed limit.', 'คุณขับเร็วเกินกำหนด', 'I\'m sorry, officer. ขอโทษครับ'],
          ['There\'s been an accident ahead.', 'ข้างหน้ามีอุบัติเหตุ', 'Is there another way? มีทางอื่นไหม'],
          ['You can\'t park here.', 'จอดตรงนี้ไม่ได้', 'I\'ll move it now. จะเลื่อนเดี๋ยวนี้'],
          ['Tell me about yourself.', 'เล่าเรื่องตัวเอง', 'I\'ve worked in sales for three years. ทำงานขายมาสามปี'],
          ['Why do you want this job?', 'ทำไมอยากได้งานนี้', 'I\'d like to serve the public. อยากบริการประชาชน'],
          ['When can you start?', 'เริ่มงานได้เมื่อไร', 'Next month. เดือนหน้า'],
          ['Please take a queue number.', 'กรุณารับบัตรคิว', 'Where can I get one? รับที่ไหน'],
          ['Could you fill in this form?', 'ช่วยกรอกแบบฟอร์มนี้', 'Do I need to attach anything? ต้องแนบอะไรไหม'],
          ['When can I pick it up?', 'มารับได้เมื่อไร', 'In five working days. อีกห้าวันทำการ'],
          ['Is the deposit refundable?', 'มัดจำคืนไหม', 'Yes, if there\'s no damage. คืน ถ้าไม่มีความเสียหาย'],
          ['Are bills included?', 'รวมค่าน้ำค่าไฟไหม', 'No, they\'re separate. ไม่รวม แยกจ่าย']
        ]
      }
    ],
    traps: [
      { wrong: 'ทำทีละช่องจากบนลงล่าง โดยไม่อ่านบรรทัดหลัง', right: 'อ่าน**ทั้งบทก่อน** เพราะคำตอบช่อง 1 อาจยืนยันที่บรรทัด 4' },
      { wrong: 'Speaking. ทางโทรศัพท์แปลว่า กำลังมีคนพูดอยู่ ให้รอ', right: '**ฉันคือคนที่คุณขอสาย** กำลังพูดอยู่ ถ้าให้รอคือ Hold on' },
      { wrong: 'ตัวเลือกไหนใช้คำซ้ำกับบทมากที่สุดคือคำตอบ', right: 'คำซ้ำเป็น**ตัวหลอก**ได้ ต้องดูหน้าที่และข้อเท็จจริง' },
      { wrong: 'I\'m just looking. แปลว่า ฉันกำลังหาของหาย', right: 'ในร้านแปลว่า **ขอดูเฉย ๆ ยังไม่ต้องช่วย**' },
      { wrong: 'ลูกค้าพูดว่า How may I help you? ก็ได้ถ้าแปลเข้า', right: 'ตรวจ**บทบาท** ประโยคนี้เป็นของผู้ให้บริการ' }
    ],
    check: [
      { q: 'หลังช่องเป็น Yes, please. ช่องควรทำหน้าที่อะไร', a: '**เสนอ** ของหรือความช่วยเหลือ' },
      { q: 'หลังช่องเป็น In cash. ช่องถามอะไร', a: '**How would you like to pay?** จ่ายแบบไหน' },
      { q: 'fully booked แปลว่าอะไร', a: '**จองเต็มแล้ว**' },
      { q: 'I\'ll put you through. ใครพูด', a: '**ผู้รับสาย** จะโอนสายให้' },
      { q: 'สามอย่างที่ต้องรู้จากการอ่านรอบแรกคืออะไร', a: '**ใคร ที่ไหน อยากได้อะไร**' },
      { q: 'A table for two, please. พูดที่ไหน', a: '**ร้านอาหาร** ขอโต๊ะสองคน' }
    ],
    quiz: [
      { q: 'Receptionist: Good evening. ___ Guest: Yes, I booked a double room under the name Korn.', choices: ['Do you have a reservation?', 'How long will you be staying here?', 'Where is your room?', 'What is your name?'], answer: 0, why: 'แปล: จองไว้ไหม ครับ จองห้องคู่ในชื่อกร หลังช่องมี Yes และจองแล้ว ข้ออื่นเป็นคำถามข้อมูลซึ่งไม่ตอบด้วย Yes' },
      { q: 'Tourist: Excuse me, how can I get to the old market? Local: ___ Tourist: Oh, I\'ll ask someone else then. Thanks.', choices: ['It\'s five minutes on foot from here.', 'Go straight on.', 'Take bus number 8.', 'I\'m new here myself.'], answer: 3, why: 'แปล: ไปตลาดเก่าอย่างไร ฉันก็เพิ่งมาใหม่ งั้นจะถามคนอื่น บรรทัดหลังบอกว่าไม่ได้ข้อมูล อีกสามข้อให้ข้อมูลทาง จึงขัด' },
      { q: 'Customer: I bought this kettle here, but it doesn\'t work. Clerk: I\'m sorry about that. ___ Customer: Yes, here it is. I paid 690 baht.', choices: ['How much did you pay for it?', 'Do you have the receipt?', 'What is wrong with it?', 'Would you like a bag?'], answer: 1, why: 'แปล: กาต้มน้ำเสีย ขอโทษค่ะ มีใบเสร็จไหม มี นี่ จ่ายไป 690 หลังช่อง Yes, here it is คือยื่นของ ข้อแรกและสามขอข้อมูล ไม่ตอบ Yes ข้อสี่เสนอถุง ไม่ใช่ขอเอกสาร' },
      { q: 'Interviewer: ___ Applicant: I\'ve worked at a local bank for four years.', choices: ['Do you have any questions for us?', 'When can you start?', 'What experience do you have?', 'Why are you leaving?'], answer: 2, why: 'แปล: มีประสบการณ์อะไรบ้าง ทำงานธนาคารท้องถิ่นมาสี่ปี ข้ออื่นถามว่ามีคำถามไหม เริ่มงานเมื่อไร และเหตุที่ออก' },
      { q: 'Officer: You can\'t leave your car here. Driver: ___ Officer: Thank you. The car park is around the corner.', choices: ['I\'ll stay here all day, then.', 'I can\'t drive a car.', 'You\'re welcome.', 'Sorry, I\'ll move it.'], answer: 3, why: 'แปล: จอดตรงนี้ไม่ได้ ขอโทษ จะเลื่อนให้ ขอบคุณ ที่จอดอยู่หัวมุม หลังช่องขอบคุณและบอกที่จอด แปลว่าคนขับยอม ข้อแรกขัด ข้อสองบอกว่าขับรถไม่เป็น ขัดกับเรื่อง ข้อสามตอบคำขอบคุณเร็วไป' },
      { q: 'Secretary: Mr. Lek is out this morning. ___ Caller: No, thanks. I\'ll call back later.', choices: ['Would you like to leave a message?', 'May I ask who you would like to speak to?', 'When will you be back?', 'Is that Mr. Lek speaking?'], answer: 0, why: 'แปล: คุณเล็กไม่อยู่ จะฝากข้อความไหม ไม่เป็นไร จะโทรมาใหม่ No, thanks ปฏิเสธข้อเสนอ ข้อสองถามคนที่ขอสายซึ่งรู้แล้ว ข้อสามถามเวลากลับ ข้อสี่ขัดว่าเล็กไม่อยู่' }
    ],
    summary: 'อ่านทั้งบทหา **ใคร ที่ไหน อยากได้อะไร** · แต่ละช่องดู**บรรทัดหลัง** แล้วบรรทัดก่อน · ตัดผิดบทบาท ผิดชนิดคำตอบ และขัดข้อเท็จจริง · ช่องยากข้ามก่อน แล้วอ่านซ้ำเป็นเรื่องเดียว'
  },
  {
    slug: 'kp-english-13', chapterNo: 13, sectionType: 'chapter',
    title: 'ศัพท์: เดาจากบริบทและรากศัพท์',
    kicker: 'บทที่ 13 · ไม่รู้คำก็ยังตอบได้',
    heroTitle: 'ศัพท์: เดาจากบริบทและรากศัพท์',
    lead: 'ใช้คำใบ้รอบช่อง ขั้วบวกลบ และชิ้นส่วนของคำ เพื่อตัดตัวเลือก',
    goals: ['หาคำใบ้ 6 แบบในประโยค', 'ติดขั้ว + หรือ - ให้ช่องว่าง', 'ถอดหน้าคำ รากคำ ท้ายคำ', 'แยก closest กับ opposite และลองแทนคำ'],
    story: [
      'สมมติเดินเข้าร้านแล้วได้ยินว่า เอา ___ มาเช็ดพื้น เพราะน้ำหก แม้ไม่ได้ยินคำในช่อง เราก็รู้ว่าเป็นผ้าหรือไม้ถูพื้น คำว่า **เช็ด** กับ **น้ำหก** คือคำใบ้',
      'ข้อศัพท์ทำแบบเดียวกัน ก่อนดูตัวเลือกให้เดาเป็น**ภาษาไทย**ว่าช่องควรแปลว่าอะไร หรืออย่างน้อยเป็นบวกหรือลบ',
      'คำยาวแยกได้เหมือนรถไฟ **prefix** หน้าคำ **root** รากคำ **suffix** ท้ายคำ เช่น un + predict + able ไม่ + ทำนาย + ได้ = คาดเดาไม่ได้',
      'รากศัพท์ให้คำใบ้ บริบทเป็นผู้ตัดสิน ถ้าสองอย่างขัดกัน ให้**เชื่อบริบท**'
    ],
    quick: [
      'อ่านทั้งประโยค ขีด**คำใบ้** แล้วเดาไทยก่อนดูตัวเลือก',
      '**because, so, therefore** เหตุผล · **but, although, however** ตรงข้าม',
      '**such as, for example** ตัวอย่าง · **or, that is, means** คำนิยาม',
      'ติดขั้วช่อง **+ ดี, - ไม่ดี, ↑ เพิ่ม, ↓ ลด** แล้วตัดผิดขั้ว',
      'หน้าคำเปลี่ยนความหมาย: **un-, dis-** ไม่ · **re-** อีก · **pre-** ก่อน · **mis-** ผิด',
      'ท้ายคำบอกชนิดคำ: **-tion** นาม · **-ive** คุณศัพท์ · **-ize** กริยา',
      '**closest** เลือกความหมายใกล้ · **opposite** ต้องกลับขั้ว',
      'ลองแทนคำตอบทั้งประโยค ความหมายต้อง**ไม่ขัดตัวเอง**'
    ],
    formula: { label: 'ข้อศัพท์ 4 ขั้น', value: 'คำใบ้ → ขั้ว → เดาไทย → ลองแทน', note: 'ถ้ายังไม่รู้คำ ให้ถอดหน้าคำ รากคำ ท้ายคำ' },
    recall: [
      { label: 'context clue', value: '**คำใบ้จากบริบท** คำรอบช่อง' },
      { label: 'synonym', value: '**คำความหมายใกล้กัน**' },
      { label: 'antonym', value: '**คำตรงข้าม**' },
      { label: 'prefix', value: '**หน้าคำ** เปลี่ยนความหมาย' },
      { label: 'suffix', value: '**ท้ายคำ** บอกชนิดคำ' }
    ],
    blocks: [
      {
        type: 'steps', title: 'หน้าตาในข้อสอบ: ศัพท์จากบริบท',
        items: [
          { title: 'โจทย์', desc: 'ประโยคเดียว เว้นหนึ่งช่อง เช่น The road is ___, so drive slowly. (wet / dry / empty / new) หรือถาม closest / opposite in meaning' },
          { title: 'ตัวเลือก', desc: 'คำ**ชนิดเดียวกัน** 4 คำ ความหมายต่างกัน ทุกคำใส่ได้ตามไวยากรณ์' },
          { title: 'มองตัวเลือก', desc: 'แปลคำที่รู้ ติดขั้ว + หรือ - คำยาวให้ถอดชิ้นส่วน' },
          { title: 'มองหน้าช่อง', desc: 'The road is ถนนมีสภาพอย่างไร' },
          { title: 'มองหลังช่อง', desc: '**so drive slowly** จึงขับช้า แปลว่าถนนอันตราย → **wet** เปียก · dry แห้ง empty โล่ง new ใหม่ ไม่ใช่เหตุ' }
        ]
      },
      {
        type: 'table', title: 'คำใบ้ 6 แบบ',
        columns: ['แบบและคำสัญญาณ', 'วิธีเดา', 'ตัวอย่างและคำแปล'],
        rows: [
          ['**นิยาม** is, means, or, that is', 'ความหมายอยู่ข้าง ๆ', 'A refund, or money given back, takes a week. **refund** คือเงินคืน ใช้เวลาหนึ่งสัปดาห์'],
          ['**ตัวอย่าง** such as, including', 'หากลุ่มของตัวอย่าง', 'Beverages such as tea and juice are free. **เครื่องดื่ม** เช่นชาและน้ำผลไม้ฟรี'],
          ['**เหตุผล** because, so, as a result', 'ต่อเหตุกับผล', 'The road was flooded, so it was closed. ถนน**น้ำท่วม** จึงปิด'],
          ['**ตรงข้าม** but, although, unlike', 'กลับขั้วอีกส่วน', 'The old room was noisy, but this one is peaceful. ห้องเก่าเสียงดัง แต่ห้องนี้**สงบ**'],
          ['**คำใกล้เคียง** and, also, similarly', 'ไปทางเดียวกัน', 'She is honest and trustworthy. เธอซื่อสัตย์และ**ไว้ใจได้**'],
          ['**ใช้งาน** เวลา คน สถานที่', 'สิ่งนั้นทำอะไร', 'Use a ladder to reach the roof. ใช้**บันได**ขึ้นถึงหลังคา']
        ],
        explain: ['**or** เป็นคำนิยามได้ และแปลว่า หรือ ได้ด้วย ถ้ามีเครื่องหมายจุลภาคคั่นสองข้าง มักเป็นการอธิบายคำก่อนหน้า']
      },
      {
        type: 'table', title: 'หน้าคำ (prefix)',
        columns: ['หน้าคำ', 'แปล', 'ตัวอย่างและคำแปล'],
        rows: [
          ['un-, in-, im-, il-, ir-', 'ไม่', '**un**safe ไม่ปลอดภัย · **in**correct ไม่ถูก · **im**possible เป็นไปไม่ได้ · **il**legal ผิดกฎหมาย · **ir**regular ไม่ปกติ'],
          ['dis-, non-', 'ไม่ ตรงข้าม', '**dis**approve ไม่เห็นชอบ · **non**stop ไม่หยุด'],
          ['mis-', 'ผิด', '**mis**understand เข้าใจผิด · **mis**use ใช้ผิด'],
          ['re-', 'อีก กลับ', '**re**schedule จัดเวลาใหม่ · **re**build สร้างใหม่'],
          ['pre-, fore- / post-', 'ก่อน / หลัง', '**pre**pay จ่ายล่วงหน้า · **fore**cast พยากรณ์ · **post**pone เลื่อนไปภายหลัง'],
          ['over- / under-', 'เกิน / ต่ำกว่า', '**over**load บรรทุกเกิน · **under**paid ได้ค่าจ้างต่ำไป'],
          ['inter-, trans-, co-', 'ระหว่าง / ข้าม / ร่วม', '**inter**national ระหว่างประเทศ · **trans**fer โอนย้าย · **co**operate ร่วมมือ'],
          ['sub-, super-, anti-', 'ใต้ / เหนือ / ต้าน', '**sub**way รถใต้ดิน · **super**visor ผู้ควบคุมงาน · **anti**virus ต้านไวรัส'],
          ['mono-, bi-, tri-, multi-', '1 / 2 / 3 / หลาย', '**bi**lingual สองภาษา · **multi**purpose อเนกประสงค์']
        ],
        note: 'ไม่ใช่ทุก in- แปลว่าไม่ เช่น **include** รวม **invite** เชิญ ส่วน **invaluable** ประเมินค่าไม่ได้ จึงแปลว่ามีค่ามาก'
      },
      {
        type: 'table', title: 'รากคำ (root)',
        columns: ['ราก', 'แปล', 'ตัวอย่างและคำแปล'],
        rows: [
          ['spect / vis, vid', 'ดู / เห็น', 'in**spect** ตรวจ · **vis**ible มองเห็นได้ · e**vid**ence หลักฐาน'],
          ['port / mit, miss', 'ขน / ส่ง', 'ex**port** ส่งออก · sub**mit** ยื่น · dis**miss** ให้ออก'],
          ['dict / scrib, script', 'พูด / เขียน', 'pre**dict** ทำนาย · de**scrib**e บรรยาย'],
          ['duc, duct / struct', 'นำ / สร้าง', 'intro**duc**e แนะนำ · con**struct** ก่อสร้าง'],
          ['rupt / ject', 'แตก / โยน', 'inter**rupt** ขัดจังหวะ · re**ject** ปฏิเสธ'],
          ['cred / fid', 'เชื่อ / ไว้ใจ', 'in**cred**ible เหลือเชื่อ · con**fid**ent มั่นใจ · con**fid**ential เป็นความลับ'],
          ['bene / mal', 'ดี / เลว', '**bene**fit ประโยชน์ · **mal**function ทำงานผิดปกติ'],
          ['aqua, hydr / therm', 'น้ำ / ความร้อน', '**aqua**tic เกี่ยวกับน้ำ · **therm**ometer เครื่องวัดอุณหภูมิ'],
          ['bio / geo / graph, log', 'ชีวิต / โลก / เขียน ศึกษา', '**bio**logy ชีววิทยา · **geo**graphy ภูมิศาสตร์']
        ]
      },
      {
        type: 'table', title: 'ท้ายคำ (suffix)',
        columns: ['ท้ายคำ', 'บอกอะไร', 'ตัวอย่างและคำแปล'],
        rows: [
          ['-tion, -ment, -ness, -ity, -al', 'คำนาม (noun)', 'applica**tion** ใบสมัคร · pay**ment** การจ่าย · approv**al** การอนุมัติ'],
          ['-er, -or, -ist, -ant', 'ผู้ทำ', 'employ**er** นายจ้าง · applic**ant** ผู้สมัคร'],
          ['-ee', 'ผู้ถูกทำหรือผู้รับ', 'employ**ee** ลูกจ้าง · train**ee** ผู้รับการอบรม'],
          ['-ful / -less', 'มี / ไม่มี', 'help**ful** มีประโยชน์ · home**less** ไร้บ้าน'],
          ['-able, -ible', 'ทำได้', 'renew**able** ต่ออายุหรือหมุนเวียนได้'],
          ['-ive, -ous, -ic, -al', 'คุณศัพท์ (adjective)', 'effect**ive** ได้ผล · danger**ous** อันตราย'],
          ['-ize, -ify, -en', 'กริยา (verb) ทำให้', 'modern**ize** ทำให้ทันสมัย · short**en** ทำให้สั้น'],
          ['-ly', 'มักเป็นกริยาวิเศษณ์ (adverb)', 'urgent**ly** อย่างด่วน แต่ friend**ly** เป็น adjective'],
          ['-proof, -free', 'กัน / ปลอด', 'water**proof** กันน้ำ · sugar-**free** ไม่มีน้ำตาล']
        ]
      },
      {
        type: 'steps', title: 'ดูวิธีคิดทีละขั้น: คำใบ้สองชั้น',
        items: [
          { title: 'โจทย์', desc: 'Although the instructions seemed ____ at first, the officer explained them so well that everyone understood. · ตัวเลือก complicated / simple / brief / familiar' },
          { title: '1 ขีดคำใบ้', desc: 'เห็น **Although** แม้ว่า สองส่วนต้องกลับขั้ว และ at first ตอนแรก' },
          { title: '2 ติดขั้ว', desc: 'ส่วนหลังทุกคนเข้าใจ เป็น + ส่วนแรกจึงเป็น **-** เช่น เข้าใจยาก' },
          { title: '3 เดาไทย', desc: 'คำแนะนำดู**ยาก** ในตอนแรก' },
          { title: '4 ตัดตัวเลือก', desc: 'simple ง่าย brief สั้น familiar คุ้นเคย ไม่ขัดกับการเข้าใจ → **complicated** ซับซ้อน' },
          { title: '5 ลองแทน', desc: 'แปล: แม้คำแนะนำดูซับซ้อนตอนแรก เจ้าหน้าที่อธิบายดีจนทุกคนเข้าใจ ความหมายไม่ขัดกัน' }
        ]
      },
      {
        type: 'drill', title: 'ฝึก: ง่ายและกลาง',
        items: [
          { tag: 'ง่าย', q: 'Please speak ____ because the baby is sleeping.', th: 'กรุณาพูดเบา ๆ เพราะเด็กหลับ', choices: ['quickly', 'clearly', 'quietly', 'often'], answer: 2, why: '**เหตุผล** because เด็กหลับ ต้องพูดเบา · quickly เร็ว clearly ชัด often บ่อย' },
          { tag: 'ง่าย', q: 'This bag looks heavy, but it is actually very ____.', th: 'กระเป๋านี้ดูหนัก แต่จริง ๆ เบามาก', choices: ['large', 'light', 'new', 'strong'], answer: 1, why: '**ตรงข้าม** but กลับขั้วหนัก · large ใหญ่ new ใหม่ strong แข็งแรง' },
          { tag: 'ง่าย', q: 'We sell ____ such as desks and chairs.', th: 'เราขายเฟอร์นิเจอร์ เช่น โต๊ะและเก้าอี้', choices: ['furniture', 'clothing', 'medicine', 'food'], answer: 0, why: '**ตัวอย่าง** คือโต๊ะเก้าอี้ · clothing เสื้อผ้า medicine ยา food อาหาร' },
          { tag: 'ง่าย', q: 'The word "sleepless" means ____.', th: 'sleepless แปลว่า ไม่ได้นอน เช่น a sleepless night คืนที่ไม่ได้นอน', choices: ['very tired', 'sleeping well', 'needing a bed', 'without sleep'], answer: 3, why: '**ท้ายคำ** -less ไม่มี · very tired เหนื่อยมาก sleeping well นอนหลับดี needing a bed ต้องการเตียง' },
          { tag: 'กลาง', q: 'Unfortunately, the fire ____ three houses.', th: 'น่าเสียดาย ไฟทำลายบ้านสามหลัง', choices: ['protected', 'destroyed', 'decorated', 'improved'], answer: 1, why: 'Unfortunately น่าเสียดาย และ fire ไฟ เป็น**ขั้วลบ** · protected ปกป้อง decorated ตกแต่ง improved ทำให้ดีขึ้น' },
          { tag: 'กลาง', q: 'He is a reliable worker who always finishes on time. "reliable" is closest to ____.', th: 'เขาเป็นคนงานที่เชื่อถือได้ ทำเสร็จตรงเวลาเสมอ', choices: ['talkative', 'nervous', 'dependable', 'wealthy'], answer: 2, why: '**closest** คำใบ้ เสร็จตรงเวลาเสมอ → dependable พึ่งพาได้ · talkative ช่างพูด nervous ประหม่า wealthy รวย' },
          { tag: 'กลาง', q: 'Water is scarce in the dry season. The opposite of "scarce" is ____.', th: 'น้ำขาดแคลนในหน้าแล้ง', choices: ['plentiful', 'rare', 'clean', 'expensive'], answer: 0, why: '**opposite** scarce ขาดแคลน กลับเป็น**มีมาก** · rare หายากเป็นคำใกล้เคียง จึงเป็นตัวหลอก clean สะอาด expensive แพง' },
          { tag: 'กลาง', q: 'The sign was illegible. "illegible" means ____.', th: 'ป้ายอ่านไม่ออก', choices: ['against the law', 'impossible to read', 'easy to find', 'very old'], answer: 1, why: '**ถอดคำ** il- ไม่ + leg อ่าน + -ible ได้ = อ่านไม่ออก · against the law ผิดกฎหมาย เป็นความหมายของ illegal ซึ่งสะกดคล้าย · easy to find หาง่าย very old เก่ามาก' }
        ]
      },
      {
        type: 'drill', title: 'ฝึก: ระดับสอบ',
        items: [
          { tag: 'ระดับสอบ', q: 'The company had to ____ its staff because orders had fallen by half.', th: 'บริษัทต้องลดพนักงานเพราะยอดสั่งลดลงครึ่งหนึ่ง', choices: ['promote', 'welcome', 'praise', 'reduce'], answer: 3, why: 'ยอดสั่งลดครึ่งเป็น**เหตุ** · promote เลื่อนตำแหน่ง welcome ต้อนรับ praise ชมเชย ไม่ใช่ผลของยอดสั่งที่ลดลง' },
          { tag: 'ระดับสอบ', q: 'The figures in the two reports are inconsistent: one says 50 and the other says 80. "inconsistent" is closest to ____.', th: 'ตัวเลขสองรายงานไม่สอดคล้อง ฉบับหนึ่งว่า 50 อีกฉบับว่า 80', choices: ['in agreement', 'not matching', 'hard to count', 'out of date'], answer: 1, why: 'หลัง**เครื่องหมาย :** เป็นคำอธิบาย ตัวเลขไม่ตรง → not matching ไม่ตรงกัน · in agreement ตรงกัน hard to count นับยาก out of date ล้าสมัย' },
          { tag: 'ระดับสอบ', q: 'Her prediction proved ____; every event happened just as she had said.', th: 'คำทำนายของเธอแม่นยำ ทุกเหตุการณ์เกิดตามที่พูด', choices: ['accurate', 'harmful', 'doubtful', 'costly'], answer: 0, why: 'หลังเครื่องหมาย ; บอกว่า**เกิดตามที่พูดทุกอย่าง** → accurate แม่นยำ · harmful เป็นอันตราย doubtful น่าสงสัย costly ราคาสูง เป็น adjective แม้ลงท้าย -ly' }
        ]
      },
      { type: 'callout', level: 'extra', tone: 'tip', title: 'เช็กเร็วข้อศัพท์', body: '1 ขีด **closest / opposite / NOT** · 2 หา but because so · 3 ติดขั้ว · 4 ตัดตัวเลือก · 5 ลองแทน · ถ้าเหลือสองคำที่ความหมายใกล้กัน ให้ดู**คำข้างเคียง** (บท 14) เพราะคำนามบางคำไปกับกริยาบางคำเท่านั้น' },
      {
        type: 'table', title: 'คำใกล้เคียงและตรงข้ามพื้นฐาน', level: 'extra',
        columns: ['คำ', 'ใกล้เคียง', 'ตรงข้าม'],
        rows: [
          ['enough พอ', 'sufficient, adequate', 'insufficient ไม่พอ'],
          ['begin เริ่ม', 'start, launch', 'end, conclude จบ'],
          ['big ใหญ่', 'large, huge', 'tiny เล็กมาก'],
          ['important สำคัญ', 'significant, essential', 'minor เล็กน้อย'],
          ['correct ถูก', 'accurate, right', 'wrong, incorrect ผิด'],
          ['careful ระวัง', 'cautious', 'careless ประมาท'],
          ['harm ทำร้าย', 'damage, injure', 'protect ปกป้อง'],
          ['allow อนุญาต', 'permit', 'forbid, prohibit ห้าม'],
          ['show แสดง', 'reveal, display', 'hide, conceal ซ่อน'],
          ['rich รวย', 'wealthy, well-off', 'poor ยากจน'],
          ['help ช่วย', 'assist, aid', 'hinder ขัดขวาง'],
          ['get ได้รับ', 'receive, obtain', 'lose เสียไป']
        ]
      },
      {
        type: 'table', title: 'คำบวกและคำลบที่ช่วยติดขั้ว', level: 'extra',
        columns: ['ขั้ว', 'คำสัญญาณ', 'คำตอบแบบที่เข้ากัน'],
        rows: [
          ['**+**', 'fortunately โชคดี, thanks to เพราะ (ดี), succeed สำเร็จ', 'improve ดีขึ้น, benefit ประโยชน์, reliable เชื่อถือได้'],
          ['**-**', 'unfortunately โชคร้าย, suffer ประสบ, fail ล้มเหลว', 'damage เสียหาย, shortage ขาดแคลน, delay ล่าช้า'],
          ['**↑**', 'more มากขึ้น, rise เพิ่ม, growing โตขึ้น', 'increase, expand ขยาย, boost กระตุ้น'],
          ['**↓**', 'less น้อยลง, only เพียง, half ครึ่ง', 'decrease, reduce, decline ลด'],
          ['**กลับขั้ว**', 'although, despite, however, yet', 'ตรงข้ามกับอีกส่วน'],
          ['**ขั้วเดิม**', 'and, also, moreover, as well as', 'ทางเดียวกับอีกส่วน']
        ],
        note: 'ราคาหรืออาชญากรรมที่**ลดลง**อาจเป็นเรื่องดี จึงแยกขั้วดีเลวกับทิศขึ้นลงออกจากกัน'
      }
    ],
    traps: [
      { wrong: 'invaluable มี in- แปลว่าไม่ จึงแปลว่าไม่มีค่า', right: '**invaluable** ไม่อาจประเมินค่าได้ คือมีค่ามาก ส่วนไม่มีค่าคือ **worthless**' },
      { wrong: 'เห็น opposite แต่ตอบคำใกล้เคียง', right: 'ขีดใต้ **opposite** และแปลโจทย์ก่อน คำใกล้เคียงถูกใส่เป็นตัวหลอก' },
      { wrong: 'ลงท้าย -ly ต้องเป็น adverb', right: '**costly, friendly, lively** เป็น adjective เช่น a costly mistake ความผิดพลาดที่เสียหายมาก' },
      { wrong: 'employer กับ employee แปลว่าลูกจ้างทั้งคู่', right: '**employer** นายจ้าง **employee** ลูกจ้าง' },
      { wrong: 'decrease เป็นคำลบเสมอ', right: 'ดูเรื่อง ถ้า crime decreased **อาชญากรรมลดลง** เป็นเรื่องดี' }
    ],
    check: [
      { q: 'although บอกคำใบ้แบบใด', a: '**ตรงข้าม** กลับขั้วอีกส่วน' },
      { q: 'such as ช่วยหาอะไร', a: '**ชื่อกลุ่ม** ของตัวอย่าง' },
      { q: 'unpredictable ถอดได้อย่างไร', a: '**un-** ไม่ + predict ทำนาย + **-able** ได้ = คาดเดาไม่ได้' },
      { q: 'ท้าย -ize บอกคำชนิดใด', a: '**กริยา** ทำให้เป็น เช่น modernize' },
      { q: 'trainee คือคนสอนหรือคนเรียน', a: '**ผู้รับการอบรม** เพราะ -ee คือผู้รับ' },
      { q: 'plentiful ตรงข้ามกับคำใด', a: '**scarce** ขาดแคลน' }
    ],
    quiz: [
      { q: 'The path was so ___ that several people slipped and fell.', choices: ['wide', 'beautiful', 'slippery', 'straightforward'], answer: 2, why: 'แปล: ทางลื่นมากจนหลายคนลื่นล้ม คำใบ้คือ slipped and fell · wide กว้าง beautiful สวย straightforward ตรงไปตรงมา' },
      { q: 'Choose the word closest in meaning to "permit" in "The rules do not permit smoking."', choices: ['allow', 'require', 'prohibit', 'mention'], answer: 0, why: 'แปล: กฎไม่อนุญาตให้สูบ permit = allow อนุญาต require บังคับ prohibit ห้ามเป็นคำตรงข้าม mention กล่าวถึง' },
      { q: 'Unlike his careless brother, Tan is very ___ and checks everything twice.', choices: ['lazy', 'thoughtless', 'generous', 'cautious'], answer: 3, why: 'แปล: ไม่เหมือนพี่ที่ประมาท แทนระมัดระวังและตรวจทุกอย่างสองครั้ง Unlike กลับขั้ว lazy ขี้เกียจ thoughtless ไม่คิด generous ใจกว้าง' },
      { q: 'The word "prearranged" most likely means ___.', choices: ['cancelled after the meeting', 'planned in advance', 'badly organized', 'arranged again'], answer: 1, why: 'pre- ก่อน + arrange จัด = วางไว้ล่วงหน้า ข้อแรกคือยกเลิกภายหลัง ข้อสามคือจัดไม่ดี mis- หรือ dis- ข้อสี่คือ rearranged ใช้ re-' },
      { q: 'The charity gives ___, such as rice, soap and blankets, to flood victims.', choices: ['supplies', 'instructions', 'opinions', 'transportation'], answer: 0, why: 'แปล: องค์กรการกุศลให้สิ่งของ เช่น ข้าว สบู่ ผ้าห่ม แก่ผู้ประสบน้ำท่วม ตัวอย่างเป็นสิ่งของ instructions คำสั่ง opinions ความเห็น transportation การขนส่ง' },
      { q: 'Choose the word opposite in meaning to "flexible" in "Our hours are flexible."', choices: ['changeable', 'adjustable', 'fixed', 'long'], answer: 2, why: 'แปล: เวลาทำงานของเรายืดหยุ่น ตรงข้ามคือ fixed ตายตัว changeable และ adjustable แปลว่าเปลี่ยนหรือปรับได้ จึงใกล้เคียง long ยาว' }
    ],
    summary: 'หา**คำใบ้** ติด**ขั้ว** เดาไทย แล้ว**ลองแทน** · หน้าคำเปลี่ยนความหมาย ท้ายคำบอกชนิด · although กลับขั้ว because ต่อเหตุผล such as บอกกลุ่ม · closest กับ opposite ต้องขีดก่อน'
  },
  {
    slug: 'kp-english-14', chapterNo: 14, sectionType: 'chapter',
    title: 'ศัพท์: คำคู่และสำนวน',
    kicker: 'บทที่ 14 · คำไหนไปกับคำไหน',
    heroTitle: 'ศัพท์: คำคู่และสำนวน',
    lead: 'จำคำเป็นคู่หรือเป็นก้อน เพื่อเลือกระหว่างคำที่แปลไทยเหมือนกัน',
    goals: ['ใช้คำคู่กริยากับนาม เช่น make a decision', 'จับคู่กริยา คุณศัพท์ กับบุพบท', 'เข้าใจ phrasal verb และสำนวนพื้นฐาน', 'แยกคู่คำที่หน้าตาหรือคำแปลใกล้กัน'],
    story: [
      'ภาษาไทยพูดว่า **ตักบาตร** และ **ใส่บาตร** แต่ไม่พูดว่า เทบาตร ทั้งที่แปลแล้วพอเข้าใจ คำบางคำเกิดมาคู่กัน',
      'อังกฤษก็เช่นกัน ตัดสินใจคือ **make** a decision ไม่ใช่ do a decision แม้ make และ do แปลไทยว่า ทำ เหมือนกัน คู่แบบนี้เรียกว่า **collocation** คำที่ไปด้วยกัน',
      'บางก้อนแปลทีละคำไม่ได้ เช่น **call off** ไม่ได้แปลว่าเรียกออก แต่คือยกเลิก เรียกว่า **phrasal verb** กริยา + คำเล็ก',
      'ดังนั้นให้จดศัพท์เป็นก้อน ไม่ใช่คำเดี่ยว เช่น จด **apply for a job** สมัครงาน ไม่จดแค่ apply'
    ],
    quick: [
      '**make** a decision, a mistake, progress, an appointment',
      '**do** homework, research, business, your best',
      '**take** a break, notes, part in · **give** a speech, advice, permission',
      '**meet** a deadline, requirements · **reach** an agreement, a goal',
      '**responsible for** รับผิดชอบ · **familiar with** คุ้นเคย · **aware of** รู้ตัว',
      '**put off** เลื่อน · **call off** ยกเลิก · **carry out** ดำเนินการ',
      '**borrow** ยืมมา · **lend** ให้ยืม · **affect** ส่งผล · **effect** ผล',
      'ตัวเลือกแปลเหมือนกัน ให้ดู**คำหลังและบุพบท**'
    ],
    formula: { label: 'จดเป็นก้อน', value: 'กริยา + นาม · คุณศัพท์ + บุพบท', note: 'บุพบท = คำเล็กเช่น for with of ที่เชื่อมไปหาคำนาม' },
    recall: [
      { label: 'collocation', value: '**คำคู่** ที่ใช้ด้วยกันตามธรรมชาติ' },
      { label: 'phrasal verb', value: '**กริยา + คำเล็ก** ความหมายใหม่' },
      { label: 'idiom', value: '**สำนวน** แปลทีละคำไม่ได้' },
      { label: 'preposition', value: '**บุพบท** เช่น for of with' },
      { label: 'object', value: '**กรรม** สิ่งที่ถูกทำ' }
    ],
    blocks: [
      {
        type: 'steps', title: 'หน้าตาในข้อสอบ: คำคู่และสำนวน',
        items: [
          { title: 'โจทย์', desc: 'ประโยคเดียว คำในช่องต้องไปกับ**คำข้าง ๆ** เช่น Please ___ attention to the sign. (make / pay / do / give up)' },
          { title: 'ตัวเลือก', desc: 'มีสามหน้าตา: กริยาที่แปลใกล้กัน · คำเล็ก off out up down · คำสะกดคล้าย affect effect' },
          { title: 'มองตัวเลือก', desc: 'แปลไทยเหมือนกันแปลว่าวัด**คำคู่** ไม่ใช่วัดคำแปล' },
          { title: 'มองหน้าช่อง', desc: 'มี Please จึงใช้กริยา V1' },
          { title: 'มองหลังช่อง', desc: '**attention** ไปกับ **pay** → Please pay attention to the sign. กรุณาใส่ใจป้าย · give up คือเลิก' }
        ]
      },
      {
        type: 'table', title: 'กริยา + คำนาม: 8 คู่หลัก', columns: ['คำคู่', 'แปลและจุดสังเกต', 'ประโยคและคำแปล'], explain: ['**do** มักเป็นงานหรือกิจกรรม ส่วน **make** มักเกิดผลใหม่ แต่มีข้อยกเว้นจึงต้องจำเป็นก้อน คู่ที่เหลืออยู่ในส่วนเพิ่มเติม'],
        rows: [
          ['**make** a decision', 'ตัดสินใจ', 'We must make a decision today. เราต้องตัดสินใจวันนี้'],
          ['**make** a mistake', 'ทำผิดพลาด', 'I made a mistake. ฉันทำผิดพลาด'],
          ['**do** research', 'ทำวิจัย ค้นคว้า', 'They do research on rice. พวกเขาวิจัยเรื่องข้าว'],
          ['**take** action', 'ลงมือจัดการ', 'The office took action. สำนักงานลงมือจัดการ'],
          ['**give** permission', 'ให้อนุญาต', 'She gave permission to leave. เธออนุญาตให้ออกไป'],
          ['**pay** attention', 'ใส่ใจ', 'Pay attention to the sign. ใส่ใจป้าย'],
          ['**meet** a deadline', 'ส่งทันกำหนด', 'We met the deadline. เราส่งทันกำหนด'],
          ['**reach** an agreement', 'ตกลงกันได้', 'They reached an agreement. พวกเขาตกลงกันได้']
        ]
      },
      {
        type: 'table', title: 'คุณศัพท์หรือกริยา + บุพบท: 8 ก้อนหลัก', columns: ['ก้อน', 'แปล', 'ประโยคและคำแปล'],
        rows: [
          ['responsible **for**', 'รับผิดชอบ', 'She is responsible for training. เธอดูแลการอบรม'],
          ['familiar **with**', 'คุ้นกับ', 'I\'m familiar with it. ฉันคุ้นกับมัน'],
          ['aware **of**', 'รู้ตัว รู้ถึง', 'He is aware of the risk. เขารู้ถึงความเสี่ยง'],
          ['interested **in**', 'สนใจ', 'I\'m interested in law. ฉันสนใจกฎหมาย'],
          ['eligible **for**', 'มีสิทธิ', 'You are eligible for leave. คุณมีสิทธิลา'],
          ['due **to**', 'เนื่องจาก', 'There was a delay due to rain. มีความล่าช้าเพราะฝน'],
          ['comply **with**', 'ปฏิบัติตาม', 'Please comply with the rules. กรุณาปฏิบัติตามกฎ'],
          ['depend **on**', 'ขึ้นกับ', 'It depends on the weather. ขึ้นกับอากาศ']
        ]
      },
      {
        type: 'table', title: 'Phrasal verb: 8 ก้อนหลัก', columns: ['ก้อน', 'แปล', 'ประโยคและคำแปล'], note: 'ลำดับคำ: Fill **it** in. กรอกมัน ถ้ากรรมเป็นสรรพนาม ให้ไว้กลางสำหรับก้อนที่แยกได้',
        rows: [
          ['put off', 'เลื่อน', 'They put off the trip. พวกเขาเลื่อนทริป'],
          ['call off', 'ยกเลิก', 'The trip was called off. ทริปถูกยกเลิก'],
          ['carry out', 'ดำเนินการ', 'We carried out the plan. เราดำเนินการตามแผน'],
          ['fill in (= fill out)', 'กรอก', 'Fill in this form. กรอกแบบฟอร์มนี้'],
          ['look after', 'ดูแล', 'He looks after his mother. เขาดูแลแม่'],
          ['look into', 'ตรวจสอบ', 'We are looking into it. เรากำลังตรวจสอบ'],
          ['run out of', 'หมด', 'We ran out of paper. กระดาษหมด'],
          ['turn down', 'ปฏิเสธ หรือหรี่เสียง', 'He turned down the offer. เขาปฏิเสธข้อเสนอ']
        ]
      },
      {
        type: 'table', title: 'คู่คำที่สับสน: 4 คู่หลัก', columns: ['คำ', 'ต่างกันตรงไหน', 'ประโยคและคำแปล'],
        rows: [
          ['**borrow**', 'ยืมมา ใช้ from', 'Can I borrow it? ขอยืมได้ไหม'],
          ['**lend**', 'ให้ยืม ใช้ to', 'Please lend it to me. ให้ฉันยืมหน่อย'],
          ['**affect**', 'กริยา ส่งผล', 'Rain affects sales. ฝนส่งผลต่อยอดขาย'],
          ['**effect**', 'นาม ผล', 'The rain had an effect on sales. ฝนมีผลต่อยอดขาย'],
          ['**advice**', 'นามนับไม่ได้ คำแนะนำ', 'I need a piece of advice. ฉันต้องการคำแนะนำหนึ่งข้อ'],
          ['**advise**', 'กริยา แนะนำ', 'They advised me to wait. พวกเขาแนะนำให้ฉันรอ'],
          ['**raise**', 'ยก เพิ่ม มีกรรม', 'They raised the price. พวกเขาขึ้นราคา'],
          ['**rise** (อดีต rose)', 'ขึ้น ไม่มีกรรม', 'The price rose. ราคาขึ้น']
        ]
      },
      {
        type: 'steps', title: 'ดูวิธีคิดทีละขั้น: คำแปลเหมือนกัน',
        items: [
          { title: 'โจทย์', desc: 'The change had little ____ on our daily work. · ตัวเลือก affect / effect / effort / afford' },
          { title: 'มองตัวเลือก', desc: 'หน้าตาคล้ายกันทุกคำ affect กับ effect แปลไทยใกล้กัน จึงวัด**ชนิดคำและคำข้างเคียง**' },
          { title: 'ดูหน้าช่อง', desc: 'little น้อย ในตำแหน่งนี้ขยาย**คำนาม** ตัด affect และ afford มีเงินพอ ซึ่งเป็นกริยา' },
          { title: 'ดูหลังช่อง', desc: 'มี **on** คู่กับ effect ส่วน effort ความพยายาม ไม่เข้ากับ on our daily work' },
          { title: 'ตอบและตรวจ', desc: '**effect** · แปล: การเปลี่ยนมีผลต่องานประจำวันน้อย' },
          { title: 'เช็กเวลา', desc: 'ตัวเลือกแปลใกล้กัน ให้เลื่อนสายตาไป**หลังช่อง** 3 คำ ดูคำนามและบุพบทก่อนแปล' }
        ]
      },
      {
        type: 'drill', title: 'ฝึก: ง่ายและกลาง',
        items: [
          { tag: 'ง่าย', q: 'You need to ____ a decision today.', th: 'คุณต้องตัดสินใจวันนี้', choices: ['do', 'get', 'make', 'put'], answer: 2, why: 'ข้างหลังคือ **decision** · do แปลว่าทำเหมือนกัน แต่ไม่คู่กับ decision get ได้ put วาง ก็ไม่คู่' },
          { tag: 'ง่าย', q: 'Mr. Dam is ____ for the budget.', th: 'คุณดำรับผิดชอบงบ', choices: ['familiar', 'responsible', 'capable', 'aware'], answer: 1, why: 'มี **for** · familiar คุ้นเคย ใช้ with ส่วน capable สามารถ และ aware รู้ตัว ใช้ of' },
          { tag: 'ง่าย', q: 'We ran ____ of paper, so I bought some.', th: 'กระดาษหมด ฉันจึงซื้อมา', choices: ['out', 'in', 'up', 'over'], answer: 0, why: '**run out of** = หมด มี of ตามหลัง และต้องซื้อเพิ่ม · run in, run up, run over ไม่ใช้กับ of ในความหมายว่าหมด' },
          { tag: 'กลาง', q: 'The library will ____ you a laptop for a week.', th: 'ห้องสมุดจะให้คุณยืมแล็ปท็อปหนึ่งสัปดาห์', choices: ['borrow', 'hire', 'rent from', 'lend'], answer: 3, why: 'ของ**ออกจากห้องสมุด** และมีกรรมสองตัว you กับ laptop · borrow ยืมมา hire จ้างหรือเช่า rent from เช่าจาก' },
          { tag: 'กลาง', q: 'The company will ____ its prices in May.', th: 'บริษัทจะขึ้นราคาในพฤษภาคม', choices: ['rise', 'grow up', 'raise', 'go up'], answer: 2, why: 'มีกรรม **its prices** · rise และ go up ขึ้น ไม่มีกรรม grow up คือโตขึ้นของคน' },
          { tag: 'กลาง', q: 'The match was ____ and the ticket money was returned because there would be no new date.', th: 'การแข่งถูกยกเลิกและคืนเงิน เพราะจะไม่มีวันใหม่', choices: ['put off', 'called off', 'carried out', 'set up'], answer: 1, why: '**ไม่มีวันใหม่และคืนเงิน** · put off เลื่อน carried out ดำเนินการ set up จัดตั้ง' },
          { tag: 'กลาง', q: 'Could you ____ me the way to the station?', th: 'ช่วยบอกทางไปสถานีได้ไหม', choices: ['say', 'speak', 'talk', 'tell'], answer: 3, why: 'มีกรรมเป็นคน **me** ตามทันที · say พูดสิ่ง speak พูดภาษา talk สนทนา ไม่ตามด้วยคนทันทีแบบนี้' }
        ]
      },
      {
        type: 'drill', title: 'ฝึก: ระดับสอบ คู่คำ + บริบท',
        items: [
          { tag: 'ระดับสอบ', q: 'Only applicants who ____ all the requirements will be interviewed.', th: 'เฉพาะผู้สมัครที่ครบข้อกำหนดจะได้สัมภาษณ์', choices: ['reach', 'meet', 'catch', 'join'], answer: 1, why: 'ข้างหลัง **requirements** คู่กับ meet ผ่านตามข้อกำหนด · reach ใช้กับ goal agreement catch จับ join เข้าร่วม' },
          { tag: 'ระดับสอบ', q: 'The police are looking ____ the cause of the accident.', th: 'ตำรวจกำลังตรวจสอบสาเหตุอุบัติเหตุ', choices: ['after', 'up to', 'into', 'forward to'], answer: 2, why: 'ตำรวจกับ**สาเหตุ** → look into ตรวจสอบ · look after ดูแล look up to เคารพ look forward to ตั้งตารอ' },
          { tag: 'ระดับสอบ', q: 'All staff must comply ____ the new safety rules.', th: 'พนักงานทุกคนต้องปฏิบัติตามกฎความปลอดภัยใหม่', choices: ['with', 'to', 'for', 'on'], answer: 0, why: 'comply ไปกับ **with** เสมอในความหมายปฏิบัติตาม · to ไปยัง for สำหรับ on บน ไม่คู่กับ comply' }
        ]
      },
      { type: 'callout', level: 'extra', tone: 'tip', title: 'สมุดคำคู่ 3 ช่อง', body: 'จด **ก้อน · แปลไทย · ประโยคของตัวเอง** เช่น meet a deadline / ส่งทัน / I must meet the Friday deadline. ฉันต้องส่งให้ทันวันศุกร์ · วันละ 5 ก้อน ทวนวันถัดไปและวันที่ 7' },
      {
        type: 'table', title: 'กริยา + นาม: make และ do', level: 'extra', columns: ['คำคู่', 'แปลและจุดสังเกต', 'ประโยคและคำแปล'],
        rows: [
          ['make an effort', 'พยายาม', 'Please make an effort. กรุณาพยายามหน่อย'],
          ['make progress', 'ก้าวหน้า', 'We made good progress. เราก้าวหน้าดี'],
          ['make a complaint', 'ร้องเรียน', 'She made a complaint. เธอร้องเรียน'],
          ['make a reservation', 'จอง', 'I made a reservation. ฉันจองไว้'],
          ['make an appointment', 'นัดหมาย', 'He made an appointment. เขานัดหมายไว้'],
          ['do homework', 'ทำการบ้าน', 'The children did their homework. เด็ก ๆ ทำการบ้านแล้ว'],
          ['do business', 'ทำธุรกิจ', 'We do business with them. เราทำธุรกิจกับพวกเขา'],
          ['do damage', 'ทำให้เสียหาย', 'The storm did a lot of damage. พายุทำความเสียหายมาก']
        ]
      },
      {
        type: 'table', title: 'กริยา + นาม: do และ take', level: 'extra', columns: ['คำคู่', 'แปลและจุดสังเกต', 'ประโยคและคำแปล'],
        rows: [
          ['do (someone) a favour', 'ช่วยเหลือสักเรื่อง', 'Could you do me a favour? ช่วยฉันสักเรื่องได้ไหม'],
          ['do your best', 'ทำให้ดีที่สุด', 'Just do your best. ทำให้ดีที่สุดก็พอ'],
          ['take a break', 'พัก', 'Let\'s take a break. พักกันเถอะ'],
          ['take notes', 'จดบันทึก', 'She took notes in class. เธอจดบันทึกในชั้น'],
          ['take responsibility', 'รับผิดชอบ', 'He took responsibility for it. เขารับผิดชอบเรื่องนั้น'],
          ['take part (in)', 'เข้าร่วม', 'We took part in the event. เราเข้าร่วมงาน'],
          ['take leave', 'ลา', 'He took sick leave. เขาลาป่วย']
        ]
      },
      {
        type: 'table', title: 'กริยา + นาม: give และ have', level: 'extra', columns: ['คำคู่', 'แปลและจุดสังเกต', 'ประโยคและคำแปล'],
        rows: [
          ['give a speech', 'กล่าวสุนทรพจน์', 'The mayor gave a speech. นายกเทศมนตรีกล่าวสุนทรพจน์'],
          ['give advice', 'ให้คำแนะนำ', 'She gave me advice. เธอให้คำแนะนำฉัน'],
          ['give notice', 'แจ้งล่วงหน้า', 'Please give us notice. กรุณาแจ้งล่วงหน้า'],
          ['give priority', 'ให้สิทธิก่อน', 'We give priority to children. เราให้สิทธิเด็กก่อน'],
          ['have a meeting', 'มีประชุม', 'We have a meeting at ten. เรามีประชุมสิบโมง'],
          ['have an effect', 'มีผล', 'It has an effect on us. มันมีผลต่อเรา'],
          ['have difficulty', 'มีความลำบาก', 'He has difficulty walking. เขาเดินลำบาก'],
          ['have access (to)', 'เข้าใช้ได้', 'All staff have access. พนักงานทุกคนเข้าใช้ได้']
        ]
      },
      {
        type: 'table', title: 'กริยา + นาม: pay, meet, reach', level: 'extra', columns: ['คำคู่', 'แปลและจุดสังเกต', 'ประโยคและคำแปล'],
        rows: [
          ['pay a fine', 'จ่ายค่าปรับ', 'He paid a fine. เขาจ่ายค่าปรับ'],
          ['pay a visit', 'ไปเยี่ยม', 'We paid them a visit. เราไปเยี่ยมพวกเขา'],
          ['pay a fee', 'จ่ายค่าธรรมเนียม', 'You must pay a fee. คุณต้องจ่ายค่าธรรมเนียม'],
          ['meet a requirement', 'ครบข้อกำหนด', 'He meets the requirement. เขาครบตามข้อกำหนด'],
          ['meet a need', 'ตอบความต้องการ', 'The plan meets our needs. แผนตอบความต้องการของเรา'],
          ['meet a target', 'ได้ตามเป้า', 'We met our target. เราได้ตามเป้า'],
          ['reach a conclusion', 'ได้ข้อสรุป', 'They reached a conclusion. พวกเขาได้ข้อสรุป'],
          ['reach a goal', 'ถึงเป้าหมาย', 'She reached her goal. เธอถึงเป้าหมาย']
        ]
      },
      {
        type: 'table', title: 'กริยา + นาม: reach, hold, keep', level: 'extra', columns: ['คำคู่', 'แปลและจุดสังเกต', 'ประโยคและคำแปล'],
        rows: [
          ['reach a limit', 'ถึงขีดจำกัด', 'The lift has reached its limit. ลิฟต์ถึงขีดจำกัดแล้ว'],
          ['hold a meeting', 'จัดประชุม', 'We will hold a meeting. เราจะจัดประชุม'],
          ['hold an election', 'จัดเลือกตั้ง', 'They held an election. พวกเขาจัดเลือกตั้ง'],
          ['hold an event', 'จัดงาน', 'The school held an event. โรงเรียนจัดงาน'],
          ['keep a record', 'เก็บบันทึก', 'Keep a record. เก็บบันทึกไว้'],
          ['keep a promise', 'รักษาสัญญา', 'He kept his promise. เขารักษาสัญญา'],
          ['keep a secret', 'เก็บความลับ', 'Can you keep a secret? เก็บความลับได้ไหม'],
          ['keep a receipt', 'เก็บใบเสร็จ', 'Please keep the receipt. กรุณาเก็บใบเสร็จ']
        ]
      },
      {
        type: 'table', title: 'กริยา + นาม: raise และการแก้ปัญหา', level: 'extra', columns: ['คำคู่', 'แปลและจุดสังเกต', 'ประโยคและคำแปล'],
        rows: [
          ['raise money', 'ระดมเงิน', 'They raised money. พวกเขาระดมเงิน'],
          ['raise awareness', 'สร้างความตระหนัก', 'The poster raises awareness. โปสเตอร์สร้างความตระหนัก'],
          ['raise a question', 'ตั้งคำถาม', 'She raised a question. เธอตั้งคำถาม'],
          ['solve a problem', 'แก้ปัญหา', 'He solved the problem. เขาแก้ปัญหาได้'],
          ['settle a dispute', 'ระงับข้อพิพาท', 'They settled the dispute. พวกเขาระงับข้อพิพาท'],
          ['answer a question', 'ตอบคำถาม', 'Please answer the question. กรุณาตอบคำถาม']
        ]
      },
      {
        type: 'drill', title: 'ฝึก: กริยา + คำนาม', level: 'extra',
        items: [
          { tag: 'ง่าย', q: 'Can we ____ a break? I need some water.', th: 'พักกันได้ไหม ฉันอยากดื่มน้ำ', choices: ['do', 'take', 'make', 'pay'], answer: 1, why: '**take a break** พัก · do ทำ make ทำให้เกิด pay จ่าย ไม่คู่กับ break ในความหมายพัก' },
          { tag: 'ง่าย', q: 'The mayor will ____ a speech at noon.', th: 'นายกเทศมนตรีจะกล่าวสุนทรพจน์ตอนเที่ยง', choices: ['give', 'pay', 'meet', 'take'], answer: 0, why: '**give a speech** กล่าวสุนทรพจน์ · pay จ่าย meet พบ take เอา ไม่คู่กับ speech' },
          { tag: 'กลาง', q: 'The storm ____ serious damage to the school.', th: 'พายุทำให้โรงเรียนเสียหายหนัก', choices: ['made', 'gave', 'held', 'did'], answer: 3, why: '**do damage** ทำให้เสียหาย · made แปลว่าทำเหมือนกันแต่ไม่คู่ gave ให้ held จัด' },
          { tag: 'กลาง', q: 'Drivers who park here must ____ a fine.', th: 'คนขับที่จอดตรงนี้ต้องจ่ายค่าปรับ', choices: ['do', 'reach', 'pay', 'raise'], answer: 2, why: '**pay a fine** จ่ายค่าปรับ · do ทำ reach ถึง raise ยก' },
          { tag: 'ระดับสอบ', q: 'The two villages have finally ____ their dispute over water.', th: 'ในที่สุดสองหมู่บ้านก็ระงับข้อพิพาทเรื่องน้ำได้', choices: ['settled', 'answered', 'met', 'kept'], answer: 0, why: '**settle a dispute** ระงับข้อพิพาท · answered ตอบคำถาม met พบหรือครบตามเกณฑ์ kept เก็บ' },
          { tag: 'ระดับสอบ', q: 'The campaign aims to ____ awareness of online scams.', th: 'โครงการมุ่งสร้างความตระหนักเรื่องหลอกลวงออนไลน์', choices: ['rise', 'raise', 'hold', 'make'], answer: 1, why: 'มีกรรม **awareness** ใช้ raise · rise ขึ้น ไม่มีกรรม hold จัด make ทำ ไม่คู่กับ awareness' }
        ]
      },
      {
        type: 'table', title: 'คุณศัพท์ + บุพบท', level: 'extra', columns: ['ก้อน', 'แปล', 'ประโยคและคำแปล'],
        rows: [
          ['satisfied **with**', 'พอใจกับ', 'We are satisfied with it. เราพอใจกับมัน'],
          ['capable **of**', 'สามารถ', 'She is capable of leading us. เธอสามารถนำเราได้'],
          ['proud **of**', 'ภูมิใจ', 'They are proud of you. พวกเขาภูมิใจในตัวคุณ'],
          ['skilled **in**', 'ชำนาญ', 'He is skilled in design. เขาชำนาญการออกแบบ'],
          ['available **for**', 'ว่างสำหรับ', 'The room is available for rent. ห้องว่างให้เช่า'],
          ['similar **to**', 'คล้าย', 'Your bag is similar to mine. กระเป๋าคุณคล้ายของฉัน'],
          ['equal **to**', 'เท่ากับ', 'One metre is equal to 100 cm. หนึ่งเมตรเท่ากับ 100 ซม.'],
          ['different **from**', 'ต่างจาก', 'It\'s different from mine. ต่างจากของฉัน']
        ]
      },
      {
        type: 'table', title: 'กริยา + บุพบท: for และ with', level: 'extra', columns: ['ก้อน', 'แปล', 'ประโยคและคำแปล'],
        rows: [
          ['apply **for**', 'สมัคร', 'I applied for a job. ฉันสมัครงาน'],
          ['look **for**', 'หา', 'I\'m looking for my key. ฉันกำลังหากุญแจ'],
          ['ask **for**', 'ขอ', 'He asked for help. เขาขอความช่วยเหลือ'],
          ['deal **with**', 'จัดการ', 'She dealt with the problem. เธอจัดการปัญหา'],
          ['agree **with**', 'เห็นด้วยกับคน', 'I agree with you. ฉันเห็นด้วยกับคุณ']
        ]
      },
      {
        type: 'table', title: 'กริยา + บุพบท: on, of, from', level: 'extra', columns: ['ก้อน', 'แปล', 'ประโยคและคำแปล'],
        rows: [
          ['focus **on**', 'เน้น', 'Focus on safety. เน้นความปลอดภัย'],
          ['insist **on**', 'ยืนยันจะ', 'He insisted on paying. เขายืนยันจะจ่าย'],
          ['consist **of**', 'ประกอบด้วย', 'The team consists of five people. ทีมมีห้าคน'],
          ['get rid **of**', 'กำจัด', 'We got rid of the old chairs. เรากำจัดเก้าอี้เก่า'],
          ['prevent ... **from**', 'ป้องกันไม่ให้', 'We must prevent it from spreading. เราต้องป้องกันไม่ให้มันกระจาย'],
          ['suffer **from**', 'ป่วยเป็น', 'She suffers from asthma. เธอป่วยเป็นหอบหืด']
        ]
      },
      {
        type: 'drill', title: 'ฝึก: บุพบทคู่คำ', level: 'extra',
        items: [
          { tag: 'ง่าย', q: 'I would like to apply ____ this job.', th: 'ฉันอยากสมัครงานนี้', choices: ['for', 'of', 'in', 'from'], answer: 0, why: '**apply for** สมัคร · of ของ in ใน from จาก ไม่คู่ในความหมายสมัครงาน' },
          { tag: 'ง่าย', q: 'She is interested ____ public health.', th: 'เธอสนใจสาธารณสุข', choices: ['on', 'of', 'in', 'to'], answer: 2, why: '**interested in** สนใจ · on of to ไม่คู่กับ interested ตามด้วยคำนาม' },
          { tag: 'กลาง', q: 'The committee consists ____ seven members.', th: 'คณะกรรมการประกอบด้วยสมาชิกเจ็ดคน', choices: ['in', 'of', 'with', 'from'], answer: 1, why: '**consist of** ประกอบด้วย · with from ไม่คู่กับ consist' },
          { tag: 'กลาง', q: 'Heavy rain prevented us ____ reaching the village.', th: 'ฝนหนักทำให้เราไปไม่ถึงหมู่บ้าน', choices: ['for', 'of', 'to', 'from'], answer: 3, why: '**prevent ... from** + V-ing ป้องกันไม่ให้ · for of to ไม่คู่กับ prevent' },
          { tag: 'ระดับสอบ', q: 'All employees with a year of service are ____ for the training grant.', th: 'พนักงานที่ทำงานครบหนึ่งปีมีสิทธิรับทุนอบรม', choices: ['aware', 'capable', 'eligible', 'similar'], answer: 2, why: 'มี **for** · aware รู้ตัว และ capable สามารถ ใช้ of similar คล้าย ใช้ to' },
          { tag: 'ระดับสอบ', q: 'The final price will depend ____ how many people join.', th: 'ราคาสุดท้ายขึ้นกับจำนวนคนที่เข้าร่วม', choices: ['with', 'on', 'of', 'for'], answer: 1, why: '**depend on** ขึ้นกับ ตามด้วยประโยคย่อยได้ · with of for ไม่คู่กับ depend' }
        ]
      },
      {
        type: 'table', title: 'Phrasal verb เพิ่มเติม 1', level: 'extra', columns: ['ก้อน', 'แปล', 'ประโยคและคำแปล'],
        rows: [
          ['set up', 'จัดตั้ง', 'They set up a centre. พวกเขาตั้งศูนย์'],
          ['hand in', 'ส่งงาน', 'Hand in your report. ส่งรายงาน'],
          ['find out', 'รู้มา', 'I found out the truth. ฉันรู้ความจริง'],
          ['point out', 'ชี้ให้เห็น', 'She pointed out a mistake. เธอชี้ข้อผิด'],
          ['use up', 'ใช้จนหมด', 'We used up the ink. เราใช้หมึกจนหมด'],
          ['turn up', 'มาถึง หรือเร่งเสียง', 'Only ten people turned up. มาแค่สิบคน']
        ]
      },
      {
        type: 'table', title: 'Phrasal verb เพิ่มเติม 2', level: 'extra', columns: ['ก้อน', 'แปล', 'ประโยคและคำแปล'],
        rows: [
          ['give up', 'เลิก ยอมแพ้', 'Don\'t give up. อย่ายอมแพ้'],
          ['go on', 'ดำเนินต่อ', 'Please go on. เชิญต่อ'],
          ['keep on', 'ทำต่อ', 'He kept on working. เขาทำงานต่อไป'],
          ['break down', 'เสีย', 'The bus broke down. รถเสีย'],
          ['break out', 'ปะทุ เกิดขึ้น', 'A fire broke out. เกิดไฟไหม้'],
          ['take off', 'ขึ้นบิน หรือถอด', 'The plane took off. เครื่องบินขึ้น']
        ]
      },
      {
        type: 'table', title: 'Phrasal verb เพิ่มเติม 3', level: 'extra', columns: ['ก้อน', 'แปล', 'ประโยคและคำแปล'],
        rows: [
          ['take over', 'รับช่วง', 'Nid took over the project. นิดรับช่วงโครงการ'],
          ['take place', 'เกิดขึ้น จัดขึ้น', 'The event took place in May. งานจัดในพฤษภาคม'],
          ['get along with', 'เข้ากันได้', 'I get along with them. ฉันเข้ากับพวกเขาได้'],
          ['put up with', 'ทน', 'I can\'t put up with the noise. ฉันทนเสียงดังไม่ได้'],
          ['bring about', 'ทำให้เกิด', 'The law brought about change. กฎหมายทำให้เกิดการเปลี่ยนแปลง'],
          ['cut down on', 'ลด', 'Cut down on sugar. ลดน้ำตาล']
        ]
      },
      {
        type: 'drill', title: 'ฝึก: phrasal verb', level: 'extra',
        items: [
          { tag: 'ง่าย', q: 'Please ____ this form and sign it.', th: 'กรุณากรอกแบบฟอร์มนี้และลงชื่อ', choices: ['break down', 'take off', 'fill in', 'give up'], answer: 2, why: '**fill in** กรอก · break down เสีย take off ขึ้นบินหรือถอด give up เลิก' },
          { tag: 'ง่าย', q: 'My car ____ on the way, so I took a taxi.', th: 'รถฉันเสียกลางทาง ฉันจึงนั่งแท็กซี่', choices: ['broke down', 'broke out', 'took place', 'went on'], answer: 0, why: '**break down** รถหรือเครื่องเสีย · broke out ปะทุ took place เกิดขึ้น went on ดำเนินต่อ' },
          { tag: 'กลาง', q: 'A neighbour ____ the children while their parents are at work.', th: 'เพื่อนบ้านดูแลเด็ก ๆ ระหว่างพ่อแม่ไปทำงาน', choices: ['looks for', 'looks into', 'looks after', 'looks forward to'], answer: 2, why: '**look after** ดูแล · look for หา look into ตรวจสอบ look forward to ตั้งตารอ' },
          { tag: 'กลาง', q: 'The doctor told him to ____ salt for his health.', th: 'หมอบอกให้เขาลดเกลือเพื่อสุขภาพ', choices: ['put up with', 'run out of', 'get along with', 'cut down on'], answer: 3, why: '**cut down on** ลด · put up with ทน run out of หมด get along with เข้ากันได้' },
          { tag: 'ระดับสอบ', q: 'The survey will be ____ by a team from the university in March.', th: 'การสำรวจจะดำเนินการโดยทีมจากมหาวิทยาลัยในเดือนมีนาคม', choices: ['given up', 'carried out', 'turned up', 'taken off'], answer: 1, why: '**carry out** ดำเนินการสำรวจ · given up เลิก turned up มาถึงหรือเร่งเสียง taken off ถอด ไม่เข้ากับทีมเป็นผู้ทำและกำหนดเดือน' },
          { tag: 'ระดับสอบ', q: 'When Mr. Sun retires next month, his deputy will ____ his duties.', th: 'เมื่อคุณซันเกษียณเดือนหน้า รองของเขาจะรับช่วงหน้าที่', choices: ['take over', 'take off', 'break out', 'find out'], answer: 0, why: '**take over** รับช่วง · take off ถอดหรือขึ้นบิน break out ปะทุ find out รู้มา' }
        ]
      },
      {
        type: 'table', title: 'คู่คำที่สับสน 2', level: 'extra', columns: ['คำ', 'ต่างกันตรงไหน', 'ประโยคและคำแปล'],
        rows: [
          ['**accept**', 'ยอมรับ', 'I accept your offer. ฉันยอมรับข้อเสนอ'],
          ['**except**', 'ยกเว้น', 'We open all days except Monday. เราเปิดทุกวันยกเว้นจันทร์'],
          ['**receipt**', 'ใบเสร็จ', 'Keep the receipt. เก็บใบเสร็จ'],
          ['**recipe**', 'สูตรอาหาร', 'This is my mother\'s recipe. นี่สูตรของแม่'],
          ['**lay**', 'วาง มีกรรม', 'Lay it here. วางตรงนี้'],
          ['**lie**', 'นอน ไม่มีกรรม', 'Lie down. นอนลง'],
          ['**attend**', 'เข้าร่วม', 'I attend a class. ฉันเข้าเรียน'],
          ['**attach**', 'แนบ', 'Please attach a copy. กรุณาแนบสำเนา']
        ]
      },
      {
        type: 'table', title: 'คู่คำที่สับสน 3', level: 'extra', columns: ['คำ', 'ต่างกันตรงไหน', 'ประโยคและคำแปล'],
        rows: [
          ['**effective**', 'ได้ผลตามเป้า', 'The medicine is effective. ยาได้ผล'],
          ['**efficient**', 'ทำงานดีไม่เปลืองเวลาหรือเงิน', 'This is an efficient system. นี่คือระบบที่ไม่เปลืองทรัพยากร'],
          ['**economic**', 'ทางเศรษฐกิจ', 'We face economic problems. เราเผชิญปัญหาเศรษฐกิจ'],
          ['**economical**', 'ประหยัด', 'It\'s an economical car. เป็นรถประหยัด'],
          ['**sensible**', 'มีเหตุผล', 'It\'s a sensible plan. เป็นแผนที่สมเหตุผล'],
          ['**sensitive**', 'อ่อนไหว', 'Her skin is sensitive. ผิวเธอไวต่อการระคาย'],
          ['**remind**', 'เตือน', 'Remind me to call. เตือนให้ฉันโทร'],
          ['**remember**', 'จำ', 'I remember your name. ฉันจำชื่อคุณได้']
        ]
      },
      {
        type: 'table', title: 'say, tell, speak, talk', level: 'extra', columns: ['คำ', 'ต่างกันตรงไหน', 'ประโยคและคำแปล'],
        rows: [
          ['**say**', 'พูดสิ่งใดสิ่งหนึ่ง', 'Please say it again. กรุณาพูดอีกครั้ง'],
          ['**tell** + คน', 'บอกคน', 'Tell me your name. บอกชื่อคุณให้ฉัน'],
          ['**speak**', 'พูดภาษา', 'She speaks English. เธอพูดอังกฤษ'],
          ['**talk**', 'สนทนา', 'We talked for an hour. เราคุยกันหนึ่งชั่วโมง']
        ]
      },
      {
        type: 'table', title: 'คำใกล้กัน: คนและการแนะนำ', level: 'extra', columns: ['คำ', 'ต่างกันตรงไหน', 'ประโยคและคำแปล'],
        rows: [
          ['**client**', 'ผู้รับบริการวิชาชีพ', 'The lawyer met her client. ทนายพบลูกความ'],
          ['**customer**', 'ผู้ซื้อ', 'The shop has many customers. ร้านมีลูกค้ามาก'],
          ['**consumer**', 'ผู้บริโภค', 'The law protects consumer rights. กฎหมายคุ้มครองสิทธิผู้บริโภค'],
          ['**advise**', 'แนะนำคน', 'They advise me to go. พวกเขาแนะนำให้ฉันไป'],
          ['**suggest**', 'เสนอความคิด', 'I suggest going. ฉันเสนอให้ไป'],
          ['**recommend**', 'แนะนำว่าดี', 'Can you recommend a restaurant? แนะนำร้านอาหารได้ไหม']
        ]
      },
      {
        type: 'table', title: 'คำใกล้กัน: สัญญาและงาน', level: 'extra', columns: ['คำ', 'ต่างกันตรงไหน', 'ประโยคและคำแปล'],
        rows: [
          ['**terminate**', 'ยุติ', 'They terminated the contract. พวกเขายุติสัญญา'],
          ['**suspend**', 'ระงับชั่วคราว', 'Service is suspended until noon. บริการระงับจนเที่ยง เช่น suspend a licence ระงับใบอนุญาต'],
          ['**temporary**', 'ชั่วคราว', 'He has a temporary job. เขามีงานชั่วคราว'],
          ['**permanent**', 'ถาวร', 'What is your permanent address? ที่อยู่ถาวรของคุณคืออะไร'],
          ['**terms** and **conditions**', 'ข้อกำหนดและเงื่อนไข', 'Read the terms and conditions of the contract. อ่านข้อกำหนดและเงื่อนไขของสัญญา'],
          ['**breach**', 'ละเมิด', 'He breached the contract. เขาผิดสัญญา'],
          ['**comply with**', 'ปฏิบัติตาม', 'She complied with the contract. เธอปฏิบัติตามสัญญา']
        ]
      },
      {
        type: 'table', title: 'คำใกล้กัน: งานและการเดินทาง', level: 'extra', columns: ['คำ', 'ต่างกันตรงไหน', 'ประโยคและคำแปล'],
        rows: [
          ['**job**', 'งาน นับได้', 'She has two jobs. เธอมีงานสองงาน'],
          ['**work**', 'งาน นับไม่ได้', 'I have a lot of work. ฉันมีงานมาก'],
          ['**career**', 'อาชีพระยะยาว', 'He began his career in 2010. เขาเริ่มอาชีพปี 2010'],
          ['**trip**', 'เที่ยวไปกลับ', 'She is on a business trip. เธอเดินทางไปธุระ'],
          ['**journey**', 'การเดินทาง', 'The journey took six hours. การเดินทางใช้หกชั่วโมง'],
          ['**travel**', 'การเดินทางทั่วไป', 'Air travel is fast. การเดินทางทางอากาศเร็ว']
        ]
      },
      {
        type: 'drill', title: 'ฝึก: คู่คำที่สับสน', level: 'extra',
        items: [
          { tag: 'ง่าย', q: 'We are open every day ____ Sunday.', th: 'เราเปิดทุกวันยกเว้นวันอาทิตย์', choices: ['accept', 'except', 'effect', 'attach'], answer: 1, why: '**except** ยกเว้น · accept ยอมรับ effect ผล attach แนบ' },
          { tag: 'ง่าย', q: 'Please ____ a copy of your ID card to the form.', th: 'กรุณาแนบสำเนาบัตรประชาชนกับแบบฟอร์ม', choices: ['attend', 'remind', 'accept', 'attach'], answer: 3, why: '**attach** แนบ · attend เข้าร่วม remind เตือน accept ยอมรับ' },
          { tag: 'กลาง', q: 'Please ____ me to send the letter tomorrow.', th: 'กรุณาเตือนฉันให้ส่งจดหมายพรุ่งนี้', choices: ['remind', 'remember', 'say', 'speak'], answer: 0, why: 'มีคน me และ to + V1 ใช้ **remind** เตือน · remember จำ say พูด speak พูดภาษา' },
          { tag: 'กลาง', q: 'The bus service is ____ until noon because of the flood.', th: 'บริการรถเมล์ระงับถึงเที่ยงเพราะน้ำท่วม', choices: ['breached', 'recommended', 'suspended', 'accepted'], answer: 2, why: 'until noon บอกว่า**ชั่วคราว** → suspended ระงับ · breached ละเมิด recommended แนะนำ accepted ยอมรับ' },
          { tag: 'ระดับสอบ', q: 'He was fined because he ____ the contract by selling the land to another buyer.', th: 'เขาถูกปรับเพราะผิดสัญญาโดยขายที่ดินให้ผู้ซื้อรายอื่น', choices: ['complied with', 'breached', 'suggested', 'attended'], answer: 1, why: 'ถูกปรับ เป็นขั้ว**ลบ** → breached ละเมิด · complied with ปฏิบัติตาม suggested เสนอ attended เข้าร่วม' },
          { tag: 'ระดับสอบ', q: 'A small car that uses little petrol is more ____ than a large one.', th: 'รถเล็กที่ใช้น้ำมันน้อยประหยัดกว่ารถใหญ่', choices: ['economic', 'sensitive', 'economical', 'permanent'], answer: 2, why: 'ใช้น้ำมันน้อย = **ประหยัด** economical · economic ทางเศรษฐกิจ sensitive อ่อนไหว permanent ถาวร' }
        ]
      },
      {
        type: 'table', title: 'สำนวนในงานและชีวิต 1', level: 'extra', columns: ['สำนวน', 'แปลจริง', 'ประโยคและคำแปล'],
        rows: [
          ['a piece of cake', 'ง่ายมาก', 'The test was a piece of cake. ข้อสอบง่ายมาก'],
          ['once in a while', 'นาน ๆ ครั้ง', 'I go there once in a while. นาน ๆ ไปที'],
          ['under the weather', 'ไม่ค่อยสบาย', 'I feel under the weather. ฉันไม่ค่อยสบาย'],
          ['on time', 'ตรงเวลา', 'The train left on time. รถไฟออกตรงเวลา'],
          ['in time', 'ทันเวลา', 'He came in time to help. เขามาทันช่วย'],
          ['make up your mind', 'ตัดสินใจ', 'Make up your mind. ตัดสินใจสิ'],
          ['keep in touch', 'ติดต่อกัน', 'Let\'s keep in touch. ติดต่อกันนะ']
        ]
      },
      {
        type: 'table', title: 'สำนวนในงานและชีวิต 2', level: 'extra', columns: ['สำนวน', 'แปลจริง', 'ประโยคและคำแปล'],
        rows: [
          ['so far', 'จนถึงตอนนี้', 'So far, so good. จนถึงตอนนี้ยังดี'],
          ['by far', 'อย่างมาก', 'This is by far the best plan. นี่คือแผนที่ดีที่สุดอย่างเห็นได้ชัด'],
          ['in charge of', 'ดูแลรับผิดชอบ', 'She\'s in charge of the team. เธอดูแลทีม'],
          ['out of order', 'เสีย ใช้ไม่ได้', 'The lift is out of order. ลิฟต์เสีย'],
          ['on behalf of', 'ในนามของ', 'I speak on behalf of the team. ฉันพูดในนามของทีม'],
          ['as soon as possible', 'โดยเร็วที่สุด', 'Reply as soon as possible. ตอบโดยเร็วที่สุด'],
          ['in advance', 'ล่วงหน้า', 'Book in advance. จองล่วงหน้า']
        ]
      },
      {
        type: 'table', title: 'คุณศัพท์ + นาม', level: 'extra', columns: ['ก้อน', 'แปลและที่ไม่ใช้', 'ประโยคและคำแปล'],
        rows: [
          ['heavy rain', 'ฝนหนัก ไม่ใช้ big rain', 'Heavy rain fell all night. ฝนหนักทั้งคืน'],
          ['heavy traffic', 'รถติด ไม่ใช้ strong traffic', 'We were late because of heavy traffic. เราสายเพราะรถติด'],
          ['strong wind', 'ลมแรง ไม่ใช้ heavy wind', 'A strong wind broke the tree. ลมแรงหักต้นไม้'],
          ['fast food', 'อาหารจานด่วน ไม่ใช้ quick food', 'I rarely eat fast food. ฉันแทบไม่กินอาหารจานด่วน'],
          ['a quick reply', 'คำตอบเร็ว', 'Thank you for your quick reply. ขอบคุณที่ตอบเร็ว'],
          ['high price', 'ราคาสูง ไม่ใช้ expensive price', 'They paid a high price. พวกเขาจ่ายราคาสูง'],
          ['low price', 'ราคาต่ำ ราคาไม่ใช้กับ cheap', 'I bought it at a low price. ฉันซื้อในราคาต่ำ'],
          ['close friend', 'เพื่อนสนิท ไม่ใช้ near friend', 'She is my close friend. เธอเป็นเพื่อนสนิท']
        ]
      },
      {
        type: 'table', title: 'ปริมาณและคำขยาย', level: 'extra', columns: ['ก้อน', 'แปลและที่ไม่ใช้', 'ประโยคและคำแปล'],
        rows: [
          ['a wide range', 'หลากหลาย', 'We sell a wide range of tools. เราขายเครื่องมือหลากหลาย'],
          ['a piece of news', 'ข่าวหนึ่งชิ้น ไม่ใช้ a news', 'I heard a piece of news. ฉันได้ยินข่าวหนึ่งเรื่อง'],
          ['a piece of information', 'ข้อมูลหนึ่งชิ้น (advice ก็ใช้แบบนี้ ไม่ใช้ an advice)', 'I need a piece of information. ฉันต้องการข้อมูลหนึ่งชิ้น'],
          ['a number of + พหูพจน์', 'จำนวนหนึ่ง', 'A number of people are waiting. คนจำนวนหนึ่งกำลังรอ'],
          ['the number of + พหูพจน์', 'จำนวนของ คนละเรื่องกับ a number of', 'The number of visitors is rising. จำนวนผู้มาเยือนเพิ่มขึ้น'],
          ['an amount of + นับไม่ได้', 'ปริมาณหนึ่ง ไม่ใช้ an amount of people', 'A large amount of water was lost. น้ำจำนวนมากสูญไป'],
          ['highly recommend', 'แนะนำอย่างยิ่ง ไม่ใช้ high recommend', 'I highly recommend this book. ฉันแนะนำหนังสือนี้อย่างยิ่ง'],
          ['short notice', 'แจ้งกระชั้น ไม่ได้แปลว่าประกาศสั้น', 'They called us at short notice. พวกเขาเรียกเราแบบกระชั้น']
        ]
      },
      {
        type: 'drill', title: 'ฝึก: สำนวนและคำคู่คุณศัพท์', level: 'extra',
        items: [
          { tag: 'ง่าย', q: 'The lift is out of ____, so please use the stairs.', th: 'ลิฟต์เสีย กรุณาใช้บันได', choices: ['place', 'order', 'time', 'mind'], answer: 1, why: '**out of order** เสีย · place ที่ time เวลา mind ใจ ไม่ใช่สำนวนว่าเครื่องเสีย' },
          { tag: 'ง่าย', q: 'There was ____ rain last night, and the streets flooded.', th: 'เมื่อคืนฝนหนัก ถนนน้ำท่วม', choices: ['big', 'close', 'heavy', 'near'], answer: 2, why: '**heavy rain** ฝนหนัก · big ใหญ่ close ใกล้หรือสนิท near ใกล้ ไม่คู่กับ rain' },
          { tag: 'กลาง', q: 'Please book your room ____ because it fills up fast.', th: 'กรุณาจองห้องล่วงหน้าเพราะเต็มเร็ว', choices: ['in advance', 'under the weather', 'by far', 'so far'], answer: 0, why: 'เต็มเร็ว จึงต้องจอง**ล่วงหน้า** · under the weather ไม่ค่อยสบาย by far อย่างมาก so far จนถึงตอนนี้' },
          { tag: 'กลาง', q: 'I feel a bit ____ today, so I will rest at home.', th: 'วันนี้ฉันไม่ค่อยสบาย จึงจะพักที่บ้าน', choices: ['out of order', 'a piece of cake', 'in advance', 'under the weather'], answer: 3, why: 'พักที่บ้านเพราะ**ไม่สบาย** · out of order เครื่องเสีย a piece of cake ง่ายมาก in advance ล่วงหน้า' },
          { tag: 'ระดับสอบ', q: 'A large ____ of rice was sent to the flooded area.', th: 'ข้าวปริมาณมากถูกส่งไปพื้นที่น้ำท่วม', choices: ['number', 'amount', 'piece', 'notice'], answer: 1, why: 'rice ข้าว เป็น**นามนับไม่ได้** · number ใช้กับนามนับได้พหูพจน์ piece ชิ้น notice ประกาศหรือการแจ้ง' }
        ]
      }
    ],
    traps: [
      { wrong: 'Can you borrow me your pen?', right: 'ให้ยืมใช้ **lend**: Can you lend me your pen? ให้ฉันยืมปากกาได้ไหม' },
      { wrong: 'do a mistake เพราะแปลว่าทำผิด', right: 'คำคู่คือ **make a mistake**' },
      { wrong: 'The price raised. ราคาขึ้น', right: 'ไม่มีกรรมใช้ **rose**: The price rose. ไม่จำเป็นต้องเป็น passive แม้ประธานไม่ใช่คน' },
      { wrong: 'put off กับ call off แปลว่าเลื่อนทั้งคู่', right: '**put off** เลื่อน **call off** ยกเลิก' },
      { wrong: 'look after แปลว่ามองตามหลัง', right: 'เป็นก้อน แปลว่า **ดูแล**' },
      { wrong: 'an advice, informations', right: 'เป็นนามนับไม่ได้ ใช้ **a piece of advice** และ **information**' }
    ],
    check: [
      { q: 'ส่งงานทันกำหนดพูดว่าอะไร', a: '**meet a deadline**' },
      { q: 'responsible ตามด้วยบุพบทอะไร', a: '**for**' },
      { q: 'carry out แปลว่าอะไร', a: '**ดำเนินการ** ทำตามแผน' },
      { q: 'raise กับ rise ตัวไหนมีกรรม', a: '**raise** เช่น raise the price ขึ้นราคา' },
      { q: 'out of order แปลว่าอะไร', a: '**เสีย** ใช้ไม่ได้' },
      { q: 'on time กับ in time ต่างกันอย่างไร', a: '**ตรงเวลา** กับ **ทันเวลา**' }
    ],
    quiz: [
      { q: 'The two sides finally ___ an agreement after three days of talks.', choices: ['arrived', 'reached', 'succeeded', 'did'], answer: 1, why: 'แปล: สองฝ่ายตกลงกันได้หลังคุยสามวัน คำคู่คือ reach an agreement arrived ต้องมี at succeeded ต้องมี in และ did ไม่คู่' },
      { q: 'Most of our staff are not yet ___ with the new software.', choices: ['interested', 'capable', 'responsible', 'familiar'], answer: 3, why: 'แปล: พนักงานส่วนใหญ่ยังไม่คุ้นกับโปรแกรมใหม่ ดู with interested ใช้ in capable ใช้ of responsible ใช้ for' },
      { q: 'The manager turned ___ my request because there was no money left.', choices: ['down', 'up', 'on', 'off'], answer: 0, why: 'แปล: ผู้จัดการปฏิเสธคำขอเพราะไม่มีเงินเหลือ turn down ปฏิเสธ turn up มาหรือเร่ง turn on เปิด turn off ปิด' },
      { q: 'The number of visitors ___ from 200 to 350 last month.', choices: ['raised', 'lifted', 'rose', 'brought up'], answer: 2, why: 'แปล: จำนวนผู้เข้าชมเพิ่มจาก 200 เป็น 350 เดือนก่อน ไม่มีกรรมจึงใช้ rose raised ต้องมีกรรม lifted ยกขึ้น brought up เลี้ยงดูหรือยกประเด็น ต้องมีกรรม' },
      { q: 'Could you give me some ___ on how to fill in this form?', choices: ['advise', 'advice', 'advises', 'advised'], answer: 1, why: 'แปล: ช่วยแนะนำวิธีกรอกแบบฟอร์มหน่อย หลัง some ต้องเป็นคำนาม advice สามข้ออื่นเป็นรูปกริยา' },
      { q: 'We have to put ___ the meeting until Monday because the chair is ill.', choices: ['off', 'out', 'up', 'down'], answer: 0, why: 'แปล: เราต้องเลื่อนประชุมไปวันจันทร์เพราะประธานป่วย until Monday บอกว่าเลื่อน put out ดับ put up ติดตั้ง put down วางลง' }
    ],
    summary: 'จดศัพท์**เป็นก้อน** · make decision, do research, meet deadline, reach agreement · ดู**คำหลังและบุพบท** · put off เลื่อน call off ยกเลิก · raise มีกรรม rise ไม่มี · borrow ยืมมา lend ให้ยืม'
  },
  {
    slug: 'kp-english-15', chapterNo: 15, sectionType: 'chapter',
    title: 'ศัพท์: งานราชการ ธุรกิจ ข่าว',
    kicker: 'บทที่ 15 · จำเป็นกลุ่มเรื่อง',
    heroTitle: 'ศัพท์: งานราชการ ธุรกิจ ข่าว',
    lead: 'จำศัพท์เป็นฉาก สำนักงาน บุคคล นโยบาย เงิน และภัยพิบัติ แล้วใช้บริบทเลือก',
    goals: ['รู้ศัพท์เอกสาร ประชุม และบริการ', 'รู้ศัพท์งานบุคคล นโยบาย และเศรษฐกิจ', 'อ่านศัพท์ข่าวภัยพิบัติ อุบัติเหตุ สุขภาพได้', 'เลือกคำจากฉากและทิศทางของประโยค'],
    story: [
      'คำว่า **minutes** คนส่วนใหญ่แปลว่า นาที แต่ในห้องประชุม the minutes of the meeting คือรายงานการประชุม **ฉาก**เปลี่ยนความหมายของคำ',
      'ศัพท์ที่อยู่ฉากเดียวกันช่วยกันจำ เห็น applicant ผู้สมัคร ก็นึกถึง vacancy ตำแหน่งว่าง interview สัมภาษณ์ qualification คุณสมบัติ',
      'ข่าวก็มีลำดับเดิม **เกิดอะไร เสียหายแค่ไหน ใครช่วย** เช่น flood น้ำท่วม, victims ผู้ประสบภัย, evacuate อพยพ, relief บรรเทาทุกข์',
      'เวลาทำข้อ ให้ถามว่า ประโยคนี้อยู่**ฉากไหน** แล้วตัดคำจากฉากอื่น'
    ],
    quick: [
      '**submit** ยื่น · **attach** แนบ · **verify** ตรวจยืนยัน · **approve** อนุมัติ',
      '**postpone** เลื่อน · **cancel** ยกเลิก · **attend** เข้าร่วม',
      '**agenda** วาระ · **minutes** รายงานการประชุม · **deadline** กำหนดส่ง',
      '**compulsory** บังคับ · **optional** เลือกได้ · **confidential** ลับ',
      '**retire** เกษียณ · **resign** ลาออก · **promote** เลื่อนตำแหน่ง',
      '**implement** นำไปปฏิบัติ · **monitor** ติดตาม · **evaluate** ประเมิน',
      '**deficit** ขาดดุล · **surplus** เกินดุล · **revenue** รายได้',
      '**evacuate** อพยพ · **casualty** ผู้บาดเจ็บหรือเสียชีวิต · **relief** บรรเทาทุกข์'
    ],
    formula: { label: 'เลือกศัพท์ข่าวและงาน', value: 'ฉาก → ใครทำ → ทิศขึ้นหรือลง', note: 'แล้วลองแทนทั้งประโยคหนึ่งครั้ง' },
    recall: [
      { label: 'applicant', value: '**ผู้สมัคร**' },
      { label: 'available', value: '**ว่าง มีให้ใช้**' },
      { label: 'inconvenience', value: '**ความไม่สะดวก**' },
      { label: 'inflation', value: '**เงินเฟ้อ** ราคาทั่วไปสูงขึ้น' },
      { label: 'drought', value: '**ภัยแล้ง**' }
    ],
    blocks: [
      {
        type: 'steps', title: 'หน้าตาในข้อสอบ: ศัพท์ตามฉาก',
        items: [
          { title: 'โจทย์', desc: 'ประโยคจากสำนักงาน ธุรกิจ หรือข่าว เช่น The ___ must sign the form before the interview. (applicant / flood / profit / storm)' },
          { title: 'ตัวเลือก', desc: 'คำชนิดเดียวกัน อาจมาจาก**คนละฉาก** หรือฉากเดียวกันแต่คนละขั้นตอน' },
          { title: 'มองตัวเลือก', desc: 'ตั้งชื่อฉาก: คน / ภัยพิบัติ / เงิน / ภัยพิบัติ' },
          { title: 'มองหน้าช่อง', desc: 'The ต้องการคำนาม ซึ่งทุกตัวเลือกเป็นได้' },
          { title: 'มองหลังช่อง', desc: 'sign ลงชื่อ และ interview สัมภาษณ์ เป็นฉาก**รับสมัคร** → **applicant** · แปล: ผู้สมัครต้องลงชื่อในแบบฟอร์มก่อนสัมภาษณ์' }
        ]
      },
      {
        type: 'table', title: 'เอกสารและประชุม: 8 คำหลัก', columns: ['คำ', 'แปลและจุดสังเกต', 'ประโยคและคำแปล'], explain: ['อ่านประโยคออกเสียง แล้วปิดคอลัมน์แปลลองนึกไทย คำที่เหลือของฉากนี้อยู่ในส่วนเพิ่มเติม'],
        rows: [
          ['**submit**', 'ยื่น = hand in ต่างกับ receive รับ', 'Submit the form today. ยื่นแบบฟอร์มวันนี้'],
          ['**attach**', 'แนบ ระวัง attend เข้าร่วม', 'Attach a copy. แนบสำเนา'],
          ['**verify**', 'ตรวจยืนยัน ใกล้ confirm, check', 'We verify your identity. เราตรวจตัวตนของคุณ'],
          ['**approve**', 'อนุมัติ ต่างกับ reject ปฏิเสธ', 'The director approved the plan. ผู้อำนวยการอนุมัติแผน'],
          ['**deadline**', 'กำหนดส่ง ต่างกับ schedule ตารางเวลาทั้งชุด', 'The deadline is Friday. กำหนดส่งคือวันศุกร์'],
          ['**agenda**', 'วาระ ใช้ก่อนประชุม', 'The agenda has five topics. วาระมีห้าหัวข้อ'],
          ['**minutes**', 'รายงานการประชุม ใช้หลังประชุม', 'She wrote the minutes. เธอเขียนรายงานการประชุม'],
          ['**postpone**', 'เลื่อน = put off', 'They postponed the meeting. พวกเขาเลื่อนประชุม']
        ]
      },
      {
        type: 'table', title: 'งานบุคคล: 8 คำหลัก', columns: ['คำ', 'แปลและจุดสังเกต', 'ประโยคและคำแปล'],
        rows: [
          ['**vacancy**', 'ตำแหน่งว่าง ใกล้ position ตำแหน่ง', 'There is a vacancy in our office. สำนักงานเรามีตำแหน่งว่าง'],
          ['**applicant**', 'ผู้สมัคร', 'Each applicant must sign. ผู้สมัครทุกคนต้องลงชื่อ'],
          ['**qualification**', 'คุณสมบัติ', 'She has the right qualifications. เธอมีคุณสมบัติตรง'],
          ['**recruit**', 'รับคนเข้า ใกล้ hire, employ จ้าง', 'We recruited two nurses. เรารับพยาบาลสองคน'],
          ['**promote**', 'เลื่อนตำแหน่ง', 'He was promoted in May. เขาได้เลื่อนตำแหน่งในพฤษภาคม'],
          ['**resign**', 'ลาออก', 'She resigned last week. เธอลาออกสัปดาห์ก่อน'],
          ['**supervisor**', 'หัวหน้างาน ต่างกับ subordinate ผู้ใต้บังคับบัญชา', 'Ask your supervisor first. ถามหัวหน้าก่อน'],
          ['**compulsory**', 'บังคับ ต่างกับ optional เลือกได้', 'The training is compulsory. การอบรมเป็นภาคบังคับ']
        ]
      },
      {
        type: 'table', title: 'นโยบายและการเงิน: 8 คำหลัก', columns: ['คำ', 'แปลและจุดสังเกต', 'ประโยคและคำแปล'],
        rows: [
          ['**policy**', 'นโยบาย ต่างกับ law กฎหมาย', 'The new policy starts today. นโยบายใหม่เริ่มวันนี้'],
          ['**regulation**', 'ระเบียบ ใกล้ rule กฎ', 'Follow the regulations. ปฏิบัติตามระเบียบ'],
          ['**formulate**', 'กำหนด = draw up ขั้นแรก', 'They formulated a plan. พวกเขากำหนดแผน'],
          ['**implement**', 'นำไปปฏิบัติ = carry out ขั้นต่อมา', 'We implemented the plan. เรานำแผนไปปฏิบัติ'],
          ['**monitor**', 'ติดตาม = track', 'She monitors the project. เธอติดตามโครงการ'],
          ['**evaluate**', 'ประเมิน = assess', 'They evaluated the results. พวกเขาประเมินผล'],
          ['**deficit**', 'ขาดดุล', 'The budget has a deficit. งบประมาณขาดดุล'],
          ['**surplus**', 'เกินดุล ตรงข้าม deficit', 'The city had a surplus. เมืองมีงบเกินดุล']
        ]
      },
      {
        type: 'table', title: 'ข่าวภัยพิบัติและสุขภาพ: 8 คำหลัก', columns: ['คำ', 'แปลและจุดสังเกต', 'ประโยคและคำแปล'],
        rows: [
          ['**flood**', 'น้ำท่วม', 'The flood closed the school. น้ำท่วมทำให้โรงเรียนปิด'],
          ['**drought**', 'ภัยแล้ง', 'The drought ruined crops. ภัยแล้งทำพืชผลเสียหาย'],
          ['**landslide**', 'ดินถล่ม', 'A landslide blocked the road. ดินถล่มปิดถนน'],
          ['**evacuate**', 'อพยพ', 'Villagers were evacuated. ชาวบ้านถูกอพยพ'],
          ['**victim**', 'ผู้ประสบภัย', 'The victims need food. ผู้ประสบภัยต้องการอาหาร'],
          ['**rescue**', 'ช่วยชีวิต กู้ภัย', 'Rescue teams arrived. ทีมกู้ภัยมาถึง'],
          ['**collapse**', 'พังถล่ม ไม่ใช่ passive แม้ประธานเป็นของ', 'The bridge collapsed. สะพานพัง'],
          ['**outbreak**', 'การระบาด', 'There was an outbreak of flu. มีการระบาดของไข้หวัด']
        ]
      },
      {
        type: 'steps', title: 'ดูวิธีคิดทีละขั้น: สองเงื่อนไข',
        items: [
          { title: 'โจทย์', desc: 'Attendance at the safety course is ____; staff who miss it must take it later. · ตัวเลือก optional / compulsory / temporary / confidential' },
          { title: 'ตั้งชื่อฉาก', desc: 'safety course และ staff คือฉาก**งานบุคคล** เรื่องอบรม' },
          { title: 'ดูหลังเครื่องหมาย ;', desc: 'คนขาดต้องเรียนทีหลัง แปลว่า**ไม่ให้เลือก**' },
          { title: 'ตัดตัวเลือก', desc: 'optional เลือกได้ จึงขัด · temporary ชั่วคราว และ confidential ลับ ไม่อธิบายว่าทำไมต้องเรียนซ้ำ' },
          { title: 'ตอบและตรวจ', desc: '**compulsory** บังคับ · แปล: การเข้าอบรมความปลอดภัยเป็นภาคบังคับ ผู้ขาดต้องเรียนภายหลัง' },
          { title: 'เช็กเวลา', desc: 'ตั้งชื่อฉากด้วยคำเดียว แล้วตัดตัวเลือก**ต่างฉาก** ก่อนดูรายละเอียด' }
        ]
      },
      {
        type: 'drill', title: 'ฝึก: ง่ายและกลาง',
        items: [
          { tag: 'ง่าย', q: 'Please ____ your ID card so we can confirm who you are.', th: 'กรุณาแสดงบัตรเพื่อยืนยันว่าคุณเป็นใคร', choices: ['cook', 'show', 'plant', 'sing'], answer: 1, why: 'ฉากคือ**ยืนยันตัวตน** · cook ปรุงอาหาร plant ปลูก sing ร้องเพลง' },
          { tag: 'ง่าย', q: 'The ____ lists the topics for tomorrow\'s meeting.', th: 'วาระแสดงหัวข้อประชุมพรุ่งนี้', choices: ['receipt', 'salary', 'agenda', 'applicant'], answer: 2, why: 'รายการหัวข้อ**ก่อน**ประชุม · receipt ใบเสร็จ salary เงินเดือน applicant ผู้สมัคร' },
          { tag: 'ง่าย', q: 'After months without rain, the ____ dried up the rivers.', th: 'หลังไร้ฝนหลายเดือน ภัยแล้งทำให้แม่น้ำแห้ง', choices: ['flood', 'storm', 'snow', 'drought'], answer: 3, why: '**ไม่มีฝน**หลายเดือน · flood น้ำท่วม storm พายุ snow หิมะ' },
          { tag: 'กลาง', q: 'Ms. Orn ____ from the bank last month because she wanted to open her own shop.', th: 'เดือนก่อนคุณอรลาออกจากธนาคารเพราะอยากเปิดร้านเอง', choices: ['resigned', 'expired', 'recruited', 'transferred'], answer: 0, why: 'มี from และ**ออกเอง**ไปเปิดร้าน · expired หมดอายุ recruited รับคนเข้า transferred ย้ายงาน ไม่ใช่ออกไปเปิดร้าน ส่วน retire ใช้เมื่อเกษียณ' },
          { tag: 'กลาง', q: 'During the project, the team will ____ its progress every week.', th: 'ระหว่างโครงการ ทีมจะติดตามความคืบหน้าทุกสัปดาห์', choices: ['formulate', 'monitor', 'resign', 'recruit'], answer: 1, why: '**ระหว่างโครงการ** และ progress ทุกสัปดาห์ · formulate กำหนด ใช้ก่อนเริ่ม resign ลาออก recruit รับคนเข้า' },
          { tag: 'กลาง', q: 'The city spent more than it earned, so it has a budget ____.', th: 'เมืองใช้มากกว่าได้ จึงขาดดุลงบ', choices: ['surplus', 'profit', 'benefit', 'deficit'], answer: 3, why: '**จ่ายมากกว่ารับ** · surplus เกินดุล profit กำไร benefit ประโยชน์' },
          { tag: 'กลาง', q: 'Officials ____ 300 families before the river overflowed.', th: 'เจ้าหน้าที่อพยพ 300 ครอบครัวก่อนแม่น้ำล้น', choices: ['invested', 'retired', 'evacuated', 'attached'], answer: 2, why: '**ก่อนน้ำล้น** ต้องพาออก · invested ลงทุน retired เกษียณ attached แนบ' }
        ]
      },
      {
        type: 'drill', title: 'ฝึก: ระดับสอบ สองเงื่อนไข',
        items: [
          { tag: 'ระดับสอบ', q: 'The economy is still growing, but the rate has ____ from 4 to 2 percent.', th: 'เศรษฐกิจยังโต แต่อัตราชะลอจาก 4 เหลือ 2 เปอร์เซ็นต์', choices: ['soared', 'slowed', 'risen', 'doubled'], answer: 1, why: 'ยังโต แต่ **4 เหลือ 2** → slowed ชะลอ · soared พุ่ง risen ขึ้น doubled เพิ่มเท่าตัว ขัดกับ 4 เหลือ 2' },
          { tag: 'ระดับสอบ', q: 'We apologize for any ____ while the lift is being repaired.', th: 'ขออภัยในความไม่สะดวกระหว่างซ่อมลิฟต์', choices: ['convenience', 'appointment', 'inconvenience', 'appearance'], answer: 2, why: '**ขออภัย**กับเรื่องลบ · convenience ความสะดวก appointment นัดหมาย appearance รูปลักษณ์' },
          { tag: 'ระดับสอบ', q: 'Donations of food and blankets brought ____ to people who had lost their homes.', th: 'ของบริจาคอาหารและผ้าห่มช่วยบรรเทาทุกข์แก่คนที่เสียบ้าน', choices: ['relief', 'damage', 'complaint', 'recession'], answer: 0, why: 'ของบริจาคช่วยคนไร้บ้าน ขั้ว**บวก** → relief การบรรเทา · damage ความเสียหาย complaint คำร้องเรียน recession เศรษฐกิจถดถอย' }
        ]
      },
      { type: 'callout', level: 'extra', tone: 'warn', title: 'คำเดียวหลายความหมาย', body: '**minutes** รายงานการประชุม หรือ นาที · **issue** ออกให้ ประเด็น หรือ ฉบับ · **leave** ออกไป หรือ วันลา · **contract** สัญญา หรือ หดตัว · **address** ที่อยู่ หรือ จัดการแก้ไข เช่น address the problem แก้ปัญหา · **fine** สบายดี หรือ ค่าปรับ · ให้บริบทตัดสิน' },
      {
        type: 'table', title: 'เอกสารและประชุม 2', level: 'extra', columns: ['คำ', 'แปลและจุดสังเกต', 'ประโยคและคำแปล'],
        rows: [
          ['attachment', 'สิ่งที่แนบ ใกล้ enclose แนบในซอง', 'Open the attachment. เปิดไฟล์แนบ'],
          ['identity', 'ตัวตน', 'Show proof of identity. แสดงหลักฐานตัวตน'],
          ['approval', 'การอนุมัติ', 'We need his approval. เราต้องได้รับอนุมัติจากเขา'],
          ['due date', 'กำหนดส่ง = deadline', 'The due date is 5 May. กำหนดคือ 5 พฤษภาคม'],
          ['cancel', 'ยกเลิก = call off', 'He cancelled the meeting. เขายกเลิกประชุม'],
          ['confidential', 'ลับ ใกล้ secret ต่างกับ public สาธารณะ', 'This file is confidential. แฟ้มนี้เป็นความลับ'],
          ['urgent', 'ด่วน', 'I have an urgent letter. ฉันมีจดหมายด่วน'],
          ['memorandum (memo)', 'บันทึกภายใน ใกล้ note', 'Read the memo. อ่านบันทึก']
        ]
      },
      {
        type: 'table', title: 'เอกสารและบริการ 3', level: 'extra', columns: ['คำ', 'แปลและจุดสังเกต', 'ประโยคและคำแปล'],
        rows: [
          ['receipt', 'ใบเสร็จ ระวัง recipe สูตรอาหาร', 'Keep the receipt. เก็บใบเสร็จ'],
          ['proof of payment', 'หลักฐานการจ่าย', 'Please send proof of payment. กรุณาส่งหลักฐานการจ่าย'],
          ['user-friendly', 'ใช้ง่าย', 'The new website is user-friendly. เว็บใหม่ใช้ง่าย'],
          ['time-consuming', 'กินเวลา', 'Checking by hand is time-consuming. ตรวจด้วยมือกินเวลา'],
          ['out-of-date', 'ล้าสมัย', 'This map is out-of-date. แผนที่นี้ล้าสมัย'],
          ['coordinate', 'ประสาน = liaise (with)', 'She coordinates the work. เธอประสานงาน'],
          ['issue', 'ออกให้', 'The office issues passports. สำนักงานออกหนังสือเดินทาง'],
          ['renew', 'ต่ออายุ ต่างกับ expire หมดอายุ', 'Renew your card before it expires. ต่ออายุบัตรก่อนหมดอายุ']
        ]
      },
      {
        type: 'table', title: 'งานบุคคล 2', level: 'extra', columns: ['คำ', 'แปลและจุดสังเกต', 'ประโยคและคำแปล'],
        rows: [
          ['requirement', 'ข้อกำหนด', 'He meets the requirements. เขาครบข้อกำหนด'],
          ['hire', 'จ้าง = employ', 'They hired a driver. พวกเขาจ้างคนขับ'],
          ['dismiss', 'ให้ออก ใกล้ fire ไล่ออก', 'He was dismissed for theft. เขาถูกให้ออกเพราะลักทรัพย์'],
          ['transfer', 'ย้าย', 'She was transferred to Trang. เธอถูกย้ายไปตรัง'],
          ['retire', 'เกษียณ เมื่อครบอายุ', 'My aunt retired at 60. ป้าเกษียณตอนอายุ 60'],
          ['colleague', 'เพื่อนร่วมงาน', 'My colleague helped me. เพื่อนร่วมงานช่วยฉัน'],
          ['salary', 'เงินเดือน ใกล้ wage ค่าจ้าง', 'His salary is paid monthly. เขาได้เงินเดือนรายเดือน'],
          ['allowance', 'เบี้ย', 'She gets a travel allowance. เธอได้เบี้ยเดินทาง']
        ]
      },
      {
        type: 'table', title: 'งานบุคคล 3', level: 'extra', columns: ['คำ', 'แปลและจุดสังเกต', 'ประโยคและคำแปล'],
        rows: [
          ['benefit', 'สวัสดิการ ประโยชน์', 'Health care is a benefit. การรักษาพยาบาลเป็นสวัสดิการ'],
          ['permanent', 'ถาวร ตรงข้าม temporary', 'She has a permanent job. เธอมีงานถาวร'],
          ['temporary', 'ชั่วคราว', 'We need temporary staff. เราต้องการพนักงานชั่วคราว'],
          ['full-time', 'เต็มเวลา', 'He works full-time. เขาทำงานเต็มเวลา'],
          ['part-time', 'บางเวลา', 'She works part-time. เธอทำงานบางเวลา'],
          ['mandatory', 'บังคับ = compulsory ใกล้ required จำเป็น', 'Helmets are mandatory. ต้องสวมหมวกกันน็อก'],
          ['optional', 'เลือกได้ ใกล้ voluntary สมัครใจ', 'Lunch is optional. อาหารกลางวันเลือกได้']
        ]
      },
      {
        type: 'table', title: 'งานบุคคล 4', level: 'extra', columns: ['คำ', 'แปลและจุดสังเกต', 'ประโยคและคำแปล'],
        rows: [
          ['leave', 'วันลา', 'I\'d like to take leave. ฉันอยากลา'],
          ['absent', 'ขาด', 'He was absent on Monday. เขาขาดวันจันทร์'],
          ['attendance', 'การเข้าร่วม', 'Attendance is checked daily. ตรวจการเข้างานทุกวัน'],
          ['complaint', 'คำร้องเรียน', 'She filed a complaint. เธอยื่นคำร้องเรียน'],
          ['conduct', 'ความประพฤติ', 'His conduct was good. ความประพฤติเขาดี'],
          ['discipline', 'วินัย', 'The team has good discipline. ทีมมีวินัยดี']
        ]
      },
      {
        type: 'drill', title: 'ฝึก: เอกสารและงานบุคคล', level: 'extra',
        items: [
          { tag: 'ง่าย', q: 'Please ____ your form to the officer at Window 4.', th: 'กรุณายื่นแบบฟอร์มต่อเจ้าหน้าที่ช่อง 4', choices: ['resign', 'submit', 'retire', 'promote'], answer: 1, why: 'ยื่นเอกสาร**ต่อเจ้าหน้าที่** → submit · resign ลาออก retire เกษียณ promote เลื่อนตำแหน่ง' },
          { tag: 'ง่าย', q: 'My grandfather ____ at 60 after working here for 35 years.', th: 'ปู่เกษียณตอนอายุ 60 หลังทำงานที่นี่ 35 ปี', choices: ['hired', 'attached', 'retired', 'issued'], answer: 2, why: 'อายุ 60 และทำงานมา 35 ปี → **retired** เกษียณ · hired จ้าง attached แนบ issued ออกให้' },
          { tag: 'กลาง', q: 'Your licence will expire next week, so you should ____ it now.', th: 'ใบขับขี่จะหมดอายุสัปดาห์หน้า คุณควรต่ออายุตอนนี้', choices: ['cancel', 'dismiss', 'postpone', 'renew'], answer: 3, why: '**expire** หมดอายุ จึงต้องต่ออายุ · cancel ยกเลิก dismiss ให้ออก postpone เลื่อน' },
          { tag: 'กลาง', q: 'The meeting was ____ to next Tuesday because the director was ill.', th: 'ประชุมเลื่อนไปอังคารหน้าเพราะผู้อำนวยการป่วย', choices: ['postponed', 'cancelled', 'approved', 'verified'], answer: 0, why: 'มี**วันใหม่** to next Tuesday → postponed เลื่อน · cancelled ยกเลิก approved อนุมัติ verified ตรวจยืนยัน' },
          { tag: 'ระดับสอบ', q: 'He was ____ because he had taken money from the office safe.', th: 'เขาถูกให้ออกเพราะเอาเงินจากตู้นิรภัยของสำนักงาน', choices: ['promoted', 'recruited', 'dismissed', 'issued'], answer: 2, why: 'เหตุเป็นขั้ว**ลบ** → dismissed ให้ออก · promoted เลื่อนตำแหน่ง recruited รับเข้า issued ออกให้' },
          { tag: 'ระดับสอบ', q: 'The secretary sent the ____ two days after the meeting to show what had been decided.', th: 'เลขานุการส่งรายงานการประชุมสองวันหลังประชุม เพื่อแสดงมติ', choices: ['agenda', 'minutes', 'vacancy', 'allowance'], answer: 1, why: '**หลังประชุม**และบอกมติ → minutes รายงานการประชุม · agenda วาระ ใช้ก่อนประชุม vacancy ตำแหน่งว่าง allowance เบี้ย' }
        ]
      },
      {
        type: 'table', title: 'นโยบาย 2', level: 'extra', columns: ['คำ', 'แปลและจุดสังเกต', 'ประโยคและคำแปล'],
        rows: [
          ['strategy', 'ยุทธศาสตร์', 'The ministry has a new strategy. กระทรวงมียุทธศาสตร์ใหม่'],
          ['allocate', 'จัดสรร ใกล้ distribute แจกจ่าย', 'They allocated the budget. พวกเขาจัดสรรงบ'],
          ['budget', 'งบประมาณ', 'The budget is small. งบประมาณน้อย'],
          ['transparent', 'โปร่งใส ใกล้ open', 'The process is transparent. กระบวนการโปร่งใส'],
          ['accountable', 'รับผิดชอบตรวจสอบได้ = answerable', 'Leaders must be accountable. ผู้นำต้องรับผิดชอบและตรวจสอบได้'],
          ['objective', 'วัตถุประสงค์ ใกล้ goal, aim', 'Our objective is clear. วัตถุประสงค์เราชัดเจน'],
          ['target', 'เป้าหมาย', 'We reached the target. เราถึงเป้าหมาย'],
          ['indicator', 'ตัวชี้วัด KPI คือตัวชี้วัดหลัก', 'Income is one indicator. รายได้เป็นตัวชี้วัดหนึ่ง']
        ]
      },
      {
        type: 'table', title: 'นโยบาย 3', level: 'extra', columns: ['คำ', 'แปลและจุดสังเกต', 'ประโยคและคำแปล'],
        rows: [
          ['master plan', 'แผนแม่บท', 'The city has a master plan. เมืองมีแผนแม่บท'],
          ['stakeholder', 'ผู้มีส่วนได้ส่วนเสีย = interested party', 'We met all stakeholders. เราพบผู้มีส่วนได้ส่วนเสียทุกฝ่าย'],
          ['public hearing', 'รับฟังความเห็น', 'A public hearing was held. มีการรับฟังความเห็น'],
          ['fiscal policy', 'นโยบายการคลัง ภาษีและรายจ่าย', 'Fiscal policy covers taxes. นโยบายการคลังครอบคลุมภาษี'],
          ['monetary policy', 'นโยบายการเงิน ดอกเบี้ย', 'Monetary policy affects interest rates. นโยบายการเงินส่งผลต่อดอกเบี้ย']
        ]
      },
      {
        type: 'table', title: 'การเงินและธุรกิจ', level: 'extra', columns: ['คำ', 'แปลและจุดสังเกต', 'ประโยคและคำแปล'],
        rows: [
          ['revenue', 'รายได้ ใกล้ income', 'Tax is state revenue. ภาษีเป็นรายได้รัฐ'],
          ['expenditure', 'รายจ่าย ใกล้ spending', 'Expenditure rose this year. รายจ่ายเพิ่มปีนี้'],
          ['inflation', 'เงินเฟ้อ ต่างกับ deflation เงินฝืด', 'Inflation makes food expensive. เงินเฟ้อทำให้อาหารแพง'],
          ['recession', 'ถดถอย ต่างกับ growth เติบโต', 'Many lost jobs in the recession. หลายคนตกงานช่วงเศรษฐกิจถดถอย'],
          ['profit', 'กำไร', 'The shop made a profit. ร้านได้กำไร'],
          ['loss', 'ขาดทุน', 'The shop made a loss. ร้านขาดทุน'],
          ['debt', 'หนี้ กริยาคือ owe เป็นหนี้', 'He paid his debt. เขาจ่ายหนี้']
        ]
      },
      {
        type: 'table', title: 'ธุรกิจ', level: 'extra', columns: ['คำ', 'แปลและจุดสังเกต', 'ประโยคและคำแปล'],
        rows: [
          ['invest', 'ลงทุน', 'They invested in solar power. พวกเขาลงทุนพลังงานแสงอาทิตย์'],
          ['launch', 'เปิดตัว', 'We launched a product. เราเปิดตัวสินค้า'],
          ['merge', 'ควบรวม', 'The two banks merged. สองธนาคารควบรวมกัน']
        ]
      },
      {
        type: 'drill', title: 'ฝึก: นโยบาย การเงิน ธุรกิจ', level: 'extra',
        items: [
          { tag: 'ง่าย', q: 'The company will ____ a new phone next month.', th: 'บริษัทจะเปิดตัวโทรศัพท์รุ่นใหม่เดือนหน้า', choices: ['owe', 'launch', 'merge', 'resign'], answer: 1, why: 'สินค้าใหม่ → **launch** เปิดตัว · owe เป็นหนี้ merge ควบรวม resign ลาออก' },
          { tag: 'ง่าย', q: 'The shop sold more than it spent, so it made a ____.', th: 'ร้านขายได้มากกว่าจ่าย จึงได้กำไร', choices: ['loss', 'debt', 'deficit', 'profit'], answer: 3, why: 'รับมากกว่าจ่าย → **profit** กำไร · loss ขาดทุน debt หนี้ deficit ขาดดุล' },
          { tag: 'กลาง', q: 'Income tax is the main source of government ____.', th: 'ภาษีเงินได้เป็นแหล่งรายได้หลักของรัฐ', choices: ['revenue', 'expenditure', 'recession', 'hearing'], answer: 0, why: 'ภาษีเป็น**เงินเข้า** → revenue รายได้ · expenditure รายจ่าย recession ถดถอย hearing การรับฟัง' },
          { tag: 'กลาง', q: 'At the end of the project, experts will ____ its results.', th: 'เมื่อจบโครงการ ผู้เชี่ยวชาญจะประเมินผล', choices: ['formulate', 'recruit', 'evaluate', 'allocate'], answer: 2, why: '**ตอนจบ** และ results ผล → evaluate ประเมิน · formulate กำหนด recruit รับคนเข้า allocate จัดสรร' },
          { tag: 'ระดับสอบ', q: 'The agency publishes every contract online to make its spending more ____.', th: 'หน่วยงานเผยแพร่สัญญาทุกฉบับออนไลน์ให้การใช้จ่ายโปร่งใสขึ้น', choices: ['temporary', 'confidential', 'optional', 'transparent'], answer: 3, why: '**เผยแพร่**ทุกฉบับ → transparent โปร่งใส · confidential ลับ ตรงข้าม temporary ชั่วคราว optional เลือกได้' },
          { tag: 'ระดับสอบ', q: 'Villagers and local businesses, as ____ in the dam project, were invited to the hearing.', th: 'ชาวบ้านและธุรกิจท้องถิ่นในฐานะผู้มีส่วนได้ส่วนเสียในโครงการเขื่อนได้รับเชิญมารับฟังความเห็น', choices: ['stakeholders', 'indicators', 'allowances', 'symptoms'], answer: 0, why: 'คนหลายฝ่ายที่โครงการ**กระทบ** → stakeholders · indicators ตัวชี้วัด allowances เบี้ย symptoms อาการ' }
        ]
      },
      {
        type: 'table', title: 'ภัยพิบัติ 2', level: 'extra', columns: ['คำ', 'แปลและจุดสังเกต', 'ประโยคและคำแปล'],
        rows: [
          ['storm', 'พายุ', 'The storm came at night. พายุมาตอนกลางคืน'],
          ['earthquake', 'แผ่นดินไหว', 'The earthquake shook the city. แผ่นดินไหวเขย่าเมือง'],
          ['tsunami', 'สึนามิ', 'A tsunami can follow an earthquake. สึนามิอาจตามหลังแผ่นดินไหว'],
          ['wildfire', 'ไฟป่า', 'The wildfire burned for days. ไฟป่าไหม้หลายวัน'],
          ['volcano', 'ภูเขาไฟ', 'The volcano is active. ภูเขาไฟยังมีพลัง'],
          ['erupt', 'ปะทุ', 'The volcano erupted. ภูเขาไฟปะทุ'],
          ['strike (= hit)', 'ถล่ม อดีต struck / hit', 'A storm hit the coast. พายุถล่มชายฝั่ง'],
          ['destroy', 'ทำลาย', 'The fire destroyed the shop. ไฟทำลายร้าน']
        ]
      },
      {
        type: 'table', title: 'ภัยพิบัติและอุบัติเหตุ 3', level: 'extra', columns: ['คำ', 'แปลและจุดสังเกต', 'ประโยคและคำแปล'],
        rows: [
          ['shelter', 'ที่พักพิง', 'They slept in a shelter. พวกเขานอนในที่พักพิง'],
          ['survivor', 'ผู้รอด', 'Three survivors were found. พบผู้รอดสามคน'],
          ['casualty', 'ผู้บาดเจ็บหรือเสียชีวิต', 'There were no casualties. ไม่มีผู้บาดเจ็บเสียชีวิต'],
          ['relief', 'บรรเทาทุกข์', 'Relief supplies arrived. ของบรรเทาทุกข์มาถึง'],
          ['donate', 'บริจาค', 'We donated rice. เราบริจาคข้าว'],
          ['collide', 'ชนกัน', 'Two trucks collided. รถบรรทุกสองคันชนกัน'],
          ['injure', 'ทำให้บาดเจ็บ', 'Two drivers were injured. คนขับสองคนบาดเจ็บ'],
          ['wound', 'ทำให้มีบาดแผล มักจากอาวุธ', 'The soldier was wounded. ทหารได้รับบาดแผล']
        ]
      },
      {
        type: 'table', title: 'สุขภาพ', level: 'extra', columns: ['คำ', 'แปลและจุดสังเกต', 'ประโยคและคำแปล'],
        rows: [
          ['epidemic', 'โรคระบาด', 'The epidemic spread fast. โรคระบาดกระจายเร็ว'],
          ['infect', 'ทำให้ติดเชื้อ', 'The virus infected many people. ไวรัสทำให้หลายคนติดเชื้อ'],
          ['vaccine', 'วัคซีน', 'The vaccine is free. วัคซีนฟรี'],
          ['symptom', 'อาการ', 'Fever is a symptom. ไข้เป็นอาการ'],
          ['treatment', 'การรักษา', 'The treatment took a week. การรักษาใช้หนึ่งสัปดาห์']
        ]
      },
      {
        type: 'drill', title: 'ฝึก: ภัยพิบัติ อุบัติเหตุ สุขภาพ', level: 'extra',
        items: [
          { tag: 'ง่าย', q: 'A strong ____ shook buildings across the city.', th: 'แผ่นดินไหวรุนแรงเขย่าอาคารทั่วเมือง', choices: ['drought', 'vaccine', 'earthquake', 'shelter'], answer: 2, why: '**shook** เขย่า → earthquake แผ่นดินไหว · drought ภัยแล้ง vaccine วัคซีน shelter ที่พักพิง' },
          { tag: 'ง่าย', q: 'High fever and a cough are common ____ of flu.', th: 'ไข้สูงและไอเป็นอาการทั่วไปของไข้หวัดใหญ่', choices: ['symptoms', 'survivors', 'vaccines', 'shelters'], answer: 0, why: 'ไข้และไอเป็น**ตัวอย่าง**ของอาการ · survivors ผู้รอด vaccines วัคซีน shelters ที่พักพิง' },
          { tag: 'กลาง', q: 'People who lost their homes spent the night in a ____ at the school.', th: 'คนที่เสียบ้านพักค้างคืนในที่พักพิงที่โรงเรียน', choices: ['landslide', 'casualty', 'victim', 'shelter'], answer: 3, why: 'พัก**ค้างคืน**ในที่หนึ่ง → shelter ที่พักพิง · landslide ดินถล่ม casualty ผู้บาดเจ็บหรือเสียชีวิต victim ผู้ประสบภัย' },
          { tag: 'กลาง', q: 'Two buses ____ at the crossroads, but no one was hurt.', th: 'รถบัสสองคันชนกันที่สี่แยก แต่ไม่มีใครเจ็บ', choices: ['donated', 'collided', 'infected', 'evacuated'], answer: 1, why: 'รถ**สองคัน**ที่สี่แยก → collided ชนกัน · donated บริจาค infected ทำให้ติดเชื้อ evacuated อพยพ' },
          { tag: 'ระดับสอบ', q: 'The bridge ____ after the flood, so trucks now have to take another route.', th: 'สะพานพังหลังน้ำท่วม รถบรรทุกจึงต้องใช้ทางอื่น', choices: ['collapsed', 'was collapsed', 'donated', 'recovered'], answer: 0, why: 'รถต้องใช้ทางอื่น → **collapsed** พัง ไม่มีกรรมจึงไม่เป็น was collapsed · donated บริจาค recovered ฟื้น' },
          { tag: 'ระดับสอบ', q: 'The wildfire destroyed 20 homes, but there were no ____ because everyone had left in time.', th: 'ไฟป่าทำลายบ้าน 20 หลัง แต่ไม่มีผู้บาดเจ็บหรือเสียชีวิตเพราะทุกคนออกมาทัน', choices: ['survivors', 'symptoms', 'casualties', 'donors'], answer: 2, why: 'but กลับขั้ว และทุกคน**ออกมาทัน** → casualties ผู้บาดเจ็บหรือเสียชีวิต · survivors ผู้รอด ขัดกับเรื่อง symptoms อาการ donors ผู้บริจาค' }
        ]
      },
      {
        type: 'table', title: 'ประกาศและอีเมล 1', level: 'extra', columns: ['คำ', 'แปลและจุดสังเกต', 'ประโยคและคำแปล'],
        rows: [
          ['maintenance', 'ซ่อมบำรุง', 'The pool is closed for maintenance. สระปิดซ่อมบำรุง'],
          ['available', 'ว่าง มีให้', 'The room is available. ห้องว่าง'],
          ['unavailable', 'ไม่ว่าง', 'The manager is unavailable today. วันนี้ผู้จัดการไม่ว่าง'],
          ['certificate', 'ใบรับรอง', 'Bring a copy of your certificate. นำสำเนาใบรับรองมา'],
          ['degree', 'ปริญญา', 'She has a law degree. เธอมีปริญญากฎหมาย'],
          ['priority', 'สิทธิก่อน', 'We give priority to the elderly. เราให้ผู้สูงอายุก่อน'],
          ['participant', 'ผู้เข้าร่วม', 'All participants get lunch. ผู้เข้าร่วมได้อาหารกลางวัน'],
          ['effective from', 'มีผลตั้งแต่', 'The rule is effective from 1 May. กฎมีผล 1 พฤษภาคม']
        ]
      },
      {
        type: 'table', title: 'ประกาศและอีเมล 2', level: 'extra', columns: ['คำ', 'แปลและจุดสังเกต', 'ประโยคและคำแปล'],
        rows: [
          ['fee', 'ค่าธรรมเนียม', 'The exam fee is 300 baht. ค่าธรรมเนียมสอบ 300 บาท'],
          ['fine', 'ค่าปรับ', 'He paid a 500-baht fine. เขาจ่ายค่าปรับ 500 บาท'],
          ['fare', 'ค่าโดยสาร', 'The bus fare is 15 baht. ค่ารถ 15 บาท'],
          ['division', 'กอง', 'She works in the Personnel Division. เธอทำงานกองบุคคล'],
          ['department', 'กรมหรือแผนก', 'Call the sales department. โทรหาแผนกขาย'],
          ['branch', 'สาขา', 'The bank has ten branches. ธนาคารมีสิบสาขา'],
          ['speech', 'คำกล่าว', 'He gave a short speech. เขากล่าวสั้น ๆ'],
          ['welcome', 'ต้อนรับ', 'We welcome new staff. เราต้อนรับพนักงานใหม่']
        ]
      },
      {
        type: 'table', title: 'ประกาศและอีเมล 3', level: 'extra', columns: ['คำ', 'แปลและจุดสังเกต', 'ประโยคและคำแปล'],
        rows: [
          ['recognize', 'ยกย่องหรือรู้จัก', 'The award recognizes good work. รางวัลยกย่องงานดี'],
          ['ambiguous', 'กำกวม', 'The rule is ambiguous. กฎกำกวม'],
          ['extend', 'ขยาย', 'They extended the deadline. พวกเขาขยายกำหนด'],
          ['shorten', 'ย่น', 'We shortened the meeting. เราย่นเวลาประชุม'],
          ['prohibited', 'ห้าม', 'Smoking is prohibited. ห้ามสูบบุหรี่']
        ]
      },
      {
        type: 'table', title: 'เกษตร 1', level: 'extra', columns: ['คำ', 'แปลและจุดสังเกต', 'ประโยคและคำแปล'],
        rows: [
          ['agriculture', 'เกษตรกรรม', 'Many families depend on agriculture. หลายครอบครัวพึ่งเกษตร'],
          ['farmer', 'เกษตรกร', 'The farmer sells fruit. เกษตรกรขายผลไม้'],
          ['crop', 'พืชผล', 'Rice is the main crop. ข้าวเป็นพืชหลัก'],
          ['harvest', 'เก็บเกี่ยว', 'They harvest rice in November. พวกเขาเกี่ยวข้าวในพฤศจิกายน'],
          ['plant (= grow)', 'ปลูก', 'We grow vegetables. เราปลูกผัก'],
          ['seed', 'เมล็ด', 'Plant the seeds in May. ปลูกเมล็ดในพฤษภาคม']
        ]
      },
      {
        type: 'table', title: 'เกษตร 2', level: 'extra', columns: ['คำ', 'แปลและจุดสังเกต', 'ประโยคและคำแปล'],
        rows: [
          ['soil', 'ดิน', 'The soil is dry. ดินแห้ง'],
          ['fertile', 'อุดมสมบูรณ์', 'This is fertile soil. นี่คือดินอุดมสมบูรณ์'],
          ['fertilizer', 'ปุ๋ย', 'Fertilizer is expensive. ปุ๋ยแพง'],
          ['irrigation', 'ชลประทาน', 'They built an irrigation canal. พวกเขาสร้างคลองชลประทาน'],
          ['reservoir', 'อ่างเก็บน้ำ', 'The reservoir is full. อ่างเก็บน้ำเต็ม'],
          ['yield', 'ผลผลิต', 'The yield was low. ผลผลิตต่ำ']
        ]
      },
      {
        type: 'table', title: 'เกษตร 3', level: 'extra', columns: ['คำ', 'แปลและจุดสังเกต', 'ประโยคและคำแปล'],
        rows: [
          ['livestock', 'ปศุสัตว์', 'They raise livestock. พวกเขาเลี้ยงปศุสัตว์'],
          ['cattle', 'วัวควาย', 'The cattle eat grass. วัวควายกินหญ้า'],
          ['poultry', 'สัตว์ปีก', 'The farm sells poultry. ฟาร์มขายสัตว์ปีก'],
          ['pest', 'ศัตรูพืช', 'Pests damaged the crop. ศัตรูพืชทำลายพืชผล'],
          ['pesticide', 'ยากำจัดศัตรูพืช', 'They use less pesticide. พวกเขาใช้ยากำจัดศัตรูพืชน้อยลง'],
          ['organic', 'อินทรีย์', 'We buy organic rice. เราซื้อข้าวอินทรีย์']
        ]
      },
      {
        type: 'drill', title: 'ฝึก: ประกาศและเกษตร', level: 'extra',
        items: [
          { tag: 'ง่าย', q: 'The bus ____ has gone up from 12 to 15 baht.', th: 'ค่าโดยสารรถเมล์ขึ้นจาก 12 เป็น 15 บาท', choices: ['fine', 'fare', 'crop', 'branch'], answer: 1, why: 'เงินที่จ่ายเมื่อ**นั่งรถ** → fare ค่าโดยสาร · fine ค่าปรับ crop พืชผล branch สาขา' },
          { tag: 'ง่าย', q: 'Farmers in the north ____ rice in November.', th: 'เกษตรกรภาคเหนือเกี่ยวข้าวในพฤศจิกายน', choices: ['shorten', 'recognize', 'harvest', 'prohibit'], answer: 2, why: 'เกษตรกรกับ**ข้าว** → harvest เก็บเกี่ยว · shorten ย่น recognize ยกย่อง prohibit ห้าม' },
          { tag: 'กลาง', q: 'The deadline has been ____ by one week, so you still have time to apply.', th: 'กำหนดส่งขยายหนึ่งสัปดาห์ คุณยังมีเวลาสมัคร', choices: ['extended', 'shortened', 'harvested', 'welcomed'], answer: 0, why: '**ยังมีเวลา** → extended ขยาย · shortened ย่น ตรงข้าม harvested เก็บเกี่ยว welcomed ต้อนรับ' },
          { tag: 'กลาง', q: 'The new ____ system brings water from the river to the rice fields.', th: 'ระบบชลประทานใหม่นำน้ำจากแม่น้ำสู่นา', choices: ['poultry', 'pesticide', 'irrigation', 'certificate'], answer: 2, why: '**นำน้ำ**สู่นา → irrigation ชลประทาน · poultry สัตว์ปีก pesticide ยากำจัดศัตรูพืช certificate ใบรับรอง' },
          { tag: 'ระดับสอบ', q: 'The wording of the rule is so ____ that officers understand it in different ways.', th: 'ถ้อยคำของกฎกำกวมจนเจ้าหน้าที่เข้าใจต่างกัน', choices: ['available', 'fertile', 'organic', 'ambiguous'], answer: 3, why: 'เข้าใจ**ต่างกัน** → ambiguous กำกวม · available ว่าง fertile อุดมสมบูรณ์ organic อินทรีย์' }
        ]
      },
      {
        type: 'table', title: 'กราฟและเศรษฐกิจ: ขึ้น', level: 'extra', columns: ['คำ', 'ทิศและคำแปล', 'ประโยคและคำแปล'],
        rows: [
          ['rise', 'ขึ้น อดีต rose', 'Sales rose. ยอดขายเพิ่ม'],
          ['increase', 'ขึ้น เพิ่ม', 'Exports increased. ส่งออกเพิ่ม'],
          ['grow', 'ขึ้น เติบโต อดีต grew', 'The market grew. ตลาดเติบโต'],
          ['climb', 'ขึ้น ไต่ขึ้น', 'Costs climbed slowly. ต้นทุนไต่ขึ้นช้า ๆ'],
          ['soar', 'ขึ้นเร็ว พุ่ง', 'Prices soared. ราคาพุ่ง'],
          ['surge', 'ขึ้นเร็ว พุ่ง', 'Demand surged. ความต้องการพุ่ง'],
          ['jump', 'ขึ้นเร็ว กระโดด', 'Oil prices jumped. ราคาน้ำมันกระโดด']
        ]
      },
      {
        type: 'table', title: 'กราฟและเศรษฐกิจ: ลง', level: 'extra', columns: ['คำ', 'ทิศและคำแปล', 'ประโยคและคำแปล'],
        rows: [
          ['fall', 'ลง อดีต fell', 'Exports fell. ส่งออกลด'],
          ['decrease', 'ลง ลด', 'Costs decreased. ต้นทุนลด'],
          ['decline', 'ลง ลด', 'Tourism declined. ท่องเที่ยวลดลง'],
          ['drop', 'ลง ตก', 'The price dropped. ราคาตก'],
          ['plunge', 'ลงเร็ว ดิ่ง', 'Shares plunged. หุ้นดิ่ง'],
          ['plummet', 'ลงเร็ว ดิ่ง', 'Sales plummeted. ยอดขายดิ่ง'],
          ['contract', 'หด', 'The economy contracted. เศรษฐกิจหด']
        ]
      },
      {
        type: 'table', title: 'กราฟและเศรษฐกิจ: คงที่ ฟื้น คาด', level: 'extra', columns: ['คำ', 'ทิศและคำแปล', 'ประโยคและคำแปล'],
        rows: [
          ['remain steady', 'คงที่', 'Prices remained steady. ราคาคงที่'],
          ['level off', 'คงที่ ทรงตัว', 'Costs levelled off. ต้นทุนทรงตัว'],
          ['recover', 'ฟื้น', 'Tourism recovered. ท่องเที่ยวฟื้น'],
          ['pick up', 'ฟื้น ดีขึ้น', 'Business is picking up. ธุรกิจกำลังดีขึ้น'],
          ['expand', 'ขยาย ตรงข้าม contract', 'The economy expanded. เศรษฐกิจขยาย'],
          ['forecast', 'คาดการณ์', 'The forecast is 3 percent. ค่าคาดการณ์คือ 3 เปอร์เซ็นต์'],
          ['actual', 'จริง', 'The actual result was lower. ผลจริงต่ำกว่า']
        ]
      },
      {
        type: 'table', title: 'เศรษฐกิจ: การค้าและงาน', level: 'extra', columns: ['คำ', 'แปลและจุดสังเกต', 'ประโยคและคำแปล'],
        rows: [
          ['export', 'ส่งออก', 'Thailand exports rice. ไทยส่งออกข้าว'],
          ['import', 'นำเข้า', 'We import oil. เรานำเข้าน้ำมัน'],
          ['GDP', 'ผลิตภัณฑ์มวลรวมในประเทศ ขนาดเศรษฐกิจ', 'GDP grew by 2 percent. GDP โต 2 เปอร์เซ็นต์'],
          ['household debt', 'หนี้ครัวเรือน', 'Household debt is high. หนี้ครัวเรือนสูง'],
          ['employment', 'การจ้างงาน', 'Employment rose last year. การจ้างงานเพิ่มปีก่อน'],
          ['unemployment rate', 'อัตราว่างงาน', 'The unemployment rate fell. อัตราว่างงานลด']
        ]
      },
      {
        type: 'table', title: 'ข่าว: สิ่งแวดล้อมและสังคม', level: 'extra', columns: ['คำ', 'แปลและจุดสังเกต', 'ประโยคและคำแปล'],
        rows: [
          ['pollution', 'มลพิษ', 'Air pollution is serious. มลพิษทางอากาศรุนแรง'],
          ['renewable', 'หมุนเวียน', 'Wind is renewable energy. ลมเป็นพลังงานหมุนเวียน'],
          ['waste', 'ของเสีย ขยะ', 'Reduce plastic waste. ลดขยะพลาสติก'],
          ['sustainable', 'ยั่งยืน', 'We need sustainable growth. เราต้องการการเติบโตที่ยั่งยืน'],
          ['conserve', 'อนุรักษ์ ประหยัด', 'Conserve water. ประหยัดน้ำ'],
          ['inequality', 'ความเหลื่อมล้ำ', 'The plan reduces inequality. แผนลดความเหลื่อมล้ำ'],
          ['poverty', 'ความยากจน', 'Poverty is falling. ความยากจนลดลง'],
          ['elderly', 'ผู้สูงอายุ', 'The bus has seats for the elderly. รถมีที่นั่งผู้สูงอายุ']
        ]
      },
      {
        type: 'table', title: 'ข่าว: ตำรวจและกฎหมาย', level: 'extra', columns: ['คำ', 'แปลและจุดสังเกต', 'ประโยคและคำแปล'],
        rows: [
          ['suspect', 'ผู้ต้องสงสัย', 'Police followed the suspect. ตำรวจตามผู้ต้องสงสัย'],
          ['arrest', 'จับ', 'Police arrested a suspect. ตำรวจจับผู้ต้องสงสัย'],
          ['witness', 'พยาน', 'A witness saw the car. พยานเห็นรถ'],
          ['ban', 'ห้าม', 'The city banned fireworks. เมืองห้ามดอกไม้ไฟ'],
          ['violate', 'ฝ่าฝืน', 'Do not violate the rule. อย่าฝ่าฝืนกฎ'],
          ['penalty', 'โทษ', 'The penalty is a fine. โทษคือค่าปรับ']
        ]
      },
      {
        type: 'table', title: 'ข่าว: เทคโนโลยี', level: 'extra', columns: ['คำ', 'แปลและจุดสังเกต', 'ประโยคและคำแปล'],
        rows: [
          ['device', 'อุปกรณ์', 'Turn off your device. ปิดอุปกรณ์'],
          ['password', 'รหัสผ่าน', 'Change your password. เปลี่ยนรหัสผ่าน'],
          ['update', 'ปรับปรุง', 'Please update the app. กรุณาปรับปรุงแอป'],
          ['scam', 'การหลอกลวง', 'Report online scams. แจ้งการหลอกออนไลน์'],
          ['data breach', 'ข้อมูลรั่ว', 'A data breach exposed names. ข้อมูลรั่วทำให้ชื่อหลุด']
        ]
      },
      {
        type: 'table', title: 'ข่าว: การเมือง จราจร แหล่งข่าว', level: 'extra', columns: ['คำ', 'แปลและจุดสังเกต', 'ประโยคและคำแปล'],
        rows: [
          ['election', 'เลือกตั้ง', 'They will hold an election. พวกเขาจะจัดเลือกตั้ง'],
          ['candidate', 'ผู้สมัครรับเลือกตั้ง', 'Each candidate gave a speech. ผู้สมัครแต่ละคนกล่าวปราศรัย'],
          ['congestion', 'การติดขัด', 'Congestion is worst at eight. รถติดที่สุดตอนแปดโมง'],
          ['detour', 'ทางเบี่ยง', 'Take the detour. ใช้ทางเบี่ยง'],
          ['according to', 'ตาม', 'According to police, no one was hurt. ตามคำของตำรวจ ไม่มีใครเจ็บ'],
          ['spokesperson', 'โฆษก', 'A spokesperson answered questions. โฆษกตอบคำถาม']
        ]
      },
      {
        type: 'drill', title: 'ฝึก: เศรษฐกิจและข่าว', level: 'extra',
        items: [
          { tag: 'ง่าย', q: 'Water is running low, so please ____ it during the dry season.', th: 'น้ำเหลือน้อยลง กรุณาใช้น้ำอย่างประหยัดช่วงหน้าแล้ง', choices: ['violate', 'arrest', 'conserve', 'import'], answer: 2, why: '**running low** น้ำเหลือน้อยลง จึงต้องประหยัด → conserve ใช้อย่างประหยัด · violate ฝ่าฝืน arrest จับ import นำเข้า' },
          { tag: 'ง่าย', q: 'The road ahead is closed, so drivers must take a ____.', th: 'ถนนข้างหน้าปิด คนขับต้องใช้ทางเบี่ยง', choices: ['detour', 'penalty', 'candidate', 'password'], answer: 0, why: 'ถนน**ปิด** → detour ทางเบี่ยง · penalty โทษ candidate ผู้สมัคร password รหัสผ่าน' },
          { tag: 'กลาง', q: 'Oil prices ____ from 70 to 120 dollars in just one week.', th: 'ราคาน้ำมันพุ่งจาก 70 เป็น 120 ดอลลาร์ในสัปดาห์เดียว', choices: ['plunged', 'declined', 'levelled off', 'soared'], answer: 3, why: '70 → 120 เร็ว = **ขึ้นเร็ว** soared · plunged ดิ่ง declined ลด levelled off ทรงตัว' },
          { tag: 'กลาง', q: 'Police have arrested a ____ after the robbery at the gold shop.', th: 'ตำรวจจับผู้ต้องสงสัยหลังเหตุปล้นร้านทอง', choices: ['witness', 'suspect', 'device', 'spokesperson'], answer: 1, why: 'คนที่ตำรวจ**จับ** → suspect ผู้ต้องสงสัย · witness พยาน device อุปกรณ์ spokesperson โฆษก' },
          { tag: 'ระดับสอบ', q: 'Tourist numbers fell sharply in 2020 but have now ____ to their former level.', th: 'จำนวนนักท่องเที่ยวลดหนักปี 2020 แต่ตอนนี้ฟื้นกลับระดับเดิม', choices: ['contracted', 'plummeted', 'recovered', 'declined'], answer: 2, why: 'but กลับขั้ว และกลับ**ระดับเดิม** → recovered ฟื้น · contracted หด plummeted ดิ่ง declined ลด' },
          { tag: 'ระดับสอบ', q: 'The bank warned its customers after a ____ exposed thousands of account numbers.', th: 'ธนาคารเตือนลูกค้าหลังข้อมูลรั่วทำให้เลขบัญชีหลายพันหลุด', choices: ['data breach', 'public hearing', 'detour', 'surplus'], answer: 0, why: 'เลขบัญชี**หลุด** → data breach ข้อมูลรั่ว · public hearing รับฟังความเห็น detour ทางเบี่ยง surplus เกินดุล' }
        ]
      },
      {
        type: 'table',
        level: 'extra',
        title: 'ศัพท์เสริมที่พบในแบบฝึก',
        columns: ['คำ', 'แปล', 'ประโยคและคำแปล'],
        rows: [
          ['**spacious**', 'กว้างขวาง', 'The new office is spacious. สำนักงานใหม่กว้างขวาง'],
          ['**spell**', 'สะกด', 'Could you spell your name? ช่วยสะกดชื่อได้ไหม'],
          ['**wake-up call**', 'โทรปลุก', 'I asked the hotel for a wake-up call. ฉันขอให้โรงแรมโทรปลุก'],
          ['**visibility**', 'ระยะมองเห็น', 'Visibility was poor in the fog. หมอกทำให้มองเห็นได้ไม่ไกล'],
          ['**conduct a survey**', 'ทำการสำรวจ', 'The team conducted a survey of shops. ทีมสำรวจร้านค้า'],
          ['**harmless**', 'ไม่เป็นอันตราย', 'This plant is harmless. พืชชนิดนี้ไม่เป็นอันตราย'],
          ['**come into effect**', 'มีผลบังคับใช้', 'The rule comes into effect in May. กฎมีผลบังคับใช้เดือนพฤษภาคม'],
          ['**make certain**', 'ตรวจให้แน่ใจ', 'Make certain the door is locked. ตรวจให้แน่ใจว่าล็อกประตูแล้ว'],
          ['**welcoming**', 'ต้อนรับอย่างเป็นมิตร', 'The staff were welcoming. พนักงานต้อนรับเป็นมิตร'],
          ['**beyond**', 'เกินกว่า', 'The cost is beyond our budget. ค่าใช้จ่ายเกินงบของเรา']
        ]
      }
    ],
    traps: [
      { wrong: 'minutes of the meeting คือนาทีของการประชุม', right: 'คือ **รายงานการประชุม**' },
      { wrong: 'fiscal policy คือนโยบายดอกเบี้ย', right: '**fiscal** ภาษีและรายจ่าย ส่วนดอกเบี้ยคือ **monetary**' },
      { wrong: 'slow down แปลว่าติดลบ', right: '**โตช้าลง** ยังอาจโตอยู่' },
      { wrong: 'resign กับ retire ใช้แทนกันได้', right: '**resign** ลาออกเอง **retire** เกษียณ' },
      { wrong: 'casualties คือผู้เสียชีวิตเท่านั้น', right: 'รวม**ผู้บาดเจ็บและผู้เสียชีวิต**' },
      { wrong: 'The bridge was collapsed. เพราะสะพานไม่ใช่คนต้อง passive', right: '**The bridge collapsed.** collapse ในความหมายพังไม่มีกรรม จึงเป็น active' }
    ],
    check: [
      { q: 'ใบเสร็จเป็นหลักฐานการจ่าย เรียกว่าอะไร', a: '**receipt** ใช้เป็น proof of payment' },
      { q: 'คำตรงข้ามของ compulsory คืออะไร', a: '**optional** เลือกได้' },
      { q: 'formulate implement monitor evaluate เรียงแปลว่าอะไร', a: '**กำหนด** นำไปปฏิบัติ ติดตาม **ประเมิน**' },
      { q: 'revenue น้อยกว่า expenditure เรียกว่าอะไร', a: '**deficit** ขาดดุล' },
      { q: 'evacuate แปลว่าอะไร', a: '**อพยพ** คนออกจากที่อันตราย' },
      { q: 'fine ในประโยค pay a fine แปลว่าอะไร', a: '**ค่าปรับ**' }
    ],
    quiz: [
      { q: 'Applications received after the ___ of 30 June will be returned unopened.', choices: ['deadline', 'agenda', 'receipt', 'appointment'], answer: 0, why: 'แปล: ใบสมัครที่มาหลังกำหนด 30 มิถุนายนจะถูกส่งคืนโดยไม่เปิด agenda วาระ receipt ใบเสร็จ appointment นัดหมาย' },
      { q: 'The report is ___, so only the director and her deputy may read it.', choices: ['available', 'temporary', 'confidential', 'user-friendly'], answer: 2, why: 'แปล: รายงานเป็นความลับ มีเพียงผู้อำนวยการและรองที่อ่านได้ available มีให้ใช้ temporary ชั่วคราว user-friendly ใช้ง่าย' },
      { q: 'Rescue workers found three ___ under the fallen building and took them to hospital alive.', choices: ['witnesses', 'donors', 'applicants', 'survivors'], answer: 3, why: 'แปล: หน่วยกู้ภัยพบผู้รอดชีวิตสามคนใต้ซากอาคารและนำส่งโรงพยาบาล คำใบ้คือ alive witnesses พยาน donors ผู้บริจาค applicants ผู้สมัคร' },
      { q: 'After the plan was approved, the department began to ___ it in every province.', choices: ['formulate', 'implement', 'postpone', 'reject'], answer: 1, why: 'แปล: หลังแผนได้รับอนุมัติ กรมเริ่มนำไปปฏิบัติทุกจังหวัด formulate กำหนดก่อนอนุมัติ postpone เลื่อน reject ปฏิเสธ' },
      { q: 'Choose the word opposite in meaning to "temporary" in "a temporary bridge".', choices: ['permanent', 'short-term', 'modern', 'emergency'], answer: 0, why: 'temporary ชั่วคราว ตรงข้ามคือ permanent ถาวร short-term ระยะสั้นเป็นคำใกล้เคียง modern ทันสมัย emergency ฉุกเฉิน · a temporary bridge สะพานชั่วคราว' },
      { q: 'Food prices have risen for six months, and this ___ is making life harder for low-income families.', choices: ['recovery', 'surplus', 'inflation', 'unemployment'], answer: 2, why: 'แปล: ราคาอาหารขึ้นมาหกเดือน เงินเฟ้อนี้ทำให้ครอบครัวรายได้น้อยลำบากขึ้น recovery การฟื้นตัว surplus เกินดุล unemployment การว่างงาน' }
    ],
    summary: 'ตั้งชื่อ**ฉาก**ก่อนเลือก · เอกสาร submit attach verify · บุคคล **retire** resign promote · นโยบาย formulate implement monitor evaluate · เงิน deficit surplus · ภัยพิบัติ evacuate victim relief'
  }
];
