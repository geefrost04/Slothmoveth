import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { SiteNav } from '@/components/nav/SiteNav';
import { Footer } from '@/components/Footer';
import { buildMetadata } from '@/lib/seo';
import { CheckoutButton } from '@/components/commerce/CheckoutButton';
import { formatThb, getProduct } from '@/lib/shop';
import '@fontsource/anuphan/400.css';
import '@fontsource/anuphan/500.css';
import '@fontsource/anuphan/600.css';
import '@fontsource/anuphan/700.css';
import styles from './Prakat.module.css';

// Every fact on this page comes from two official documents:
// - ประกาศกรมการพัฒนาชุมชน 18 ธ.ค. 2569 (รับสมัครพัฒนากร) and its attachment 1
// - ประกาศสำนักงาน ก.พ. 27 พ.ย. 2569 (ภาค ก. e-Exam ประจำปี 2570) and its attachment 3
// Clause numbers sit next to each fact so they can be re-checked.

export const revalidate = 3600;

export const metadata: Metadata = buildMetadata({
  title: 'ประกาศสอบพัฒนากร 2570 รับ 181 อัตรา สรุปแบบอ่านง่าย',
  description:
    'กรมการพัฒนาชุมชนรับสมัครพัฒนากร 181 อัตรา จบ ป.ตรี ทุกสาขา สมัคร 28 ธ.ค. 69 ถึง 19 ม.ค. 70 ยังไม่มีภาค ก. ก็ยังมีทาง สรุปครบในหน้าเดียว',
  path: '/prakat-sob/cdd-pattanakorn-2570',
});

const OPEN = Date.parse('2026-12-28T08:30:00+07:00');
const CLOSE = Date.parse('2027-01-19T16:30:00+07:00');
const DAY = 86_400_000;

function applyStatus(now: number) {
  if (now < OPEN) return { tone: 'soon', text: `เปิดรับสมัครอีก ${Math.ceil((OPEN - now) / DAY)} วัน` };
  if (now <= CLOSE) return { tone: 'open', text: `เปิดรับสมัครอยู่ · เหลือ ${Math.ceil((CLOSE - now) / DAY)} วัน` };
  return { tone: 'closed', text: 'ปิดรับสมัครแล้ว' };
}

const M = ({ children }: { children: ReactNode }) => <mark className={styles.mark}>{children}</mark>;
const Ref = ({ children }: { children: ReactNode }) => <span className={styles.ref}>{children}</span>;

// simple line icons
const P = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
const icons: Record<string, ReactNode> = {
  people: <svg viewBox="0 0 24 24" {...P}><circle cx="9" cy="8" r="3.2" /><path d="M3 19c.6-3.4 3-5 6-5s5.4 1.6 6 5" /><circle cx="17" cy="9" r="2.5" /><path d="M16 14c2.6 0 4.4 1.4 5 4.5" /></svg>,
  money: <svg viewBox="0 0 24 24" {...P}><rect x="2.5" y="6" width="19" height="12" rx="2" /><circle cx="12" cy="12" r="2.8" /><path d="M6 9.5v5M18 9.5v5" /></svg>,
  cap: <svg viewBox="0 0 24 24" {...P}><path d="M2.5 9 12 4.5 21.5 9 12 13.5z" /><path d="M6.5 11v4.5c1.5 1.5 3.4 2.2 5.5 2.2s4-.7 5.5-2.2V11" /><path d="M21.5 9v5" /></svg>,
  user: <svg viewBox="0 0 24 24" {...P}><circle cx="12" cy="8" r="3.5" /><path d="M5 20c.8-4 3.6-6 7-6s6.2 2 7 6" /><path d="m15.5 5.5 1.5 1.5 3-3" /></svg>,
  cal: <svg viewBox="0 0 24 24" {...P}><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4" /><path d="M7.5 14h2M11 14h2M14.5 14h2M7.5 17.5h2M11 17.5h2" /></svg>,
  clock: <svg viewBox="0 0 24 24" {...P}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3.5 2" /></svg>,
  pen: <svg viewBox="0 0 24 24" {...P}><rect x="5" y="3.5" width="14" height="17" rx="2" /><path d="M9 3.5h6v2.5H9z" /><path d="m8.5 11 1.5 1.5 2.5-2.5M8.5 16l1.5 1.5 2.5-2.5M14.5 11.5h1.5M14.5 16.5h1.5" /></svg>,
  click: <svg viewBox="0 0 24 24" {...P}><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.5 2.6 3.7 5.6 3.7 9s-1.2 6.4-3.7 9c-2.5-2.6-3.7-5.6-3.7-9S9.5 5.6 12 3" /></svg>,
  work: <svg viewBox="0 0 24 24" {...P}><rect x="3" y="7.5" width="18" height="12.5" rx="2" /><path d="M9 7.5V5.5a1.5 1.5 0 0 1 1.5-1.5h3A1.5 1.5 0 0 1 15 5.5v2M3 13h18" /></svg>,
};
const Ico = ({ name }: { name: string }) => <span className={styles.ico} aria-hidden="true">{icons[name]}</span>;

