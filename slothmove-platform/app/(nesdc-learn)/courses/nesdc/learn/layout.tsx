import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import '@fontsource/anuphan/500.css';
import '@fontsource/anuphan/600.css';
import '@fontsource/anuphan/700.css';
import { CourseProvider } from '@/components/learn/CourseContext';
import { NESDC_META } from '@/lib/nesdc-learn/course';
import '@/components/learn/learn.css';

// สศช. tutor course (new; not linked from the live course until the owner approves).
// It lives in the (nesdc-learn) route group so the shared app/courses/loading.tsx boundary does not wrap it:
// pages are prerendered with their full text instead of a "กำลังเปิดหน้า…" placeholder.

export const metadata: Metadata = {
  robots: { index: false, follow: false }
};

export default function NesdcLearnLayout({ children }: { children: ReactNode }) {
  return (
    <div className="nl">
      <CourseProvider meta={NESDC_META}>{children}</CourseProvider>
    </div>
  );
}
