import type { Metadata } from 'next';
import { SiteNav } from '@/components/nav/SiteNav';
import { HomeExams, HomeHero, HomePrakat, HomeSheets } from '@/components/home/Home';
import { FAQ } from '@/components/FAQ';
import { VocabPromo } from '@/components/vocab/VocabPromo';
import { Footer } from '@/components/Footer';
import { FAQ_ITEMS } from '@/lib/faq';
import { isCourseOpen, VISIBLE_COURSES } from '@/courses/registry';
import { absoluteUrl, buildMetadata, serializeJsonLd, siteConfig } from '@/lib/seo';
import '@fontsource/anuphan/400.css';
import '@fontsource/anuphan/600.css';
import '@fontsource/anuphan/700.css';

// Refresh hourly so the days-left badge and the dates list stay right.
export const revalidate = 3600;

export const metadata: Metadata = buildMetadata({
  title: 'ประกาศสอบราชการ อ่านง่าย พร้อมชีทและข้อสอบฟรี',
  description:
    'สรุปประกาศสอบราชการให้อ่านจบในหน้าเดียว พร้อมชีทเตรียมสอบ และข้อสอบฟรีพร้อมเฉลย ก.พ. ภาค ก สศช. สทนช. และการท่าเรือแห่งประเทศไทย (กทท.)',
  path: '/',
  keywords: ['ประกาศสอบราชการ', 'สอบพัฒนากร 2570', 'ข้อสอบราชการ', 'ข้อสอบ ก.พ.', 'ภาค ก', 'ข้อสอบการท่าเรือ', 'ข้อสอบ สศช.', 'ข้อสอบ สทนช.'],
});

export default function PlatformHome() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': ['CollectionPage', 'WebPage'],
    '@id': `${siteConfig.baseUrl}/#home`,
    name: 'SlothMoveTH ประกาศสอบ ชีท และข้อสอบราชการ',
    url: siteConfig.baseUrl,
    description:
      'สรุปประกาศสอบราชการ ชีทเตรียมสอบ และข้อสอบฟรีพร้อมเฉลย ก.พ. ภาค ก สศช. สทนช. และ กทท.',
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: VISIBLE_COURSES.filter((course) => isCourseOpen(course.id)).map((course, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: course.title,
        url: absoluteUrl(`/courses/${course.id}`),
      })),
    },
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
        <HomeHero />
        <HomePrakat />
        <HomeExams />
        <HomeSheets />
        <div style={{ padding: '0 20px 60px', background: '#fff' }}>
          <VocabPromo from="home" />
        </div>
        <FAQ />
      </main>
      <Footer />
    </div>
  );
}
