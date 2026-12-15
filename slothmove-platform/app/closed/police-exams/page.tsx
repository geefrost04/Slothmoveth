import type { Metadata } from 'next';
import Link from 'next/link';
import { SiteNav } from '@/components/nav/SiteNav';
import { Footer } from '@/components/Footer';
import styles from './closed.module.css';

export const metadata: Metadata = {
  title: 'ข้อสอบนายสิบตำรวจ ปิดปรับปรุง',
  robots: { index: false, follow: true }
};

// Shown (via middleware.ts) on every นายสิบตำรวจ exam page while the sets are being revised.
export default function PoliceExamsClosedPage() {
  return (
    <div className="home-shell">
      <SiteNav />
      <main id="main-content" className={styles.page}>
        <span className={styles.icon} aria-hidden="true">🛠️</span>
        <h1>ข้อสอบนายสิบตำรวจ ปิดปรับปรุง</h1>
        <p>เรากำลังปรับข้อสอบชุดนี้ให้ตรงกับแนวข้อสอบจริงมากขึ้น ระหว่างนี้โน้ตสรุปยังเปิดอ่านได้ตามปกติ</p>
        <div className={styles.actions}>
          <Link href="/courses/police_admin" className={styles.primary}>อ่านโน้ตนายสิบตำรวจ</Link>
          <Link href="/courses" className={styles.secondary}>ดูสนามสอบอื่น</Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}
