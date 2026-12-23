import fs from 'node:fs';
import path from 'node:path';
import type { MetadataRoute } from 'next';
import { COURSES, isCourseOpen } from '@/courses/registry';
import { absoluteUrl } from '@/lib/seo';
import { LISTED_PRODUCTS } from '@/lib/shop';
import { PRAKATS, prakatHref } from '@/lib/prakat';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticPages: MetadataRoute.Sitemap = [
    {
      url: absoluteUrl('/'),
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: absoluteUrl('/courses'),
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: absoluteUrl('/vocab'),
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: absoluteUrl('/shop'),
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    ...['/prakat-sob', ...PRAKATS.map(prakatHref)].map((path) => ({
      url: absoluteUrl(path),
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    })),
    ...LISTED_PRODUCTS.map((product) => ({
      url: absoluteUrl(`/shop/${product.slug}`),
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
  ];

  const coursePages: MetadataRoute.Sitemap = COURSES.filter((course) => isCourseOpen(course.id)).flatMap((course) => course.id === 'cdd' ? [{
    // พัฒนากร: the course and topic pages redirect to the picker
    url: absoluteUrl('/courses/cdd/exams'),
    lastModified: now,
    changeFrequency: 'weekly' as const,
    priority: 0.9,
  }] : [
    {
      url: absoluteUrl(`/courses/${course.id}`),
      lastModified: now,
      changeFrequency: 'weekly',
      priority: course.meta.migrated ? 0.9 : 0.7,
    },
    {
      url: absoluteUrl(`/courses/${course.id}/exams`),
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    },
    ...course.subjects.map((subject) => ({
      url: absoluteUrl(`/courses/${course.id}/${subject.id}`),
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority: course.meta.migrated ? 0.8 : 0.6,
    })),
  ]);

  const summarySections = [
    ...noteSections()
  ].filter((p, i, all) => all.indexOf(p) === i && !p.startsWith('/courses/police_admin')).map((page) => ({
    url: absoluteUrl(page),
    lastModified: now,
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  return [...staticPages, ...coursePages, ...summarySections];
}

// Every note page (one per chapter) of the sheets kept in content/study-sheets/<course>-<subject>-summary.json.
function noteSections(): string[] {
  const dir = path.join(process.cwd(), 'content/study-sheets');
  return fs.readdirSync(dir).filter((file) => file.endsWith('-summary.json')).flatMap((file) => {
    const data = JSON.parse(fs.readFileSync(path.join(dir, file), 'utf8'));
    const sheet = data.sheet ?? {};
    if (!sheet.course_id || !sheet.subject_id || !Array.isArray(data.sections)) return [];
    return data.sections.map((section: { slug: string }) => `/courses/${sheet.course_id}/${sheet.subject_id}/summary/${section.slug}`);
  });
}
