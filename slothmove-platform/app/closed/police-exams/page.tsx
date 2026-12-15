import type { Metadata } from 'next';
import Link from 'next/link';
import { SiteNav } from '@/components/nav/SiteNav';
import { Footer } from '@/components/Footer';
import styles from './closed.module.css';

export const metadata: Metadata = {
  title: 'คอร์สนายสิบตำรวจ ปิดปรับปรุง',
  robots: { index: false, follow: true }
};

// Shown (via middleware.ts) on every นายสิบตำรวจ course URL while the course is closed for revision.
export default function PoliceExamsClosedPage() {
  return (
    <div className="home-shell">
      <SiteNav />
      <main id="main-content" className={styles.page}>
        <span className={styles.icon} aria-hidden="true">🛠️</span>
        <h1>คอร์สนายสิบตำรวจ ปิดปรับปรุง</h1>
        <p>เรากำลังปรับเนื้อหาและข้อสอบให้ตรงกับแนวข้อสอบจริงมากขึ้น ระหว่างนี้ปิดทั้งคอร์สชั่วคราว</p>
        <div className={styles.actions}>
          <Link href="/courses" className={styles.primary}>ดูสนามสอบอื่น</Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}
