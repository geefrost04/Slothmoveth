'use client';

import Image from 'next/image';
import Link from 'next/link';
import { trackAnalyticsEvent } from '@/lib/analytics';
import { formatThb, type ShopProduct } from '@/lib/shop';
import styles from './ProductPitch.module.css';

// Box that points readers of free notes and exam results to the full paid book.
export function ProductPitch({ product, placement, missed = [] }: { product: ShopProduct; placement: 'exam_result' | 'note_end'; missed?: string[] }) {
  const thumb = product.mockup?.thumb;
  const href = `/shop/${product.slug}?utm_source=site&utm_medium=${placement}&utm_campaign=pitch`;
  const heading = placement === 'exam_result'
    ? missed.length ? 'อยากปิดจุดที่พลาด อ่านต่อในฉบับเต็ม' : 'ทำได้ดีมาก ทวนให้ครบก่อนสอบด้วยฉบับเต็ม'
    : 'อ่านต่อแบบครบทุกหัวข้อ ในฉบับเต็ม';
  return (
    <aside className={styles.pitch} style={{ '--pitch-tint': product.cover.tint } as React.CSSProperties} aria-label={product.shortTitle}>
      {thumb ? (
        <Image className={styles.cover} src={thumb.src} width={thumb.width} height={thumb.height} alt={`ปก ${product.shortTitle}`} sizes="120px" />
      ) : null}
      <div className={styles.body}>
        <span className={styles.eyebrow}>{product.shortTitle} · {product.pages.split(' · ')[0]}</span>
        <h2>{heading}</h2>
        <ul>
          {product.highlights.slice(0, 3).map((item) => <li key={item.title}><b>{item.title}</b> {item.desc}</li>)}
        </ul>
        <div className={styles.foot}>
          <strong>{formatThb(product.priceThb)}</strong>
          <Link
            href={href}
            className={styles.cta}
            onClick={() => trackAnalyticsEvent('select_item', { item_id: product.productId, item_name: product.shortTitle, placement, missed_count: missed.length })}
          >
            ดูตัวอย่างหน้าในเล่ม <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </aside>
  );
}