function Card({ icon, title, tone, children, id }: { icon: string; title: string; tone?: 'gold'; children: ReactNode; id: string }) {
  return (
    <section className={`${styles.card} ${tone === 'gold' ? styles.cardGold : ''}`} aria-labelledby={id}>
      <h2 id={id} className={styles.tab}><Ico name={icon} />{title}</h2>
      <div className={styles.body}>{children}</div>
    </section>
  );
}

export default function CddPattanakorn2570() {
  const status = applyStatus(Date.now());
  const sheet = getProduct('cdd-pattanakorn');

  return (
    <div className="home-shell" id="top">
      <SiteNav />
      <main id="main-content" className={styles.page}>
        <div className={styles.wrap}>
          <nav className={styles.crumbs} aria-label="breadcrumb">
            <span>ประกาศสอบ</span><span aria-hidden="true">/</span><span aria-current="page">พัฒนากร 2570</span>
          </nav>

          {/* หัว */}
          <header className={styles.hero}>
            <div className={styles.heroTop}>
              <Image className={styles.logo} src="/prakat/cdd-logo.png" width={64} height={64} alt="ตรากรมการพัฒนาชุมชน" />
              <div>
                <p className={styles.agency}>กรมการพัฒนาชุมชน · กระทรวงมหาดไทย</p>
                <h1>เปิดสอบพัฒนากร 2570</h1>
              </div>
            </div>
            <div className={styles.rule} aria-hidden="true"><span /></div>
            <p className={styles.position}>ตำแหน่ง นักวิชาการพัฒนาชุมชนปฏิบัติการ</p>
            <span className={`${styles.status} ${styles[status.tone]}`}>{status.text}</span>
          </header>

          {/* ตัวเลขหลัก */}
          <div className={styles.stats}>
            <div className={styles.hire}><Ico name="people" /><span className={styles.hireLabel}>รับสมัคร</span><b className={styles.hireNum}>181</b><span className={styles.hireUnit}>อัตรา</span></div>
            <div><Ico name="money" /><span>เงินเดือน</span><b>18,150 บาท</b><small>ถึง 19,970 ตามวุฒิ</small></div>
            <div><Ico name="cap" /><span>วุฒิ</span><b>ป.ตรี ทุกสาขา</b></div>
          </div>
          <p className={styles.statSrc}>ประกาศกรมการพัฒนาชุมชน 18 ธ.ค. 2569 แนบท้าย 1 ข้อ 1, 2, 4</p>

          <div className={styles.two}>
            {/* คุณสมบัติ */}
            <Card icon="user" title="ใครสมัครได้" id="who">
              <ul className={styles.list}>
                <li><M>ป.ตรี สาขาไหนก็ได้</M> อนุมัติจบภายใน 19 ม.ค. 70 <Ref>ข้อ 9.2.2</Ref></li>
                <li>มี <M>ภาค ก. ระดับ ป.ตรี</M> ภายใน<b>วันสัมภาษณ์</b> ไม่ต้องมีตอนสมัคร <Ref>ข้อ 4.3</Ref></li>
                <li>สัญชาติไทย อายุ 18 ปีขึ้นไป <Ref>ข้อ 4.1</Ref></li>
                <li>สมัครได้<b>ตำแหน่งเดียว</b></li>
                <li>ข้าราชการที่สอบติด<b>ต้องลาออกมาบรรจุใหม่</b> กรมไม่รับโอน <Ref>ข้อ 12.2</Ref></li>
              </ul>
            </Card>

            {/* กำหนดการ */}
            <Card icon="cal" title="กำหนดการ" id="dates">
              <ol className={styles.timeline}>
                <li className={styles.tlOn}><b>28 ธ.ค. 69</b><span>เปิดรับสมัคร 08.30 น.</span></li>
                <li className={styles.tlOn}><b>19 ม.ค. 70</b><span>ปิดรับสมัคร 16.30 น.</span></li>
                <li className={styles.tlOn}><b>20 ม.ค. 70</b><span>จ่ายเงินวันสุดท้าย (แอป ถึง 22.00 น.)</span></li>
                <li><b>รอประกาศ</b><span>สอบข้อเขียน แล้วสัมภาษณ์</span></li>
              </ol>
              <div className={styles.fee}><span>ค่าสมัคร</span><b>430 บาท</b><small>จ่ายแล้วไม่คืน</small></div>
              <p className={styles.src}>ข้อ 5.1, 5.2, 5.3, 7</p>
            </Card>
          </div>

          {/* ภาค ก. */}
          <Card icon="clock" title="ยังไม่มีภาค ก. ยังทันไหม?" tone="gold" id="pak-k">
            <p className={styles.answer}><b>ทันได้</b> ประกาศให้ผ่านภาค ก. <M>ภายในวันสอบสัมภาษณ์</M> ไม่ใช่วันสมัคร วันนั้นต้องยื่นสำเนาหนังสือรับรองผลสอบผ่าน <Ref>ข้อ 4.3, 9.2.4</Ref></p>
            <ol className={styles.road}>
              <li><b>6 ม.ค. 70</b><span>สมัคร e-Exam วันแรก 330 บาท ที่ <a className={styles.link} href="https://job3.ocsc.go.th" target="_blank" rel="noopener">job3.ocsc.go.th</a></span></li>
              <li><b>27 ถึง 28 มี.ค.</b><span>สอบรอบแรกของ ป.ตรี</span></li>
              <li><b>12 พ.ค.</b><span>ผลสอบออก</span></li>
              <li><b>21 พ.ค.</b><span>พิมพ์หนังสือรับรองได้</span></li>
            </ol>
            <p className={styles.src}>ประกาศ ก.พ. 27 พ.ย. 2569 เอกสารแนบท้าย 3 · ที่นั่งเต็มปิดรับก่อนได้ · รอบหลัง สอบ 24 ถึง 25 เม.ย. (ผลออก 9 มิ.ย.) และ 28 ถึง 30 พ.ค. (ผลออก 14 ก.ค.) · ก.พ. แจ้งว่ากำหนดการเปลี่ยนได้</p>
            <div className={styles.note}>
              <b>ความเห็นของเรา</b> กรมยังไม่ประกาศวันสัมภาษณ์ ถ้าสัมภาษณ์หลัง 21 พ.ค. 70 คนสอบผ่านรอบมีนาคมก็ทัน จึงควร<M>สมัคร e-Exam วันแรก</M> แล้วเลือกรอบมีนาคม (ไม่ใช่คำยืนยันจากกรม)
            </div>
            <Link className={styles.goldBtn} href="/shop/kp-full">อ่านภาค ก. ให้ทันรอบมีนาคม · ชีท ก.พ. 3+1 เล่ม →</Link>
          </Card>

          {/* วิธีสอบ */}
          <Card icon="pen" title="วิธีการสอบ" id="exam">
            <div className={styles.score}>
              <div className={styles.scoreW}><b>ข้อเขียน 200</b></div>
              <div className={styles.scoreI}><b>สัมภาษณ์ 100</b></div>
            </div>
            <p>ต้องได้ <M>60%</M> ทั้งสองด่าน แล้ว<b>เอาคะแนนรวมกัน</b>จัดอันดับ สัมภาษณ์จึงมีผลพอ ๆ กับข้อเขียน <Ref>ข้อ 8, 10, 11.1</Ref></p>
            <h3 className={styles.h3}>ข้อเขียนออก 5 เรื่อง</h3>
            <ol className={styles.topics}>
              <li><b>งานพัฒนาชุมชน</b><span>แนวความคิด ปรัชญา หลักการ กระบวนการ และวิธีการปฏิบัติงานพัฒนาชุมชน <Ref>5.1</Ref></span></li>
              <li><b>กรมการพัฒนาชุมชน</b><span>ประวัติความเป็นมา ภารกิจ วิสัยทัศน์ ค่านิยมองค์กร ประเด็นการพัฒนา และโครงการหรือกิจกรรมสำคัญของกรม <Ref>5.2</Ref></span></li>
              <li className={styles.lawItem}><b>กฎหมายและระเบียบ 12 ฉบับ</b><span>ที่เกี่ยวกับการปฏิบัติราชการทั่วไป <Ref>5.3</Ref></span>
                <ol className={styles.laws}>
                  <li>รัฐธรรมนูญแห่งราชอาณาจักรไทย พ.ศ. 2560</li>
                  <li>พ.ร.บ.ระเบียบบริหารราชการแผ่นดิน พ.ศ. 2534 และที่แก้ไขเพิ่มเติม</li>
                  <li>พ.ร.บ.ข้อมูลข่าวสารของราชการ พ.ศ. 2540 และที่แก้ไขเพิ่มเติม</li>
                  <li>พ.ร.บ.ระเบียบข้าราชการพลเรือน พ.ศ. 2551 และที่แก้ไขเพิ่มเติม</li>
                  <li>พ.ร.บ.คุ้มครองข้อมูลส่วนบุคคล พ.ศ. 2562</li>
                  <li>พ.ร.บ.การจัดซื้อจัดจ้างและการบริหารพัสดุภาครัฐ พ.ศ. 2560</li>
                  <li>พ.ร.ฎ.ว่าด้วยหลักเกณฑ์และวิธีการบริหารกิจการบ้านเมืองที่ดี พ.ศ. 2546 และที่แก้ไขเพิ่มเติม</li>
                  <li>ระเบียบกระทรวงการคลังว่าด้วยการจัดซื้อจัดจ้างและการบริหารพัสดุภาครัฐ พ.ศ. 2560 และที่แก้ไขเพิ่มเติม</li>
                  <li>ระเบียบว่าด้วยการรักษาความลับของทางราชการ พ.ศ. 2544 และที่แก้ไขเพิ่มเติม</li>
                  <li>ระเบียบสำนักนายกรัฐมนตรีว่าด้วยงานสารบรรณ พ.ศ. 2526 และที่แก้ไขเพิ่มเติม</li>
                  <li>ประมวลจริยธรรมข้าราชการพลเรือน พ.ศ. 2564</li>
                  <li>ข้อกำหนดจริยธรรมข้าราชการกรมการพัฒนาชุมชน พ.ศ. 2564</li>
                </ol>
              </li>
              <li><b>ยุทธศาสตร์ชาติ 20 ปี</b><span>นโยบายรัฐบาล และแผนปฏิบัติราชการกระทรวงมหาดไทย <Ref>5.4</Ref></span></li>
              <li><b>เศรษฐกิจ สังคม การเมือง</b><span>และเหตุการณ์ปัจจุบัน <Ref>5.5</Ref></span></li>
            </ol>
            <p className={styles.src}>แนบท้าย 1 ข้อ 5 · ประกาศไม่ได้บอกจำนวนข้อของแต่ละเรื่อง</p>
          </Card>

          {/* สมัคร */}
          <Card icon="click" title="สมัครยังไง" id="apply">
            <ol className={styles.steps}>
              <li><b>เข้าเว็บ</b><span><a className={styles.link} href="https://cdd.jobthaigov.com" target="_blank" rel="noopener">cdd.jobthaigov.com</a> หรือ <a className={styles.link} href="https://personnel.cdd.go.th" target="_blank" rel="noopener">personnel.cdd.go.th</a></span></li>
              <li><b>กรอกใบสมัคร</b><span>รูปสี 1 x 1.5 นิ้ว · ยืนยันแล้วแก้ไม่ได้</span></li>
              <li><b>พิมพ์ใบชำระเงิน</b><span>หรือเก็บเป็น PDF</span></li>
              <li><b>จ่าย 430 บาท</b><span>กรุงไทย · Krungthai NEXT · เป๋าตัง</span></li>
            </ol>
            <p className={styles.tip}><b>เคล็ดลับ</b> จ่ายเร็ว ได้เลขประจำตัวสอบก่อน ถ้าคะแนนเท่ากันทุกอย่าง <M>เลขมาก่อนได้อันดับดีกว่า</M> <Ref>ข้อ 5.4, 11.1</Ref></p>
          </Card>

          {/* งาน */}
          <Card icon="work" title="ได้งานแล้วทำอะไร" id="job">
            <div className={styles.jobs}>
              <div><b>ลงชุมชน</b><span>ศึกษาปัญหา รวมกลุ่มชาวบ้าน ช่วยหมู่บ้านทำแผนพัฒนาเอง</span></div>
              <div><b>วางแผน</b><span>วางแผนงานตัวเอง ร่วมวางแผนโครงการของหน่วยงาน</span></div>
              <div><b>ประสานงาน</b><span>ทำงานกับหน่วยงานอื่น ชี้แจงให้คนร่วมมือ</span></div>
              <div><b>บริการ</b><span>ให้คำปรึกษาชาวบ้าน ผู้นำ กลุ่มต่าง ๆ</span></div>
            </div>
            <p className={styles.src}>แนบท้าย 1 ข้อ 3 · งานระดับเริ่มต้น ทำภายใต้การกำกับของหัวหน้า</p>
            <p className={styles.todo}>จากคนที่ทำงานจริง: รอข้อมูลจากการคุยกับพัฒนากรที่ทำงานอยู่</p>
          </Card>

          {/* ชีท: ข้อมูลเดียวกับหน้าสินค้า */}
          {sheet ? (
            <section className={styles.sheet} aria-labelledby="sheet">
              <p className={styles.sheetKicker}>ชีทของสนามนี้ · โดย SlothMove</p>
              <h2 id="sheet">{sheet.title}</h2>
              <p className={styles.sheetSub}>{sheet.subtitle}</p>
              {sheet.mockup ? (
                <Image className={styles.sheetHero} src={sheet.mockup.hero.src} width={sheet.mockup.hero.width} height={sheet.mockup.hero.height} alt="ปกชีทสรุปสอบพัฒนากร ชุด 4 เล่ม" sizes="(max-width: 820px) 100vw, 780px" />
              ) : null}

              <div className={styles.buyRow}>
                <div className={styles.priceBox}><b>{formatThb(sheet.priceThb)}</b><span>จ่ายครั้งเดียว ดาวน์โหลดได้ตลอด</span></div>
                <CheckoutButton productId={sheet.productId} className={styles.buyBtn} analyticsEventName="shop_checkout_click" analyticsParameters={{ product: sheet.slug, kind: sheet.kind, from: 'prakat' }}>ซื้อเลย</CheckoutButton>
              </div>
              <p className={styles.sheetMeta}>{sheet.pages} · ต้องเข้าสู่ระบบก่อนซื้อ (สมัครฟรี)</p>

              {sheet.mockup ? (
                <>
                  <h3 className={styles.sheetH3}>ดูหน้าจริงก่อนซื้อ</h3>
                  <ul className={styles.peek}>
                    {sheet.mockup.pages.map((pg) => (
                      <li key={pg.src}>
                        <a href={pg.src} target="_blank" rel="noopener"><Image src={pg.src} width={800} height={1131} alt={`ตัวอย่างหน้า: ${pg.label}`} sizes="180px" /></a>
                        <span>{pg.label}</span>
                      </li>
                    ))}
                  </ul>
                </>
              ) : null}

              <h3 className={styles.sheetH3}>ข้างในมีอะไร</h3>
              <ol className={styles.books}>
                {sheet.toc.map((c) => (
                  <li key={c.title}><b>{c.title.replace(/–/g, ' ถึง ')}</b><span>{c.points.join(' · ')}</span></li>
                ))}
              </ol>

              <ul className={styles.perks}>
                {sheet.highlights.map((h) => <li key={h.title}><b>{h.title}</b><span>{h.desc}</span></li>)}
              </ul>

              <Link className={styles.goldBtn} href={`/shop/${sheet.slug}`}>ดูหน้าสินค้าเต็ม และคำถามที่พบบ่อย →</Link>
            </section>
          ) : null}

          {/* แถบสมัคร */}
          <div className={styles.applyBar}><Ico name="click" /><span>สมัครออนไลน์ที่ <a href="https://cdd.jobthaigov.com" target="_blank" rel="noopener">cdd.jobthaigov.com</a> หรือ <a href="https://personnel.cdd.go.th" target="_blank" rel="noopener">personnel.cdd.go.th</a></span></div>

          {/* ที่มา */}
          <section className={styles.sources} aria-labelledby="src">
            <h2 id="src">ที่มาของข้อมูล</h2>
            <ul>
              <li>ประกาศกรมการพัฒนาชุมชน เรื่อง รับสมัครสอบแข่งขันฯ ลงวันที่ 18 ธันวาคม 2569 · <a href="https://personnel.cdd.go.th" target="_blank" rel="noopener">personnel.cdd.go.th</a></li>
              <li>ประกาศสำนักงาน ก.พ. เรื่อง รับสมัครสอบภาค ก. ด้วยระบบอิเล็กทรอนิกส์ ประจำปี 2570 ลงวันที่ 27 พฤศจิกายน 2569 · <a href="https://job3.ocsc.go.th" target="_blank" rel="noopener">job3.ocsc.go.th</a></li>
            </ul>
            <p className={styles.src}>อัปเดต 21 ธ.ค. 2569 · SlothMove สรุปจากประกาศให้อ่านง่าย ไม่ใช่เว็บไซต์ของกรมการพัฒนาชุมชน ก่อนสมัครจริงให้อ่านประกาศฉบับเต็มด้วย</p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
