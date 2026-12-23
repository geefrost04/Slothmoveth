import Image from 'next/image';
import Link from 'next/link';
import { TrackedLink } from '@/components/analytics/TrackedLink';
import { PrakatTicket } from '@/components/prakat/PrakatTicket';
import { applyStatus, PRAKATS, prakatForSheet } from '@/lib/prakat';
import { EXAM_FIELDS, examPickerHref, examShopHref } from '@/lib/exam-fields';
import { formatThb, LISTED_PRODUCTS } from '@/lib/shop';
import styles from './Home.module.css';

const TOTAL_SETS = EXAM_FIELDS.reduce((sum, e) => sum + e.sets, 0);

const SHEETS = LISTED_PRODUCTS.filter((p) => p.mockup)
  .sort((a, b) => Number(Boolean(prakatForSheet(b.slug))) - Number(Boolean(prakatForSheet(a.slug))))
  .slice(0, 4);
const LOWEST_PRICE = Math.min(...LISTED_PRODUCTS.map((p) => p.priceThb));

export function HomeHero() {
  const latest = PRAKATS[0];
  return (
    <section className={styles.hero} aria-labelledby="home-hero-title">
      <div className={`${styles.wrap} ${styles.stage}`}>
        <div className={styles.copy}>
          <h1 id="home-hero-title">อยากสอบราชการ<br /><em>เริ่มตรงนี้ได้เลย</em></h1>
          <p>อ่านประกาศแบบเข้าใจง่าย ฝึกข้อสอบฟรีพร้อมเฉลย และเลือกชีทไว้อ่านต่อ</p>
        </div>
        <div className={styles.art} aria-hidden="true">
          <Image src="/home/sloth-win.webp" width={710} height={760} alt="" priority unoptimized decoding="sync" />
        </div>
      </div>
      <nav className={`${styles.wrap} ${styles.doors}`} aria-label="เลือกสิ่งที่อยากทำ">
        <TrackedLink href="/prakat-sob" className={`${styles.door} ${styles.doorNews}`} eventName="home_door_click" parameters={{ door: 'prakat' }}>
          <span className={styles.doorText}>
            <strong>ประกาศสอบ</strong>
            <span>{latest.short} รับ {latest.seats} อัตรา</span>
            <small>{applyStatus(latest, Date.now()).text}</small>
          </span>
          <Image src={latest.logo.src} width={92} height={92} alt="" loading="eager" unoptimized decoding="sync" />
        </TrackedLink>
        <TrackedLink href="#exam-selection" className={`${styles.door} ${styles.doorExam}`} eventName="home_door_click" parameters={{ door: 'exam' }}>
          <span className={styles.doorText}>
            <strong>ทำข้อสอบฟรี</strong>
            <span>{EXAM_FIELDS.length} สนาม {TOTAL_SETS} ชุด</span>
            <small>มีเฉลยทุกข้อ</small>
          </span>
          <Image src="/home/sloth-quiz.webp" width={449} height={520} alt="" className={styles.doorSloth} loading="eager" unoptimized decoding="sync" />
        </TrackedLink>
        <TrackedLink href="#sheets" className={`${styles.door} ${styles.doorSheet}`} eventName="home_door_click" parameters={{ door: 'sheet' }}>
          <span className={styles.doorText}>
            <strong>ชีทเตรียมสอบ</strong>
            <span>เริ่มต้น {formatThb(LOWEST_PRICE)}</span>
            <small>โหลดได้ทันทีหลังจ่าย</small>
          </span>
          <Image src="/shop/saraban/cover-v2.webp" width={300} height={424} loading="eager" unoptimized decoding="sync" alt="" className={styles.doorBook} />
        </TrackedLink>
      </nav>
    </section>
  );
}

export function HomePrakat() {
  return (
    <section className={styles.section} aria-labelledby="prakat-title">
      <div className={styles.wrap}>
        <div className={styles.head}>
          <h2 id="prakat-title">ประกาศมาใหม่</h2>
          <Link href="/prakat-sob">ประกาศทั้งหมด</Link>
        </div>
        <PrakatTicket prakat={PRAKATS[0]} from="home" />
      </div>
    </section>
  );
}

// The exam fields: one button to choose a set, one to the shop. Also used on /courses.
export function ExamFieldCards({ from }: { from: string }) {
  return (
    <>
      <ul className={styles.examGrid}>
        {EXAM_FIELDS.map((e) => (
          <li key={e.id} style={{ '--c': e.color, '--t': e.tint } as React.CSSProperties}>
            <div className={styles.seal}><span><Image src={e.logo} width={216} height={216} alt={`ตรา ${e.name}`} loading="eager" unoptimized decoding="sync" className={e.thin ? styles.thin : undefined} /></span></div>
            <div className={styles.examInfo}>
              <h3>{e.name}</h3>
              <p>{e.note} {e.sets} ชุด</p>
              <div className={styles.examBtns}>
                <TrackedLink href={examPickerHref(e.id)} className={styles.start} eventName="home_exam_click" parameters={{ course: e.id, target: 'exam_sets', from }}>ทำข้อสอบ</TrackedLink>
                {e.sheet ? <TrackedLink href={examShopHref(e.id)} className={styles.all} eventName="home_exam_click" parameters={{ course: e.id, target: 'shop', from }}>อ่านชีท</TrackedLink> : null}
              </div>
            </div>
          </li>
        ))}
      </ul>
      <p className={styles.closedNote}><Image src="/home/seal-police.webp" width={104} height={104} alt="ตราสำนักงานตำรวจแห่งชาติ" loading="eager" unoptimized decoding="sync" />ข้อสอบนายสิบตำรวจ ปิดปรับปรุงชั่วคราว</p>
    </>
  );
}

export function HomeExams({ asPage = false }: { asPage?: boolean }) {
  const Title = asPage ? 'h1' : 'h2';
  return (
    <section className={`${styles.section} ${styles.exams}`} id="exam-selection" aria-labelledby="exam-title">
      <div className={styles.wrap}>
        <div className={styles.examHead}>
          <div>
            <Title id="exam-title">ทำข้อสอบฟรี เลือกสนามได้เลย</Title>
            <p>ไม่ต้องสมัครสมาชิก ทำเสร็จรู้คะแนน พร้อมเฉลยทุกข้อ</p>
          </div>
          <Image src="/home/sloth-study.webp" width={900} height={589} alt="" aria-hidden="true" sizes="260px" />
        </div>
        <ExamFieldCards from={asPage ? 'courses' : 'home'} />
      </div>
    </section>
  );
}

export function HomeSheets() {
  return (
    <section className={styles.section} id="sheets" aria-labelledby="sheets-title">
      <div className={styles.wrap}>
        <div className={styles.head}>
          <h2 id="sheets-title">ชีทเตรียมสอบ</h2>
          <Link href="/shop">ไปที่ร้านค้า</Link>
        </div>
        <ul className={styles.sheets}>
          {SHEETS.map((p) => (
            <li key={p.slug}>
              <TrackedLink href={`/shop/${p.slug}`} eventName="home_sheet_click" parameters={{ product: p.slug }}>
                <Image src={p.mockup!.hero.src} width={p.mockup!.hero.width} height={p.mockup!.hero.height} alt={`ตัวอย่างเล่ม ${p.shortTitle}`} sizes="(max-width: 620px) 92vw, 560px" />
                <span className={styles.sheetRow}><strong>{p.shortTitle}</strong><b>{formatThb(p.priceThb)}</b></span>
              </TrackedLink>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
