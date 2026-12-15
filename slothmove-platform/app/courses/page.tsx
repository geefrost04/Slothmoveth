import type { Metadata } from 'next';
import { SiteNav } from '@/components/nav/SiteNav';
import { CourseGrid } from '@/components/CourseGrid';
import { Footer } from '@/components/Footer';
import { DonatePopup } from '@/components/DonatePopup';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'สนามสอบราชการทั้งหมด ข้อสอบพร้อมเฉลย ฟรี',
  description: 'รวมคอร์สเตรียมสอบราชการ ก.พ. ภาค ก สศช. สทนช. และ กทท. พร้อมโน้ตสรุป ข้อสอบฟรีพร้อมเฉลย และข้อสอบจับเวลา',
  path: '/courses',
});

export default function CoursesPage() {
  return (
    <div className="home-shell" id="top">
      <SiteNav />
      <main id="main-content" className="pt-24 pb-16">
        <CourseGrid previewOnly={false} />
      </main>
      <Footer />
      <DonatePopup />
    </div>
  );
}
