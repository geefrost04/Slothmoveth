import Link from 'next/link';
import styles from './VocabPromo.module.css';

// Banner that sends visitors to the free /vocab flashcards. Used on the home page, the ก.พ. course page and English subject pages.
// `compact` drops the sample cards (for narrow spots inside a course page).
export function VocabPromo({ compact = false, from }: { compact?: boolean; from: string }) {
  return (
    <section className={`${styles.promo} ${compact ? styles.compact : ''}`} aria-labelledby={`vocab-promo-${from}`}>
      <div className={styles.text}>
        <span className={styles.tag}>ใหม่ · ฟรี · ไม่ต้องสมัคร</span>
        <h2 className={styles.title} id={`vocab-promo-${from}`}>การ์ดคำศัพท์อังกฤษ 3,000 คำ</h2>
        <p className={styles.lead}>เลือกหมวด แล้วท่องรอบละ 10 ใบ ทุกใบมีเสียงอ่าน ประโยคตัวอย่างพร้อมคำแปล และตัวช่วยจำ</p>
        <ul className={styles.chips}>
          <li>18 หมวด</li>
          <li>มีเสียงอ่าน</li>
          <li>คำที่ลืมวนกลับมาให้ทวน</li>
        </ul>
        <Link href="/vocab" className={styles.cta} data-from={from}>
          ลองท่อง 10 ใบ <span aria-hidden="true">→</span>
        </Link>
      </div>
      {!compact && (
        <div className={styles.cards} aria-hidden="true">
          <div className={`${styles.card} ${styles.back}`}>
            <span className={styles.meaning}>สมัคร, ยื่นขอ</span>
            <span className={styles.example}>She applied for a job.</span>
            <span className={styles.exampleTh}>เธอสมัครงาน</span>
          </div>
          <div className={`${styles.card} ${styles.front}`}>
            <span className={styles.level}>A2</span>
            <span className={styles.word}>apply</span>
            <span className={styles.ipa}>/əˈplaɪ/</span>
            <span className={styles.speak}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 5 6 9H2v6h4l5 4V5z" /><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14" /></svg>
            </span>
          </div>
        </div>
      )}
    </section>
  );
}
