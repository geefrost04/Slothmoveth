import type { Metadata } from 'next';
import { SiteNav } from '@/components/nav/SiteNav';
import { Footer } from '@/components/Footer';
import { PrakatTicket } from '@/components/prakat/PrakatTicket';
import { PRAKATS } from '@/lib/prakat';
import { buildMetadata } from '@/lib/seo';
import '@fontsource/anuphan/400.css';
import '@fontsource/anuphan/600.css';
import '@fontsource/anuphan/700.css';
import styles from '@/components/prakat/Prakat.module.css';

export const revalidate = 3600;

export const metadata: Metadata = buildMetadata({
  title: 'ประกาศสอบราชการ สรุปแบบอ่านง่าย',
  description: 'สรุปประกาศสอบราชการจากประกาศฉบับจริง ใครสมัครได้ รับกี่อัตรา สอบอะไร สมัครวันไหน อ่านจบในหน้าเดียว',
  path: '/prakat-sob',
});

export default function PrakatIndex() {
  return (
    <div className="home-shell" id="top">
      <SiteNav />
      <main id="main-content">
        <section className={styles.index}>
          <div className={styles.wrap}>
            <h1>ประกาศสอบ</h1>
            <p className={styles.lead}>สรุปจากประกาศฉบับจริง พร้อมเลขข้อให้เปิดเทียบได้</p>
            <ul className={styles.list}>
              {PRAKATS.map((prakat) => <li key={prakat.slug}><PrakatTicket prakat={prakat} from="prakat_index" /></li>)}
            </ul>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
