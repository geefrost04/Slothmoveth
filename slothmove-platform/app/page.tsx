import type { Metadata } from 'next';
import { SiteNav } from '@/components/nav/SiteNav';
import { Hero } from '@/components/Hero';
import { ProductShowcase } from '@/components/ProductShowcase';
import { Why } from '@/components/Why';
import { FAQ } from '@/components/FAQ';
import { VocabPromo } from '@/components/vocab/VocabPromo';
import { Footer } from '@/components/Footer';
import { FAQ_ITEMS } from '@/lib/faq';
import { isCourseOpen, VISIBLE_COURSES } from '@/courses/registry';
import { absoluteUrl, buildMetadata, serializeJsonLd, siteConfig } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'ข้อสอบราชการพร้อมเฉลย ฟรี: ก.พ. ภาค ก นายสิบตำรวจ สศช. สทนช. กทท.',
  description:
    'ข้อสอบราชการออนไลน์ฟรี พร้อมเฉลยละเอียดและโน้ตสรุป ครบ 5 สนาม: ก.พ. ภาค ก นายสิบตำรวจ สศช. สทนช. และการท่าเรือแห่งประเทศไทย (กทท.) จับเวลาเหมือนสนามจริง ไม่ต้องสมัคร',
  path: '/',
  keywords: ['ข้อสอบราชการ', 'ข้อสอบ ก.พ.', 'ติวสอบนายสิบตำรวจ', 'ข้อสอบการท่าเรือ', 'ข้อสอบ สศช.', 'ข้อสอบ สทนช.', 'แนวข้อสอบตำรวจ'],
});

export default function PlatformHome() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': ['CollectionPage', 'WebPage'],
    '@id': `${siteConfig.baseUrl}/#home`,
    name: 'SlothMoveTH แพลตฟอร์มเตรียมสอบนายสิบตำรวจ',
    url: siteConfig.baseUrl,
    description:
      'เตรียมสอบนายสิบตำรวจครบ 6 วิชา พร้อมข้อสอบออนไลน์ เฉลยละเอียด Mock Test 150 ข้อ และระบบวิเคราะห์ผล',
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: VISIBLE_COURSES.filter((course) => isCourseOpen(course.id)).map((course, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: course.title,
        url: absoluteUrl(`/courses/${course.id}`),
      })),
    },
    about: {
      '@type': 'EducationalOccupationalProgram',
      name: 'เตรียมสอบนายสิบตำรวจ สายอำนวยการ',
      provider: { '@id': `${siteConfig.baseUrl}/#organization` },
      educationalCredentialAwarded: 'การเตรียมความพร้อมสอบนายสิบตำรวจ'
    }
  };

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ_ITEMS.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a }
    }))
  };

  return (
    <div className="home-shell" id="top">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqJsonLd) }} />
      <a href="#main-content" className="skip-link">
        ข้ามไปยังเนื้อหาหลัก
      </a>
      <SiteNav />
      <main id="main-content">
        <Hero />
        <div style={{ padding: '32px 16px 8px' }}>
          <VocabPromo from="home" />
        </div>
        <ProductShowcase />
        <Why />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
}
