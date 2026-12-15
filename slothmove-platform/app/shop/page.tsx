import type { Metadata } from 'next';
import Link from 'next/link';
import { SiteNav } from '@/components/nav/SiteNav';
import { Footer } from '@/components/Footer';
import { ProductThumb } from '@/components/shop/ProductThumb';
import { buildMetadata } from '@/lib/seo';
import { formatThb, kindLabel, PRODUCT_KINDS, LISTED_PRODUCTS, SHOP_EXAMS, type ShopProduct } from '@/lib/shop';
import { DEMO_PRODUCTS } from '@/lib/shopDemo';
import styles from '@/components/shop/Shop.module.css';

export const metadata: Metadata = buildMetadata({
  title: 'ร้านค้า SlothMove: ชีทสรุปเตรียมสอบราชการ',
  description: 'ชีทสรุปเตรียมสอบราชการแบบ PDF ซื้อครั้งเดียว ดาวน์โหลดซ้ำได้ตลอดจากบัญชีของคุณ',
  path: '/shop',
});

const BADGE: Record<NonNullable<ShopProduct['badge']>, { label: string; cls: string }> = {
  bestseller: { label: 'ขายดี', cls: styles.hot },
  new: { label: 'มาใหม่', cls: styles.new }
};
const examLabel = (id: string) => SHOP_EXAMS.find((e) => e.id === id)?.label ?? id;

function ProductCard({ product }: { product: ShopProduct }) {
  const badge = product.status === 'coming_soon' ? { label: 'เร็ว ๆ นี้', cls: styles.soon } : product.badge ? BADGE[product.badge] : null;
  const href = product.slug.startsWith('demo-') ? '/shop?demo=1' : `/shop/${product.slug}`;
  return (
    <Link href={href} className={styles.card}>
      <div className={styles.cardThumb}>
        <ProductThumb product={product} />
        {badge ? <span className={`${styles.pill} ${badge.cls}`}>{badge.label}</span> : null}
      </div>
      <div className={styles.cardBody}>
        <span className={styles.cardKind}>{kindLabel(product.kind)}</span>
        <h3>{product.shortTitle}</h3>
        <p>{product.subtitle}</p>
        <div className={styles.examTags}>
          {product.exams.length ? (
            <>
              {product.exams.slice(0, 3).map((id) => <span key={id}>{examLabel(id)}</span>)}
              {product.exams.length > 3 ? <span>+{product.exams.length - 3}</span> : null}
            </>
          ) : <span>ใช้ได้ทุกสนาม</span>}
        </div>
        <div className={styles.cardFoot}>
          <strong>{formatThb(product.priceThb)}</strong>
          <span>ดูรายละเอียด →</span>
        </div>
      </div>
    </Link>
  );
}

export default async function ShopPage({ searchParams }: { searchParams: Promise<{ exam?: string; kind?: string; demo?: string }> }) {
  const { exam, kind, demo: demoParam } = await searchParams;
  const demo = process.env.NODE_ENV !== 'production' && demoParam === '1';
  const all = demo ? [...LISTED_PRODUCTS, ...DEMO_PRODUCTS] : LISTED_PRODUCTS;
  const activeExam = SHOP_EXAMS.some((e) => e.id === exam) ? exam! : null;
  const activeKind = PRODUCT_KINDS.some((k) => k.id === kind) ? kind! : null;
  const shown = all.filter((p) => (!activeKind || p.kind === activeKind) && (!activeExam || !p.exams.length || p.exams.includes(activeExam)));
  const big = all.length > 3;
  // A small shop is one row (new items first) with a single "next product" card; a big one gets a shelf per category.
  const shelves = big
    ? [...new Set(shown.map((p) => p.category))].map((category) => ({ category, items: shown.filter((p) => p.category === category) }))
    : shown.length
      ? [{ category: 'สินค้าทั้งหมด', items: [...shown].sort((a, b) => Number(b.badge === 'new') - Number(a.badge === 'new')) }]
      : [];
  const href = (next: { exam?: string | null; kind?: string | null }) => {
    const q = new URLSearchParams();
    const k = next.kind === undefined ? activeKind : next.kind;
    const e = next.exam === undefined ? activeExam : next.exam;
    if (k) q.set('kind', k);
    if (e) q.set('exam', e);
    if (demo) q.set('demo', '1');
    const qs = q.toString();
    return qs ? `/shop?${qs}` : '/shop';
  };

  return (
    <div className="home-shell" id="top">
      <SiteNav />
      <main id="main-content" className={styles.page}>
        <section className={styles.shopHero}>
          <div className={styles.wrap}>
            {demo ? <p className={styles.demoNote}>โหมดตัวอย่าง: สินค้าส่วนใหญ่ในหน้านี้เป็นของสมมติ เห็นเฉพาะในเครื่อง</p> : null}
            <p className={styles.eyebrow}>ร้านค้า SlothMove</p>
            <h1>ตัวช่วยเตรียมสอบ <span className={styles.mark}>พร้อมใช้</span></h1>
            <p className={styles.lead}>ชีทสรุปจากตัวกฎหมายฉบับจริง ซื้อครั้งเดียว ดาวน์โหลดซ้ำได้ตลอดจากบัญชีของคุณ</p>
            <ul className={styles.trust}>
              <li>ดาวน์โหลดได้ทันทีหลังจ่าย</li>
              <li>อัปเดตฟรีเมื่อเนื้อหาเปลี่ยน</li>
              <li>จ่ายผ่าน Stripe ปลอดภัย</li>
            </ul>
          </div>
        </section>

        {big ? (
          <nav className={styles.filterBar} aria-label="กรองสินค้า">
            <div className={`${styles.wrap} ${styles.chips}`}>
              <Link href={href({ kind: null })} className={!activeKind ? styles.chipOn : undefined} scroll={false}>ทั้งหมด</Link>
              {PRODUCT_KINDS.map((k) => (
                <Link key={k.id} href={href({ kind: k.id })} className={activeKind === k.id ? styles.chipOn : undefined} scroll={false}>
                  {k.label} <small>{all.filter((p) => p.kind === k.id).length}</small>
                </Link>
              ))}
              <span className={styles.chipDivider} aria-hidden="true" />
              {SHOP_EXAMS.map((e) => (
                <Link key={e.id} href={href({ exam: activeExam === e.id ? null : e.id })} className={activeExam === e.id ? styles.chipExamOn : styles.chipExam} scroll={false}>
                  {e.label}
                </Link>
              ))}
            </div>
          </nav>
        ) : null}

        <div className={styles.wrap}>
          {shelves.map((shelf) => (
            <section key={shelf.category} className={styles.shelf} aria-label={shelf.category}>
              {big ? <h2 className={styles.shelfTitle}>{shelf.category} <small>{shelf.items.length} รายการ</small></h2> : null}
              <ul className={styles.grid}>
                {shelf.items.map((product) => <li key={product.slug}><ProductCard product={product} /></li>)}
                {!big ? (
                  <li className={styles.cardGhost}>
                    <span>สินค้าชิ้นต่อไป</span>
                    <p>กำลังทำอยู่ ติดตามได้ที่เพจ SlothMove</p>
                  </li>
                ) : null}
              </ul>
            </section>
          ))}
          {!shelves.length ? <p className={styles.empty}>ยังไม่มีสินค้าในหมวดนี้ เร็ว ๆ นี้</p> : null}
        </div>
      </main>
      <Footer />
    </div>
  );
}
