import type { Metadata } from 'next';
import { SiteNav } from '@/components/nav/SiteNav';
import { Footer } from '@/components/Footer';
import { VocabTrainer } from '@/components/vocab/VocabTrainer';
import { buildMetadata } from '@/lib/seo';
import styles from '@/components/vocab/Vocab.module.css';

export const metadata: Metadata = buildMetadata({
  title: 'การ์ดคำศัพท์อังกฤษ 3,000 คำ พร้อมเสียงอ่าน',
  description: 'ฝึกคำศัพท์ภาษาอังกฤษพื้นฐาน 3,000 คำด้วยการ์ดสุ่มวันละ 10 หรือ 20 ใบ มีประโยคตัวอย่าง คำแปล เสียงอ่าน และแถบความคืบหน้า ใช้ฟรี',
  path: '/vocab',
});

export default function VocabPage() {
  return (
    <>
      <SiteNav />
      <main id="main-content" className={styles.page}>
        <div className={styles.inner}>
          <header className={styles.hero}>
            <p className={styles.eyebrow}>ฟรี · ใช้ได้ทุกสนามสอบ</p>
            <h1>การ์ดคำศัพท์ 3,000 คำ</h1>
            <p className={styles.lead}>เลือกหมวด แล้วท่องรอบละ 10 ใบ ทุกคำมีตัวช่วยจำ ประโยคตัวอย่าง คำแปล และเสียงอ่าน</p>
          </header>
          <VocabTrainer />
        </div>
      </main>
      <Footer />
    </>
  );
}
