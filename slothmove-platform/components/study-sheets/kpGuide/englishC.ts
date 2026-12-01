import type { SarabanLesson } from '../sarabanLessonData';

export const LESSONS: SarabanLesson[] = [
  {
    slug: 'kp-english-16',
    chapterNo: 16,
    sectionType: 'chapter',
    title: 'อ่านเอกสารสั้น',
    kicker: 'บทที่ 16 · โฆษณา ประกาศ จดหมาย อีเมล บันทึก',
    heroTitle: 'อ่านเอกสารสั้น',
    lead: 'รู้ว่าเอกสารแต่ละชนิดวางข้อมูลไว้ตรงไหน แล้วเดินไปหยิบคำตอบได้โดยไม่ต้องแปลทุกคำ',
    goals: ['บอกชนิดเอกสาร 6 แบบจากหน้าตาได้', 'หาผู้ส่ง ผู้รับ และเรื่องได้ทันที', 'บอกจุดประสงค์จากประโยคสัญญาณ', 'หาวัน เวลา ราคา และเงื่อนไขโดยไม่สลับกัน'],
    story: [
      'เอกสารสั้นเหมือนซองพัสดุ มีช่องชื่อผู้ส่ง ช่องผู้รับ และป้ายบอกว่าข้างในคืออะไร คนที่รู้จักซองหาชื่อเจอก่อนคนที่อ่านทุกตัวอักษร',
      'เอกสาร 6 แบบคือ ad โฆษณา, announcement ประกาศข่าว, notice ป้ายแจ้ง, letter จดหมาย, email อีเมล และ memo บันทึกภายใน ทุกแบบตอบคำถามเดียวกันคือ ใครบอกใคร เรื่องอะไร ให้ทำอะไร',
      'เราจึงอ่านเป็น 2 รอบ รอบแรกอ่านแค่**กรอบ** (หัวเรื่อง ชื่อ วันที่ ลงท้าย) รอบสองกลับไปอ่าน**เฉพาะประโยคที่คำถามชี้**'
    ],
    quick: [
      '**sender** ผู้ส่ง ดู From หรือชื่อท้ายเอกสาร · **receiver** ผู้รับ ดู To หรือ Dear',
      '**Subject** คือเรื่อง เป็นป้ายบอกใจความของอีเมลและ memo',
      '**memo** ส่งกันภายในหน่วยงาน · **letter** ส่งถึงคนนอกก็ได้ แบบธุรกิจเป็นทางการ',
      '**notice** แจ้งกฎหรือการเปลี่ยนแปลง · **announcement** ประกาศข่าวหรืองาน',
      '**ad** ชวนซื้อ ชวนใช้ หรือรับสมัครงาน ท้ายเรื่องบอกวิธีติดต่อ',
      'จุดประสงค์อยู่ที่ **I am writing to** / **Please** / **pleased to announce**',
      '**by** = ไม่เกินวันนั้น · **from** = เริ่มวันนั้น · **until** = ต่อเนื่องถึงวันนั้น',
      'ระวังคำจำกัด **only, except, unless, at least** เปลี่ยนคำตอบทั้งข้อ'
    ],
    formula: { label: 'อ่านกรอบก่อน', value: 'ใคร → ถึงใคร → เรื่อง → ให้ทำอะไร', note: 'ตอบ 4 ช่องนี้ได้ก่อน แล้วค่อยอ่านรายละเอียดที่คำถามชี้' },
    recall: [
      { label: 'From / To', value: '**ผู้ส่ง** / **ผู้รับ**' },
      { label: 'Subject / Re:', value: '**เรื่อง**' },
      { label: 'Dear ...', value: 'คำขึ้นต้น ตามด้วย**ผู้รับ**' },
      { label: 'Yours sincerely / Yours faithfully', value: 'คำลงท้าย ตามด้วย**ผู้ส่ง** (faithfully ใช้คู่ Dear Sir or Madam)' },
      { label: 'enclosed', value: '**แนบมาในซอง** (จดหมาย)' },
      { label: 'attached', value: '**แนบมา** (ไฟล์อีเมลหรือเอกสาร)' }
    ],
    blocks: [
      {
        type: 'table',
        title: 'หน้าตาในข้อสอบ: เอกสาร 6 แบบ',
        intro: 'เห็นเอกสารหนึ่งฉบับ แล้วมีคำถามหลายข้อ เช่น Who wrote ...? ใครเขียน · To whom ...? ถึงใคร · What is the purpose ...? เพื่ออะไร ตัวเลือก 4 ข้อเป็นชื่อคน วัน เหตุผล หรือ to + กริยา',
        columns: ['ชนิดและหน้าตา', 'ใครถึงใคร', 'เขียนเพื่ออะไร'],
        rows: [
          ['**Ad** (advertisement) โฆษณา มีสินค้า บริการ ตำแหน่งงาน ราคา วิธีติดต่อ', 'บริษัทถึงลูกค้าหรือผู้สมัคร', 'to advertise โฆษณา · to attract customers ดึงลูกค้า · to recruit staff รับคน'],
          ['**Announcement** ประกาศข่าว มี pleased to announce งานใหม่ วันเปิด', 'หน่วยงานถึงสาธารณะหรือพนักงาน', 'to announce ประกาศ · to invite เชิญ'],
          ['**Notice** ป้ายแจ้ง ตัวหนาหัวกระดาษ มักสั้น มี closed, must, please', 'ผู้ดูแลสถานที่ถึงผู้ใช้', 'to inform แจ้ง · to warn เตือน'],
          ['**Letter** จดหมาย มี Dear และ Yours sincerely', 'คนหรือองค์กรถึงอีกฝ่าย', 'to request ขอ · to complain ร้องเรียน · to thank ขอบคุณ · to apply สมัคร · to apologize ขอโทษ'],
          ['**Email** อีเมล มี From, To, Subject', 'คนในหรือนอกหน่วยงาน', 'เหมือนจดหมาย และ to confirm ยืนยัน · to remind เตือนความจำ'],
          ['**Memo** บันทึก มี To, From, Date, Subject ไม่มี Dear ก็ได้', 'คนในหน่วยงานเดียวกัน', 'to instruct สั่งการ · to inform staff แจ้งพนักงาน']
        ],
        explain: ['notice กับ announcement ซ้อนกันได้ ไม่ต้องกังวลชื่อ ให้ดูว่าเขียน**เพื่ออะไร**']
      },
      {
        type: 'steps',
        title: 'วิธีทำทีละขั้น',
        items: [
          { title: '1 อ่านกรอบ', desc: 'หัวเรื่อง From To Subject วันที่ และชื่อท้ายเรื่อง ใช้เวลาไม่กี่วินาที' },
          { title: '2 อ่านคำถาม', desc: 'ขีดคำชี้ เช่น when เมื่อไร, who ใคร, why ทำไม, how much เท่าไร, **NOT** ไม่' },
          { title: '3 หาประโยค', desc: 'ไล่หาวัน ตัวเลข ชื่อ หรือคำความหมายใกล้กัน เช่น ถาม contact ติดต่อ ในเรื่องอาจใช้ register with ลงทะเบียนกับ' },
          { title: '4 อ่านทั้งประโยค', desc: 'ดูคำจำกัด **only** เท่านั้น, **except** ยกเว้น, **at least** อย่างน้อย ก่อนตอบ' },
          { title: '5 เทียบตัวเลือก', desc: 'คำตอบถูกอาจเปลี่ยนคำ แต่**ความหมายเท่าเดิม** เรียกว่า **paraphrase** (การพูดใหม่ด้วยคำอื่น)' }
        ]
      },
      {
        type: 'steps',
        title: 'ทำให้ดู: คำถามเวลา 1 ข้อ',
        intro: 'ใช้ประกาศซ่อมลิฟต์ที่อยู่ถัดไป ถามว่า When can people use Elevator B again? ใช้ลิฟต์ B ได้อีกเมื่อไร · ตัวเลือก Before 9 a.m. only ก่อน 9 โมงเท่านั้น / At noon ตอนเที่ยง / After 3 p.m. หลังบ่ายสาม / The next week สัปดาห์หน้า',
        items: [
          { title: '1 อ่านกรอบ', desc: 'หัวเรื่องคือ Elevator Repair ซ่อมลิฟต์ และมีชื่อสำนักงานอยู่ท้ายประกาศ รู้แล้วว่าใครแจ้งเรื่องอะไร' },
          { title: '2 ขีดคำชี้', desc: 'คำถามมี **When** เมื่อไร และ **again** อีกครั้ง จึงต้องหาเวลาที่ลิฟต์กลับมาใช้ได้' },
          { title: '3 หาประโยค', desc: 'ไล่หา Elevator B กับเวลา เจอ Elevator B will be out of service on Monday, 8 June, **from 9 a.m. to 3 p.m.** ลิฟต์ B งดใช้วันจันทร์ที่ 8 มิถุนายน 9.00 ถึง 15.00 น.' },
          { title: '4 อ่านทั้งประโยค', desc: 'out of service แปลว่างดใช้ · from คือเริ่มงด · to คือเลิกงด ดังนั้นกลับมาใช้ได้เมื่อพ้น 15.00 น.' },
          { title: '5 เทียบตัวเลือก', desc: 'เที่ยงยังซ่อมอยู่ · ก่อน 9 โมงเท่านั้นคือก่อนเริ่มซ่อม · สัปดาห์หน้าไม่มีในประกาศ → **After 3 p.m.**' },
          { title: 'เช็กเร็ว', desc: 'ถามว่า **again** (อีกครั้ง) ต้องดูเวลาจบ ไม่ใช่เวลาเริ่ม' }
        ]
      },
      {
        type: 'passage',
        title: 'เรื่องที่ 1 ง่าย: Notice',
        intro: 'ฝึกหาผู้ส่งและเรื่อง ทุกชื่อและตัวเลขแต่งขึ้นเพื่อฝึก',
        kind: 'ประกาศ',
        head: [{ label: 'NOTICE', text: 'Elevator Repair' }],
        lines: [
          { en: 'Elevator B will be out of service on Monday, 8 June, from 9 a.m. to 3 p.m.', th: 'ลิฟต์ B จะงดให้บริการวันจันทร์ที่ 8 มิถุนายน 9.00 ถึง 15.00 น.' },
          { en: 'During this time, please use Elevator A or the stairs.', th: 'ระหว่างนั้นโปรดใช้ลิฟต์ A หรือบันได' },
          { en: 'Visitors who need assistance may ask at the front desk.', th: 'ผู้มาติดต่อที่ต้องการความช่วยเหลือสอบถามได้ที่เคาน์เตอร์ด้านหน้า' },
          { en: 'We apologize for any inconvenience.', th: 'ขออภัยในความไม่สะดวก', newPara: true }
        ],
        sign: 'Building Management Office',
        questions: [
          { skill: 'ผู้ส่ง', q: 'Who issued the notice?', th: 'ใครออกประกาศ · สำนักงานอาคาร', choices: ['A visitor', 'The building office', 'A repair company', 'The front desk'], answer: 1, why: 'ดูบรรทัดท้าย Building Management Office สำนักงานบริหารอาคาร = **The building office** · ผู้มาติดต่อ (visitor) บริษัทซ่อม (repair company) และเคาน์เตอร์ (front desk) ไม่ได้ลงชื่อ' },
          { skill: 'เรื่อง', q: 'What is it mainly about?', th: 'เกี่ยวกับอะไรเป็นหลัก · การปิดลิฟต์ชั่วคราว', choices: ['A new elevator', 'A fire drill', 'Office hours', 'A temporary elevator closure'], answer: 3, why: 'หัวเรื่อง NOTICE: Elevator Repair ประกาศ ซ่อมลิฟต์ + ประโยคที่ 1 out of service (งดใช้) = **A temporary elevator closure** · ลิฟต์ใหม่ ซ้อมหนีไฟ และเวลาทำการ ไม่ใช่เรื่องของประกาศ' }
        ]
      },
      {
        type: 'passage',
        title: 'เรื่องที่ 2 กลาง: Email',
        intro: 'ฝึกจุดประสงค์ เหตุผล และ NOT ทุกชื่อและตัวเลขแต่งขึ้นเพื่อฝึก',
        kind: 'อีเมล',
        head: [
          { label: 'From', text: 'Kanya Srisuk, Training Section' },
          { label: 'To', text: 'New staff members' },
          { label: 'Subject', text: 'Orientation on 14 July' }
        ],
        lines: [
          { en: 'Dear colleagues,', th: 'เรียน เพื่อนร่วมงาน' },
          { en: 'Thank you for completing your personal information forms.', th: 'ขอบคุณที่กรอกแบบข้อมูลส่วนตัว', newPara: true },
          { en: 'The orientation will be held on 14 July from 8:30 a.m. to noon in Meeting Room 5.', th: 'ปฐมนิเทศจัดวันที่ 14 กรกฎาคม 8.30 น. ถึงเที่ยง ที่ห้องประชุม 5' },
          { en: 'Please bring your ID card and one recent photograph, as staff cards will be made on the same day.', th: 'โปรดนำบัตรประชาชนและรูปถ่ายล่าสุดหนึ่งใบ เพราะจะทำบัตรพนักงานวันเดียวกัน' },
          { en: 'If you are unable to attend, please let me know by 10 July so that we can arrange another date for you.', th: 'ถ้ามาไม่ได้ โปรดแจ้งภายใน 10 กรกฎาคม เพื่อให้เราจัดวันอื่นให้', newPara: true }
        ],
        sign: 'Best regards,\nKanya Srisuk',
        questions: [
          { skill: 'จุดประสงค์', q: 'What is the purpose of the email?', th: 'เขียนเพื่ออะไร · เพื่อให้รายละเอียดปฐมนิเทศ', choices: ['To give details of an orientation', 'To request new forms', 'To cancel a meeting', 'To thank a guest'], answer: 0, why: 'หัวอีเมล: จาก กัญญา ศรีสุข ฝ่ายฝึกอบรม · ถึง พนักงานใหม่ · เรื่อง ปฐมนิเทศ 14 กรกฎาคม ดังนั้น Subject บอก **To give details of an orientation** · ขอบคุณเป็นแค่ประโยคเปิด (และแขก guest ไม่มี) ขอแบบฟอร์มใหม่และยกเลิกประชุมไม่มีในเรื่อง เช็กเร็ว: ประโยคเปิดที่สุภาพยังไม่ใช่จุดประสงค์ ดู **Subject** และคำขอหลังคำว่า **please** ก่อนตอบ' },
          { skill: 'เหตุผล', q: 'Why must staff bring a photograph?', th: 'ทำไมพนักงานต้องนำรูปมา · เพื่อทำบัตรพนักงาน', choices: ['For their ID cards', 'For the meeting room', 'For their staff cards', 'For their information forms'], answer: 2, why: 'คำว่า **as** ตรงนี้แปลว่าเพราะ ตามด้วย staff cards will be made จะทำบัตรพนักงาน = **For their staff cards** · บัตรประชาชน (ID card) เป็นของที่ต้องนำมาด้วย ห้องประชุม (meeting room) และแบบข้อมูล (forms) ไม่ใช่เหตุผล' },
          { skill: 'วันกำหนด', q: 'Someone who cannot come should contact Kanya by ____.', th: 'คนที่มาไม่ได้ต้องติดต่อกัญญาภายใน · 10 กรกฎาคม', choices: ['8 July', '10 July', '12 July', '14 July'], answer: 1, why: 'unable to attend (มาไม่ได้) ตรงกับ cannot come → let me know **by 10 July** · 14 July คือวันงาน ส่วน 8 และ 12 July ไม่มีในเรื่อง' },
          { skill: 'NOT', q: 'Which is NOT mentioned?', th: 'ข้อใดไม่ได้กล่าวถึง · วิทยากร', choices: ['The room', 'The date', 'The items to bring', 'The speaker'], answer: 3, why: 'ติ๊กห้อง (room) วัน (date) และของที่ต้องนำมา (items to bring) ออก เพราะมีในเรื่อง เหลือ **The speaker** · ท้ายอีเมล Best regards ด้วยความนับถือ ตามด้วยชื่อผู้ส่ง กัญญา ศรีสุข' }
        ]
      },
      {
        type: 'passage',
        title: 'เรื่องที่ 3 ระดับสอบ: Letter',
        intro: 'ครบ 5 ชนิดคำถามในฉบับเดียว ทุกชื่อและตัวเลขแต่งขึ้นเพื่อฝึก',
        kind: 'จดหมาย',
        head: [
          { label: 'From', text: 'Riverside Clinic' },
          { label: 'To', text: 'Ms. Ford' },
          { label: 'Date', text: '9 March' },
          { label: 'Re', text: 'Order no. 742' }
        ],
        lines: [
          { en: 'Dear Ms. Ford,', th: 'เรียน คุณฟอร์ด (ผู้รับ)' },
          { en: 'I am writing about order no. 742, which we received yesterday.', th: 'ผมเขียนมาเรื่องคำสั่งซื้อเลขที่ 742 ซึ่งเราได้รับเมื่อวาน', newPara: true },
          { en: 'We ordered twenty boxes of white paper, but only twelve were delivered, and two of those were damaged.', th: 'เราสั่งกระดาษขาว 20 กล่อง แต่ส่งมาแค่ 12 และใน 12 นั้นเสียหาย 2' },
          { en: 'As we need the paper for a report due next Friday, please send the missing boxes and replace the damaged ones by Wednesday.', th: 'เพราะเราต้องใช้กระดาษทำรายงานที่ครบกำหนดวันศุกร์หน้า โปรดส่งกล่องที่ขาดและเปลี่ยนกล่องที่เสียภายในวันพุธ' },
          { en: 'I have enclosed photographs of the damaged boxes and a copy of the order form.', th: 'ผมแนบรูปกล่องที่เสียและสำเนาใบสั่งซื้อมาด้วย', newPara: true },
          { en: 'We have always been satisfied with your service, so I trust that this matter will be resolved quickly.', th: 'เราพอใจบริการของคุณมาโดยตลอด จึงเชื่อว่าเรื่องนี้จะได้รับการแก้ไขโดยเร็ว' }
        ],
        sign: 'Yours sincerely,\nPaul Grant\nOffice Manager, Riverside Clinic',
        questions: [
          { skill: 'ผู้รับ', q: 'Who most likely is Ms. Ford?', th: 'คุณฟอร์ดน่าจะเป็นใคร · ผู้ขายสินค้า', choices: ['A nurse', 'A patient', 'A supplier', 'A report writer'], answer: 2, why: 'หลัง Dear คือผู้รับ และเธอถูกขอให้ส่งกล่องที่ขาด = **A supplier** · พยาบาล (nurse) คนไข้ (patient) และคนเขียนรายงาน (report writer) ไม่ใช่คนส่งสินค้า · หัวจดหมาย: จาก คลินิกริเวอร์ไซด์ (ผู้ส่ง) ถึง คุณฟอร์ด (ผู้รับ) วันที่เขียน 9 มีนาคม เรื่อง คำสั่งซื้อเลขที่ 742' },
          { skill: 'จุดประสงค์', q: 'Why did Mr. Grant write?', th: 'คุณแกรนต์เขียนทำไม · เพื่อแจ้งปัญหาการส่งของ', choices: ['To praise a product', 'To report a delivery problem', 'To cancel an order', 'To apply for work'], answer: 1, why: 'only twelve + damaged + please send = **To report a delivery problem** · ชมสินค้า (praise) ยกเลิกคำสั่งซื้อ (cancel) และสมัครงาน (apply) ไม่ตรง · ท้ายจดหมาย: ขอแสดงความนับถือ พอล แกรนต์ (ผู้ส่ง) ผู้จัดการสำนักงาน คลินิกริเวอร์ไซด์' },
          { skill: 'คิดเลข', q: 'How many boxes should the clinic still receive, including replacements?', th: 'ต้องส่งอีกกี่กล่อง รวมของเปลี่ยน · 10 กล่อง', choices: ['2', '8', '12', '10'], answer: 3, why: 'ขาด 20 − 12 = 8 เสีย 2 รวม 8 + 2 = **10** · 12 คือที่ส่งมา 8 ลืมกล่องเสีย 2 ลืมกล่องขาด' },
          { skill: 'ศัพท์', q: 'The word "resolved" is closest in meaning to ____.', th: 'คำว่า resolved ความหมายใกล้กับ · แก้จนเรียบร้อย', choices: ['settled', 'ordered', 'hidden', 'repeated'], answer: 0, why: 'แทนในประโยค this matter will be ____ quickly = **settled** แก้จนเรียบร้อย · ordered สั่ง hidden ซ่อน repeated ทำซ้ำ ไม่เข้ากับการแก้ปัญหา' },
          { skill: 'อนุมาน', q: 'What can be inferred?', th: 'อนุมานอะไรได้ · คลินิกเคยซื้อจากบริษัทนี้มาก่อน', choices: ['The report is finished.', 'The clinic wants its money back.', 'The clinic has bought from the company before.', 'All the boxes are damaged.'], answer: 2, why: '**always been satisfied** พอใจมาตลอด แปลว่าเคยใช้มาก่อน · ไม่มีคำบอกว่ารายงานเสร็จแล้วหรืออยากได้เงินคืน และกล่องเสียแค่ 2 ไม่ใช่ทุกกล่อง' }
        ]
      },
      {
        type: 'table',
        title: 'ประโยคสัญญาณ → จุดประสงค์',
        columns: ['ประโยคสัญญาณ', 'แปล', 'ตอบแนวนี้'],
        rows: [
          ['I am writing to inform you that ...', 'เขียนมาเพื่อแจ้งว่า', 'to inform แจ้ง'],
          ['I would like to request ... / I would be grateful if ...', 'ขอ / จะขอบคุณมากถ้า', 'to request ขอ'],
          ['I regret to tell you ... / We are sorry to ...', 'เสียใจที่ต้องแจ้ง', 'to give bad news แจ้งข่าวไม่ดี หรือ to apologize ขอโทษ ดูเนื้อหาต่อ'],
          ['I am disappointed with ... / was damaged', 'ผิดหวังกับ / เสียหาย', 'to complain ร้องเรียน'],
          ['This is a reminder that ...', 'ขอเตือนความจำว่า', 'to remind เตือนความจำ'],
          ['You are invited to ... / join us', 'ขอเชิญ / มาร่วมกับเรา', 'to invite เชิญ'],
          ['I am interested in the position of ...', 'สนใจตำแหน่ง', 'to apply for a job สมัครงาน'],
          ['must / are required to / with effect from', 'ต้อง / มีผลตั้งแต่', 'to announce a new rule แจ้งกฎใหม่'],
          ['Sale! / Call now / special offer', 'ลดราคา / โทรเลย / ข้อเสนอพิเศษ', 'to advertise โฆษณา']
        ],
        level: 'extra'
      },
      {
        type: 'passage',
        title: 'เรื่องที่ 4: Job ad',
        intro: 'ฝึกผู้อ่านเป้าหมายและคุณสมบัติ ทุกชื่อและตัวเลขแต่งขึ้นเพื่อฝึก',
        kind: 'โฆษณา',
        head: [{ label: 'WANTED', text: 'Part-time Receptionist' }],
        lines: [
          { en: 'Palm Dental Center is looking for a friendly receptionist to work on Saturdays and Sundays, from 9 a.m. to 4 p.m.', th: 'ศูนย์ทันตกรรมปาล์มหาพนักงานต้อนรับที่เป็นมิตร ทำงานเสาร์อาทิตย์ 9.00 ถึง 16.00 น.' },
          { en: 'Applicants must be at least 20 years old and able to speak Thai and basic English.', th: 'ผู้สมัครต้องอายุอย่างน้อย 20 ปี พูดไทยและอังกฤษพื้นฐานได้', newPara: true },
          { en: 'Experience is preferred but not required.', th: 'มีประสบการณ์จะดีกว่า แต่ไม่บังคับ' },
          { en: 'Pay is 600 baht a day, and lunch is provided.', th: 'ค่าจ้างวันละ 600 บาท มีอาหารกลางวันให้' },
          { en: 'Please email your resume to jobs@palmdental.example by 25 August.', th: 'โปรดส่งประวัติไปที่อีเมล jobs@palmdental.example ภายใน 25 สิงหาคม', newPara: true },
          { en: 'Only shortlisted applicants will be contacted.', th: 'จะติดต่อเฉพาะผู้ผ่านการคัดเบื้องต้น' }
        ],
        questions: [
          { skill: 'ผู้อ่านเป้าหมาย', q: 'For whom is the ad intended?', th: 'โฆษณานี้เขียนถึงใคร · คนหางาน', choices: ['Dentists', 'Patients', 'Cooks', 'Job seekers'], answer: 3, why: 'หัวเรื่อง WANTED รับสมัคร พนักงานต้อนรับนอกเวลา + Applicants ผู้สมัคร = **Job seekers** · ทันตแพทย์ (dentists) คนไข้ (patients) และพ่อครัว (cooks) ไม่ใช่ผู้อ่านเป้าหมาย' },
          { skill: 'คุณสมบัติ', q: 'Which is required?', th: 'ข้อใดบังคับ · อังกฤษพื้นฐาน', choices: ['Experience', 'Basic English', 'A car', 'A degree'], answer: 1, why: '**must ... able to speak** = **Basic English** · ประสบการณ์ (experience) เป็น preferred คือแค่ดีกว่า รถ (car) และปริญญา (degree) ไม่ได้กล่าวถึง เช็กเร็ว: **must / required** = บังคับ ส่วน **preferred** = ไม่บังคับ' },
          { skill: 'คิดเลข', q: 'How much does a receptionist earn for one full weekend?', th: 'ทำครบหนึ่งสุดสัปดาห์ได้เท่าไร · 1,200 บาท', choices: ['1,200 baht', '600 baht', '1,800 baht', '2,400 baht'], answer: 0, why: 'หนึ่งสุดสัปดาห์มี 2 วัน ได้ 600 × 2 = **1,200 บาท** · 600 คือวันเดียว 1,800 คือสามวัน 2,400 คือสี่วัน' },
          { skill: 'อนุมาน', q: 'What will happen to applicants who are not shortlisted?', th: 'ผู้สมัครที่ไม่ผ่านการคัดรอบแรกจะเป็นอย่างไร · ไม่ได้รับการติดต่อ', choices: ['They will be given lunch.', 'They will be interviewed later.', 'They will not be contacted.', 'They will be asked to apply again.'], answer: 2, why: 'shortlisted = คัดเหลือรอบแรก และ **Only** แปลว่าเท่านั้น คนที่**ไม่ผ่านจะไม่ได้รับการติดต่อ** · อาหารกลางวันให้คนทำงาน ส่วนสัมภาษณ์ทีหลังและให้สมัครใหม่ไม่มีในเรื่อง' }
        ],
        level: 'extra'
      },
      {
        type: 'passage',
        title: 'เรื่องที่ 5: Announcement',
        intro: 'ฝึกจุดประสงค์ ราคา และเงื่อนไข ทุกชื่อและตัวเลขแต่งขึ้นเพื่อฝึก',
        kind: 'ประกาศ',
        head: [{ label: 'ANNOUNCEMENT', text: 'New Exhibition: Water and Life' }],
        lines: [
          { en: 'The City Museum is pleased to announce the opening of its new exhibition, Water and Life, on Saturday, 5 October.', th: 'พิพิธภัณฑ์เมืองยินดีประกาศเปิดนิทรรศการใหม่ น้ำกับชีวิต วันเสาร์ที่ 5 ตุลาคม' },
          { en: 'Admission is free on the opening day.', th: 'เข้าชมฟรีในวันเปิด', newPara: true },
          { en: 'After that, tickets are 80 baht for adults and 40 baht for students with a student card.', th: 'หลังจากนั้นบัตรผู้ใหญ่ 80 บาท นักเรียนที่มีบัตรนักเรียน 40 บาท' },
          { en: 'Children under six may enter free of charge.', th: 'เด็กอายุต่ำกว่า 6 ปีเข้าฟรี' },
          { en: 'Guided tours begin at 10 a.m. and 2 p.m. every day except Monday, when the museum is closed.', th: 'มีผู้นำชมรอบ 10.00 และ 14.00 น. ทุกวัน ยกเว้นวันจันทร์ซึ่งพิพิธภัณฑ์ปิด', newPara: true }
        ],
        questions: [
          { skill: 'จุดประสงค์', q: 'What is the purpose of the announcement?', th: 'ประกาศนี้เขียนเพื่ออะไร · เพื่อประกาศนิทรรศการ', choices: ['To close a museum', 'To announce an exhibition', 'To hire guides', 'To sell paintings'], answer: 1, why: 'pleased to announce = **To announce an exhibition** · ปิดพิพิธภัณฑ์ (close) เป็นแค่วันจันทร์ จ้างมัคคุเทศก์ (hire guides) และขายภาพ (sell paintings) ไม่มีในเรื่อง' },
          { skill: 'คิดเลข', q: 'On Sunday, 6 October, how much do two adults, one student with a card and a five-year-old child pay in total?', th: 'วันอาทิตย์ที่ 6 ตุลาคม ผู้ใหญ่ 2 นักเรียนมีบัตร 1 เด็ก 5 ขวบ 1 จ่ายรวมเท่าไร · 200 บาท', choices: ['200 baht', '0 baht', '160 baht', '240 baht'], answer: 0, why: '80 × 2 + 40 + 0 = **200 บาท** · ถ้าไปวันที่ 5 จะเป็น 0 บาท · 160 ลืมนักเรียน 240 คิดเด็กเท่านักเรียน' },
          { skill: 'NOT TRUE', q: 'Which is NOT true?', th: 'ข้อใดไม่จริง · เด็ก 6 ขวบเข้าฟรีวันที่ 6 ตุลาคม', choices: ['Admission costs nothing on 5 October.', 'There are no guided tours on Mondays.', 'A four-year-old may enter free of charge.', 'A six-year-old may enter free on 6 October.'], answer: 3, why: '**under six** แปลว่า**น้อยกว่า 6** ไม่รวม 6 ข้อสุดท้ายจึงไม่จริง · วันที่ 5 ตุลาคมเข้าฟรีจริง · **except** ตัดวันจันทร์ออกจึงไม่มีรอบนำชมจริง · 4 ขวบน้อยกว่า 6 และ **free of charge** = ไม่เสียเงิน จึงจริง' }
        ],
        level: 'extra'
      },
      {
        type: 'passage',
        title: 'เรื่องที่ 6: Memo',
        intro: 'ฝึกใจความ วันมีผล และคนรับผิดชอบ ทุกชื่อและตัวเลขแต่งขึ้นเพื่อฝึก',
        kind: 'บันทึก',
        head: [
          { label: 'To', text: 'All staff' },
          { label: 'From', text: 'Head of Transport Section' },
          { label: 'Date', text: '2 May' },
          { label: 'Subject', text: 'Booking office vehicles' }
        ],
        lines: [
          { en: 'From 15 May, all vehicles must be booked online at least two working days in advance.', th: 'ตั้งแต่ 15 พฤษภาคม ต้องจองรถทุกคันออนไลน์ล่วงหน้าอย่างน้อย 2 วันทำการ' },
          { en: 'Bookings by phone will no longer be accepted, except in an emergency.', th: 'จะไม่รับจองทางโทรศัพท์อีกต่อไป ยกเว้นกรณีฉุกเฉิน' },
          { en: 'Priority will be given to staff who are visiting communities outside the city.', th: 'จะให้สิทธิก่อนแก่พนักงานที่ออกพื้นที่ชุมชนนอกเมือง', newPara: true },
          { en: 'Section heads are responsible for reminding their staff of this change.', th: 'หัวหน้าฝ่ายรับผิดชอบเตือนพนักงานของตนเรื่องนี้', newPara: true }
        ],
        questions: [
          { skill: 'ใจความ', q: 'What is the memo mainly about?', th: 'บันทึกเกี่ยวกับอะไรเป็นหลัก · กฎใหม่การจองรถ', choices: ['Buying new vehicles', 'Visiting communities outside the city', 'New rules for booking vehicles', 'A new office phone number'], answer: 2, why: 'หัวบันทึก: ถึง พนักงานทุกคน · จาก หัวหน้าฝ่ายยานพาหนะ · วันที่ 2 พฤษภาคม · เรื่อง การจองรถสำนักงาน ดังนั้น Subject = **New rules for booking vehicles** · ซื้อรถใหม่และเบอร์โทรใหม่ไม่มีในเรื่อง ส่วนการออกพื้นที่ชุมชนนอกเมืองเป็นแค่รายละเอียดเรื่องสิทธิก่อน' },
          { skill: 'วันมีผล', q: 'When does the rule start?', th: 'กฎเริ่มใช้เมื่อไร · 15 พฤษภาคม', choices: ['2 May', '15 May', '4 May', '17 May'], answer: 1, why: 'หลัง From ในประโยคที่ 1 คือ **15 May** · 2 May คือวันที่เขียน memo ส่วน 4 และ 17 May เอา 2 วันทำการไปบวกกับวันที่ ซึ่งเรื่องไม่ได้บอก' },
          { skill: 'คนรับผิดชอบ', q: 'Who must remind staff of the change?', th: 'ใครต้องเตือนพนักงาน · หัวหน้าฝ่าย', choices: ['Section heads', 'Only the Head of Transport Section', 'The drivers', 'Community visitors'], answer: 0, why: 'ประโยคที่ 4 **Section heads** หัวหน้าฝ่ายต่าง ๆ ไม่ใช่หัวหน้าฝ่ายยานพาหนะคนเดียว · คนขับ (drivers) ไม่ได้กล่าวถึง คนที่ออกพื้นที่คือผู้ได้สิทธิก่อน เช็กเร็ว: priority = **สิทธิก่อน** ไม่ได้แปลว่าคนอื่นจองไม่ได้' },
          { skill: 'อนุมาน', q: 'What can be inferred?', th: 'อนุมานอะไรได้ · เมื่อก่อนจองทางโทรศัพท์ได้', choices: ['Nobody outside the city may book.', 'Online booking is already closed.', 'Other staff cannot book any vehicles.', 'Phone bookings were accepted in the past.'], answer: 3, why: '**no longer** แปลว่าไม่อีกต่อไป แสดงว่าเมื่อก่อนจองทางโทรศัพท์ได้ · ไม่มีคำห้ามคนนอกเมือง การจองออนไลน์คือวิธีที่ให้ใช้ และ priority ไม่ได้ห้ามคนอื่นจอง' }
        ],
        level: 'extra'
      },
      {
        type: 'table',
        title: 'คำในเอกสารที่ต้องรู้',
        columns: ['คำ', 'แปล', 'จุดที่ต้องระวัง'],
        rows: [
          ['maintenance', 'การบำรุงรักษา', 'system maintenance = ดูแลระบบ มักเป็นเหตุที่ปิด'],
          ['renew', 'ต่ออายุ', 'renew a card = ต่ออายุบัตร ไม่ใช่ทำใบแรก'],
          ['available', 'ใช้ได้ / ว่าง', 'available again = กลับมาใช้ได้'],
          ['be limited to 25', 'รับไม่เกิน 25', 'เต็มแล้วไม่รับ'],
          ['participant', 'ผู้เข้าร่วม', 'คนเรียน ไม่ใช่วิทยากร'],
          ['certificate', 'ใบรับรอง', 'ดูเงื่อนไขหน้า receive ให้ครบ'],
          ['at least 80 percent', 'อย่างน้อยร้อยละ 80', '80 พอดีก็ผ่าน'],
          ['at most 25 people', 'ไม่เกิน 25 คน', '25 พอดีก็ได้ ตรงข้ามกับ at least'],
          ['must / may', 'ต้อง / ได้รับอนุญาต', 'must = หน้าที่ ส่วน may = ทำก็ได้ไม่ทำก็ได้'],
          ['every Tuesday and Thursday', 'ทุกวันอังคารและพฤหัสบดี', 'twice a week สัปดาห์ละ 2 ครั้ง'],
          ['as usual', 'ตามปกติ', 'ไม่เปลี่ยน'],
          ['branch', 'สาขา', 'คนละที่กับสำนักงานใหญ่ main office'],
          ['be recognized', 'ได้รับการยกย่อง', 'ในเรื่องรางวัล ไม่ใช่ จำหน้าได้']
        ],
        level: 'extra'
      }
    ],
    traps: [
      { wrong: 'ชื่อหลัง Dear คือคนเขียน', right: 'หลัง **Dear** คือ**ผู้รับ** คนเขียนอยู่ท้ายจดหมายหรือ From' },
      { wrong: 'ประโยคแรก Thank you for ... คือจุดประสงค์เสมอ', right: 'อาจเป็นแค่มารยาทเปิดเรื่อง ดู **Subject** และคำขอหลัง **please**' },
      { wrong: 'by 10 July แปลว่าวันที่ 10 เท่านั้น', right: '**ไม่เกิน**วันที่ 10 ก่อนหน้านั้นก็ได้' },
      { wrong: 'preferred กับ required เหมือนกัน', right: '**preferred** = มีจะดีกว่า · **required** = บังคับ' },
      { wrong: 'วันที่บนหัว memo คือวันที่กฎเริ่มใช้', right: 'วันหัว memo คือวันเขียน วันเริ่มดูหลัง **from / starting / with effect from**' }
    ],
    check: [
      { q: 'ผู้ส่งจดหมายดูที่ไหน', a: '**ชื่อท้ายจดหมาย** หลัง Yours sincerely' },
      { q: 'memo ต่างจาก letter อย่างไร', a: 'memo ใช้**ภายในหน่วยงาน** letter ส่งถึงคนนอกได้ มี Dear และคำลงท้าย' },
      { q: 'I regret to inform you บอกแนวอะไร', a: 'กำลังจะแจ้ง**ข่าวไม่ดี**' },
      { q: 'under six รวมเด็ก 6 ขวบไหม', a: '**ไม่รวม** ต้องน้อยกว่า 6' },
      { q: 'no longer บอกอะไรเรื่องอดีต', a: '**เมื่อก่อนเคยทำ** ตอนนี้ไม่แล้ว' },
      { q: 'except แปลว่าอะไร', a: '**ยกเว้น** ตัดสิ่งที่ตามหลังออก' }
    ],
    quiz: [
      {
        q: '(ข้อมูลสมมติ) "To: All library staff. From: Deputy Director. Subject: New uniforms. Please collect your new uniform from Room 12 by Thursday." Who wrote the memo?',
        choices: ['All library staff', 'The tailor', 'The Deputy Director', 'The uniform supplier'],
        answer: 2,
        why: 'แปล: ถึงเจ้าหน้าที่ห้องสมุดทุกคน จากรองผู้อำนวยการ เรื่องเครื่องแบบใหม่ โปรดรับที่ห้อง 12 ภายในวันพฤหัสบดี ผู้เขียนอยู่หลัง From ส่วน staff คือผู้รับ ช่างตัดและผู้ขายไม่มีในเรื่อง'
      },
      {
        q: '(ข้อมูลสมมติ) "This is a reminder that your library books are due on Friday. A fine of 5 baht a day will be charged for each late book." What is the purpose?',
        choices: ['To remind a borrower', 'To sell some old books', 'To thank a regular reader', 'To advertise a new library'],
        answer: 0,
        why: 'แปล: ขอเตือนว่าหนังสือครบกำหนดวันศุกร์ เล่มที่คืนช้าปรับวันละ 5 บาท This is a reminder คือเตือนผู้ยืม ไม่ได้ขาย ขอบคุณ หรือโฆษณา'
      },
      {
        q: '(ข้อมูลสมมติ) "Adults 100 baht. Children under 12 half price. Free for seniors over 60." How much do two adults and a 10-year-old child pay?',
        choices: ['200 baht', '300 baht', '150 baht', '250 baht'],
        answer: 3,
        why: 'แปล: ผู้ใหญ่ 100 เด็กต่ำกว่า 12 ครึ่งราคา อายุเกิน 60 ฟรี คิด 100 × 2 + 50 = 250 · 200 ลืมเด็ก 300 คิดเด็กเต็มราคา 150 คิดผู้ใหญ่คนเดียว'
      },
      {
        q: '(ข้อมูลสมมติ) "The swimming pool will be closed from Monday to Wednesday for cleaning. It will reopen on Thursday at 6 a.m." When can people swim again?',
        choices: ['On Monday at 6 a.m.', 'On Thursday morning', 'On Wednesday evening', 'On Friday afternoon only'],
        answer: 1,
        why: 'แปล: สระปิดจันทร์ถึงพุธเพื่อทำความสะอาด เปิดอีกครั้งพฤหัสบดี 6 โมงเช้า คำตอบคือเช้าวันพฤหัสบดี จันทร์และพุธยังปิด ส่วนศุกร์เท่านั้นไม่มีหลักฐาน'
      },
      {
        q: '(ข้อมูลสมมติ) "Dear Mr. Lee, I would be grateful if you could send me a price list for office desks. Yours sincerely, Anna West." Why did Anna write?',
        choices: ['To complain about a desk', 'To accept a job at an office', 'To sell furniture to Mr. Lee', 'To request information'],
        answer: 3,
        why: 'แปล: จะขอบคุณมากหากส่งรายการราคาโต๊ะทำงานให้ would be grateful if คือขอ สิ่งที่ขอคือข้อมูลราคา ไม่ได้ร้องเรียน รับงาน หรือขายของ'
      },
      {
        q: '(ข้อมูลสมมติ) "Staff may park behind the building, except on Wednesdays, when the area is used for the market." On which day is parking behind the building NOT allowed?',
        choices: ['Wednesday', 'Monday', 'Saturday', 'Thursday'],
        answer: 0,
        why: 'แปล: พนักงานจอดหลังอาคารได้ ยกเว้นวันพุธซึ่งใช้พื้นที่เป็นตลาด except ตัดวันพุธออก ส่วนวันจันทร์ พฤหัสบดี และเสาร์ยังจอดได้'
      }
    ],
    summary: 'อ่าน**กรอบ**ก่อน ผู้ส่ง ผู้รับ เรื่อง จุดประสงค์ แล้วค่อยหาประโยคที่คำถามชี้ ระวังคำจำกัด **only, except, at least, by** และอย่าสลับวัน ราคา หรือคน'
  },
  {
    slug: 'kp-english-17',
    chapterNo: 17,
    sectionType: 'chapter',
    title: 'ใจความ ชื่อเรื่อง รายละเอียด',
    kicker: 'บทที่ 17 · ใจความ จุดประสงค์ ชื่อเรื่อง และรายละเอียด',
    heroTitle: 'ใจความ ชื่อเรื่อง รายละเอียด',
    lead: 'แยกให้ได้ว่าคำถามอยากได้ภาพใหญ่หรือจุดเล็ก แล้วใช้วิธีคนละแบบ',
    goals: ['หาใจความสำคัญแม้ไม่ได้อยู่ประโยคแรก', 'แยก main idea, topic, title และ purpose', 'ตัดตัวเลือกที่แคบหรือกว้างเกิน', 'หารายละเอียดด้วยคำสำคัญและคำความหมายใกล้กัน'],
    story: [
      'ลองนึกถึงรูปถ่ายงานบุญ ถ้ามีคนถามว่ารูปนี้เกี่ยวกับอะไร เราตอบว่า งานบุญของหมู่บ้าน เราไม่ตอบว่า มีหม้อแกงสามใบ แม้จะจริง',
      'คำถาม**ใจความ**ถามทั้งรูป คำถาม**รายละเอียด**ถามว่าหม้อมีกี่ใบ ข้อแรกต้องถอยออกมามอง ข้อหลังต้องเดินเข้าไปนับ',
      'ตัวเลือกหลอกของข้อใจความหลายข้อ**จริง**ตามเรื่อง แต่พูดถึงมุมเดียวของรูป การจับผิดแค่ว่าจริงหรือไม่จริงจึงไม่พอ ต้องถามว่า**คลุมทั้งเรื่องไหม**'
    ],
    quick: [
      '**topic** เรื่องอะไร (คำสั้น ๆ) · **main idea** พูดอะไรเกี่ยวกับเรื่องนั้น (เต็มประโยค)',
      '**title** ชื่อเรื่อง = ใจความย่อให้สั้น · **purpose** เขียนเพื่ออะไร (to + V1)',
      'ดู 4 ที่: ประโยคแรก ประโยคท้าย หลัง **however/but** และคำที่พูดซ้ำ',
      'ตัวเลือกถูกต้อง**คลุมทุกส่วน** และไม่พูดเกินเรื่อง',
      'ตัดข้อ**แคบเกิน กว้างเกิน ไม่มีในเรื่อง** และข้อ**ตรงข้าม**',
      'รายละเอียด: ขีดคำสำคัญในคำถาม แล้วหาคำนั้นหรือคำความหมายใกล้กัน',
      'purpose ดูน้ำเสียง: ข้อมูลล้วน = **inform** · มี should = **recommend / persuade**'
    ],
    formula: { label: 'ทดสอบใจความ', value: 'คลุมทุกส่วน + ไม่เกินเรื่อง = ใจความ', note: 'จริงอย่างเดียวไม่พอ รายละเอียดจริงอาจแคบเกินไป' },
    recall: [
      { label: 'mainly about', value: 'เกี่ยวกับ**เรื่องใดเป็นหลัก**' },
      { label: 'best title', value: '**ชื่อเรื่อง**ที่เหมาะที่สุด' },
      { label: 'purpose', value: '**จุดประสงค์**ของผู้เขียน' },
      { label: 'according to', value: '**ตามที่**เรื่องบอก (รายละเอียด)' },
      { label: 'however', value: '**อย่างไรก็ตาม** ความคิดเปลี่ยนทิศ' },
      { label: 'in short', value: '**สรุปสั้น ๆ** คือ' }
    ],
    blocks: [
      {
        type: 'table',
        title: 'หน้าตาในข้อสอบ: คำถาม 6 แบบ',
        intro: 'เห็นบทอ่าน แล้วดูหัวคำถามกับรูปตัวเลือก 4 ข้อ กลุ่มคำสั้น = เรื่องหรือชื่อเรื่อง · ประโยคเต็ม = ใจความ · to + V1 = จุดประสงค์',
        columns: ['คำถามภาษาอังกฤษ', 'ถามอะไร', 'คำตอบหน้าตา'],
        rows: [
          ['What is the topic? / What is it mainly about?', 'เรื่องหลัก (topic)', 'กลุ่มคำ เช่น A new bus service บริการรถเมล์ใหม่'],
          ['What is the main idea?', 'ใจความสำคัญ', 'ประโยคเต็ม เช่น The new bus helps workers. รถเมล์ใหม่ช่วยคนทำงาน'],
          ['What is the best title?', 'ชื่อเรื่อง', 'กลุ่มคำสั้นที่คลุมเรื่อง เช่น A Bus for Night Workers รถเมล์เพื่อคนทำงานกลางคืน'],
          ['What is the purpose of the passage?', 'จุดประสงค์', 'to + V1 เช่น to explain อธิบาย, to persuade ชักชวน'],
          ['What is an advantage / a disadvantage of ...?', 'ข้อดี / ข้อเสีย', 'ประโยชน์หรือข้อจำกัดหนึ่งจุด ข้อดีของอีกสิ่งหนึ่งเป็นตัวหลอก'],
          ['According to the passage, when / who / why ...?', 'รายละเอียด', 'ข้อเท็จจริงหนึ่งจุด ชื่อ วัน เหตุผล ตัวเลข']
        ],
        explain: ['**passage** แปลว่าบทอ่าน ส่วน V1 คือกริยารูปพื้นฐานที่ยังไม่ผัน']
      },
      {
        type: 'steps',
        title: 'วิธีหาใจความทีละขั้น',
        items: [
          { title: '1 อ่านหัวและท้าย', desc: 'อ่านหัวเรื่อง ประโยคแรก และประโยคสุดท้ายของเรื่อง' },
          { title: '2 หาจุดหัก', desc: 'ถ้ามี **however / but / yet** (แต่) สิ่งที่ผู้เขียนอยากบอกอาจอยู่หลังคำนั้น ประโยคก่อนหน้าอาจเป็นแค่ฉากหลัง' },
          { title: '3 หาคำซ้ำ', desc: 'คำหรือความคิดที่โผล่หลายประโยคคือ topic' },
          { title: '4 พูดเองหนึ่งประโยค', desc: 'ปิดตัวเลือก แล้วตอบเป็นไทยว่า เรื่องนี้บอกว่า ...' },
          { title: '5 ทดสอบตัวเลือก', desc: 'ถามทุกข้อว่า **คลุมทุกส่วนไหม** และ **พูดเกินเรื่องไหม**' }
        ]
      },
      {
        type: 'passage',
        title: 'เรื่องที่ 1 ง่าย: Walking Meetings',
        intro: 'อ่านเรื่องนี้ก่อน แล้วดูวิธีทำในบล็อกถัดไป แต่งขึ้นเพื่อฝึก',
        kind: 'บทความ',
        lines: [
          { en: 'Some offices now hold small meetings while walking outdoors.', th: 'บางสำนักงานประชุมเล็ก ๆ ขณะเดินกลางแจ้ง' },
          { en: 'Walking keeps people awake and helps them talk more freely.', th: 'การเดินทำให้ตื่นตัวและคุยกันได้สบายขึ้น' },
          { en: 'It also costs nothing, because no meeting room is needed.', th: 'ยังไม่เสียเงินด้วย เพราะไม่ต้องใช้ห้องประชุม' },
          { en: 'For a short talk between two or three people, a walking meeting can be a good choice.', th: 'ถ้าคุยสั้น ๆ สองสามคน การประชุมแบบเดินอาจเป็นทางเลือกที่ดี' }
        ],
        questions: []
      },
      {
        type: 'steps',
        title: 'ทำให้ดู: ใจความเรื่องที่ 1',
        intro: 'What is the main idea? ใจความคืออะไร · ตัวเลือก Meeting rooms are expensive. ห้องประชุมแพง / Walking meetings can work well for small groups. ประชุมแบบเดินใช้ได้ดีกับกลุ่มเล็ก / All meetings should be outdoors. ทุกประชุมควรอยู่กลางแจ้ง / People are often sleepy. คนมักง่วง',
        items: [
          { title: '1 อ่านหัวและท้าย', desc: 'ประโยคที่ 1 พูดถึงการประชุมเล็ก ๆ ขณะเดิน ประโยคที่ 4 บอกว่าเป็นทางเลือกที่ดี (good choice) สำหรับสองสามคน' },
          { title: '2 หาจุดหัก', desc: 'ไม่มี however หรือ but เรื่องจึงเดินทิศเดียวตั้งแต่ต้นจนจบ' },
          { title: '3 หาคำซ้ำ', desc: 'walking กับ meeting อยู่เกือบทุกประโยค → topic คือ **walking meetings** การประชุมแบบเดิน' },
          { title: '4 พูดเองหนึ่งประโยค', desc: 'ปิดตัวเลือกแล้วพูดว่า เรื่องนี้บอกว่าการประชุมแบบเดิน**ใช้ดีกับกลุ่มเล็ก**' },
          { title: '5 ทดสอบตัวเลือก', desc: 'ข้อแรกแตะแค่ประโยคที่ 3 = แคบ · all = กว้างเกิน · ง่วงแตะแค่ประโยคที่ 2 → **Walking meetings can work well for small groups.**' }
        ]
      },
      {
        type: 'drill',
        title: 'ฝึกต่อจากเรื่องที่ 1',
        intro: 'ย้อนอ่าน Walking Meetings แล้วตอบชื่อเรื่องและจุดประสงค์',
        items: [
          { tag: 'ง่าย', q: 'Walking Meetings: What is the best title?', th: 'ชื่อเรื่องใดเหมาะที่สุด · เดินแล้วคุย', choices: ['The Cost of Offices', 'How to Sleep Well', 'Walk and Talk', 'A New Park'], answer: 2, why: 'คลุมทั้งเดินและคุย = **Walk and Talk** · ค่าใช้จ่ายสำนักงาน นอนให้ดี และสวนใหม่ ไม่คลุมเรื่อง' },
          { tag: 'ง่าย', q: 'Walking Meetings: What is the purpose of the passage?', th: 'เขียนเพื่ออะไร · เพื่อแนะนำความคิด', choices: ['to recommend an idea', 'to warn', 'to complain', 'to announce an event'], answer: 0, why: 'can be a good choice อาจเป็นทางเลือกที่ดี = **to recommend an idea** · warn เตือน complain ร้องเรียน announce an event ประกาศงาน ไม่มีสัญญาณในเรื่อง' }
        ]
      },
      {
        type: 'passage',
        title: 'เรื่องที่ 2 กลาง: ใจความหลัง however',
        intro: 'หาจุดหักและคำสรุปก่อนตอบ แต่งขึ้นเพื่อฝึก',
        kind: 'บทความ',
        lines: [
          { en: 'For years, many town halls measured good service by speed alone.', th: 'หลายปีที่ผ่านมา ศาลากลางหลายแห่งวัดบริการที่ดีด้วยความเร็วอย่างเดียว' },
          { en: 'Officers who served the most people per hour were praised.', th: 'เจ้าหน้าที่ที่บริการคนได้มากที่สุดต่อชั่วโมงได้รับคำชม' },
          { en: 'However, fast service is not always good service.', th: 'อย่างไรก็ตาม บริการเร็วไม่ได้ดีเสมอไป', newPara: true },
          { en: 'In one town, half of the residents served in under five minutes had to return because something was missing from their forms.', th: 'ในเมืองหนึ่ง ครึ่งหนึ่งของประชาชนที่ได้รับบริการไม่ถึง 5 นาทีต้องกลับมาใหม่ เพราะแบบฟอร์มขาดข้อมูล' },
          { en: 'Officers should therefore take a little more time to check each form.', th: 'เจ้าหน้าที่จึงควรใช้เวลาอีกเล็กน้อยตรวจแบบฟอร์มทุกใบ' }
        ],
        questions: [
          { skill: 'ใจความ', q: 'What is the main idea?', th: 'ใจความคืออะไร · บริการที่ดีต้องมีทั้งความรอบคอบและความเร็ว', choices: ['Speed is the best measure of service.', 'Half of all forms are lost.', 'Town halls need more officers.', 'Good service needs care as well as speed.'], answer: 3, why: 'ประโยคที่ 1 กับ 2 เป็นฉากหลัง **However** ประโยคที่ 3 คือความคิดของผู้เขียน ประโยคที่ 5 มี **therefore** (ดังนั้น) สรุป → **Good service needs care as well as speed.** · ความเร็ววัดบริการได้ดีที่สุด ตรงข้ามกับเรื่อง · แบบฟอร์มครึ่งหนึ่งหาย บิดประโยคที่ 4 · ศาลากลางขาดเจ้าหน้าที่ ไม่มีในเรื่อง' },
          { skill: 'จุดประสงค์', q: 'What is the purpose of the passage?', th: 'เขียนเพื่ออะไร · เสนอวิธีบริการที่ดีขึ้น', choices: ['to report a piece of news', 'to suggest a better way to serve people', 'to praise the fastest officers', 'to invite residents to a town hall'], answer: 1, why: 'คำว่า **should** แปลว่าควร แสดงว่าผู้เขียนเสนอ → **to suggest a better way to serve people** ไม่ใช่แค่แจ้งข่าว (report news) · ชมเจ้าหน้าที่เร็ว (praise) เป็นฉากหลัง และเชิญประชาชน (invite) ไม่มี' },
          { skill: 'รายละเอียด', q: 'Why did some residents have to return?', th: 'ทำไมประชาชนบางคนต้องกลับมาใหม่ · แบบฟอร์มไม่ครบ', choices: ['The office was closed.', 'They arrived too late.', 'Their forms were incomplete.', 'They wanted to complain.'], answer: 2, why: 'คำสำคัญ return อยู่ประโยคที่ 4 หลัง because = **Their forms were incomplete.** (incomplete = something was missing) · สำนักงานปิด มาสาย และมาร้องเรียน ไม่มีในเรื่อง' }
        ]
      },
      {
        type: 'passage',
        title: 'เรื่องที่ 3 ระดับสอบ: มุมซ่อมของ',
        intro: 'ครบทุกแบบคำถามของบทนี้ ทุกชื่อและตัวเลขแต่งขึ้นเพื่อฝึก',
        kind: 'บทความ',
        lines: [
          { en: 'When the Bansuan town library opened a repair corner last year, few people expected it to succeed.', th: 'เมื่อห้องสมุดเมืองบ้านสวนเปิดมุมซ่อมของปีที่แล้ว แทบไม่มีใครคาดว่าจะสำเร็จ' },
          { en: 'Every Saturday, volunteers help visitors mend clothes, lamps and small appliances free of charge; visitors pay only for spare parts.', th: 'ทุกวันเสาร์ อาสาสมัครช่วยซ่อมเสื้อผ้า โคมไฟ และเครื่องใช้ไฟฟ้าเล็ก ๆ ฟรี ผู้มาใช้จ่ายแค่ค่าอะไหล่' },
          { en: 'In the first month, just 30 items were brought in, but by December the monthly figure had risen to 120.', th: 'เดือนแรกมีของมาซ่อมแค่ 30 ชิ้น แต่พอถึงธันวาคม ตัวเลขต่อเดือนเพิ่มเป็น 120', newPara: true },
          { en: 'About three quarters of the items are repaired on the same day.', th: 'ของราวสามในสี่ซ่อมเสร็จในวันเดียวกัน' },
          { en: 'The corner has done more than save people money.', th: 'มุมนี้ทำได้มากกว่าช่วยคนประหยัดเงิน', newPara: true },
          { en: 'Retired workers have found a place to share their skills, and younger visitors have learned to repair things themselves.', th: 'คนเกษียณมีที่แบ่งปันทักษะ คนหนุ่มสาวได้เรียนรู้ซ่อมของเอง' },
          { en: 'The library now plans to add evening repair classes next year.', th: 'ตอนนี้ห้องสมุดวางแผนเพิ่มชั้นเรียนซ่อมของตอนเย็นปีหน้า' }
        ],
        questions: [
          { skill: 'ใจความ', q: 'What is the main idea?', th: 'ใจความคืออะไร · มุมซ่อมเป็นประโยชน์ต่อเมืองหลายทาง', choices: ['Spare parts are cheap.', 'A repair corner has benefited a town in several ways.', 'Retired people need jobs.', 'The library will offer evening repair classes.'], answer: 1, why: 'ประโยคที่ 5 **more than save money** บอกหลายประโยชน์ = **A repair corner has benefited a town in several ways.** ที่เหลือแคบหรือไม่มีในเรื่อง · อะไหล่ถูกและคนเกษียณต้องการงาน ไม่มีในเรื่อง · ชั้นเรียนซ่อมตอนเย็นเป็นแค่แผนในประโยคที่ 7' },
          { skill: 'ชื่อเรื่อง', q: 'What is the best title?', th: 'ชื่อเรื่องใดเหมาะที่สุด · มากกว่าซ่อม', choices: ['Evening Classes for Adults', 'A History of Libraries', 'How to Mend a Lamp', 'More Than Repairs'], answer: 3, why: '**More Than Repairs** คลุมทั้งการซ่อมและผลอื่น · ชั้นเรียนเย็นและวิธีซ่อมโคมแคบ ประวัติห้องสมุดกว้างเกิน' },
          { skill: 'รายละเอียด', q: 'What do visitors have to pay for?', th: 'ผู้มาใช้ต้องจ่ายค่าอะไร · ชิ้นส่วนที่ใช้ซ่อม', choices: ['Parts used in the repair', 'The work of volunteers', 'A library card', 'Evening classes'], answer: 0, why: '**pay only for spare parts** = **Parts used in the repair** ไม่ใช่ค่าแรง (work) ซึ่งฟรี · บัตรห้องสมุดไม่มีในเรื่อง ชั้นเรียนตอนเย็นเป็นแผนปีหน้า' },
          { skill: 'คิดเลข', q: 'If the rate in sentence 4 applied in December, about how many items were repaired on the same day?', th: 'ถ้าใช้อัตราในประโยคที่ 4 ธันวาคมซ่อมเสร็จวันเดียวกันราวกี่ชิ้น · 90 ชิ้น', choices: ['30', '75', '90', '120'], answer: 2, why: '120 × 3/4 = **90** · 120 คือทั้งหมด · 30 คือเดือนแรก (และเท่ากับส่วนที่ไม่เสร็จวันเดียว) · 75 คือร้อยละ ไม่ใช่จำนวนชิ้น' },
          { skill: 'NOT true', q: 'Which is NOT true?', th: 'ข้อใดไม่จริง · หลายคนคาดว่าจะดี', choices: ['The corner is open on Saturdays.', 'Many people expected it to do well.', 'Young visitors have gained skills.', 'The library plans new classes.'], answer: 1, why: '**few people** แปลว่าแทบไม่มีใคร ข้อที่ว่าหลายคนคาดว่าจะดีจึง**ไม่จริง** · เปิดวันเสาร์ คนหนุ่มสาวได้ทักษะ และวางแผนชั้นเรียนใหม่ มีในเรื่อง เช็กเร็ว: **few** = แทบไม่มี (ลบ) ต่างจาก **a few** = มีบ้าง (บวก)' }
        ]
      },
      {
        type: 'passage',
        title: 'เรื่องที่ 4: ข้อดีและข้อเสีย',
        intro: 'ข้อดีข้อเสียดูคำหัก **but, however, on the other hand** ว่าเราอยู่ฝั่งไหน ทุกชื่อและตัวเลขแต่งขึ้นเพื่อฝึก',
        kind: 'บทความ',
        lines: [
          { en: 'Since May, residents of Huai Nam have been able to book appointments at the land office online.', th: 'ตั้งแต่พฤษภาคม ชาวห้วยน้ำจองคิวสำนักงานที่ดินออนไลน์ได้' },
          { en: 'Those who book ahead usually wait less than ten minutes, compared with about an hour before.', th: 'คนที่จองล่วงหน้าปกติรอไม่ถึงสิบนาที เทียบกับราวหนึ่งชั่วโมงเมื่อก่อน' },
          { en: 'On the other hand, people without internet access find the system difficult to use.', th: 'อีกด้านหนึ่ง คนที่ไม่มีอินเทอร์เน็ตรู้สึกว่าระบบใช้ยาก', newPara: true },
          { en: 'If an appointment is missed, the booking is canceled and a new one must be made.', th: 'ถ้าพลาดนัด คิวจะถูกยกเลิกและต้องจองใหม่' }
        ],
        questions: [
          { skill: 'ข้อดี', q: 'What is an advantage of the system?', th: 'ข้อดีของระบบคืออะไร · รอสั้นลง', choices: ['Lower fees', 'More staff', 'Longer hours', 'Shorter waits'], answer: 3, why: 'less than ten minutes ไม่ถึงสิบนาที = **Shorter waits** · ค่าธรรมเนียมถูกลง คนเพิ่ม และเวลานานขึ้น ไม่มีในเรื่อง' },
          { skill: 'ข้อเสีย', q: 'What is a disadvantage?', th: 'ข้อเสียคืออะไร · บางคนใช้ไม่สะดวก', choices: ['Not everyone can use it easily.', 'It is slow.', 'It costs too much.', 'It is closed in May.'], answer: 0, why: 'หลัง On the other hand = **Not everyone can use it easily.** · ช้า แพง และปิดพฤษภาคม ไม่มีในเรื่อง' },
          { skill: 'ถ้า ... จะเกิดอะไร', q: 'What will happen if someone misses an appointment?', th: 'ถ้าพลาดนัดจะเป็นอย่างไร · ต้องจองใหม่', choices: ['They will pay a fine.', 'They will wait an hour.', 'They will have to book again.', 'They will be called.'], answer: 2, why: 'หา **if** แล้วอ่านผล a new one must be made = **They will have to book again.** · ถูกปรับและมีคนโทรไม่มีในเรื่อง หนึ่งชั่วโมงคือเวลารอเมื่อก่อน' }
        ],
        level: 'extra'
      },
      {
        type: 'table',
        title: 'จุดประสงค์ 8 แบบ ดูน้ำเสียง',
        columns: ['purpose', 'แปล', 'สัญญาณในเรื่อง'],
        rows: [
          ['to inform / to report', 'แจ้ง / รายงาน', 'ข้อเท็จจริง ตัวเลข ไม่มีความเห็น'],
          ['to explain / to describe', 'อธิบาย / บรรยาย', 'because เพราะ, first ขั้นแรก, how อย่างไร'],
          ['to persuade / to encourage', 'โน้มน้าว / ชักชวน', 'should ควร, why not ทำไมไม่, let us มา...กัน'],
          ['to suggest / to recommend', 'เสนอ / แนะนำ', 'a better way วิธีที่ดีกว่า, we recommend เราแนะนำ'],
          ['to warn', 'เตือนภัย', 'danger อันตราย, avoid หลีกเลี่ยง, do not อย่า'],
          ['to criticize', 'วิจารณ์ ตำหนิ', 'fail ล้มเหลว, poor แย่, waste สิ้นเปลือง'],
          ['to compare', 'เปรียบเทียบ', 'while ในขณะที่, unlike ต่างจาก, more than มากกว่า'],
          ['to entertain', 'ให้ความบันเทิง', 'เล่าเรื่องสนุก เรื่องขำ']
        ],
        level: 'extra'
      },
      {
        type: 'table',
        title: 'คำเปลี่ยนรูปในตัวเลือก (paraphrase)',
        columns: ['ในเรื่อง', 'ในตัวเลือก', 'แปล'],
        rows: [
          ['something was missing', 'incomplete', 'ไม่ครบ'],
          ['free of charge', 'at no cost', 'ไม่เสียเงิน'],
          ['put off', 'postponed / delayed', 'เลื่อนออกไป'],
          ['every six months', 'twice a year', 'ทุกหกเดือน = ปีละสองครั้ง แต่ปีละสองครั้งอาจไม่ห่างกันหกเดือน'],
          ['rise by half', 'increase by 50 percent', 'เพิ่มขึ้นครึ่งหนึ่ง'],
          ['three quarters', '75 percent', 'สามในสี่'],
          ['no longer sells', 'has stopped selling', 'เลิกขายแล้ว'],
          ['a majority of', 'more than half of', 'ส่วนใหญ่ เกินครึ่ง'],
          ['residents', 'people living there', 'ผู้อยู่อาศัย']
        ],
        note: 'เช่น The fee rose by half. ค่าธรรมเนียมเพิ่มขึ้นครึ่งหนึ่ง จาก 100 เป็น 150',
        level: 'extra'
      },
      {
        type: 'table',
        title: 'ตัวหลอก 6 แบบ (ตัวอย่างจากเรื่องที่ 3)',
        columns: ['แบบ', 'หน้าตา', 'ตัวอย่าง'],
        rows: [
          ['แคบเกิน', 'จริงแต่ไม่คลุมเรื่อง', 'ผู้มาใช้จ่ายค่าอะไหล่ (เมื่อถามใจความ)'],
          ['กว้างเกิน', 'พูดรวมเกินเรื่อง', 'ห้องสมุดทุกแห่งควรมีมุมซ่อม'],
          ['สลับข้อมูล', 'เอาเลขหรือคนผิด', 'เดือนแรกมีของมาซ่อม 120 ชิ้น'],
          ['ไม่มีหลักฐาน', 'ฟังดูน่าเชื่อแต่ไม่ได้พูด', 'อาสาสมัครได้ค่าจ้างจากเมือง'],
          ['ตรงข้าม', 'กลับทิศกับเรื่อง', 'หลายคนคาดว่ามุมซ่อมจะสำเร็จ'],
          ['แรงเกิน', 'ใช้ all, always, never เกินเรื่อง', 'ของทุกชิ้นซ่อมเสร็จในวันเดียว']
        ],
        level: 'extra'
      },
      {
        type: 'table',
        title: 'คำบอกทางในบทอ่าน',
        columns: ['คำ', 'แปล', 'ใช้หาอะไร'],
        rows: [
          ['however / although', 'อย่างไรก็ตาม / แม้ว่า', 'จุดที่ความคิดหัก'],
          ['therefore / as a result', 'ดังนั้น / ผลคือ', 'ข้อสรุปหรือผล'],
          ['for example', 'เช่น', 'รายละเอียด ตัวอย่างเดียวไม่ใช่ใจความทั้งเรื่อง'],
          ['should / suggest / recommend', 'ควร / เสนอ / แนะนำ', 'ข้อเสนอของผู้เขียน']
        ],
        level: 'extra'
      },
      {
        type: 'compare',
        title: 'ใจความ กับ รายละเอียด',
        left: { title: 'ข้อใจความ', points: ['ทำ**หลังสุด**ของชุดก็ได้ เพราะเห็นเรื่องครบแล้ว', 'ดูหัว ท้าย จุดหัก คำซ้ำ', 'ตัดข้อจริงแต่แคบ'] },
        right: { title: 'ข้อรายละเอียด', points: ['ทำ**ทันที**เมื่อเจอประโยค', 'ดูคำสำคัญ ชื่อ วัน ตัวเลข', 'ตัดข้อสลับคนหรือเลข'] },
        verdict: 'ทำข้อรายละเอียดก่อน แล้วข้อใจความจะง่ายขึ้นเอง',
        level: 'extra'
      }
    ],
    traps: [
      { wrong: 'ใจความอยู่ประโยคแรกเสมอ', right: 'อาจอยู่**ท้ายเรื่อง** หรือหลัง **however** ประโยคแรกอาจเป็นฉากหลัง' },
      { wrong: 'ตัวเลือกที่จริงตามเรื่องคือใจความ', right: 'ต้อง**คลุมทุกส่วน** ข้อจริงอาจเป็นแค่รายละเอียด' },
      { wrong: 'ชื่อเรื่องยิ่งกว้างยิ่งดี', right: 'กว้างเกินก็ผิด เช่น A History of Libraries ประวัติห้องสมุด' },
      { wrong: 'few people กับ a few people เหมือนกัน', right: '**few** แทบไม่มี · **a few** มีบ้าง' },
      { wrong: 'ต้องหาคำในตัวเลือกให้ตรงตัวในเรื่อง', right: 'คำตอบถูกอาจ**เปลี่ยนคำ** คำที่ตรงตัวอาจเป็นตัวลวง' }
    ],
    check: [
      { q: 'topic ต่างจาก main idea อย่างไร', a: 'topic เป็น**คำบอกเรื่อง** main idea เป็น**ประโยคบอกว่าเรื่องนั้นเป็นอย่างไร**' },
      { q: 'เห็น however ควรทำอะไร', a: 'อ่าน**ประโยคหลัง**ให้ดี อาจเป็นใจความ' },
      { q: 'should ในเรื่องบอกจุดประสงค์แนวไหน', a: '**เสนอ แนะนำ หรือชักชวน**' },
      { q: 'ข้อใจความที่จริงแต่พูดจุดเดียวผิดเพราะอะไร', a: '**แคบเกินไป**' },
      { q: 'ข้อรายละเอียดเริ่มจากอะไร', a: '**คำสำคัญในคำถาม** แล้วหาคำนั้นหรือคำความหมายใกล้กัน' },
      { q: 'three quarters of 120 เท่ากับเท่าไร', a: '**90**' }
    ],
    quiz: [
      {
        q: '(ข้อมูลสมมติ) "Houseplants are easy to care for. Most need water only once a week. They brighten a room, and looking after them can help people relax." What is the passage mainly about?',
        choices: ['How often to water plants', 'Plants that grow in deserts', 'Benefits of easy-care houseplants', 'The price of houseplants in shops today'],
        answer: 2,
        why: 'แปล: ต้นไม้ในบ้านดูแลง่าย ส่วนใหญ่รดสัปดาห์ละครั้ง ทำให้ห้องสดใส และการดูแลช่วยให้ผ่อนคลาย ข้อถูกคลุมทั้งดูแลง่ายและประโยชน์ การรดน้ำแคบเกิน ทะเลทรายและราคาไม่มี'
      },
      {
        q: '(ข้อมูลสมมติ) "Many people think that working longer hours means getting more done. However, tired workers make more mistakes. Short breaks help them finish their work faster." What is the main idea?',
        choices: ['Breaks can improve work.', 'Long hours get more done.', 'Workers make mistakes at night.', 'Most people dislike their work.'],
        answer: 0,
        why: 'แปล: หลายคนคิดว่าทำงานนานได้งานมาก แต่คนเหนื่อยพลาดมากกว่า การพักสั้น ๆ ช่วยให้เสร็จเร็วขึ้น ใจความอยู่หลัง However ข้อสองคือความเชื่อที่ถูกค้าน กลางคืนและไม่ชอบงานไม่มี'
      },
      {
        q: '(ข้อมูลสมมติ) "Never mix cleaning products. Some of them produce dangerous gas when combined. Keep windows open and store bottles away from children." What is the purpose?',
        choices: ['To sell cleaning products', 'To describe a factory', 'To thank cleaners for their work', 'To warn readers about a danger'],
        answer: 3,
        why: 'แปล: ห้ามผสมน้ำยาทำความสะอาด บางชนิดเกิดแก๊สอันตรายเมื่อผสม เปิดหน้าต่างและเก็บขวดให้พ้นเด็ก Never และ dangerous คือเตือนภัย ไม่ได้ขาย บรรยายโรงงาน หรือขอบคุณ'
      },
      {
        q: '(ข้อมูลสมมติ) "The bridge was built in 1962, widened in 1988 and closed for repairs in 2015. It reopened two years later." When did the bridge reopen?',
        choices: ['1988', '2017', '2015', '1964'],
        answer: 1,
        why: 'แปล: สะพานสร้างปี 1962 ขยายปี 1988 ปิดซ่อมปี 2015 เปิดใหม่สองปีต่อมา นับจาก 2015 + 2 = 2017 ส่วน 1988 ปีขยาย 2015 ปีปิด 1964 นับจากปีสร้าง'
      },
      {
        q: '(ข้อมูลสมมติ) "Nari grows mushrooms in an unused room of her house. She sells them online and delivers them by bicycle. Within a year, her small hobby has become her main income." What is the best title?',
        choices: ['The Bicycle Race', 'How to Cook Mushrooms', 'From Hobby to Business', 'Renting a Room in a Big City'],
        answer: 2,
        why: 'แปล: นารีปลูกเห็ดในห้องว่าง ขายออนไลน์ ส่งด้วยจักรยาน ภายในหนึ่งปีงานอดิเรกกลายเป็นรายได้หลัก ชื่อที่คลุมคือ จากงานอดิเรกสู่ธุรกิจ แข่งจักรยาน ทำอาหาร และเช่าห้องไม่มีในเรื่อง'
      },
      {
        q: '(ข้อมูลสมมติ) "The clinic served 80 patients on Monday. On Tuesday, the number rose by half." How many patients were served on Tuesday?',
        choices: ['40', '120', '160', '130'],
        answer: 1,
        why: 'แปล: คลินิกรับคนไข้ 80 คนวันจันทร์ วันอังคารเพิ่มขึ้นครึ่งหนึ่ง คิด 80 + 40 = 120 · 40 คือส่วนที่เพิ่ม 160 คือสองเท่า 130 คือบวก 50 แทนครึ่งของ 80'
      }
    ],
    summary: 'ข้อใจความต้อง**คลุมทุกส่วนและไม่เกินเรื่อง** ดูหัว ท้าย จุดหัก และคำซ้ำ ข้อจุดประสงค์ดูน้ำเสียง ข้อรายละเอียดตามคำสำคัญและคำที่เปลี่ยนรูป'
  },
  {
    slug: 'kp-english-18',
    chapterNo: 18,
    sectionType: 'chapter',
    title: 'ศัพท์ คำอ้างอิง และอนุมาน',
    kicker: 'บทที่ 18 · ศัพท์ในบริบท คำอ้างอิง ถูกผิด อนุมาน',
    heroTitle: 'ศัพท์ คำอ้างอิง และอนุมาน',
    lead: 'ไม่รู้ศัพท์ก็ตอบได้ ถ้ารู้ว่าประโยคข้าง ๆ กำลังใบ้อะไร',
    goals: ['เดาศัพท์จากคำใบ้ 5 แบบ', 'หาว่า it, they, this, one หมายถึงอะไร', 'ตรวจข้อถูกผิดแบบมีเครื่องหมาย', 'แยกอนุมานจากการเดาเกินเรื่อง'],
    story: [
      'สมมติเพื่อนพูดว่า ผมไม่ได้กินข้าวตั้งแต่เช้า หิวจน ... แล้วสัญญาณหาย เรายังเดาได้ว่าคำที่หายแปลว่าหิวมาก เพราะคำรอบข้างบอก',
      'ศัพท์ยากในบทอ่านก็เช่นกัน คำรอบข้างอาจ**อธิบาย ตรงข้าม ยกตัวอย่าง บอกเหตุ** หรือ**บอกผล** เราเรียกสิ่งนี้ว่า context clue (คำใบ้จากบริบท)',
      'ส่วนการ**อนุมาน** (inference) เหมือนนักสืบ เห็นถนนเปียกจึงสรุปได้แค่ว่าถนนโดนน้ำ แต่ไม่สรุปต่อว่าน้ำมาจากฝนหรือคนรด เพราะหลักฐานยังไม่ถึง'
    ],
    quick: [
      'คำใบ้ศัพท์ 5 แบบ: **อธิบาย ตรงข้าม ตัวอย่าง เหตุ ผล**',
      'ปิดคำยาก เดาเป็นไทย แล้ว**แทนตัวเลือก**ในประโยคเดิม',
      'คำอ้างอิงให้ดู**ข้อความที่มาก่อน** แล้วเช็กเอกพจน์หรือพหูพจน์ คนหรือสิ่งของ',
      '**it** = สิ่งเดียว · **they/them** = หลายคนหรือหลายสิ่ง · **this** = สิ่งหรือเหตุการณ์ก่อนหน้า',
      '**one/ones** แทนนามนับได้ชนิดเดียวกัน · **the former/the latter** = อย่างแรก/อย่างหลัง',
      'TRUE หาข้อจริงข้อเดียว · NOT TRUE หาข้อที่**ขัดเรื่อง**',
      'อนุมาน = **ต้องจริง** เมื่อเชื่อเรื่อง ไม่ใช่แค่ **อาจจริง**',
      'ระวัง **all, always, never, only, must** ในตัวเลือก ต้องมีหลักฐานแรงเท่ากัน'
    ],
    formula: { label: 'เดาศัพท์', value: 'ปิดคำ → หาคำใบ้ → เดา → แทนกลับ', note: 'ความหมายที่คุ้นในพจนานุกรมอาจไม่ใช่ความหมายในประโยคนี้' },
    recall: [
      { label: 'closest in meaning', value: '**ความหมายใกล้ที่สุด**' },
      { label: 'refers to', value: '**หมายถึง**' },
      { label: 'infer / imply', value: '**อนุมาน** / **บอกเป็นนัย**' },
      { label: 'the former', value: '**อย่างแรก**ที่พูดถึง' },
      { label: 'the latter', value: '**อย่างหลัง**ที่พูดถึง' },
      { label: 'most likely', value: '**น่าจะที่สุด** จากหลักฐาน' }
    ],
    blocks: [
      {
        type: 'table',
        title: 'หน้าตาในข้อสอบ: 6 หัวคำถาม',
        columns: ['เห็นหัวคำถาม', 'ตัวเลือก 4 ข้อ', 'เริ่มที่'],
        rows: [
          ['The word "..." is closest in meaning to ___. ใกล้ความหมายกับ', 'คำหรือกลุ่มคำ 4 คำ', 'ประโยคที่มีคำนั้น หาคำใบ้'],
          ['"it / this / they" refers to ___. หมายถึง', 'คำนามในเรื่อง 4 คำ', 'ประโยคก่อนหน้า ดูจำนวน'],
          ['Which is TRUE / correct? ข้อใดถูก', 'ประโยค 4 ประโยค ถูกข้อเดียว', 'จับคู่ทีละข้อกับเรื่อง'],
          ['Which is NOT true / incorrect? ข้อใดผิด', 'ประโยค 4 ประโยค ขัดเรื่องข้อเดียว', 'วงคำ NOT / incorrect แล้วติ๊กข้อจริงออก'],
          ['What can be inferred? / What will happen if ...? อนุมาน / ถ้า...จะเกิดอะไร', 'ประโยคที่ไม่ตรงตัวในเรื่อง', 'รวมหลักฐาน หรือหา if แล้วอ่านผล'],
          ['What is the writer\'s attitude / tone? ท่าทีหรือน้ำเสียงผู้เขียน', 'คำบอกท่าที เช่น positive เชิงบวก, critical ตำหนิ, doubtful สงสัย, neutral เป็นกลาง', 'คำประเมินของผู้เขียนเอง ไม่ใช่คำพูดที่ยกมา']
        ]
      },
      {
        type: 'table',
        title: 'คำใบ้ศัพท์ 5 แบบ (ตัวอย่างง่าย)',
        columns: ['คำใบ้และสัญญาณ', 'ประโยคและคำแปล', 'เดาได้ว่า'],
        rows: [
          ['อธิบาย: that is, or, which means', 'The report is **annual**; that is, it comes out once a year. รายงานนี้เป็นรายปี คือออกปีละครั้ง', 'annual = รายปี'],
          ['ตรงข้าม: but, unlike, although, instead', 'The old form was **lengthy**, but the new one is only one page. แบบเก่ายาว แต่แบบใหม่หน้าเดียว', 'lengthy = ยาว'],
          ['ตัวอย่าง: such as, for example, including', 'The shop sells **beverages** such as tea, coffee and juice. ร้านขายเครื่องดื่ม เช่น ชา กาแฟ น้ำผลไม้', 'beverages = เครื่องดื่ม'],
          ['เหตุ: because, since, due to', 'She was **exhausted** because she had worked all night. เธอเหนื่อยมากเพราะทำงานทั้งคืน', 'exhausted = เหนื่อยมาก'],
          ['ผล: so, therefore, as a result', 'The road was **slippery**, so drivers had to slow down. ถนนลื่น คนขับจึงต้องชะลอ', 'slippery = ลื่น']
        ],
        explain: ['คำใบ้อยู่ในประโยคเดียวกันหรือประโยคติดกัน มองหา**คำเชื่อม**ก่อน']
      },
      {
        type: 'steps',
        title: 'ทำให้ดู: เดาศัพท์ 1 คำ',
        intro: 'Sales have **soared** since the shop moved closer to the station; they are now three times as high as before. ยอดขาย ... ตั้งแต่ร้านย้ายมาใกล้สถานีขึ้น ตอนนี้สูงเป็นสามเท่าของเดิม · ตัวเลือก fallen ลด / risen sharply เพิ่มมาก / stopped หยุด / varied ผันแปร',
        items: [
          { title: '1 ปิดคำยาก', desc: 'อ่านว่า Sales have ____ since the shop moved ... ยอดขาย ... ตั้งแต่ร้านย้าย' },
          { title: '2 บวกหรือลบ', desc: 'ใกล้สถานีขึ้นและสูงขึ้น ไปทาง**บวก** ตัด fallen ลด และ stopped หยุด' },
          { title: '3 หาคำใบ้', desc: 'ครึ่งหลังมี three times as high สูงเป็นสามเท่า ตรงนี้**อธิบาย**คำที่ปิดไว้' },
          { title: '4 แทนตัวเลือก', desc: 'varied ผันแปร ไม่ได้บอกว่าสูงขึ้น · แทน risen sharply เพิ่มมาก แล้วเรื่องเดินต่อ → **risen sharply**' },
          { title: 'เช็กเร็ว', desc: 'คำตอบต้องเป็น**ชนิดคำเดียวกัน** และแทนแล้วเรื่องยังเดินต่อได้' }
        ]
      },
      {
        type: 'table',
        title: 'คำอ้างอิง หมายถึงอะไรได้',
        columns: ['คำ', 'แทนอะไร', 'ตัวอย่างและคำแปล'],
        rows: [
          ['it / its', 'สิ่งเดียว หน่วยงานเดียว', 'The office moved because **it** needed space. สำนักงานย้ายเพราะมันต้องการพื้นที่ (it = the office)'],
          ['they / them / their', 'หลายคนหรือหลายสิ่ง และใช้แทนคนเดียวที่ไม่ระบุเพศได้', 'The forms are old, so we will replace **them**. แบบฟอร์มเก่า เราจะเปลี่ยนมัน (them = the forms)'],
          ['this / that', 'สิ่งเดียว หรือทั้งเหตุการณ์ก่อนหน้า', 'The bus was late. **This** made him miss the test. รถสาย เรื่องนี้ทำให้เขาพลาดสอบ (This = การที่รถสาย)'],
          ['these / those', 'หลายสิ่ง · those who = คนที่', '**Those who** finish early may leave. คนที่เสร็จก่อนออกได้'],
          ['one / ones', 'นามนับได้ชนิดเดียวกัน', 'My pen is broken. I need a new **one**. ปากกาพัง ต้องการด้ามใหม่ (one = pen)'],
          ['the former / the latter', 'อย่างแรก / อย่างหลัง', 'Tea and coffee are sold here; **the latter** is popular. ขายชาและกาแฟ อย่างหลังเป็นที่นิยม (กาแฟ)'],
          ['who / which', 'นามหน้าคำนั้นหรือกลุ่มคำหน้า', 'The map **which** he drew is clear. แผนที่ซึ่งเขาวาดชัด (which = the map)']
        ],
        explain: ['วิธีคือ ดู**จำนวน** ดู**คนหรือสิ่งของ** ย้อนหานามที่เข้าได้ แล้ว**แทนกลับ**ดูว่าความหมายยังสมเหตุผล']
      },
      {
        type: 'passage',
        title: 'เรื่องที่ 1 กลาง: ตลาดกลางคืน',
        intro: 'อ่านเรื่องนี้ก่อน แล้วดูวิธีทำในบล็อกถัดไป ทุกชื่อและตัวเลขแต่งขึ้นเพื่อฝึก',
        kind: 'บทความ',
        lines: [
          { en: 'Last year, the Nonthong night market was in trouble: many stalls were **vacant**, and few shoppers came.', th: 'ปีที่แล้วตลาดนัดกลางคืนโนนทองมีปัญหา แผงหลายแผงว่าง และแทบไม่มีคนมาซื้อ' },
          { en: 'Rather than guess, the vendors decided to ask shoppers what they wanted.', th: 'แทนที่จะเดา ผู้ขายตัดสินใจถามผู้ซื้อว่าต้องการอะไร', newPara: true },
          { en: 'Most of **them** complained that there was nowhere to sit, so the vendors put out tables and added lights.', th: 'ส่วนใหญ่บ่นว่าไม่มีที่นั่ง ผู้ขายจึงตั้งโต๊ะและเพิ่มไฟ' },
          { en: '**This** turned the market into a place to meet, not just a place to buy.', th: 'สิ่งนี้ทำให้ตลาดเป็นที่พบปะ ไม่ใช่แค่ที่ซื้อของ' },
          { en: 'Although prices have not changed, the number of shoppers has doubled, and only two stalls are still empty.', th: 'แม้ราคาไม่เปลี่ยน จำนวนผู้ซื้อเพิ่มเป็นสองเท่า และเหลือแผงที่ยังว่างแค่สองแผง', newPara: true }
        ],
        questions: []
      },
      {
        type: 'steps',
        title: 'ทำให้ดู: คำอ้างอิง them',
        intro: 'ประโยคที่ 3 ของเรื่องที่ 1 · "them" refers to ____. คำว่า them หมายถึงใคร',
        items: [
          { title: '1 ดูจำนวน', desc: 'them เป็น**พหูพจน์** ต้องแทนหลายคนหรือหลายสิ่ง' },
          { title: '2 คนหรือสิ่งของ', desc: 'them เป็นฝ่าย complained บ่น จึงต้องเป็น**คน**' },
          { title: '3 ย้อนหานาม', desc: 'ประโยคที่ 2 มีคนสองกลุ่มคือ vendors ผู้ขาย กับ shoppers ผู้ซื้อ' },
          { title: '4 ดูความหมาย', desc: 'คนที่ถูกถามและบ่นคือผู้ซื้อ ส่วนผู้ขายเป็นคนแก้ (put out tables)' },
          { title: '5 แทนกลับ', desc: 'Most of the shoppers complained ... ผู้ซื้อส่วนใหญ่บ่นว่าไม่มีที่นั่ง สมเหตุผล → **the shoppers**' }
        ]
      },
      {
        type: 'drill',
        title: 'ฝึกศัพท์ อ้างอิง ถูกผิด อนุมาน ท่าที',
        intro: 'ข้อแรกเป็นศัพท์ในประโยคเดียว ข้อที่เหลือใช้เรื่องที่ 1 ตลาดกลางคืน',
        items: [
          { tag: 'ระดับสอบ', q: 'The committee **addressed** the parking problem by opening a second car park. "addressed" is closest in meaning to ____.', th: 'คณะกรรมการจัดการปัญหาที่จอดรถด้วยการเปิดลานที่สอง', choices: ['wrote to', 'located', 'spoke to', 'dealt with'], answer: 3, why: 'คำคุ้น address = ที่อยู่ แต่ตรงนี้เป็นกริยา ตามด้วยปัญหาและวิธีแก้ = **dealt with** จัดการ · wrote to เขียนถึง located ระบุที่ตั้ง spoke to พูดกับ ไม่เข้ากับปัญหาที่จอดรถ' },
          { tag: 'กลาง', q: 'Night market: "vacant" in sentence 1 is closest in meaning to ____.', th: 'คำว่า vacant ใกล้ความหมายกับ · ไม่มีคนใช้', choices: ['unoccupied', 'noisy', 'crowded', 'modern'], answer: 0, why: 'in trouble + few shoppers และประโยคที่ 5 still empty = **unoccupied** · noisy เสียงดัง crowded แน่น modern ทันสมัย ไม่เข้ากับคำใบ้' },
          { tag: 'กลาง', q: 'Night market: "This" in sentence 4 refers to ____.', th: 'This หมายถึงอะไร · การตั้งโต๊ะและเพิ่มไฟ', choices: ['the trouble last year', 'a place to buy', 'putting out tables and adding lights', 'the number of shoppers'], answer: 2, why: 'ไม่มีนามเดียวที่แทนได้ จึงหมายถึง**การกระทำก่อนหน้า** = **putting out tables and adding lights** · ปัญหาปีก่อน ที่ซื้อของ และจำนวนผู้ซื้อ แทนแล้วไม่ใช่สิ่งที่เปลี่ยนตลาดในประโยคนี้' },
          { tag: 'กลาง', q: 'Night market: Which is TRUE?', th: 'ข้อใดถูก · ผู้ขายถามความเห็น', choices: ['The vendors lowered prices.', 'The vendors asked for opinions.', 'All stalls are now in use.', 'Shoppers asked for music.'], answer: 1, why: 'ประโยคที่ 2 = **The vendors asked for opinions.** · ลดราคาและใช้ทุกแผงขัดประโยคที่ 5 ขอดนตรีไม่มีในเรื่อง' },
          { tag: 'กลาง', q: 'Night market: What can be inferred?', th: 'อนุมานอะไรได้ · คนที่เพิ่มไม่ได้มาเพราะราคาลด', choices: ['The market is the cheapest in town.', 'Vendors all earn double.', 'The market will close.', 'The extra shoppers were not attracted by lower prices.'], answer: 3, why: 'prices have not changed ต้องจริงเพียง**ข้อที่ว่าคนเพิ่มไม่ได้มาเพราะราคาลด** · จำนวนคนสองเท่าไม่ได้แปลว่ารายได้ทุกคนสองเท่า · ถูกสุดในเมืองและตลาดจะปิดไม่มีหลักฐาน' },
          { tag: 'กลาง', q: 'Night market: What is the writer\'s attitude toward the change?', th: 'ผู้เขียนมีท่าทีต่อการเปลี่ยนแปลงอย่างไร · เชิงบวก', choices: ['critical', 'positive', 'worried', 'bored'], answer: 1, why: 'ประโยคที่ 4 และ 5 เล่าแต่ผลดี เป็นที่พบปะและคนเพิ่มสองเท่า = **positive** · critical ตำหนิ worried กังวล bored เบื่อ ไม่มีคำตำหนิหรือกังวล' }
        ]
      },
      {
        type: 'passage',
        title: 'เรื่องที่ 2 ระดับสอบ: ข่าวภัยพิบัติ',
        intro: 'ครบศัพท์ คำอ้างอิง NOT TRUE และอนุมาน ทุกชื่อและตัวเลขแต่งขึ้นเพื่อฝึก',
        kind: 'ข่าว',
        lines: [
          { en: 'Heavy rain has swollen the Nam Sai River, and officials fear that low-lying villages could be **inundated** if the water rises any further.', th: 'ฝนหนักทำให้น้ำในแม่น้ำน้ำทรายเพิ่มสูง เจ้าหน้าที่กลัวว่าหมู่บ้านที่ลุ่มต่ำอาจถูกน้ำท่วมถ้าน้ำสูงขึ้นอีก' },
          { en: 'On Tuesday, the district office urged residents of three of the five riverside villages to move their belongings to higher ground.', th: 'วันอังคาร ที่ว่าการอำเภอเร่งให้คนใน 3 จาก 5 หมู่บ้านริมน้ำย้ายข้าวของขึ้นที่สูง', newPara: true },
          { en: '**Those** in the other two were told to stay alert.', th: 'คนในอีกสองหมู่บ้านได้รับแจ้งให้เฝ้าระวัง' },
          { en: 'The river stood at 4.2 meters on Monday evening and 4.6 meters a day later; it overflows its banks at 5 meters.', th: 'เย็นวันจันทร์น้ำอยู่ที่ 4.2 เมตร วันต่อมา 4.6 เมตร และจะล้นตลิ่งที่ 5 เมตร', newPara: true },
          { en: 'Officials expect **it** to peak on Thursday and then **recede** slowly.', th: 'เจ้าหน้าที่คาดว่าน้ำในแม่น้ำ (it) จะสูงสุดวันพฤหัสบดี แล้วค่อย ๆ ลดลง' },
          { en: 'Ten schools in the area have been closed as a precaution, and two of **them** have been prepared as shelters.', th: 'โรงเรียน 10 แห่งในพื้นที่ปิดเพื่อป้องกันไว้ก่อน และสองแห่งเตรียมเป็นที่พักพิง', newPara: true }
        ],
        questions: [
          { skill: 'ศัพท์', q: 'The word "inundated" is closest in meaning to ____.', th: 'คำว่า inundated ใกล้กับ · ถูกน้ำท่วม', choices: ['rebuilt', 'flooded', 'protected', 'visited'], answer: 1, why: 'if the water rises ถ้าน้ำสูงขึ้น = **flooded** · rebuilt สร้างใหม่ protected ได้รับการปกป้อง visited มีคนเยี่ยม' },
          { skill: 'ศัพท์', q: 'The word "recede" is closest in meaning to ____.', th: 'คำว่า recede ใกล้กับ · ลดลง', choices: ['run fast', 'freeze', 'rise', 'go down'], answer: 3, why: 'peak สูงสุด**แล้วจึง** slowly = **go down** · run fast ไหลเร็ว freeze แข็งตัว rise สูงขึ้น' },
          { skill: 'อ้างอิง', q: '"Those" in sentence 3 refers to ____.', th: 'Those หมายถึง · คนในหมู่บ้าน', choices: ['residents', 'officials', 'belongings', 'schools'], answer: 0, why: 'คนที่ถูกบอกให้เฝ้าระวังคือ **residents** ชาวบ้านในอีกสองหมู่บ้าน · officials เจ้าหน้าที่เป็นฝ่ายแจ้งข่าว belongings ข้าวของและ schools โรงเรียนเฝ้าระวังไม่ได้' },
          { skill: 'อ้างอิง', q: '"it" in sentence 5 refers to ____.', th: 'it หมายถึง · แม่น้ำ', choices: ['the rain', 'the district office', 'the river', 'the village'], answer: 2, why: 'สิ่งที่สูงสุดแล้วลดลงต่อจากระดับน้ำในประโยคที่ 4 คือ **the river** แม่น้ำ · ฝน ที่ว่าการอำเภอ และหมู่บ้าน ไม่ใช่สิ่งที่ประโยคก่อนหน้าวัดระดับ' },
          { skill: 'อ้างอิง', q: '"them" in sentence 6 refers to ____.', th: 'them หมายถึง · โรงเรียน 10 แห่ง', choices: ['the residents', 'the schools', 'the officials', 'the five villages'], answer: 1, why: 'two of them สองแห่งจากโรงเรียน 10 แห่ง = **the schools** · ชาวบ้านและเจ้าหน้าที่เป็นคน หมู่บ้านอยู่คนละช่วงและไม่ใช่สิ่งที่เตรียมเป็นที่พัก' },
          { skill: 'NOT TRUE', q: 'Which is NOT true?', th: 'ข้อใดไม่จริง · คนทั้งห้าหมู่บ้านถูกเร่งให้ย้ายข้าวของ', choices: ['Ten schools are closed.', 'The river rose by 0.4 meters in a day.', 'Two schools will serve as shelters if needed.', 'Residents of all five villages were urged to move their belongings.'], answer: 3, why: '4.6 − 4.2 = 0.4 จริง แต่แค่ **3 จาก 5** หมู่บ้านถูกเร่ง ข้อสุดท้ายจึง**ไม่จริง** · ปิด 10 โรงเรียน และสองโรงเรียนเป็นที่พักถ้าจำเป็น ตรงกับประโยคที่ 6' },
          { skill: 'อนุมาน', q: 'What can be inferred?', th: 'อนุมานอะไรได้ · เย็นวันอังคารน้ำยังไม่ล้น', choices: ['The river had not overflowed by Tuesday evening.', 'The villages flooded on Monday.', 'Nobody will use the shelters.', 'The rain has stopped.'], answer: 0, why: '4.6 น้อยกว่า 5 = **น้ำยังไม่ล้นตลิ่ง** · ท่วมวันจันทร์ ไม่มีใครใช้ที่พัก และฝนหยุดแล้ว ไม่มีหลักฐาน' }
        ]
      },
      {
        type: 'steps',
        title: 'ทดสอบอนุมาน 3 คำถาม',
        items: [
          { title: 'ชี้ได้ไหม', desc: 'ชี้ประโยคหลักฐานได้ ถ้าชี้ไม่ได้ให้ตัด' },
          { title: 'ต้องจริงไหม', desc: 'ลองคิดว่าเรื่องจริงทั้งหมด แต่ตัวเลือกนี้ยังเท็จได้หรือไม่ ถ้า**ยังเท็จได้** = เดาเกิน' },
          { title: 'แรงเท่ากันไหม', desc: 'เรื่องพูด some บางส่วน ตัวเลือกพูด **all** ทั้งหมด = แรงเกิน · เรื่องพูด may อาจ ตัวเลือกพูด **will** จะ = แน่เกิน' },
          { title: 'ตัวอย่าง', desc: 'The shop **no longer** sells cameras. ร้านไม่ขายกล้องแล้ว → อนุมานได้ The shop used to sell cameras. ร้านเคยขายกล้อง แต่อนุมานไม่ได้ว่า Nobody buys cameras. ไม่มีใครซื้อกล้อง' }
        ],
        level: 'extra'
      },
      {
        type: 'table',
        title: 'คำใบ้อนุมานจากคำเล็ก',
        columns: ['คำในเรื่อง', 'อนุมานได้', 'ตัวอย่างและคำแปล'],
        rows: [
          ['again / re-', 'เคยเกิดมาก่อน', 'The hall **reopened**. หอประชุมเปิดอีกครั้ง → เคยปิด'],
          ['still', 'เริ่มมาก่อนและยังไม่จบ', 'He is **still** waiting. เขายังรออยู่ → รอมาก่อนหน้านี้'],
          ['only', 'อย่างอื่นไม่ใช่', '**Only** two rooms are free. ว่างแค่สองห้อง → ห้องอื่นไม่ว่าง'],
          ['unlike', 'อีกฝ่ายตรงข้าม', '**Unlike** Bus 5, Bus 8 is free. ต่างจากสาย 5 สาย 8 ฟรี → สาย 5 เสียเงิน'],
          ['used to', 'ก่อนเป็น ตอนนี้ไม่เป็น', 'They **used to** meet weekly. เมื่อก่อนประชุมทุกสัปดาห์'],
          ['even', 'คนอื่นก็ด้วย เกินคาด', '**Even** the director was surprised. แม้แต่ผู้อำนวยการยังแปลกใจ'],
          ['could have + V3', 'ดูบริบท: ทำได้แต่ไม่ได้ทำ หรืออาจเกิดขึ้นแล้ว', 'They **could have** called, but they did not. พวกเขาโทรได้แต่ไม่ได้โทร · He **could have** missed the bus. เขาอาจตกรถ']
        ],
        level: 'extra'
      },
      {
        type: 'table',
        title: 'คำคุ้นที่เปลี่ยนความหมายตามบริบท',
        columns: ['คำ', 'ความหมายคุ้น', 'ในบริบทนี้'],
        rows: [
          ['issue', 'ปัญหา', 'The office will **issue** new cards. สำนักงานจะออกบัตรใหม่ (ออก)'],
          ['figure', 'รูปร่าง', 'Sales **figures** rose. ตัวเลขยอดขายเพิ่ม (ตัวเลข)'],
          ['run', 'วิ่ง', 'She **runs** a small shop. เธอบริหารร้านเล็ก (บริหาร)'],
          ['contract', 'สัญญา', 'The economy **contracted**. เศรษฐกิจหดตัว (หดตัว)'],
          ['recognize', 'จำได้', 'He was **recognized** for his work. เขาได้รับการยกย่องจากผลงาน (ยกย่อง)'],
          ['produce', 'ผลิต', 'Fresh **produce** is sold here. ขายผักผลไม้สดที่นี่ (ผลผลิตเกษตร เป็นนาม)'],
          ['cover', 'ปิดคลุม', 'The fee **covers** lunch. ค่าธรรมเนียมรวมอาหารกลางวัน (รวม)'],
          ['drop', 'ทำตก', 'They **dropped** the plan. พวกเขายกเลิกแผน (ยกเลิก)']
        ],
        level: 'extra'
      },
      {
        type: 'table',
        title: 'ศัพท์ข่าวและภัยพิบัติ',
        columns: ['คำ', 'แปล', 'คู่ความหมายใกล้'],
        rows: [
          ['flood', 'น้ำท่วม', 'inundate ท่วม'],
          ['drought', 'ภัยแล้ง', 'a long dry period ช่วงแล้งยาว'],
          ['landslide', 'ดินถล่ม', 'ground sliding down ดินเลื่อนลง'],
          ['earthquake', 'แผ่นดินไหว', 'tremor การสั่นสะเทือน'],
          ['evacuate', 'อพยพ', 'move to safety ย้ายไปที่ปลอดภัย'],
          ['shelter', 'ที่พักพิง', 'a safe place ที่ปลอดภัย'],
          ['casualty', 'ผู้บาดเจ็บหรือเสียชีวิต', 'a person hurt or killed คนที่บาดเจ็บหรือเสียชีวิต'],
          ['relief', 'ความช่วยเหลือบรรเทาทุกข์', 'aid ความช่วยเหลือ'],
          ['precaution', 'การป้องกันไว้ก่อน', 'a safety step มาตรการความปลอดภัย']
        ],
        level: 'extra'
      }
    ],
    traps: [
      { wrong: 'คำอ้างอิงคือนามที่อยู่ใกล้ที่สุดเสมอ', right: 'ต้อง**เข้ากับจำนวนและความหมาย** แทนกลับแล้วประโยคต้องสมเหตุผล' },
      { wrong: 'this ต้องแทนคำนามคำเดียว', right: '**this** แทน**ทั้งเหตุการณ์**ก่อนหน้าได้' },
      { wrong: 'แปลศัพท์จากความหมายแรกที่จำได้', right: 'แทนใน**ประโยคจริง** เช่น address a problem = จัดการปัญหา' },
      { wrong: 'อนุมานคือเดาสิ่งที่น่าจะเป็น', right: 'ต้อง**จริงแน่จากข้อมูลในเรื่อง**' },
      { wrong: 'NOT TRUE คือข้อที่เรื่องไม่ได้พูดถึง', right: 'NOT TRUE คือ**ขัดกับเรื่อง** ส่วน NOT mentioned คือ**ไม่ได้พูด**' },
      { wrong: 'ตัวเลือกที่มี all หรือ never ผิดทุกครั้ง', right: 'ผิดเมื่อ**เรื่องไม่ได้พูดแรงเท่านั้น** ถ้าเรื่องบอก all ก็ถูกได้' }
    ],
    check: [
      { q: 'such as เป็นคำใบ้แบบใด', a: '**ตัวอย่าง** สิ่งที่ตามมาเป็นชนิดย่อยของคำยาก' },
      { q: 'but ใบ้ความหมายแบบใด', a: '**ตรงข้าม**' },
      { q: 'the latter หมายถึงอะไร', a: '**อย่างหลัง**จากสองอย่างที่พูดมา' },
      { q: 'those who แปลว่าอะไร', a: '**คนที่ ...** (หลายคน)' },
      { q: 'reopened อนุมานอดีตได้ว่าอะไร', a: '**เคยเปิดแล้วปิดไป**ก่อนจะเปิดอีกครั้ง' },
      { q: 'ทดสอบอนุมานด้วยคำถามใด', a: 'ถ้าเรื่องจริงหมด ตัวเลือกนี้**ยังเท็จได้ไหม** ถ้าได้ให้ตัด' }
    ],
    quiz: [
      {
        q: '(ข้อมูลสมมติ) "Unlike the old printer, which broke down every week, the new one is reliable." The word "reliable" is closest in meaning to ___.',
        choices: ['very expensive', 'dependable', 'difficult to use', 'easily broken'],
        answer: 1,
        why: 'แปล: ต่างจากเครื่องพิมพ์เก่าที่เสียทุกสัปดาห์ เครื่องใหม่เชื่อถือได้ Unlike ใบ้ตรงข้าม = dependable วางใจได้ · แพงมาก ใช้ยาก และพังง่ายไม่ตรงคำใบ้'
      },
      {
        q: '(ข้อมูลสมมติ) "The council bought ten new bins and placed them near the bus stops. They were full within a day." "They" refers to ___.',
        choices: ['the bus stops', 'the council members', 'the passengers', 'the new bins'],
        answer: 3,
        why: 'แปล: สภาซื้อถังใหม่ 10 ใบวางใกล้ป้ายรถเมล์ ถังเต็มภายในวันเดียว สิ่งที่เต็มคือถัง ป้ายรถอยู่ใกล้กว่าแต่แทนแล้วไม่สมเหตุผล สมาชิกสภาและผู้โดยสารไม่ใช่สิ่งที่เต็ม'
      },
      {
        q: '(ข้อมูลสมมติ) "The cafe used to open at 7 a.m., but it now opens an hour earlier." Which is TRUE?',
        choices: ['The cafe opens at 6 a.m. now.', 'The cafe now opens at 8 a.m.', 'The cafe is closed in the morning.', 'The cafe has always opened at 7 a.m.'],
        answer: 0,
        why: 'แปล: เมื่อก่อนเปิด 7 โมง ตอนนี้เปิดเร็วขึ้นหนึ่งชั่วโมง 7 − 1 = 6 โมง · 8 โมงกลับทิศ ปิดตอนเช้าไม่มี และ always ขัดกับ used to'
      },
      {
        q: '(ข้อมูลสมมติ) "Applications are welcome from all residents. However, those who have attended the course before will be placed on a waiting list." What can be inferred?',
        choices: ['The course is no longer free.', 'Former students may not apply.', 'The course has been held before.', 'Nobody is on the waiting list at present.'],
        answer: 2,
        why: 'แปล: รับสมัครผู้อยู่อาศัยทุกคน แต่คนที่เคยเรียนจะอยู่ในรายชื่อรอ มีคนเคยเรียน แปลว่าเคยจัดมาก่อน · คนเก่ายังสมัครได้ เรื่องเงินและจำนวนในรายชื่อไม่มีหลักฐาน'
      },
      {
        q: '(ข้อมูลสมมติ) "Ploy applied to both a bank and a hotel. The former offered her a job, but the latter did not reply." Who offered Ploy a job?',
        choices: ['The hotel', 'The bank', 'Both of them', 'Neither of them'],
        answer: 1,
        why: 'แปล: พลอยสมัครธนาคารและโรงแรม อย่างแรกเสนองาน อย่างหลังไม่ตอบ the former = ธนาคาร · โรงแรมคือ the latter ทั้งคู่และไม่มีเลยขัดเรื่อง'
      },
      {
        q: '(ข้อมูลสมมติ) "Because of the drought, the town has had to ration water, giving each home only 50 liters a day." "Ration" is closest in meaning to ___.',
        choices: ['waste freely', 'heat slowly', 'sell abroad', 'limit'],
        answer: 3,
        why: 'แปล: เพราะภัยแล้ง เมืองต้องจำกัดการใช้น้ำ ให้บ้านละ 50 ลิตรต่อวัน only 50 liters ใบ้ว่า limit จำกัด · ใช้ทิ้งขว้าง อุ่นช้า และขายต่างประเทศไม่เข้ากับเรื่อง'
      }
    ],
    summary: 'ศัพท์ใช้**คำใบ้แล้วแทนกลับ** คำอ้างอิงดู**จำนวนและความหมาย** ข้อถูกผิดตรวจทีละข้อ และอนุมานต้อง**จริงแน่**จากเรื่อง'
  },
  {
    slug: 'kp-english-19',
    chapterNo: 19,
    sectionType: 'chapter',
    title: 'บทความยาวและข่าว จับเวลา',
    kicker: 'บทที่ 19 · บทความและข่าว ฝึกจับเวลา',
    heroTitle: 'บทความยาวและข่าว จับเวลา',
    lead: 'เรื่องยาวไม่ได้ยากกว่า แค่ต้องมีแผนที่และนาฬิกา',
    goals: ['อ่านเรื่องยาวด้วยแผน 8 นาที', 'ทำแผนที่เรื่องด้วยโน้ตสั้นต่อช่วง', 'อ่านโครงข่าว หัวข่าว และคำพูดอ้าง', 'ทำคำถาม 5 ชนิดต่อเรื่องโดยไม่อ่านซ้ำทั้งเรื่อง'],
    story: [
      'เรื่องยาวเหมือนตลาดใหญ่ ถ้าเดินทุกซอยเพื่อหามะนาวจะเสียเวลา แต่ถ้ารู้ว่าโซนผักอยู่ทางซ้าย เดินตรงไปก็เจอ',
      'เราจึงทำ**แผนที่เรื่อง** คือจดคำไทยสั้น ๆ ว่าแต่ละช่วงพูดอะไร เช่น ปัญหา วิธีแก้ ผล ข้อจำกัด แล้วให้คำถามพาเราไปช่วงที่ถูก',
      '**ข่าว** มีโครงของมันเอง ประโยคแรก (lead) บอกว่าใครทำอะไร เมื่อไร ที่ไหน ส่วนที่เหลือเป็นคำพูด เหตุผล และเสียงค้าน',
      'เวลาในบทนี้เป็น**เป้าฝึก**ที่เราตั้งเอง รอบแรกใช้เวลาเกินได้ ขอให้วิธีถูกก่อน แล้วค่อยเร็ว'
    ],
    quick: [
      'แผน 8 นาที: **คำถาม 1** + **อ่าน 3** + **ตอบ 4**',
      'อ่านตัวคำถามก่อน ยังไม่ต้องอ่านตัวเลือก ขีดชื่อ เลข คำในเครื่องหมายคำพูด',
      'จดแผนที่ช่วงละ 2 ถึง 3 คำไทย: **ปัญหา → ทางแก้ → ผล → ข้อจำกัด**',
      'เจอศัพท์ไม่รู้ให้**ข้าม** ถ้าคำถามไม่ได้ถามคำนั้น',
      'ทำ**รายละเอียด ศัพท์ คำอ้างอิง**ก่อน แล้วปิดท้ายด้วย**ใจความ อนุมาน**',
      'คำถามรายละเอียดอาจเรียงตามเรื่อง แต่**ไม่แน่เสมอ**',
      'ข้อใดเกิน 1 นาที ตัดให้เหลือสอง เลือก ทำเครื่องหมาย แล้วไปต่อ'
    ],
    formula: { label: 'แผน 8 นาที', value: 'คำถาม 1 + อ่าน 3 + ตอบ 4', note: 'เป้าฝึกต่อหนึ่งเรื่อง 5 ข้อ ไม่ใช่เวลาที่ ก.พ. กำหนด' },
    recall: [
      { label: 'skim', value: 'อ่านเร็ว**เอาภาพรวม**' },
      { label: 'scan', value: 'กวาดตา**หาจุด** เช่น ชื่อ เลข' },
      { label: 'lead', value: '**ประโยคเปิดข่าว** ใคร ทำอะไร เมื่อไร' },
      { label: 'headline', value: '**หัวข่าว** to + V1 = จะทำในอนาคต' },
      { label: 'trial', value: '**การทดลอง** (ในข่าวนโยบาย)' },
      { label: 'opponent', value: '**ผู้คัดค้าน**' }
    ],
    blocks: [
      {
        type: 'table',
        title: 'หน้าตาในข้อสอบ: เรื่องยาวหนึ่งเรื่อง',
        columns: ['เห็นอะไร', 'คืออะไร', 'ทำอย่างไร'],
        rows: [
          ['เนื้อเรื่องยาวหลายประโยค', 'บทความหรือข่าว', 'ยังไม่อ่าน ดูคำถามก่อน'],
          ['What is the passage mainly about?', 'ใจความ ตัวเลือกเป็นกลุ่มคำหรือประโยค', 'ทำท้ายชุด'],
          ['According to the article, why ...?', 'รายละเอียด ตัวเลือกเป็นเหตุผล', 'หาคำสำคัญ'],
          ['What does "it" refer to?', 'คำอ้างอิง ตัวเลือกเป็นคำนาม', 'อ่านประโยคก่อนหน้า'],
          ['What will happen if ...?', 'เงื่อนไข ตัวเลือกเป็นผล', 'หา if, unless หรือตัวเลขเกณฑ์'],
          ['Which is incorrect?', 'ข้อที่ขัดเรื่อง', 'วงคำ incorrect ตรวจทีละข้อ']
        ],
        explain: ['คำถามชุดหนึ่งราว 5 ข้อ ใช้เรื่องเดียวกัน จำนวนนี้เป็นค่าประมาณ ก.พ. ไม่ได้ประกาศจำนวนข้อรายส่วน']
      },
      {
        type: 'steps',
        title: 'วิธี 8 นาทีต่อหนึ่งเรื่อง',
        items: [
          { title: 'นาที 0 ถึง 1', desc: 'อ่าน**ตัวคำถาม** 5 ข้อ บอกชนิด (ใจความ รายละเอียด อ้างอิง ศัพท์ อนุมาน) และขีดคำชี้' },
          { title: 'นาที 1 ถึง 4', desc: 'อ่านหนึ่งรอบ ดูประโยคแรกและท้าย จดแผนที่สั้น ๆ ขีดตรง **however, but, therefore** และตัวเลข' },
          { title: 'นาที 4 ถึง 7', desc: 'ทำข้อรายละเอียด อ้างอิง และศัพท์ **กลับไปอ่านเฉพาะประโยคนั้น** กับประโยคก่อนหลัง' },
          { title: 'นาที 7 ถึง 8', desc: 'ทำใจความและอนุมานจากแผนที่ แล้วเช็กว่าชี้หลักฐานได้ทุกข้อ' },
          { title: 'ถ้าเวลาหมด', desc: 'ตัดข้อแรงเกินและข้อไม่มีในเรื่อง แล้วเลือกข้อที่เหลือ ถ้าข้อสอบไม่หักคะแนนข้อผิด อย่าเว้นว่าง' }
        ]
      },
      {
        type: 'passage',
        title: 'อุ่นเครื่องง่าย: ข่าวสั้น',
        intro: 'หัวข่าวอังกฤษใช้ to + V1 บอกสิ่งที่จะทำ และมักตัด a, the และ be ออก แต่งขึ้นเพื่อฝึก',
        kind: 'ข่าว',
        head: [{ label: 'Headline', text: 'Town to Open Free Skills Center' }],
        lines: [
          { en: 'The town of Rimna will open a free skills center in an empty school building in March, the mayor said on Friday.', th: 'เมืองริมนาจะเปิดศูนย์ทักษะฟรีในอาคารเรียนว่างในเดือนมีนาคม นายกเทศมนตรีกล่าวเมื่อวันศุกร์' },
          { en: 'It will offer courses in cooking, computer use and basic electrical work.', th: 'ศูนย์จะเปิดสอนทำอาหาร ใช้คอมพิวเตอร์ และงานไฟฟ้าพื้นฐาน' },
          { en: 'Residents who have lost their jobs in the past year will be given priority.', th: 'ผู้อยู่อาศัยที่ตกงานในปีที่ผ่านมาจะได้สิทธิก่อน', newPara: true }
        ],
        questions: []
      },
      {
        type: 'steps',
        title: 'ทำให้ดู: อ่าน lead ให้ครบ',
        intro: 'When will the center open? ศูนย์เปิดเมื่อไร · ตัวเลือก On Friday วันศุกร์ / In March เดือนมีนาคม / Last year ปีที่แล้ว / Next week สัปดาห์หน้า',
        items: [
          { title: '1 อ่านคำถาม', desc: 'ชนิดรายละเอียด คำชี้คือ **When** เมื่อไร และ **open** เปิด' },
          { title: '2 อ่านหัวข่าว', desc: 'Town to Open Free Skills Center เมืองจะเปิดศูนย์ทักษะฟรี · to + V1 บอกว่ายังไม่เกิด ตัด Last year ปีที่แล้วได้' },
          { title: '3 แกะ lead', desc: 'ใคร = the town of Rimna · ทำอะไร = open a skills center · เมื่อไร = March · ที่ไหน = empty school building · ใครพูด = the mayor' },
          { title: '4 แยกสองเวลา', desc: 'ในประโยคมี March กับ Friday · **in March** ไปกับ open เปิด ส่วน **on Friday** ไปกับ said พูด คือวันที่นายกฯ พูด' },
          { title: '5 ตอบ', desc: 'ถามวันเปิด = **In March** ส่วน Next week สัปดาห์หน้าไม่มีในข่าว' }
        ]
      },
      {
        type: 'drill',
        title: 'ฝึกต่อจากข่าวสั้น',
        intro: 'ย้อนอ่านข่าว Town to Open Free Skills Center แล้วตอบ',
        items: [
          { tag: 'ง่าย', q: 'Skills Center: "It" in sentence 2 refers to ____.', th: 'It หมายถึงอะไร · ศูนย์ทักษะ', choices: ['the mayor', 'the empty school building', 'the month of March', 'the skills center'], answer: 3, why: 'สิ่งที่เปิดสอน = **the skills center** · the mayor นายกฯ the empty school building อาคารเรียนว่างเป็นแค่สถานที่ the month of March เดือนมีนาคมเป็นเวลา ไม่ใช่สิ่งที่เปิดสอน' },
          { tag: 'กลาง', q: 'Skills Center: "priority" in sentence 3 is closest in meaning to ____.', th: 'คำว่า priority ใกล้กับ · การพิจารณาก่อน', choices: ['money', 'first consideration', 'a certificate', 'a salary'], answer: 1, why: '**first consideration** แทนใน be given ... ได้ และไม่ได้แปลว่าคนอื่นห้ามเรียน · money เงิน a certificate ใบรับรอง a salary เงินเดือน ไม่มีคำใบ้ในข่าว' }
        ]
      },
      {
        type: 'passage',
        title: 'เรื่องที่ 1 กลาง: A Cooler Market',
        intro: 'จับเวลา 8 นาที จดแผนที่เรื่อง 4 ช่วงระหว่างอ่าน แต่งขึ้นเพื่อฝึก',
        kind: 'บทความ',
        head: [{ label: 'Title', text: 'A Cooler Market' }],
        lines: [
          { en: 'In the town of Pasak, hot summer afternoons used to drive shoppers away from the old public market.', th: 'ในเมืองป่าสัก บ่ายหน้าร้อนเคยทำให้คนซื้อหนีจากตลาดสดเก่า' },
          { en: 'Under its metal roof, the temperature often climbed above 40 degrees Celsius, and vegetables wilted before they could be sold.', th: 'ใต้หลังคาเหล็ก อุณหภูมิมักเกิน 40 องศาเซลเซียส ผักเหี่ยวก่อนขายได้' },
          { en: 'Installing air conditioning was out of the question, since the building has no walls and the town had little money to spend.', th: 'ติดแอร์เป็นไปไม่ได้ เพราะอาคารไม่มีผนังและเมืองแทบไม่มีเงิน' },
          { en: 'Two years ago, a local technical college suggested a simpler answer: painting the roof white.', th: 'สองปีก่อน วิทยาลัยเทคนิคในพื้นที่เสนอทางที่ง่ายกว่า คือทาหลังคาสีขาว', newPara: true },
          { en: 'Light-colored surfaces reflect more sunlight than dark ones, so they absorb less heat.', th: 'พื้นผิวสีอ่อนสะท้อนแดดมากกว่าสีเข้ม จึงดูดความร้อนน้อยกว่า' },
          { en: 'Students and vendors did the work together over three weekends, and the town paid only for the paint.', th: 'นักศึกษาและผู้ขายช่วยกันทำสามสุดสัปดาห์ เมืองจ่ายแค่ค่าสี' },
          { en: 'The results surprised even those who had supported the idea.', th: 'ผลทำให้แม้แต่คนที่สนับสนุนยังแปลกใจ', newPara: true },
          { en: 'Average afternoon temperatures in the market dropped by six degrees, and vendors reported throwing away a third less **produce** than before.', th: 'อุณหภูมิเฉลี่ยตอนบ่ายลดลง 6 องศา ผู้ขายรายงานว่าทิ้งผักผลไม้น้อยลงหนึ่งในสาม' },
          { en: 'The method has its limits, however.', th: 'อย่างไรก็ตาม วิธีนี้มีข้อจำกัด', newPara: true },
          { en: 'A white roof gathers dust and then reflects far less light, so **it** must be washed twice a year and repainted every five years.', th: 'หลังคาขาวมีฝุ่นเกาะแล้วสะท้อนแสงน้อยลงมาก จึงต้องล้างปีละสองครั้งและทาใหม่ทุกห้าปี' },
          { en: 'Pasak has therefore set up a small maintenance fund, to which each vendor contributes 20 baht a month.', th: 'ป่าสักจึงตั้งกองทุนดูแลเล็ก ๆ ซึ่งผู้ขายแต่ละคนสมทบเดือนละ 20 บาท' },
          { en: 'Officials from two nearby towns have already visited the market to see whether the same approach could keep their schools cool.', th: 'เจ้าหน้าที่จากสองเมืองใกล้เคียงมาดูตลาดแล้ว ว่าวิธีเดียวกันจะช่วยให้โรงเรียนของตนเย็นได้ไหม' }
        ],
        questions: [
          { skill: 'รายละเอียด', q: 'Why was air conditioning NOT chosen?', th: 'ทำไมไม่ติดแอร์ · อาคารโล่งและเงินจำกัด', choices: ['Vendors disliked it.', 'The market was too small.', 'The building is open and funds were limited.', 'The college was against it.'], answer: 2, why: 'ประโยคที่ 3 หลัง since = **The building is open and funds were limited.** (no walls = open, little money = funds were limited) · ผู้ขายไม่ชอบ ตลาดเล็ก และวิทยาลัยคัดค้าน ไม่มีในเรื่อง' },
          { skill: 'อ้างอิง', q: '"it" in sentence 10 refers to ____.', th: 'it หมายถึงอะไร · หลังคาขาว', choices: ['a white roof', 'dust', 'light', 'the method'], answer: 0, why: 'สิ่งที่ถูกล้างและทาใหม่ = **a white roof** · dust ฝุ่นและ light แสงทาใหม่ไม่ได้ ส่วน the method วิธี ล้างไม่ได้' },
          { skill: 'ศัพท์', q: '"produce" in sentence 8 is closest in meaning to ____.', th: 'คำว่า produce ใกล้กับ · ผักผลไม้', choices: ['paint', 'fruit and vegetables', 'waste paper', 'profits'], answer: 1, why: 'ตลาดขายผัก และตรงนี้เป็นนาม = **fruit and vegetables** · paint สี waste paper เศษกระดาษ profits กำไร ไม่ใช่สิ่งที่เหี่ยวแล้วทิ้ง' },
          { skill: 'NOT TRUE', q: 'Which is NOT true?', th: 'ข้อใดไม่จริง · หลังคาไม่ต้องดูแลห้าปี', choices: ['Students helped paint.', 'Vendors pay into a fund.', 'Other towns are interested.', 'The roof needs no care for five years.'], answer: 3, why: 'ประโยคที่ 10 ต้องล้างปีละสองครั้ง = **The roof needs no care for five years. ไม่จริง** · นักศึกษาช่วยทา (6) ผู้ขายจ่ายเข้ากองทุน (11) เมืองอื่นสนใจ (12) จริง' },
          { skill: 'ใจความ', q: 'What is the main idea?', th: 'ใจความคืออะไร · วิธีถูกทำให้ตลาดเย็นลง แม้ต้องดูแล', choices: ['Air conditioning wastes money.', 'Schools are too hot.', 'A low-cost idea has made a market cooler, though it needs upkeep.', 'Dust damages roofs.'], answer: 2, why: '**แผนที่เรื่อง**: (1 ถึง 3) ปัญหาร้อน → (4 ถึง 6) ทาหลังคาขาว → (7 ถึง 8) ผลดี → (9 ถึง 12) ข้อจำกัดและการดูแล ข้อ **A low-cost idea ...** คลุมทั้ง 4 ช่วง · แอร์เปลืองเงิน โรงเรียนร้อน และฝุ่นทำลายหลังคา ไม่มี แคบ หรือเกินเรื่อง เช็กเร็ว: ข้อใจความที่ยาวกว่าไม่ได้ถูกเพราะยาว แต่ถูกเพราะมีทั้งผลดีและข้อจำกัดตามแผนที่' }
        ]
      },
      {
        type: 'passage',
        title: 'เรื่องที่ 2 ระดับสอบ: ข่าวรถเมล์ดึก',
        intro: 'จับเวลา 8 นาที แยกแผน เสียงค้าน และเงื่อนไขให้ได้ แต่งขึ้นเพื่อฝึก',
        kind: 'ข่าว',
        head: [{ label: 'Headline', text: 'City to Test Late-Night Buses' }],
        lines: [
          { en: 'The Lamprao city council voted on Monday to launch a six-month trial of late-night bus services, starting on 1 November.', th: 'สภาเมืองลำพร้าวลงมติวันจันทร์ให้เริ่มทดลองรถเมล์ดึกหกเดือน ตั้งแต่ 1 พฤศจิกายน' },
          { en: 'Buses on three routes linking the central station, the city hospital and the industrial zone will run every 30 minutes between 11 p.m. and 4 a.m.', th: 'รถเมล์สามสายที่เชื่อมสถานีกลาง โรงพยาบาลเมือง และเขตอุตสาหกรรม จะวิ่งทุก 30 นาที ระหว่าง 23.00 ถึง 4.00 น.' },
          { en: 'At present, city buses stop running at 10:30 p.m.', th: 'ปัจจุบันรถเมล์เมืองหยุดวิ่ง 22.30 น.' },
          { en: '"Nurses, cleaners and factory workers keep this city going at night, yet many of **them** spend a quarter of their pay on getting home," said council member Rachel Moss, who proposed the plan.', th: '"พยาบาล คนทำความสะอาด และคนงานโรงงานทำให้เมืองเดินได้ตอนกลางคืน แต่หลายคนเสียหนึ่งในสี่ของค่าจ้างไปกับการกลับบ้าน" เรเชล มอสส์ สมาชิกสภาผู้เสนอแผนกล่าว', newPara: true },
          { en: 'A single ride will cost 20 baht, the same as during the day.', th: 'ค่าโดยสารเที่ยวละ 20 บาท เท่าตอนกลางวัน' },
          { en: 'Not everyone was convinced: 15 of the 24 members voted in favor, and nine voted against.', th: 'ไม่ใช่ทุกคนเห็นด้วย จากสมาชิก 24 คน 15 คนเห็นชอบ 9 คนไม่เห็นชอบ', newPara: true },
          { en: 'Opponents argued that the 12 million baht set aside for the project would be better spent on repairing roads, and doubted that enough passengers would use the buses to **justify** the cost.', th: 'ผู้ค้านแย้งว่าเงิน 12 ล้านบาทที่กันไว้ควรใช้ซ่อมถนนมากกว่า และสงสัยว่าจะมีผู้โดยสารมากพอให้คุ้มค่าใช้จ่ายหรือไม่' },
          { en: 'In response, the council agreed on a condition: any route that carries an average of fewer than 200 passengers a night will be withdrawn when the trial ends.', th: 'สภาจึงตกลงเงื่อนไขว่า สายใดมีผู้โดยสารเฉลี่ยน้อยกว่า 200 คนต่อคืนจะถูกยกเลิกเมื่อสิ้นสุดการทดลอง', newPara: true },
          { en: 'The transport office will publish passenger figures online every month so that residents can follow the results.', th: 'สำนักงานขนส่งจะเผยแพร่ตัวเลขผู้โดยสารออนไลน์ทุกเดือนเพื่อให้ประชาชนติดตามผล' }
        ],
        questions: [
          { skill: 'รายละเอียด', q: 'What will happen to a route with an average of 150 passengers a night?', th: 'สายที่เฉลี่ย 150 คนต่อคืนจะเป็นอย่างไร · หยุดหลังทดลอง', choices: ['It will run more often.', 'It will stop after the trial.', 'Its fare will rise.', 'It will become a daytime route.'], answer: 1, why: '150 น้อยกว่า 200 ประโยคที่ 8 withdrawn = **It will stop after the trial.** · วิ่งถี่ขึ้น ขึ้นราคา และเป็นสายกลางวัน ไม่มีในข่าว · เช็กเลข: เริ่ม 1 พฤศจิกายน หกเดือน จบ**สิ้นเดือนเมษายน**' },
          { skill: 'อ้างอิง', q: '"them" in sentence 4 refers to ____.', th: 'them หมายถึงใคร · คนทำงานกลางคืน เช่น พยาบาลและคนทำความสะอาด', choices: ['council members', 'the routes', 'the city buses', 'night workers such as nurses and cleaners'], answer: 3, why: 'คนที่เสียเงินกลับบ้านคือ **night workers such as nurses and cleaners** · สมาชิกสภาเป็นคนพูด สายรถและรถเมล์ไม่ใช่คน · เช็กเลข: quarter = 1/4 = 25 เปอร์เซ็นต์' },
          { skill: 'ศัพท์', q: '"justify" in sentence 7 is closest in meaning to ____.', th: 'คำว่า justify ใกล้กับ · ทำให้คุ้ม', choices: ['make ... worthwhile', 'hide', 'reduce', 'forget'], answer: 0, why: 'คนมากพอที่จะทำให้ค่าใช้จ่าย ... = **make ... worthwhile** ระวังไม่ใช่ reduce ลด เพราะเรื่องไม่ได้พูดว่าลดต้นทุน · hide ซ่อน forget ลืม' },
          { skill: 'อนุมาน', q: 'What can be inferred?', th: 'อนุมานอะไรได้ · คนเลิกเที่ยงคืนตอนนี้นั่งรถเมล์เมืองกลับไม่ได้', choices: ['The council has approved a permanent service.', 'The council has decided to repair the roads first.', 'A worker finishing at midnight cannot take a city bus home now.', 'Night rides cost more than day rides.'], answer: 2, why: 'รถหยุด 22.30 น. ก่อนเที่ยงคืน = **A worker finishing at midnight cannot take a city bus home now.** · อนุมัติถาวรขัด trial · ซ่อมถนนก่อนเป็นแค่ความเห็นของผู้ค้านในประโยคที่ 7 · กลางคืนแพงกว่าขัดประโยคที่ 5' },
          { skill: 'ชื่อเรื่อง', q: 'What is the best title?', th: 'ชื่อเรื่องใดเหมาะที่สุด · รถเมล์ดึกได้ทดลองวิ่ง', choices: ['Nine Members Say No', 'Lamprao Repairs Its Roads', 'The Life of a Nurse', 'Night Buses Get a Trial Run'], answer: 3, why: '**แผนที่เรื่อง**: (1 ถึง 3) แผน → (4 ถึง 5) เหตุผลและราคา → (6 ถึง 7) เสียงค้าน → (8 ถึง 9) เงื่อนไขและติดตามผล · คลุมแผน เสียงค้าน และเงื่อนไข = **Night Buses Get a Trial Run** · เก้าคนไม่เห็นด้วยแคบ ซ่อมถนนและชีวิตพยาบาลไม่ใช่เรื่องหลัก · หัวข่าวแปลว่า เมืองจะทดลองรถเมล์ดึก · เช็กเลข: 15 + 9 = 24 ครบสมาชิก' }
        ]
      },
      { type: 'callout', tone: 'tip', title: 'หลังทำเสร็จ บันทึก 3 อย่าง', body: '1 **เวลา**ที่ใช้จริง 2 ข้อที่ผิดเป็น**ชนิดไหน** 3 ตัวหลอกแบบใดจับเราได้ (แคบ กว้าง สลับ ไม่มี ตรงข้าม แรงเกิน) แล้วกลับไปซ้อมเฉพาะชนิดนั้นในบทที่ 16 ถึง 18', level: 'extra' },
      {
        type: 'table',
        title: 'โครงเรื่องยาว 4 แบบ',
        columns: ['โครง', 'ลำดับ', 'คำสัญญาณ'],
        rows: [
          ['ปัญหากับทางแก้', 'ปัญหา → ทางแก้ → ผล → ข้อจำกัด', 'problem ปัญหา, solution ทางแก้, as a result ผลคือ'],
          ['เปรียบเทียบ', 'สิ่งแรก → สิ่งที่สอง → ต่างกันตรงไหน', 'while ในขณะที่, unlike ต่างจาก, on the other hand อีกด้านหนึ่ง'],
          ['ลำดับเวลา', 'ก่อน → ต่อมา → ตอนนี้', 'in 1990 ในปี, later ต่อมา, today วันนี้'],
          ['ข่าว', 'lead → รายละเอียด → คำพูด → เสียงค้าน → ขั้นต่อไป', 'said กล่าว, according to ตามที่, announced ประกาศ']
        ],
        level: 'extra'
      },
      {
        type: 'table',
        title: 'อ่านหัวข่าวอังกฤษ',
        columns: ['รูป', 'หมายถึง', 'ตัวอย่างและคำแปล'],
        rows: [
          ['V1 ปัจจุบัน', 'เพิ่งเกิด', 'Bank **Cuts** Fees ธนาคารลดค่าธรรมเนียม'],
          ['to + V1', 'จะเกิด', 'Museum **to Close** for a Year พิพิธภัณฑ์จะปิดหนึ่งปี'],
          ['V3 เดี่ยว', 'ถูกกระทำ (ตัด be)', 'Bridge **Damaged** in Storm สะพานเสียหายจากพายุ'],
          ['ตัด a, an, the', 'ประหยัดที่', 'Man Finds Lost Ring ชายพบแหวนที่หาย'],
          ['amid', 'ท่ามกลาง', 'Prices Rise **Amid** Drought ราคาขึ้นท่ามกลางภัยแล้ง']
        ],
        note: 'ดูให้ดี Damaged ในหัวข่าวเป็น V3 ถูกกระทำ ไม่ใช่ V2 กริยาอดีต',
        level: 'extra'
      },
      {
        type: 'table',
        title: 'ศัพท์จากสองเรื่อง',
        columns: ['คำ', 'แปล', 'ใช้กับ'],
        rows: [
          ['drive away', 'ทำให้หนีไป', 'drive customers away ทำให้ลูกค้าหนี'],
          ['out of the question', 'เป็นไปไม่ได้', 'A raise is out of the question. ขึ้นเงินเดือนเป็นไปไม่ได้'],
          ['reflect / absorb', 'สะท้อน / ดูดซับ', 'reflect light สะท้อนแสง'],
          ['contribute to', 'สมทบ มีส่วนช่วย', 'contribute to a fund สมทบกองทุน'],
          ['launch', 'เริ่มเปิดตัว', 'launch a service เริ่มบริการ'],
          ['in favor / against', 'เห็นด้วย / คัดค้าน', 'vote in favor ลงมติเห็นชอบ'],
          ['set aside', 'กันไว้', 'set aside money กันเงินไว้'],
          ['withdraw', 'ถอน ยกเลิก', 'withdraw a service ยกเลิกบริการ'],
          ['upkeep', 'การดูแลรักษา', 'ใกล้กับ maintenance']
        ],
        level: 'extra'
      },
      {
        type: 'table',
        title: 'แผนแบ่งเวลาทั้งวิชา (เป้าฝึก)',
        columns: ['ส่วน', 'จำนวนข้อโดยประมาณ', 'เป้าเวลาฝึก'],
        rows: [
          ['Grammar และคำศัพท์', 'ราว 10 ข้อ', '10 นาที ข้อละ 1 นาที'],
          ['บทสนทนา', 'ราว 5 ข้อ', '5 นาที'],
          ['เอกสารสั้น', 'ราว 5 ข้อ', '6 นาที'],
          ['บทความหรือข่าว', 'ราว 5 ข้อ', '8 นาที'],
          ['ตรวจทาน', 'ข้อที่ทำเครื่องหมาย', '4 นาที']
        ],
        note: 'รวม 25 ข้อ 33 นาที เป็นเป้าขั้นเร็วหลังฝึกแล้ว เริ่มต้นให้ใช้แผน 45 นาทีในบทที่ 1 ก่อน ทั้งสองแผนตั้งเองเพื่อฝึก จำนวนข้อโดยประมาณ ก.พ. ไม่ได้ประกาศจำนวนข้อรายส่วน',
        level: 'extra'
      }
    ],
    traps: [
      { wrong: 'ต้องแปลครบทุกคำก่อนตอบ', right: 'อ่านเอา**แผนที่** แล้วกลับไปละเอียดเฉพาะประโยคที่ถาม' },
      { wrong: 'วันที่คนพูดคือวันที่เหตุการณ์เกิด', right: 'the mayor said **on Friday** คือวันพูด ส่วนเหตุการณ์ดูเวลาที่ติดกับกริยา เช่น open **in March**' },
      { wrong: 'คำพูดของคนในข่าวคือความเห็นผู้เขียน', right: 'เป็นความเห็นของ**คนพูด** ผู้เขียนข่าวแค่รายงาน' },
      { wrong: 'trial แปลว่าการพิจารณาคดีเสมอ', right: 'ในข่าวนโยบาย **trial** = **การทดลองใช้**' },
      { wrong: 'ติดข้อเดียวก็ต้องสู้จนได้', right: 'เกิน 1 นาทีให้ตัด เลือก **ทำเครื่องหมาย** แล้วไปต่อ' }
    ],
    check: [
      { q: 'แผน 8 นาทีแบ่งอย่างไร', a: '**คำถาม 1 อ่าน 3 ตอบ 4** นาที' },
      { q: 'skim ต่างจาก scan อย่างไร', a: 'skim เอา**ภาพรวม** scan หา**จุด**' },
      { q: 'lead ของข่าวบอกอะไร', a: '**ใคร ทำอะไร เมื่อไร ที่ไหน**' },
      { q: 'หัวข่าว Museum to Close แปลว่าอะไร', a: 'พิพิธภัณฑ์**จะปิด** (อนาคต)' },
      { q: 'withdraw a service แปลว่าอะไร', a: '**ยกเลิกบริการ**' },
      { q: 'ข้อใดทำหลังสุด', a: '**ใจความและอนุมาน** เพราะต้องเห็นทั้งเรื่อง' }
    ],
    quiz: [
      {
        q: 'ย้อนอ่านบทความ A Cooler Market (เรื่องที่ 1 ในบทนี้): Who first suggested painting the roof white?',
        choices: ['The market vendors', 'A technical college', 'Officials from nearby towns', 'A paint company in Pasak'],
        answer: 1,
        why: 'คำถาม: ใครเสนอทาหลังคาขาวก่อน ประโยค 4 a local technical college suggested · ผู้ขายช่วยทา เจ้าหน้าที่เมืองใกล้มาดูทีหลัง บริษัทสีไม่มีในเรื่อง'
      },
      {
        q: 'ย้อนอ่านบทความ A Cooler Market (เรื่องที่ 1 ในบทนี้): How much does one vendor contribute to the fund in a year?',
        choices: ['20 baht', '120 baht', '200 baht', '240 baht'],
        answer: 3,
        why: 'คำถาม: ผู้ขายหนึ่งคนสมทบปีละเท่าไร เดือนละ 20 × 12 = 240 · 20 คือหนึ่งเดือน 120 คือหกเดือน 200 คือสิบเดือน'
      },
      {
        q: 'ย้อนอ่านข่าว City to Test Late-Night Buses (เรื่องที่ 2 ในบทนี้): Why did some council members oppose the plan?',
        choices: ['They wanted the money spent on roads.', 'They thought the fare was too low for passengers.', 'They wanted buses to run all day.', 'They wanted more than three routes.'],
        answer: 0,
        why: 'คำถาม: ทำไมบางคนคัดค้าน ประโยค 7 ควรใช้เงินซ่อมถนนมากกว่า · ค่าโดยสารต่ำ รถวิ่งทั้งวัน และเพิ่มสายรถไม่มีในเรื่อง'
      },
      {
        q: 'ย้อนอ่านข่าว City to Test Late-Night Buses (เรื่องที่ 2 ในบทนี้): A route averages exactly 200 passengers a night. According to the condition, it ___.',
        choices: ['must be withdrawn', 'will double its fare', 'does not have to be withdrawn', 'will run during the day only'],
        answer: 2,
        why: 'แปล: สายหนึ่งเฉลี่ย 200 คนพอดี ตามเงื่อนไขยกเลิกเมื่อ fewer than 200 (น้อยกว่า 200) 200 พอดีจึงไม่ต้องยกเลิก · ขึ้นราคาและวิ่งเฉพาะกลางวันไม่มีในเรื่อง'
      },
      {
        q: 'What does this headline mean? (ข้อมูลสมมติ) "Old Theater to Become Art School"',
        choices: ['The theater has been an art school for years.', 'The theater will be turned into an art school.', 'The art school will buy an old theater soon.', 'The theater was built by an art school.'],
        answer: 1,
        why: 'แปลหัวข่าว: โรงละครเก่าจะกลายเป็นโรงเรียนศิลปะ to + V1 บอกอนาคต ข้อหนึ่งและสี่เป็นอดีต ข้อสามเพิ่มเรื่องซื้อซึ่งไม่มี'
      },
      {
        q: '(ข้อมูลสมมติ) "The city will plant 500 trees this year, the mayor announced on Tuesday. The first 100 will be planted in June." How many trees will be left to plant after June if no others are planted that month?',
        choices: ['100', '500', '600', '400'],
        answer: 3,
        why: 'แปล: เมืองจะปลูก 500 ต้นปีนี้ นายกฯ ประกาศวันอังคาร 100 ต้นแรกปลูกเดือนมิถุนายน เหลือ 500 − 100 = 400 · 100 คือชุดแรก 500 คือทั้งหมด 600 คือบวกกัน'
      }
    ],
    summary: 'เรื่องยาวใช้**แผนที่และนาฬิกา** อ่านคำถาม 1 นาที อ่านเรื่อง 3 นาที ตอบ 4 นาที ทำจุดเล็กก่อนภาพใหญ่ และทุกคำตอบต้อง**ชี้หลักฐาน**ได้'
  },
  {
    slug: 'kp-english-review',
    chapterNo: 20,
    sectionType: 'quick_review',
    title: 'โน้ตทบทวนก่อนสอบ',
    kicker: 'บทที่ 20 · รวมทุกส่วนในที่เดียว',
    heroTitle: 'โน้ตทบทวนก่อนสอบ',
    lead: 'เห็นช่องว่างแล้วรู้ว่าต้องถามอะไรตัวเอง ทบทวนครบทุกส่วนในหน้าเดียว',
    goals: ['เห็นตัวเลือกแล้วบอกเรื่องที่ถามได้ใน 5 วินาที', 'ใช้ตารางตัดสินใจแทนการเดา', 'จำสัญญาณ tense คำเชื่อม และคำสุภาพ', 'มีลำดับทำบทสนทนาและบทอ่าน'],
    story: [
      'วิชาอังกฤษเต็ม **50** คะแนน ผ่านที่ร้อยละ **50** คือ 25 คะแนน ถ้า 25 ข้อ ข้อละ 2 คะแนน ต้องถูกอย่างน้อย **13** ข้อ',
      'โครงโดยประมาณคือ บทสนทนา 5 คำศัพท์ 5 ไวยากรณ์ 5 และอ่าน 10 ข้อ **ก.พ. ไม่ได้ประกาศจำนวนข้อรายส่วน** จึงอย่าทิ้งส่วนใดทั้งส่วน',
      'วิธีใช้หน้านี้: อ่านตารางทีละเรื่อง ปิดช่องขวา ลองตอบเอง ช่องที่ตอบไม่ได้คือเรื่องที่กลับไปอ่านในบทเต็ม',
      'วันสอบทำข้อที่รู้ก่อน ข้อที่ไม่รู้ให้ตัดตัวเลือกแล้วเลือก **ถ้าไม่หักคะแนนข้อผิด** อย่าเว้นว่าง'
    ],
    quick: [
      'ดู**ตัวเลือก**ก่อน: คำเดียวกันคนละรูป = ไวยากรณ์ · คนละคำ = คำศัพท์',
      'หลัง modal ใช้ **V1** · หลังบุพบทใช้ **V-ing** · หลัง have ที่เป็นกริยาช่วยใช้ **V3**',
      'หลัง **when, if, as soon as** พูดอนาคตใช้ **present** ไม่ใช่ will',
      '**because / although** + ประโยค · **because of / despite** + นาม',
      'who คน · which สิ่งของ · whose เจ้าของ · **what** = สิ่งที่ (ไม่มีนามข้างหน้า)',
      'บทสนทนา: อ่าน**บรรทัดก่อนและหลัง**ช่องว่าง แล้วดูหน้าที่ของประโยค',
      'Do you mind ...? ถ้ายอม ตอบ **No, not at all.**',
      'บทอ่าน: ทุกคำตอบต้อง**ชี้ประโยคหลักฐาน**ได้'
    ],
    formula: { label: 'เส้นผ่าน', value: '25 จาก 50 คะแนน = 13 จาก 25 ข้อ', note: 'เมื่อคิดข้อละ 2 คะแนน 12 ข้อได้ 24 ยังไม่ถึง 13 ข้อได้ 26' },
    recall: [
      { label: 'V1 / V2 / V3', value: 'รูปพื้นฐาน / **อดีต** / **รูปหลัง have, be**' },
      { label: 'modal', value: '**can, will, must, should** + V1' },
      { label: 'clause', value: 'กลุ่มคำที่มี**ประธาน + กริยา**' },
      { label: 'phrase', value: 'กลุ่มคำที่**ไม่มีกริยาแท้**' },
      { label: 'gerund', value: '**V-ing** ที่ทำหน้าที่เป็นนาม' },
      { label: 'infinitive', value: '**to + V1**' }
    ],
    blocks: [
      {
        type: 'table',
        title: 'หน้าตาในข้อสอบ: ข้อนี้ถามอะไร',
        columns: ['เห็นตัวเลือกเป็น', 'ถามเรื่อง', 'ดูอะไรต่อ'],
        rows: [
          ['goes / went / has gone', 'tense กาล', 'คำบอกเวลา และกริยาอื่นในประโยค'],
          ['signed / was signed / signing', 'passive ถูกกระทำ', 'ประธานทำเองหรือถูกทำ'],
          ['to go / going / go', 'gerund, infinitive, V1', 'คำหน้าช่องว่าง'],
          ['who / which / whose / where', 'relative คำเชื่อมขยายนาม', 'นามข้างหน้า และสิ่งที่ขาดข้างหลัง'],
          ['because / although / despite', 'conjunction คำเชื่อม', 'ข้างหลังเป็นประโยคหรือนาม'],
          ['in / on / at / by', 'preposition บุพบท', 'คำนามที่ตามหลัง'],
          ['care / careful / carefully', 'ชนิดคำ', 'ที่นั่งในประโยค'],
          ['ประโยคพูด 4 ประโยค', 'บทสนทนา', 'บรรทัดบอกสถานการณ์ แล้วดูก่อนและหลังช่องว่าง'],
          ['ชื่อเรื่อง เหตุผล หรือ to + V1 หลังบทอ่าน', 'reading', 'ชนิดของคำถาม แล้วหาหลักฐาน'],
          ['คนละคำ ความหมายต่างกัน', 'คำศัพท์', 'บวกหรือลบ คำใบ้ และคำคู่']
        ],
        explain: ['ใช้เวลา 5 วินาทีบอกเรื่องให้ได้ก่อน ค่อยเริ่มคิด']
      },
      {
        type: 'table',
        title: 'สัญญาณ tense',
        columns: ['สัญญาณ', 'ใช้รูป', 'ตัวอย่างและคำแปล'],
        rows: [
          ['every, usually, often, กำหนดการ', 'present simple: V1 / V1 + s', 'The office **opens** at 8:30. สำนักงานเปิด 8.30 น.'],
          ['now, at the moment', 'am/is/are + V-ing', 'She **is talking** to a visitor now. เธอกำลังคุยกับผู้มาติดต่อ'],
          ['since + จุดเริ่ม, for + ระยะเวลา, already, yet, so far', 'has/have + V3', 'He **has worked** here since 2020. เขาทำงานที่นี่ตั้งแต่ 2020'],
          ['yesterday, ago, last, in 2019', 'past simple: V2', 'They **moved** here last year. พวกเขาย้ายมาปีที่แล้ว'],
          ['when + V2 แทรกเหตุยาว', 'was/were + V-ing', 'I **was typing** when the lights went out. ฉันกำลังพิมพ์ตอนไฟดับ'],
          ['เหตุที่เกิดก่อนอดีตอีกเหตุ', 'had + V3', 'The train **had left** when we arrived. รถไฟออกไปแล้วตอนเรามาถึง'],
          ['คำทำนาย ตัดสินใจ สัญญา / แผน', 'will + V1 / be going to + V1', 'I **will help** you. ฉันจะช่วย · We **are going to move** next month. เราวางแผนย้ายเดือนหน้า'],
          ['by + เวลาอนาคต (เสร็จก่อน)', 'will have + V3', 'By Friday, we **will have finished**. ภายในวันศุกร์เราจะเสร็จแล้ว'],
          ['when, if, until, as soon as + อนาคต', 'ประโยคนั้นใช้ present', 'I will call when he **arrives**. ฉันจะโทรเมื่อเขามาถึง']
        ],
        note: 'by the time = ก่อนหรือเมื่อถึงเวลาที่ ไม่ได้แปลว่าประมาณ'
      },
      {
        type: 'table',
        title: 'wh-words และคำเชื่อมขยายนาม',
        columns: ['คำ', 'ใช้เมื่อ', 'ตัวอย่างและคำแปล'],
        rows: [
          ['who', 'คน เป็นประธาน (หรือกรรมแบบพูด)', 'The man **who** called is here. ชายที่โทรมาอยู่ที่นี่'],
          ['whom', 'คน เป็นกรรม ตามด้วยประธานใหม่', 'The man **whom** John met is here. ชายที่จอห์นพบอยู่ที่นี่'],
          ['which / that', 'which สิ่งของ · that คนหรือสิ่งของ (ไม่ใช้หลังจุลภาคหรือบุพบท)', 'The form **which** you sent is blank. แบบที่คุณส่งว่างเปล่า'],
          ['whose + นาม', 'ของใคร', 'The girl **whose** bag was stolen is crying. เด็กหญิงที่กระเป๋าถูกขโมยกำลังร้องไห้'],
          ['where + ประโยคครบ', 'ที่ซึ่ง', 'The town **where** I work is small. เมืองที่ฉันทำงานเล็ก'],
          ['when + ประโยคครบ', 'เวลาที่', 'Monday is the day **when** we meet. จันทร์คือวันที่เราประชุม'],
          ['why / how', 'เหตุผล / วิธี', 'Tell me **why** he left. บอกฉันว่าทำไมเขาไป · I know **how** it works. ฉันรู้ว่ามันทำงานอย่างไร'],
          ['what', 'สิ่งที่ ไม่มีนามข้างหน้า', '**What** she said was true. สิ่งที่เธอพูดเป็นความจริง']
        ],
        explain: ['คำถามตัดสิน where หรือ which คือ **ประโยคหลังขาดประธานหรือกรรมไหม** ถ้าขาดใช้ which เช่น the town which the minister visited เมืองที่รัฐมนตรีเยือน (visited ขาดกรรม)']
      },
      {
        type: 'table',
        title: 'คำเชื่อม แยกตามความหมายและสิ่งที่ตามหลัง',
        columns: ['ความหมาย', 'ตามด้วยประโยค', 'ตามด้วยนาม / V-ing'],
        rows: [
          ['เพราะ', 'because, since, as', 'because of, due to'],
          ['แม้ว่า', 'although, though, even though', 'despite, in spite of'],
          ['ระหว่าง', 'while', 'during (+ นาม)'],
          ['จนกว่า', 'until', 'until (+ เวลา)'],
          ['ก่อน / หลัง', 'before, after', 'before, after'],
          ['เพื่อ', 'so that (+ ประธาน + can/will/could)', 'for (+ นาม) · แต่ to / in order to + V1'],
          ['ถ้าไม่', 'unless (= if ... not)', 'without'],
          ['ดังนั้น', 'so · therefore (หลัง ; หรือ .)', 'as a result of = ผลจาก'],
          ['อย่างไรก็ตาม / นอกจากนี้', 'however / moreover (หลัง ; หรือ .)', 'in addition to = นอกเหนือจาก']
        ],
        note: 'Although it rained, we went. แม้ฝนตกเราก็ไป = Despite the rain, we went. (ไม่ใส่ but ซ้ำกับ although)'
      },
      {
        type: 'table',
        title: 'บทสนทนา: ประโยคสุภาพและคำตอบ',
        columns: ['ได้ยิน', 'ทำหน้าที่', 'ตอบ'],
        rows: [
          ['Could you ...? / Would you ...? ช่วย ... ได้ไหม', 'ขอร้อง', 'Certainly. ได้เลย · ขอของหรือยืม: Sure. Here you are. ได้ นี่ค่ะ'],
          ['Would / Do you mind + V-ing? รังเกียจไหม', 'ขอร้อง', 'ยอม: No, not at all. ไม่เลย · ไม่ยอม: I\'m sorry, but ... ขอโทษแต่'],
          ['Do you mind if I + V1? รังเกียจไหมถ้าฉัน ...', 'ขออนุญาต', 'ให้ทำ: No, not at all. Go ahead. ไม่เลย เชิญ · ไม่ให้: I\'m sorry, but ... ขอโทษแต่'],
          ['Would you like ...? / Shall I ...? ต้องการไหม / ให้ฉัน ... ไหม', 'เสนอ', 'Yes, please. ค่ะ · That\'s very kind of you. ใจดีมาก · No, thanks. ไม่เป็นไร'],
          ['Shall we ...? / Why don\'t we ...? / How about + V-ing?', 'ชวน', 'Good idea. ความคิดดี · I\'d love to, but ... อยากแต่'],
          ['May / Can I ...? ขอ ... ได้ไหม', 'ขออนุญาต', 'Go ahead. เชิญ · I\'m afraid you can\'t. เกรงว่าไม่ได้'],
          ['Thank you. ขอบคุณ', 'ขอบคุณ', 'You\'re welcome. ยินดี · My pleasure. ด้วยความยินดี'],
          ['I\'m sorry. ขอโทษ', 'ขอโทษ', 'That\'s all right. ไม่เป็นไร · Never mind. ช่างเถอะ'],
          ['May I speak to ...? ขอสายคุณ', 'โทรศัพท์', 'Speaking. พูดอยู่ · Hold on, please. ถือสายรอ · Can I take a message? ฝากข้อความไหม'],
          ['How long / How often / How far / What ... like', 'ระยะเวลา / ความถี่ / ระยะทาง / ลักษณะ', 'About five days. ราว 5 วัน · Once a week. สัปดาห์ละครั้ง · Two kilometers. สองกิโล · It\'s quiet. เงียบ']
        ],
        explain: ['ลำดับทำ: บรรทัดก่อนถามหรือทำอะไร → บรรทัดหลังรับต่อจากอะไร → เลือกข้อที่**เชื่อมทั้งสองด้าน**']
      },
      {
        type: 'table',
        title: 'กุญแจคำถามบทอ่าน',
        columns: ['คำถาม', 'ไปหาที่', 'ตัดอะไร'],
        rows: [
          ['main idea / mainly about ใจความ', 'หัว ท้าย หลัง however คำซ้ำ', 'แคบเกิน กว้างเกิน'],
          ['best title ชื่อเรื่อง', 'ย่อจากใจความ', 'ชื่อที่แตะช่วงเดียว'],
          ['purpose จุดประสงค์', 'Subject, I am writing to, should, please', 'ประโยคมารยาทเปิดเรื่อง'],
          ['From / To / Who wrote ผู้ส่ง ผู้รับ', 'หัวเอกสาร ชื่อท้าย Dear', 'สลับผู้ส่งกับผู้รับ'],
          ['When / How much / Why รายละเอียด', 'คำสำคัญ ชื่อ เลข', 'วันหรือเลขของเรื่องอื่น'],
          ['refers to คำอ้างอิง', 'นามก่อนหน้าที่เข้าจำนวน แล้วแทนกลับ', 'นามใกล้แต่ไม่สมเหตุผล'],
          ['closest in meaning ศัพท์', 'คำใบ้รอบข้าง แทนในประโยค', 'ความหมายคุ้นแต่ไม่เข้าเรื่อง'],
          ['TRUE / NOT TRUE / NOT mentioned', 'ตรวจทีละข้อ ใส่เครื่องหมาย', 'คำแรงเกิน all, never'],
          ['inferred / implied อนุมาน', 'ต้องจริงจากหลักฐาน', 'อาจจริง แต่ชี้ไม่ได้']
        ]
      },
      {
        type: 'steps',
        title: 'ทำให้ดู: ข้อ wh ระดับสอบ',
        intro: '____ surprised us most was the low price. สิ่งที่ทำให้เราแปลกใจที่สุดคือราคาต่ำ · ตัวเลือก That / Which / What / Who',
        items: [
          { title: '1 ดูตัวเลือก', desc: 'ทั้งสี่คำเป็น wh-word หรือ that จึงถามเรื่อง**คำเชื่อม** ไม่ใช่ความหมายศัพท์' },
          { title: '2 ดูหน้าช่อง', desc: 'ช่องอยู่ต้นประโยค **ไม่มีนามข้างหน้า** ให้ขยาย' },
          { title: '3 ดูหลังช่อง', desc: 'surprised us **ขาดประธาน** คำที่เติมต้องเป็นประธานของ surprised และแปลว่าสิ่งที่' },
          { title: '4 ทดสอบ', desc: 'That ไม่เติมส่วนที่ขาด · Which ใช้ขยายนามข้างหน้าซึ่งไม่มี · Who เป็นคน แต่ราคาไม่ใช่คน → **What** = สิ่งที่' },
          { title: 'เช็กเร็ว', desc: 'แทนคำตอบแล้วอ่านทั้งประโยคหนึ่งรอบ ถามว่า**รูปถูก** และ **ความหมายไปได้**ไหม' }
        ]
      },
      {
        type: 'drill',
        title: 'ซ้อม: ง่าย กลาง ระดับสอบ',
        intro: 'ดูตัวเลือกก่อน บอกเรื่องที่ถาม แล้วดูคำก่อนและหลังช่อง',
        items: [
          { tag: 'ง่าย', q: 'Please send the form ____ Friday.', th: 'โปรดส่งแบบภายในวันศุกร์', choices: ['since', 'into', 'of', 'by'], answer: 3, why: 'ตัวเลือกเป็นบุพบท ต้องการกำหนดเส้นตาย → **by** ไม่เกิน · since ตั้งแต่ into เข้าไปใน of ของ ไม่เข้า' },
          { tag: 'กลาง', q: 'The results ____ next week.', th: 'ผลจะถูกประกาศสัปดาห์หน้า', choices: ['announce', 'will be announced', 'announced', 'are announcing'], answer: 1, why: 'เรื่อง passive และเวลา · next week = อนาคต ผลประกาศตัวเองไม่ได้ ต้องถูกประกาศ → **will be announced** · announce และ are announcing แปลว่าผลเป็นผู้ประกาศเอง announced เป็นอดีต' },
          { tag: 'ระดับสอบ', q: 'A: The copier is out of paper. B: ____ A: Thanks, that saves me a trip downstairs.', th: 'A: เครื่องถ่ายไม่มีกระดาษ B: ฉันจะเอาขึ้นมาให้ A: ขอบคุณ ไม่ต้องลงไปเอง', choices: ['I\'ll bring some up for you.', 'Is it new?', 'I bought a book.', 'Yes, it copies well.'], answer: 0, why: 'บรรทัดหลัง A ขอบคุณและไม่ต้องลงไป B จึงต้องเสนอช่วย = **I\'ll bring some up for you.** · ใหม่ไหม ฉันซื้อหนังสือ และถ่ายดี ไม่ทำให้ A ต้องขอบคุณ' }
        ]
      },
      {
        type: 'table',
        title: 'ข้อนี้ถามอะไร: อีก 2 แบบ',
        columns: ['เห็นตัวเลือกเป็น', 'ถามเรื่อง', 'ดูอะไรต่อ'],
        rows: [
          ['is / are / has / have', 'agreement ประธานกับกริยา', 'ประธานจริงเอกพจน์หรือพหูพจน์'],
          ['big / bigger / biggest', 'comparison เปรียบเทียบ', 'than, the, as ... as']
        ],
        level: 'extra'
      },
      {
        type: 'table',
        title: 'คู่คำ และประธานกับกริยา',
        columns: ['คู่หรือคำหน้า', 'กติกา', 'ตัวอย่างและคำแปล'],
        rows: [
          ['both A and B', 'กริยาพหูพจน์', 'Both the clerk and the driver **are** here. ทั้งเสมียนและคนขับอยู่ที่นี่'],
          ['either A or B / neither A nor B', 'กริยาตามตัวใกล้ (B)', 'Neither the forms nor the letter **has** arrived. ทั้งแบบและจดหมายยังไม่มา'],
          ['not only A but also B', 'กริยาตามตัวใกล้ (B)', 'Not only the guests but also the host **was** late. ไม่ใช่แค่แขก เจ้าภาพก็สาย'],
          ['whether A or B', 'ไม่ว่าจะ ... หรือ', 'I do not know **whether** to stay **or** leave. ไม่รู้จะอยู่หรือไป'],
          ['together with / as well as', 'กริยาตามตัวแรก', 'The chief, as well as his aides, **is** here. หัวหน้าพร้อมผู้ช่วยอยู่ที่นี่'],
          ['each / every / everyone', 'เอกพจน์', 'Each of the rooms **has** a fan. แต่ละห้องมีพัดลม'],
          ['the number of / a number of', 'เอกพจน์ / พหูพจน์', 'The number of visitors **is** high. จำนวนผู้มาสูง · A number of visitors **are** waiting. ผู้มาหลายคนกำลังรอ']
        ],
        level: 'extra'
      },
      {
        type: 'table',
        title: 'คำหน้า และกริยาที่ตาม',
        columns: ['คู่หรือคำหน้า', 'กติกา', 'ตัวอย่างและคำแปล'],
        rows: [
          ['enjoy, avoid, finish, mind, suggest', '+ V-ing', 'Would you mind **waiting**? รังเกียจรอไหม'],
          ['decide, plan, hope, agree, want', '+ to V1', 'We decided **to move**. เราตัดสินใจย้าย'],
          ['make, let + กรรม', '+ V1', 'He let me **leave** early. เขาให้ฉันกลับก่อน'],
          ['remember / stop / forget / try', 'ได้ทั้งคู่ ความหมายต่าง', 'He stopped **smoking**. เลิกสูบ · He stopped **to smoke**. หยุดเพื่อสูบ'],
          ['used to / be used to', '+ V1 เคยทำ / + V-ing ชินกับ', 'I used to **drive**. เคยขับ · I am used to **driving**. ชินกับการขับ']
        ],
        level: 'extra'
      },
      {
        type: 'table',
        title: 'บทสนทนา: เพิ่มอีก 4 แบบ',
        columns: ['ได้ยิน', 'ทำหน้าที่', 'ตอบ'],
        rows: [
          ['Is this seat taken? มีคนนั่งไหม', 'ถามที่ว่าง', 'ว่าง: No, it\'s free. ไม่มี ว่าง · ไม่ว่าง: Yes, it is. มีคนแล้ว'],
          ['What does she look like? หน้าตาอย่างไร', 'ถามรูปร่าง', 'She is tall. เธอสูง · ต่างจาก What is she like? นิสัยเป็นอย่างไร'],
          ['I passed! / I failed. / I\'m ill.', 'ข่าวดี / ร้าย / ป่วย', 'Congratulations! ยินดีด้วย · I\'m sorry to hear that. เสียใจด้วย · Get well soon. หายไว ๆ'],
          ['Could you say that again? พูดอีกทีได้ไหม', 'ขอให้ทวน', 'Of course. I said ... ได้ ฉันบอกว่า']
        ],
        level: 'extra'
      },
      {
        type: 'table',
        title: 'กริยาที่ต้องจำเป็นชุด',
        columns: ['ตามด้วย', 'กริยา', 'ตัวอย่างและคำแปล'],
        rows: [
          ['V-ing', 'avoid, enjoy, admit, deny, keep, finish, delay, postpone, mind, miss, dislike, quit, risk', 'He denied **taking** the key. เขาปฏิเสธว่าเอากุญแจไป'],
          ['V-ing', 'suggest, practise, recall, complete, consider, discuss, look forward to', 'I look forward to **seeing** you. ฉันตั้งตารอพบคุณ'],
          ['to + V1', 'agree, refuse, decide, plan, hope, want, need, learn, promise, afford, expect', 'We cannot afford **to wait**. เรารอไม่ได้'],
          ['allow / advise / permit', '+ คน + to V1 · ไม่มีคน + V-ing · passive + to V1', 'They allow us **to park**. ให้เราจอด · They allow **parking**. ให้จอด · We are allowed **to park**. เราได้รับอนุญาตให้จอด'],
          ['let / make / help', 'let, make + กรรม + V1 · help + กรรม + V1 หรือ to V1', 'She helped me **carry** it. เธอช่วยฉันยก · passive: He was made **to wait**. เขาถูกให้รอ'],
          ['modal / ought to', '+ V1', 'You ought to **rest**. คุณควรพัก']
        ],
        level: 'extra'
      },
      {
        type: 'table',
        title: 'จุดเล็ก: ประธาน กริยา เปรียบเทียบ',
        columns: ['เรื่อง', 'กติกา', 'ตัวอย่างและคำแปล'],
        rows: [
          ['ประธานนับไม่ได้', 'rain, furniture, information + เอกพจน์', 'The furniture **is** new. เฟอร์นิเจอร์ใหม่'],
          ['tense แล้วตามด้วยประธาน', 'เลือกเวลา แล้วเลือก has/have, was/were', 'Two members **have** resigned since May. สมาชิกสองคนลาออกตั้งแต่พฤษภาคม'],
          ['nobody / everyone', 'เอกพจน์', 'Nobody **is allowed** to enter. ไม่มีใครได้รับอนุญาตให้เข้า'],
          ['have / get + ของ + V3', 'ให้คนอื่นทำให้', 'I had my car **repaired**. ฉันเอารถไปซ่อม'],
          ['หลัง be', 'V3 ถูกทำ · V-ing กำลังทำ · adjective บอกสภาพ', 'It is **closed**. ปิดอยู่ · He is **closing** it. เขากำลังปิด · It is **open**. เปิดอยู่'],
          ['by + ผู้ทำ', 'บอกว่าใครทำใน passive', 'It was signed **by** the chief. หัวหน้าเป็นผู้ลงนาม'],
          ['one of the + ขั้นสุด + นามพหูพจน์', 'กริยาเอกพจน์', 'One of the oldest **towns** is here. เมืองเก่าแก่ที่สุดเมืองหนึ่งอยู่ที่นี่'],
          ['ห้ามเปรียบเทียบซ้อน', 'ไม่ใช้ more cheaper', 'This is **cheaper**. อันนี้ถูกกว่า'],
          ['สะกด -er', 'big bigger · easy easier · large larger', 'a **bigger** room ห้องใหญ่กว่า']
        ],
        level: 'extra'
      },
      {
        type: 'table',
        title: 'จุดเล็ก: คำเชื่อม และบุพบท',
        columns: ['เรื่อง', 'กติกา', 'ตัวอย่างและคำแปล'],
        rows: [
          ['หน้าช่องว่างเป็นคน', 'ตามด้วยกริยา = who · ประธานใหม่ + กริยาที่ขาดกรรม = whom/who · นามที่เป็นของคนนั้น = whose', 'the woman **whose** son won ผู้หญิงที่ลูกชายชนะ'],
          ['จุลภาค', 'มี comma ใช้ who/which ไม่ใช้ that', 'Our office, **which** opened in May, is small. สำนักงานเราซึ่งเปิดพฤษภาคมเล็ก'],
          ['how', 'how + to V1 หรือประโยค', 'Show me **how to apply**. บอกวิธีสมัครหน่อย'],
          ['within / between / among', 'ภายในระยะ / ระหว่างสอง / ในกลุ่ม', '**within** two days ภายในสองวัน · **between** A and B ระหว่าง A กับ B · **among** the staff ในหมู่พนักงาน'],
          ['วัน + ช่วงของวัน', 'ใช้ on', '**on** Monday morning เช้าวันจันทร์ · **on** 5 May วันที่ 5 พฤษภาคม'],
          ['toward / with / about', 'ไปทาง / ด้วยเครื่องมือ / เกี่ยวกับ', 'cut **with** a knife ตัดด้วยมีด · walk **toward** the gate เดินไปทางประตู']
        ],
        level: 'extra'
      },
      {
        type: 'table',
        title: 'บทสนทนา: ชนิดคำถามและคำตอบ',
        columns: ['เห็น', 'ตอบแนวไหน', 'ตัวอย่างและคำแปล'],
        rows: [
          ['Yes/No: Do / Is / Have / Can ...?', 'ตอบด้วยกริยาช่วยเดียวกัน', 'Have you paid? จ่ายหรือยัง Yes, I **have**. จ่ายแล้ว'],
          ['What / Who / Where / When', 'สิ่ง / คน / ที่ / เวลา', 'Where is it? อยู่ที่ไหน On the second floor. ชั้นสอง'],
          ['Why / Which / Whose / How come', 'เหตุผล / เลือก / เจ้าของ / ทำไม', 'How come you are late? ทำไมสาย I missed the bus. ตกรถ'],
          ['How much / many / old', 'ราคาหรือปริมาณ / จำนวน / อายุ', 'How many copies? กี่ชุด Three, please. สามชุด'],
          ['มีคำตอบ ให้เลือกคำถาม', 'ดูชนิดคำตอบแล้วถามกลับ', 'Every two weeks. ทุกสองสัปดาห์ ← **How often** do you meet? ประชุมบ่อยแค่ไหน']
        ],
        level: 'extra'
      },
      {
        type: 'table',
        title: 'บทสนทนา: 11 สถานการณ์',
        columns: ['เห็น', 'ตอบแนวไหน', 'ตัวอย่างและคำแปล'],
        rows: [
          ['ทักทาย / ลา', 'greet / leave', 'How are you? สบายดีไหม Fine, thanks. สบายดี · See you. แล้วเจอกัน Take care. ดูแลตัวเองนะ'],
          ['แนะนำตัว / แนะนำให้ทำ', 'introduce / advise', 'This is Mali. นี่มะลิ Nice to meet you. ยินดีที่รู้จัก · You should rest. ควรพัก'],
          ['นัดหมาย / สัมภาษณ์', 'appointment / interview', 'Is Monday convenient? จันทร์สะดวกไหม · Tell me about yourself. เล่าเรื่องคุณ'],
          ['โทรศัพท์ / ถามทาง / การจราจร', 'phone / directions / traffic', 'Go straight and turn left. ตรงไปเลี้ยวซ้าย · I was stuck in traffic. รถติด'],
          ['ร้านค้า / ร้านอาหาร', 'shop / restaurant', 'Can I try it on? ลองได้ไหม · Are you ready to order? สั่งได้หรือยัง'],
          ['โรงแรม / สนามบิน / วันหยุด', 'hotel / airport / holiday', 'I have a reservation. ฉันจองไว้ · Window or aisle? ริมหน้าต่างหรือทางเดิน · How was your holiday? วันหยุดเป็นไงบ้าง'],
          ['เช่าห้อง', 'renting a room', 'Is electricity included in the rent? ค่าเช่ารวมค่าไฟไหม No, it is extra. ไม่รวม คิดเพิ่ม']
        ],
        level: 'extra'
      },
      {
        type: 'table',
        title: 'กลุ่มคำที่ต้องแยก',
        columns: ['กลุ่ม', 'ต่างกันอย่างไร', 'ตัวอย่างและคำแปล'],
        rows: [
          ['client / customer / consumer', 'ลูกค้าบริการวิชาชีพ / ผู้ซื้อ / ผู้บริโภค', 'The lawyer met her **client**. ทนายพบลูกความ'],
          ['advise / suggest / recommend', 'advise คน + to V1 · suggest + V-ing · recommend + V-ing หรือคน + to V1', 'She suggested **leaving** early. เธอเสนอให้ออกเร็ว'],
          ['terminate / suspend', 'ยุติถาวร / ระงับชั่วคราว', 'Service is **suspended** until Monday. ระงับบริการถึงวันจันทร์'],
          ['temporary / permanent', 'ชั่วคราว / ถาวร', 'a **temporary** office สำนักงานชั่วคราว'],
          ['terms / conditions', 'ข้อกำหนดในสัญญา / เงื่อนไข', 'Read the **terms and conditions**. อ่านข้อกำหนดและเงื่อนไข'],
          ['breach / comply with', 'ฝ่าฝืน / ปฏิบัติตาม', 'All staff must **comply with** the rules. พนักงานต้องปฏิบัติตามกฎ'],
          ['เกษตร', 'crop พืชผล, harvest เก็บเกี่ยว, livestock ปศุสัตว์, irrigation ชลประทาน', 'Farmers **harvest** rice in November. ชาวนาเกี่ยวข้าวเดือนพฤศจิกายน']
        ],
        level: 'extra'
      },
      {
        type: 'table',
        title: 'Passive ถูกกระทำ รูปหลัก',
        columns: ['เวลา', 'รูป', 'ตัวอย่างและคำแปล'],
        rows: [
          ['ปัจจุบัน', 'am/is/are + V3', 'The hall **is cleaned** daily. หอประชุมถูกทำความสะอาดทุกวัน'],
          ['กำลังทำ', 'is/are being + V3', 'The road **is being repaired**. ถนนกำลังถูกซ่อม'],
          ['อดีต', 'was/were + V3', 'The bridge **was built** in 2023. สะพานถูกสร้างปี 2023'],
          ['ทำแล้ว', 'has/have been + V3', 'The fee **has been paid**. ค่าธรรมเนียมจ่ายแล้ว'],
          ['อนาคต / modal', 'will/must/can be + V3', 'Bags **must be checked**. กระเป๋าต้องถูกตรวจ'],
          ['กริยาที่ไม่มีกรรม', 'rise, happen, arrive ไม่มี passive · open ได้ทั้งสองแบบ', 'Prices **rose**. ราคาขึ้น · The shop **opened** at nine. ร้านเปิดเก้าโมง · It **was opened** by the mayor. นายกเทศมนตรีเป็นผู้เปิด']
        ],
        level: 'extra'
      },
      {
        type: 'table',
        title: 'If-clause ประโยคเงื่อนไข',
        columns: ['แบบ', 'รูป if → ผล', 'ตัวอย่างและคำแปล'],
        rows: [
          ['0 จริงเสมอ', 'V1 → V1', 'If you heat ice, it **melts**. ถ้าให้ความร้อนน้ำแข็ง มันละลาย'],
          ['1 อนาคตเป็นไปได้', 'V1 → will + V1', 'If it rains, we **will move** indoors. ถ้าฝนตกเราจะย้ายเข้าใน'],
          ['2 ไม่จริงตอนนี้', 'V2 (were) → would + V1', 'If I were you, I **would wait**. ถ้าฉันเป็นคุณ ฉันจะรอ'],
          ['3 ไม่จริงในอดีต', 'had + V3 → would have + V3', 'If he had left earlier, he **would have caught** the bus. ถ้าเขาออกเร็วกว่านี้ เขาคงทันรถ'],
          ['unless', '= if ... not', '**Unless** you hurry, you will be late. ถ้าไม่รีบจะสาย']
        ],
        level: 'extra'
      },
      {
        type: 'table',
        title: 'เปรียบเทียบ',
        columns: ['สัญญาณ', 'รูป', 'ตัวอย่างและคำแปล'],
        rows: [
          ['as ... as', 'คำเดิม', 'as **fast** as the old one เร็วเท่าอันเก่า'],
          ['than', '-er หรือ more', 'happier, easier, narrower (สองพยางค์เติม -er ได้) · more useful มีประโยชน์กว่า'],
          ['the ... of / in', '-est หรือ most', 'the **most qualified** of all เหมาะสมที่สุดในทั้งหมด'],
          ['much / far / a little', 'หน้าคำเปรียบเทียบ', '**much** cheaper ถูกกว่ามาก (ไม่ใช้ very cheaper)'],
          ['ไม่สม่ำเสมอ', 'good better best · bad worse worst', 'far farther/further ไกลกว่า'],
          ['the + เปรียบเทียบ, the + เปรียบเทียบ', 'ยิ่ง ... ยิ่ง', '**The sooner, the better.** ยิ่งเร็วยิ่งดี']
        ],
        level: 'extra'
      },
      {
        type: 'table',
        title: 'บุพบท เวลา สถานที่ การเคลื่อนที่',
        columns: ['คำ', 'ใช้กับ', 'ตัวอย่างและคำแปล'],
        rows: [
          ['at', 'เวลา จุด', 'at 9:30 เวลา 9.30 · at night ตอนกลางคืน · at the bus stop ที่ป้ายรถ'],
          ['on', 'วัน วันที่ พื้นผิว ชั้น', 'on Monday วันจันทร์ · on 1 October · on the third floor ชั้นสาม'],
          ['in', 'เดือน ปี ช่วงเวลา ในพื้นที่', 'in June · in 2025 · in the morning ตอนเช้า · in the city ในเมือง'],
          ['เทศกาลและสุดสัปดาห์', 'ใช้ได้หลายแบบ', 'at Christmas ช่วงคริสต์มาส · on Christmas Day วันคริสต์มาส · at/on the weekend ตามสำเนียง'],
          ['by', 'ไม่เกิน / โดยพาหนะ / ด้วยการ', 'by Friday ภายในศุกร์ · by bus โดยรถเมล์ · by working hard ด้วยการทำงานหนัก (by ไม่ได้แปลว่า passive เสมอ)'],
          ['until', 'ต่อเนื่องถึง', 'open until 6 p.m. เปิดถึงหกโมงเย็น'],
          ['for / since / during', 'ระยะเวลา / จุดเริ่ม / ระหว่าง', 'for two hours นานสองชั่วโมง · since May ตั้งแต่พฤษภาคม · during the meeting ระหว่างประชุม'],
          ['to / into / through / across', 'ไปที่ / เข้าไปใน / ทะลุ / ข้าม', 'walk across the road เดินข้ามถนน'],
          ['คำคู่', 'จำเป็นชุด', 'responsible for รับผิดชอบ · interested in สนใจ · familiar with คุ้นเคย · apply for สมัคร · depend on ขึ้นกับ']
        ],
        level: 'extra'
      },
      {
        type: 'table',
        title: 'ชนิดคำและส่วนของคำ',
        columns: ['ชนิด / ส่วน', 'ท้ายคำหรือหน้าคำ', 'ตัวอย่างและคำแปล'],
        rows: [
          ['noun คำนาม', '-tion -ment -ness -ity -ance', 'decision การตัดสินใจ, payment การจ่าย, kindness ความใจดี'],
          ['adjective คุณศัพท์', '-ful -less -ous -able -ive -al', 'useful มีประโยชน์, careless สะเพร่า'],
          ['adverb กริยาวิเศษณ์', '-ly เป็นส่วนใหญ่', 'quickly อย่างรวดเร็ว · แต่ friendly เป็นมิตร, costly แพง เป็น adjective'],
          ['verb กริยา', '-ize -ify -en', 'organize จัด, simplify ทำให้ง่าย, widen ขยาย'],
          ['ปฏิเสธ / ผิดวิธี', 'un- in- il- im- ir- dis- = ไม่ · mis- = ผิด', 'unsafe ไม่ปลอดภัย, illegal ผิดกฎหมาย, misuse ใช้ผิด'],
          ['เวลาและจำนวน', 'pre- post- re- over- under-', 'prepay จ่ายก่อน, postpone เลื่อน, reopen เปิดใหม่, overdue เกินกำหนด'],
          ['-ed / -ing', 'รู้สึก / ทำให้รู้สึก', 'a bored listener คนฟังที่เบื่อ · a boring talk การบรรยายที่น่าเบื่อ']
        ],
        note: 'คำลงท้าย -ed อาจเป็น V2, V3 หรือ adjective ดูตำแหน่งก่อน',
        level: 'extra'
      },
      {
        type: 'table',
        title: 'ศัพท์: วิธีตัดสินและคำที่ไปด้วยกัน',
        columns: ['กลุ่ม', 'คำ', 'แปล'],
        rows: [
          ['วิธี', 'บวกหรือลบ → คำใบ้ → คำคู่ → แทนกลับ', 'ตัดคำที่ชนิดหรือทิศความหมายไม่ตรงก่อน'],
          ['คำคู่ collocation', 'make a decision · take a break · do research · pay attention · meet a deadline', 'ตัดสินใจ · พัก · วิจัย · สนใจฟัง · ทำทันกำหนด'],
          ['สำนักงาน', 'attach, submit, approve, postpone, verify, agenda, minutes', 'แนบ ส่ง อนุมัติ เลื่อน ตรวจยืนยัน วาระ รายงานการประชุม'],
          ['เอกสาร', 'receipt, confidential, deadline, compulsory, optional', 'ใบเสร็จ ลับ กำหนดส่ง บังคับ ไม่บังคับ'],
          ['คน', 'colleague, supervisor, applicant, retire, resign', 'เพื่อนร่วมงาน หัวหน้า ผู้สมัคร เกษียณ ลาออก'],
          ['ธุรกิจ', 'revenue, profit, loss, supplier, invoice, refund', 'รายรับ กำไร ขาดทุน ผู้จัดหาสินค้า ใบแจ้งหนี้ คืนเงิน'],
          ['ข่าว', 'launch, propose, oppose, predict, decline, soar', 'เริ่ม เสนอ คัดค้าน ทำนาย ลดลง พุ่งขึ้น'],
          ['ภัยพิบัติ', 'flood, drought, landslide, evacuate, shelter, relief', 'น้ำท่วม แล้ง ดินถล่ม อพยพ ที่พักพิง ความช่วยเหลือ'],
          ['คล้ายเสียง คล้ายรูป', 'advise (v.) / advice (n.) · affect (v.) / effect (n.) · receipt / recipe', 'แนะนำ / คำแนะนำ · กระทบ / ผล · ใบเสร็จ / สูตรอาหาร']
        ],
        level: 'extra'
      },
      {
        type: 'table',
        title: 'กริยาตามด้วย to หรือ -ing ต่างกันอย่างไร',
        columns: ['กริยา', '+ V-ing', '+ to V1'],
        rows: [
          ['remember', 'จำได้ว่าทำแล้ว: I remember **locking** the door. จำได้ว่าล็อกแล้ว', 'อย่าลืมทำ: Remember **to lock** the door. อย่าลืมล็อก'],
          ['forget', 'ลืมว่าเคยทำ: I will never forget **meeting** her. ไม่มีวันลืมที่ได้พบเธอ', 'ลืมทำ: I forgot **to call**. ลืมโทร'],
          ['stop', 'เลิกทำ: Stop **talking**. หยุดพูด', 'หยุดเพื่อทำ: We stopped **to rest**. หยุดเพื่อพัก'],
          ['try', 'ลองวิธี: Try **restarting** it. ลองเปิดใหม่ดู', 'พยายาม: He tried **to lift** it. พยายามยก']
        ],
        level: 'extra'
      }
    ],
    traps: [
      { wrong: 'เห็น next week ต้องใช้ will ทุกประโยค', right: 'ในประโยคหลัง **when / if / as soon as** ใช้ **present** เช่น when he comes next week' },
      { wrong: 'หลังนามสถานที่ใช้ where เสมอ', right: 'ถ้าประโยคหลัง**ขาดกรรมหรือประธาน** ใช้ **which / that**' },
      { wrong: 'ประธานเป็นสิ่งของ ต้องใช้ passive', right: 'ดูว่า**ถูกทำหรือทำเอง** Prices rose. ราคาขึ้น ไม่ใช่ passive' },
      { wrong: 'ยอมให้ทำ ตอบ Yes ต่อ Do you mind', right: 'ยอม = **No, not at all.** เพราะ mind แปลว่ารังเกียจ' },
      { wrong: 'คำสองพยางค์ใช้ more ทุกคำ', right: 'happy, easy, narrow ใช้ **-er** ได้ คือ happier, easier, narrower' },
      { wrong: 'ไม่รู้คำตอบก็เว้นไว้', right: 'ตัดตัวเลือกแล้ว**เลือกหนึ่งข้อ** เมื่อข้อสอบไม่หักคะแนนข้อผิด' }
    ],
    check: [
      { q: 'ต้องถูกกี่ข้อจาก 25 ถึงผ่านร้อยละ 50', a: 'อย่างน้อย **13** ข้อ เมื่อข้อละ 2 คะแนน' },
      { q: 'despite ตามด้วยอะไร', a: '**คำนามหรือ V-ing**' },
      { q: 'what ต่างจาก which ตรงไหน', a: '**what** ไม่มีนามข้างหน้า แปลว่าสิ่งที่' },
      { q: 'neither A nor B กริยาตามตัวไหน', a: '**B ตัวที่ใกล้กริยา**' },
      { q: 'will have + V3 ใช้เมื่อไร', a: 'จะ**เสร็จก่อน**เวลาหนึ่งในอนาคต' },
      { q: 'stop to rest แปลว่าอะไร', a: '**หยุดเพื่อพัก**' },
      { q: 'บทสนทนาต้องอ่านบรรทัดไหน', a: '**ก่อนและหลัง**ช่องว่าง' }
    ],
    quiz: [
      {
        q: 'We will start the meeting as soon as the chairman ___.',
        choices: ['will arrive', 'arrived', 'arrives', 'is going to arrive'],
        answer: 2,
        why: 'แปล: เราจะเริ่มประชุมทันทีที่ประธานมาถึง หลัง as soon as พูดอนาคตใช้ present simple = arrives · will และ is going to ไม่ใช้ในส่วนนี้ arrived เป็นอดีต'
      },
      {
        q: '___ the long delay, the passengers stayed calm.',
        choices: ['Although', 'Despite', 'Because', 'Even though'],
        answer: 1,
        why: 'แปล: แม้ล่าช้านาน ผู้โดยสารยังสงบ ข้างหลังเป็นนาม the long delay จึงใช้ Despite · Although, Because และ Even though ต้องตามด้วยประโยค'
      },
      {
        q: 'The village ___ the minister visited last month has a new clinic.',
        choices: ['where', 'whose', 'when', 'which'],
        answer: 3,
        why: 'แปล: หมู่บ้านที่รัฐมนตรีเยือนเดือนที่แล้วมีคลินิกใหม่ visited ขาดกรรม จึงใช้ which · where ใช้เมื่อประโยคหลังครบ whose ต้องมีนามตาม when ใช้กับเวลา'
      },
      {
        q: 'A: Would you mind closing the door? B: ___ A: Thanks. It was getting noisy.',
        choices: ['Not at all.', 'Yes, I would mind it very much.', 'It is a wooden door.', 'The same to you.'],
        answer: 0,
        why: 'แปล: รังเกียจปิดประตูไหม ... ขอบคุณ เสียงเริ่มดังแล้ว A ขอบคุณแสดงว่า B ยอม Not at all = ไม่รังเกียจ · ข้อสองปฏิเสธ ข้อสามบอกชนิดประตู ข้อสี่ใช้ตอบคำอวยพร'
      },
      {
        q: 'Our company made a huge ___ last year, so all employees received a bonus.',
        choices: ['loss', 'mistake', 'complaint', 'profit'],
        answer: 3,
        why: 'แปล: บริษัทเราได้กำไรมากปีที่แล้ว พนักงานทุกคนจึงได้โบนัส so บอกผลดี ต้องเป็น profit กำไร · loss ขาดทุน mistake ความผิดพลาด complaint คำร้องเรียน เป็นลบทั้งหมด'
      },
      {
        q: '(ข้อมูลสมมติ) "The gym will no longer accept cash from 1 June. Members without a bank card may pay at the post office next door." What is the notice mainly about?',
        choices: ['A new post office', 'A change in payment methods', 'The cost of joining a gym', 'Opening hours in June this year'],
        answer: 1,
        why: 'แปล: ตั้งแต่ 1 มิถุนายน ฟิตเนสไม่รับเงินสดแล้ว สมาชิกที่ไม่มีบัตรจ่ายที่ไปรษณีย์ข้าง ๆ เรื่องหลักคือเปลี่ยนวิธีจ่าย · ไปรษณีย์เป็นแค่รายละเอียด ราคาและเวลาเปิดไม่มี'
      }
    ],
    summary: 'ดูตัวเลือกบอก**เรื่องที่ถาม** ใช้ตารางตัดสิน แล้ว**แทนกลับอ่านทั้งประโยค** บทสนทนาดูก่อนและหลัง บทอ่านต้องชี้หลักฐาน เป้าคืออย่างน้อย **13 จาก 25 ข้อ**'
  }
];
