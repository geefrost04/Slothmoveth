import type { Metadata } from 'next';

const DEFAULT_SITE_URL =
  process.env.NODE_ENV === 'production' ? 'https://slothmoveth.com' : 'http://localhost:3040';

const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL || process.env.SITE_URL;
const productionSafeUrl = process.env.NODE_ENV === 'production' && configuredSiteUrl?.includes('localhost')
  ? DEFAULT_SITE_URL
  : configuredSiteUrl || DEFAULT_SITE_URL;
const baseUrl = productionSafeUrl.replace(/\/+$/, '');

export const siteConfig = {
  name: 'SlothMove',
  siteName: 'SlothMove',
  baseUrl,
  defaultTitle: 'ข้อสอบราชการพร้อมเฉลย ฟรี: ก.พ. ภาค ก นายสิบตำรวจ สศช. สทนช. กทท. | SlothMove',
  titleTemplate: '%s | SlothMove',
  description:
    'ข้อสอบราชการออนไลน์ฟรี พร้อมเฉลยละเอียดและโน้ตสรุป: ก.พ. ภาค ก นายสิบตำรวจ สศช. สทนช. และการท่าเรือแห่งประเทศไทย (กทท.) จับเวลาเหมือนสนามจริง ไม่ต้องสมัคร',
  keywords: [
    'SlothMove',
    'เตรียมสอบราชการ',
    'ข้อสอบราชการ',
    'สอบตำรวจ',
    'นายสิบตำรวจ',
    'ติวสอบนายสิบตำรวจ',
    'แนวข้อสอบนายสิบตำรวจ',
    'ข้อสอบตำรวจพร้อมเฉลย',
    'Mock Test นายสิบตำรวจ',
    'ภาค ก',
    'สอบ ก.พ.',
    'ข้อสอบการท่าเรือ',
    'สอบ กทท.',
    'ข้อสอบ สศช.',
    'ข้อสอบ สทนช.',
  ],
  ogImage: '/og/site-all.png',
  facebook: 'https://www.facebook.com/profile.php?id=61589670089745',
  tiktok: 'https://www.tiktok.com/@geefrostt',
} as const;

export function absoluteUrl(path = '/') {
  return new URL(path, siteConfig.baseUrl).toString();
}

type BuildMetadataInput = {
  title: string;
  description: string;
  path?: string;
  keywords?: string[];
  image?: string;
  noIndex?: boolean;
};

// Share images in public/og (Thai, 1200x630, key content centred so Facebook's crops keep it).
const COURSE_OG_IMAGES: Record<string, string> = {
  police_admin: '/og/police_admin.png',
  nesdc: '/og/nesdc.png',
  pat: '/og/pat.png',
  onwr: '/og/onwr.png',
  kp: '/og/kp.png'
};

export function buildMetadata({
  title,
  description,
  path = '/',
  keywords = [],
  image,
  noIndex = false,
}: BuildMetadataInput): Metadata {
  const url = absoluteUrl(path);
  const courseId = path.match(/^\/courses\/([a-z_]+)/)?.[1];
  image ??= (courseId && COURSE_OG_IMAGES[courseId]) || siteConfig.ogImage;
  const imageUrl = image.startsWith('http') ? image : absoluteUrl(image);

  return {
    title,
    description,
    keywords: [...siteConfig.keywords, ...keywords],
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      locale: 'th_TH',
      url,
      siteName: siteConfig.siteName,
      title,
      description,
      images: [{ url: imageUrl, alt: title }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [imageUrl],
    },
    robots: noIndex
      ? { index: false, follow: true, googleBot: { index: false, follow: true } }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            'max-image-preview': 'large',
            'max-snippet': -1,
            'max-video-preview': -1,
          },
        },
  };
}

export function serializeJsonLd(value: unknown) {
  return JSON.stringify(value).replace(/</g, '\\u003c');
}
