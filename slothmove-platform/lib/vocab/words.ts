// Sample flashcards used before the full data is built (and as a fallback). The real cards are built by
// scripts/vocab/build-vocab.mjs into public/vocab/*.json. Meanings, examples and notes are written by SlothMove.
import type { VocabWord } from './types';
export * from './types';

export const WORDS: VocabWord[] = [
  // งานและที่ทำงาน
  {
    id: 'apply', emoji: '📝', tip: 'ใบสมัคร = **application** คำเดียวกับ **แอป** ในมือถือ', word: 'apply', pos: 'v.', level: 'B1', theme: 'work', ipa: '/əˈplaɪ/', th: 'สมัคร, ยื่นขอ; ใช้กับ',
    ex: { en: 'She applied for a job at the city office.', th: 'เธอสมัครงานที่สำนักงานเขต' },
    forms: 'apply → applied → applied → applying', formsNote: 'ลงท้าย y หลังพยัญชนะ เปลี่ยน y เป็น i แล้วเติม ed',
    family: [{ w: 'application', pos: 'n.', th: 'ใบสมัคร, การสมัคร' }, { w: 'applicant', pos: 'n.', th: 'ผู้สมัคร' }],
    pairs: [{ p: 'apply for + สิ่งที่ขอ', ex: 'apply for a visa ยื่นขอวีซ่า' }, { p: 'apply to + หน่วยงาน / ใช้กับ', ex: 'This rule applies to all staff. กฎนี้ใช้กับพนักงานทุกคน' }],
    confuse: '**applicant** คือคน ส่วน **application** คือเอกสารหรือการสมัคร',
    more: { en: 'All applicants must submit a copy of their ID card.', th: 'ผู้สมัครทุกคนต้องยื่นสำเนาบัตรประชาชน' }
  },
  {
    id: 'available', emoji: '✅', tip: 'avail (ใช้ได้) + **able** (ได้) → พร้อมให้ใช้ = ว่าง, มีให้', word: 'available', pos: 'adj.', level: 'A2', theme: 'work', ipa: '/əˈveɪləbl/', th: 'ว่าง, มีให้ใช้, หาได้',
    ex: { en: 'Is the manager available this afternoon?', th: 'บ่ายนี้ผู้จัดการว่างไหม' },
    family: [{ w: 'availability', pos: 'n.', th: 'การมีอยู่, ความพร้อม' }, { w: 'unavailable', pos: 'adj.', th: 'ไม่ว่าง, ไม่มี' }],
    pairs: [{ p: 'available for + คน/งาน', ex: 'available for an interview ว่างสำหรับสัมภาษณ์' }, { p: 'available to + V1', ex: 'available to start next week พร้อมเริ่มสัปดาห์หน้า' }],
    more: { en: 'The form is available on our website.', th: 'แบบฟอร์มมีให้ดาวน์โหลดบนเว็บไซต์ของเรา' }
  },
  {
    id: 'department', emoji: '🏢', tip: 'depart (แยกออก) + ment → ส่วนที่แยกออกมา = **แผนก**', word: 'department', pos: 'n.', level: 'A2', theme: 'work', ipa: '/dɪˈpɑːtmənt/', th: 'แผนก, ฝ่าย, กรม',
    ex: { en: 'He works in the finance department.', th: 'เขาทำงานในฝ่ายการเงิน' },
    pairs: [{ p: 'head of department', ex: 'หัวหน้าแผนก' }, { p: 'department store', ex: 'ห้างสรรพสินค้า' }],
    more: { en: 'The Department of Water Resources opened a new office.', th: 'กรมทรัพยากรน้ำเปิดสำนักงานใหม่' }
  },
  {
    id: 'employ', emoji: '👷', tip: '**-ee** คนถูกจ้าง (employee) · **-er** คนจ้าง (employer)', word: 'employ', pos: 'v.', level: 'B1', theme: 'work', ipa: '/ɪmˈplɔɪ/', th: 'จ้าง (ทำงาน)',
    ex: { en: 'The company employs about 200 people.', th: 'บริษัทจ้างพนักงานประมาณ 200 คน' },
    forms: 'employ → employed → employed → employing', formsNote: 'ลงท้าย y หลังสระ เติม ed ได้เลย ไม่เปลี่ยน y',
    family: [{ w: 'employee', pos: 'n.', th: 'ลูกจ้าง, พนักงาน' }, { w: 'employer', pos: 'n.', th: 'นายจ้าง' }, { w: 'employment', pos: 'n.', th: 'การจ้างงาน' }, { w: 'unemployed', pos: 'adj.', th: 'ตกงาน' }],
    confuse: '**-ee** คือคนที่ถูกกระทำ (employee ลูกจ้าง) ส่วน **-er** คือคนที่ทำ (employer นายจ้าง)'
  },
  {
    id: 'salary', emoji: '💸', loan: 'เงินเดือน ภาษาคนทำงานเรียก **ซาลารี่แมน** (มนุษย์เงินเดือน)', word: 'salary', pos: 'n.', level: 'B1', theme: 'work', ipa: '/ˈsæləri/', th: 'เงินเดือน',
    ex: { en: 'Her salary is paid at the end of each month.', th: 'เงินเดือนของเธอจ่ายทุกสิ้นเดือน' },
    pairs: [{ p: 'a high / low salary', ex: 'เงินเดือนสูง / ต่ำ' }, { p: 'a salary increase', ex: 'การขึ้นเงินเดือน' }],
    confuse: '**salary** จ่ายเป็นรายเดือน ส่วน **wage** จ่ายเป็นรายวันหรือรายชั่วโมง'
  },
  {
    id: 'arrange', emoji: '🗂️', tip: 'ar (ไปยัง) + **range** (แถว) → จัดให้เป็นแถว = **จัด, นัด**', word: 'arrange', pos: 'v.', level: 'A2', theme: 'work', ipa: '/əˈreɪndʒ/', th: 'จัดการ, นัดหมาย, จัดเรียง',
    ex: { en: 'Can you arrange a meeting for Friday?', th: 'คุณช่วยนัดประชุมวันศุกร์ได้ไหม' },
    forms: 'arrange → arranged → arranged → arranging', formsNote: 'ลงท้าย e เติมแค่ d และตัด e ก่อนเติม ing',
    family: [{ w: 'arrangement', pos: 'n.', th: 'การจัดเตรียม, ข้อตกลง' }],
    pairs: [{ p: 'arrange + to V1', ex: 'We arranged to meet at 9. เรานัดกันว่าจะพบตอน 9 โมง' }, { p: 'make arrangements', ex: 'จัดเตรียมการ' }]
  },
  {
    id: 'responsible', emoji: '🙋', tip: '**response** (ตอบ) → คนที่ต้องตอบได้เมื่อมีปัญหา = **รับผิดชอบ**', word: 'responsible', pos: 'adj.', level: 'B1', theme: 'work', ipa: '/rɪˈspɒnsəbl/', th: 'รับผิดชอบ',
    ex: { en: 'Who is responsible for this project?', th: 'ใครรับผิดชอบโครงการนี้' },
    family: [{ w: 'responsibility', pos: 'n.', th: 'ความรับผิดชอบ' }, { w: 'irresponsible', pos: 'adj.', th: 'ไม่รับผิดชอบ' }],
    pairs: [{ p: 'be responsible for + นาม/V-ing', ex: 'responsible for checking the documents รับผิดชอบการตรวจเอกสาร' }],
    confuse: 'ใช้ **for** เสมอ ไม่ใช่ responsible ~~of~~'
  },
  {
    id: 'experience', emoji: '🧭', tip: 'ex (ออก) + peri (ลอง) → ออกไปลองมาแล้ว = **ประสบการณ์**', word: 'experience', pos: 'n./v.', level: 'A2', theme: 'work', ipa: '/ɪkˈspɪəriəns/', th: 'ประสบการณ์; ประสบ, พบเจอ',
    ex: { en: 'Do you have any experience in sales?', th: 'คุณมีประสบการณ์ด้านการขายไหม' },
    family: [{ w: 'experienced', pos: 'adj.', th: 'มีประสบการณ์' }, { w: 'inexperienced', pos: 'adj.', th: 'ไม่มีประสบการณ์' }],
    confuse: 'ประสบการณ์ทำงานโดยรวม **นับไม่ได้** (much experience) แต่เหตุการณ์ที่ได้เจอแต่ละครั้ง **นับได้** (a great experience)',
    more: { en: 'Many cities experienced heavy rain last week.', th: 'หลายเมืองเจอฝนตกหนักเมื่อสัปดาห์ที่แล้ว' }
  },
  // เงินและการซื้อขาย
  {
    id: 'afford', emoji: '🚗', tip: 'อะ-**ฟอร์ด** → มีเงิน**พอ**ซื้อรถ**ฟอร์ด**ไหม = มีเงินพอจ่าย', word: 'afford', pos: 'v.', level: 'B1', theme: 'money', ipa: '/əˈfɔːd/', th: 'มีเงินพอจะซื้อ, สามารถจ่ายได้',
    ex: { en: 'We can’t afford a new car this year.', th: 'ปีนี้เราไม่มีเงินพอจะซื้อรถใหม่' },
    family: [{ w: 'affordable', pos: 'adj.', th: 'ราคาที่จ่ายไหว' }],
    pairs: [{ p: 'can / can’t afford + นาม', ex: 'can’t afford the rent จ่ายค่าเช่าไม่ไหว' }, { p: 'afford + to V1', ex: 'can’t afford to lose this job เสียงานนี้ไม่ได้' }],
    confuse: 'มักใช้กับ **can / can’t / could** เกือบทุกครั้ง'
  },
  {
    id: 'cost', emoji: '🏷️', loan: '**คอสต์** ต้นทุน (คนทำธุรกิจพูดกัน)', word: 'cost', pos: 'n./v.', level: 'A1', theme: 'money', ipa: '/kɒst/', th: 'ราคา, ค่าใช้จ่าย; มีราคา',
    ex: { en: 'How much does this bag cost?', th: 'กระเป๋าใบนี้ราคาเท่าไร' },
    forms: 'cost → cost → cost → costing', irregular: true, formsNote: 'สามช่องเหมือนกัน',
    family: [{ w: 'costly', pos: 'adj.', th: 'แพง, เสียหายมาก' }],
    pairs: [{ p: 'the cost of + นาม', ex: 'the cost of living ค่าครองชีพ' }],
    confuse: '**costly** ลงท้าย -ly แต่เป็น adjective ไม่ใช่ adverb'
  },
  {
    id: 'receive', emoji: '📥', tip: 're (กลับ) + ceive (รับ) → รับเข้ามาที่ตัว = **ได้รับ**', word: 'receive', pos: 'v.', level: 'A2', theme: 'money', ipa: '/rɪˈsiːv/', th: 'ได้รับ',
    ex: { en: 'Did you receive my email?', th: 'คุณได้รับอีเมลของฉันไหม' },
    forms: 'receive → received → received → receiving',
    family: [{ w: 'receipt', pos: 'n.', th: 'ใบเสร็จ' }, { w: 'reception', pos: 'n.', th: 'แผนกต้อนรับ' }, { w: 'receiver', pos: 'n.', th: 'ผู้รับ' }],
    confuse: 'สะกด **ei** หลัง c (rec**ei**ve, rec**ei**pt) และ receipt ไม่ออกเสียง p'
  },
  {
    id: 'borrow', emoji: '🤲', tip: '**borrow** ยืมเข้ามา ↔ **lend** ให้ยืมออกไป', word: 'borrow', pos: 'v.', level: 'A2', theme: 'money', ipa: '/ˈbɒrəʊ/', th: 'ยืม',
    ex: { en: 'Can I borrow your pen?', th: 'ขอยืมปากกาหน่อยได้ไหม' },
    pairs: [{ p: 'borrow + ของ + from + คน', ex: 'borrow money from the bank กู้เงินจากธนาคาร' }],
    confuse: '**borrow** ยืมเข้ามา (ผู้ยืมเป็นประธาน) ส่วน **lend** ให้ยืมออกไป (lend me your pen)'
  },
  {
    id: 'pay', emoji: '💳', loan: '**พร้อมเพย์** (PromptPay) = พร้อมจ่าย', word: 'pay', pos: 'v./n.', level: 'A1', theme: 'money', ipa: '/peɪ/', th: 'จ่าย; ค่าจ้าง',
    ex: { en: 'You can pay by card or in cash.', th: 'คุณจ่ายด้วยบัตรหรือเงินสดก็ได้' },
    forms: 'pay → paid → paid → paying', irregular: true, formsNote: 'ไม่ใช่ payed',
    family: [{ w: 'payment', pos: 'n.', th: 'การชำระเงิน' }],
    pairs: [{ p: 'pay for + สิ่งที่ซื้อ', ex: 'pay for the tickets จ่ายค่าตั๋ว' }, { p: 'pay by card / in cash', ex: 'จ่ายด้วยบัตร / เงินสด' }]
  },
  {
    id: 'increase', emoji: '📈', tip: 'in (เข้า) + crease (โต) → โตขึ้น = **เพิ่มขึ้น** · ตรงข้าม **de**crease (ลง)', word: 'increase', pos: 'v./n.', level: 'B1', theme: 'money', ipa: '/ɪnˈkriːs/', th: 'เพิ่มขึ้น; การเพิ่มขึ้น',
    ex: { en: 'Prices increased by 5% last year.', th: 'ราคาเพิ่มขึ้น 5% เมื่อปีที่แล้ว' },
    pairs: [{ p: 'increase by + จำนวนที่เพิ่ม', ex: 'increase by 10% เพิ่มขึ้น 10%' }, { p: 'an increase in + สิ่งที่เพิ่ม', ex: 'an increase in sales ยอดขายที่เพิ่มขึ้น' }],
    confuse: 'ตรงข้ามคือ **decrease** และใช้ทั้งทำเองได้ (Prices increased.) และมีคนทำ (They increased prices.)'
  },
  // การเดินทาง
  {
    id: 'arrive', emoji: '🛬', tip: 'ar (ถึง) + rive (ฝั่ง เหมือน river) → เรือถึงฝั่ง = **มาถึง**', word: 'arrive', pos: 'v.', level: 'A1', theme: 'travel', ipa: '/əˈraɪv/', th: 'มาถึง',
    ex: { en: 'The train arrives at 6:30.', th: 'รถไฟมาถึงเวลา 6:30' },
    family: [{ w: 'arrival', pos: 'n.', th: 'การมาถึง, ขาเข้า' }],
    pairs: [{ p: 'arrive at + สถานที่เล็ก', ex: 'arrive at the station มาถึงสถานี' }, { p: 'arrive in + เมือง/ประเทศ', ex: 'arrive in Chiang Mai มาถึงเชียงใหม่' }],
    confuse: 'ไม่ใช้ arrive ~~to~~ และใช้ passive ไม่ได้ (ไม่มี was arrived)'
  },
  {
    id: 'delay', emoji: '⏳', loan: '**รถไฟดีเลย์** = รถไฟล่าช้า', word: 'delay', pos: 'n./v.', level: 'B1', theme: 'travel', ipa: '/dɪˈleɪ/', th: 'ความล่าช้า; ทำให้ช้า, เลื่อน',
    ex: { en: 'Our flight was delayed by two hours.', th: 'เที่ยวบินของเราล่าช้าสองชั่วโมง' },
    forms: 'delay → delayed → delayed → delaying',
    pairs: [{ p: 'delay + V-ing', ex: 'delay making a decision เลื่อนการตัดสินใจ' }, { p: 'without delay', ex: 'ทันที, โดยไม่ชักช้า' }]
  },
  {
    id: 'luggage', emoji: '🧳', tip: '**ลัก**-กิจ → ระวังโจร**ลัก**กระเป๋าเดินทาง', word: 'luggage', pos: 'n.', level: 'A2', theme: 'travel', ipa: '/ˈlʌɡɪdʒ/', th: 'กระเป๋าเดินทาง, สัมภาระ',
    ex: { en: 'Please do not leave your luggage unattended.', th: 'กรุณาอย่าทิ้งสัมภาระไว้โดยไม่มีคนดูแล' },
    confuse: '**นับไม่ได้** ไม่เติม s ถ้าจะนับใช้ a piece of luggage / two bags'
  },
  {
    id: 'reserve', emoji: '🎫', loan: 'ป้าย **Reserved** บนโต๊ะร้านอาหาร = โต๊ะนี้จองแล้ว', word: 'reserve', pos: 'v.', level: 'B1', theme: 'travel', ipa: '/rɪˈzɜːv/', th: 'จอง, สำรอง',
    ex: { en: 'I’d like to reserve a table for four.', th: 'ฉันอยากจองโต๊ะสำหรับสี่คน' },
    family: [{ w: 'reservation', pos: 'n.', th: 'การจอง' }],
    pairs: [{ p: 'make a reservation', ex: 'ทำการจอง' }],
    confuse: 'ความหมายเดียวกับ **book** (book a room = reserve a room)'
  },
  {
    id: 'abroad', emoji: '🌏', tip: 'a + **broad** (กว้าง) → ออกไปที่กว้าง ๆ = **ต่างประเทศ**', word: 'abroad', pos: 'adv.', level: 'A2', theme: 'travel', ipa: '/əˈbrɔːd/', th: 'ต่างประเทศ',
    ex: { en: 'She has never travelled abroad.', th: 'เธอไม่เคยไปต่างประเทศ' },
    confuse: 'เป็น adverb จึง **ไม่มี to** หน้า: go abroad (ไม่ใช่ go ~~to~~ abroad)'
  },
  {
    id: 'cancel', emoji: '❌', loan: '**แคนเซิล** = ยกเลิก', word: 'cancel', pos: 'v.', level: 'A2', theme: 'travel', ipa: '/ˈkænsl/', th: 'ยกเลิก',
    ex: { en: 'The concert was cancelled because of the storm.', th: 'คอนเสิร์ตถูกยกเลิกเพราะพายุ' },
    forms: 'cancel → cancelled → cancelled → cancelling', formsNote: 'แบบอังกฤษซ้ำ l (cancelled) แบบอเมริกันไม่ซ้ำ (canceled) ถูกทั้งคู่',
    family: [{ w: 'cancellation', pos: 'n.', th: 'การยกเลิก' }]
  },
  // สุขภาพ
  {
    id: 'advice', emoji: '💬', tip: 'adv**ice** มี ice (ของ) → เป็น**คำนาม** · advi**se** เป็นกริยา', word: 'advice', pos: 'n.', level: 'A2', theme: 'body', ipa: '/ədˈvaɪs/', th: 'คำแนะนำ',
    ex: { en: 'The doctor gave me some good advice.', th: 'หมอให้คำแนะนำดี ๆ กับฉัน' },
    family: [{ w: 'advise', pos: 'v.', th: 'แนะนำ' }, { w: 'adviser', pos: 'n.', th: 'ที่ปรึกษา' }],
    confuse: '**advice** เป็นคำนาม ลงท้ายเสียง /s/ และ**นับไม่ได้** (ไม่มี an advice) ส่วน **advise** เป็นกริยา ลงท้ายเสียง /z/'
  },
  {
    id: 'recover', emoji: '🩹', tip: 're (กลับ) + cover → กลับมาเหมือนเดิม = **ฟื้นตัว**', word: 'recover', pos: 'v.', level: 'B1', theme: 'body', ipa: '/rɪˈkʌvə(r)/', th: 'ฟื้นตัว, หายดี; ได้คืน',
    ex: { en: 'He is recovering from a cold.', th: 'เขากำลังหายจากหวัด' },
    family: [{ w: 'recovery', pos: 'n.', th: 'การฟื้นตัว' }],
    pairs: [{ p: 'recover from + อาการ/เหตุการณ์', ex: 'recover from the flood ฟื้นตัวจากน้ำท่วม' }]
  },
  {
    id: 'prevent', emoji: '🛡️', tip: 'pre (ก่อน) + vent (มา) → ทำไว้ก่อนที่มันจะมา = **ป้องกัน**', word: 'prevent', pos: 'v.', level: 'B1', theme: 'body', ipa: '/prɪˈvent/', th: 'ป้องกัน',
    ex: { en: 'Washing your hands helps prevent illness.', th: 'การล้างมือช่วยป้องกันการเจ็บป่วย' },
    family: [{ w: 'prevention', pos: 'n.', th: 'การป้องกัน' }],
    pairs: [{ p: 'prevent + คน/สิ่ง + from + V-ing', ex: 'The rain prevented us from going out. ฝนทำให้เราออกไปไม่ได้' }]
  },
  {
    id: 'healthy', emoji: '🥗', tip: 'health (สุขภาพ) + **y** → กลายเป็นคุณศัพท์ เหมือน luck → lucky', word: 'healthy', pos: 'adj.', level: 'A1', theme: 'body', ipa: '/ˈhelθi/', th: 'สุขภาพดี, ดีต่อสุขภาพ',
    ex: { en: 'Try to eat healthy food every day.', th: 'พยายามกินอาหารที่ดีต่อสุขภาพทุกวัน' },
    family: [{ w: 'health', pos: 'n.', th: 'สุขภาพ' }, { w: 'unhealthy', pos: 'adj.', th: 'ไม่ดีต่อสุขภาพ' }],
    confuse: 'ขั้นกว่า **healthier** ขั้นสุด **healthiest** (ลงท้าย y เปลี่ยนเป็น i)'
  },
  {
    id: 'pain', emoji: '🤕', tip: 'pain**killer** = ยาแก้ปวด (kill ฆ่าความปวด)', word: 'pain', pos: 'n.', level: 'A2', theme: 'body', ipa: '/peɪn/', th: 'ความเจ็บปวด',
    ex: { en: 'I have a pain in my back.', th: 'ฉันปวดหลัง' },
    family: [{ w: 'painful', pos: 'adj.', th: 'เจ็บปวด' }, { w: 'painless', pos: 'adj.', th: 'ไม่เจ็บ' }],
    pairs: [{ p: 'in pain', ex: 'He was in pain. เขากำลังเจ็บปวด' }]
  },
  {
    id: 'medicine', emoji: '💊', tip: 'คิดถึงคำว่า **เมดิคัล** ในชื่อโรงพยาบาล → เรื่องหมอและยา', word: 'medicine', pos: 'n.', level: 'A2', theme: 'body', ipa: '/ˈmedɪsn/', th: 'ยา; การแพทย์',
    ex: { en: 'Take this medicine twice a day.', th: 'กินยานี้วันละสองครั้ง' },
    family: [{ w: 'medical', pos: 'adj.', th: 'ทางการแพทย์' }],
    pairs: [{ p: 'take medicine', ex: 'กินยา (ใช้ take ไม่ใช้ eat)' }]
  },
  // ข่าวและสังคม
  {
    id: 'announce', emoji: '📢', tip: 'an (ไปยัง) + nounce (บอก เหมือน pro**nounce**) → บอกให้ทุกคนรู้ = **ประกาศ**', word: 'announce', pos: 'v.', level: 'B1', theme: 'news', ipa: '/əˈnaʊns/', th: 'ประกาศ',
    ex: { en: 'The results will be announced next week.', th: 'ผลจะประกาศสัปดาห์หน้า' },
    family: [{ w: 'announcement', pos: 'n.', th: 'ประกาศ, การประกาศ' }],
    pairs: [{ p: 'make an announcement', ex: 'ประกาศ' }, { p: 'announce that + ประโยค', ex: 'The ministry announced that schools would close. กระทรวงประกาศว่าโรงเรียนจะปิด' }]
  },
  {
    id: 'government', emoji: '🏛️', tip: '**govern** (ปกครอง) + ment → การปกครอง = **รัฐบาล**', word: 'government', pos: 'n.', level: 'A2', theme: 'news', ipa: '/ˈɡʌvənmənt/', th: 'รัฐบาล',
    ex: { en: 'The government plans to build more roads.', th: 'รัฐบาลวางแผนจะสร้างถนนเพิ่ม' },
    family: [{ w: 'govern', pos: 'v.', th: 'ปกครอง' }, { w: 'governor', pos: 'n.', th: 'ผู้ว่าราชการ' }],
    pairs: [{ p: 'local government', ex: 'การปกครองส่วนท้องถิ่น' }, { p: 'government officer', ex: 'เจ้าหน้าที่รัฐ' }],
    confuse: 'สะกดมี **n** ก่อน ment: gover**n**ment'
  },
  {
    id: 'damage', emoji: '🌪️', tip: '**dam** (เขื่อน) แตก → เกิด**ความเสียหาย**', word: 'damage', pos: 'n./v.', level: 'B1', theme: 'news', ipa: '/ˈdæmɪdʒ/', th: 'ความเสียหาย; ทำให้เสียหาย',
    ex: { en: 'The storm caused serious damage to the village.', th: 'พายุสร้างความเสียหายร้ายแรงให้หมู่บ้าน' },
    pairs: [{ p: 'cause damage to + สิ่ง', ex: 'cause damage to crops สร้างความเสียหายแก่พืชผล' }],
    confuse: 'ความเสียหาย **นับไม่ได้** (much damage) ส่วน **damages** มี s หมายถึงค่าเสียหายที่ศาลสั่งจ่าย'
  },
  {
    id: 'protect', emoji: '🦺', tip: 'pro (ข้างหน้า) + tect (คลุม) → คลุมไว้ข้างหน้า = **ปกป้อง**', word: 'protect', pos: 'v.', level: 'A2', theme: 'news', ipa: '/prəˈtekt/', th: 'ปกป้อง, คุ้มครอง',
    ex: { en: 'We must protect our forests.', th: 'เราต้องปกป้องป่าของเรา' },
    family: [{ w: 'protection', pos: 'n.', th: 'การคุ้มครอง' }],
    pairs: [{ p: 'protect + สิ่ง + from / against + อันตราย', ex: 'protect children from danger ปกป้องเด็กจากอันตราย' }]
  },
  {
    id: 'local', emoji: '📍', loan: '**ของโลคอล** = ของท้องถิ่น', word: 'local', pos: 'adj.', level: 'A2', theme: 'news', ipa: '/ˈləʊkl/', th: 'ท้องถิ่น, ในพื้นที่',
    ex: { en: 'The local people helped clean the beach.', th: 'คนในพื้นที่ช่วยกันทำความสะอาดชายหาด' },
    family: [{ w: 'locally', pos: 'adv.', th: 'ในท้องถิ่น' }, { w: 'location', pos: 'n.', th: 'ที่ตั้ง' }]
  },
  {
    id: 'population', emoji: '👥', tip: 'popul (ผู้คน เหมือน **popul**ar) + ation → จำนวนผู้คน = **ประชากร**', word: 'population', pos: 'n.', level: 'A2', theme: 'news', ipa: '/ˌpɒpjuˈleɪʃn/', th: 'ประชากร',
    ex: { en: 'Thailand has a population of about 66 million.', th: 'ประเทศไทยมีประชากรประมาณ 66 ล้านคน' },
    pairs: [{ p: 'a large / small population', ex: 'ประชากรมาก / น้อย (ไม่ใช้ many population)' }],
    confuse: 'ถามจำนวนใช้ **What is the population of ...?** ไม่ใช้ How many population'
  },
  {
    id: 'report', emoji: '🗒️', loan: '**รีพอร์ต** = รายงาน', word: 'report', pos: 'n./v.', level: 'A1', theme: 'news', ipa: '/rɪˈpɔːt/', th: 'รายงาน; แจ้ง',
    ex: { en: 'Please send me the report by Friday.', th: 'กรุณาส่งรายงานให้ฉันภายในวันศุกร์' },
    family: [{ w: 'reporter', pos: 'n.', th: 'ผู้สื่อข่าว' }],
    pairs: [{ p: 'report + สิ่ง + to + คน/หน่วยงาน', ex: 'report the accident to the police แจ้งอุบัติเหตุต่อตำรวจ' }],
    more: { en: 'It was reported that ten houses were damaged.', th: 'มีรายงานว่าบ้านสิบหลังได้รับความเสียหาย' }
  }
];
