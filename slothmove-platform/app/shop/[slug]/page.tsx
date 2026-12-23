import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { SiteNav } from '@/components/nav/SiteNav';
import { Footer } from '@/components/Footer';
import { CheckoutButton } from '@/components/commerce/CheckoutButton';
import { ProductThumb } from '@/components/shop/ProductThumb';
import { buildMetadata } from '@/lib/seo';
import { formatThb, getProduct, kindLabel, PRODUCTS } from '@/lib/shop';
import { prakatForSheet, prakatHref } from '@/lib/prakat';
import { getSupabaseServer } from '@/lib/supabase-server';
import styles from '@/components/shop/Shop.module.css';

export const dynamic = 'force-dynamic';

export function generateStaticParams() {
  return PRODUCTS.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const product = getProduct((await params).slug);
  if (!product) return {};
  const meta = buildMetadata({ title: product.title, description: product.pitch, path: `/shop/${product.slug}`, image: product.ogImage });
  return product.giftFor ? { ...meta, robots: { index: false, follow: true } } : meta;
}

async function ownsProduct(productId: string) {
  try {
    const supabase = await getSupabaseServer();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return false;
    const { data } = await supabase
      .from('entitlements')
      .select('expires_at')
      .eq('user_id', user.id)
      .eq('product_id', productId)
      .maybeSingle();
    return Boolean(data && (!data.expires_at || Date.parse(data.expires_at) > Date.now()));
  } catch {
    return false;
  }
}

const DOWNLOAD_NOTICE: Record<string, string> = {
  'not-owned': 'บัญชีนี้ยังไม่ได้ซื้อสินค้านี้ ถ้าจ่ายเงินแล้ว ลองรีเฟรชหน้านี้อีกครั้ง',
  unavailable: 'ดาวน์โหลดไม่สำเร็จชั่วคราว กรุณาลองใหม่ หรือทักเพจ SlothMove'
};

export default async function SheetPage({
  params,
  searchParams
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ download?: string }>;
}) {
  const product = getProduct((await params).slug);
  if (!product) notFound();
  const { download } = await searchParams;
  const owned = product.status === 'on_sale' && (await ownsProduct(product.productId));
  const notice = download ? DOWNLOAD_NOTICE[download] : null;
  const prakat = prakatForSheet(product.slug);
  const gift = product.giftFor ? getProduct(product.giftFor) : null;

  const buyBox = (
    <div className={styles.buy}>
      <div className={styles.price}>
        <strong>{gift ? 'ของขวัญสมาชิก' : formatThb(product.priceThb)}</strong>
        <span>{gift ? 'สำหรับสมาชิกที่สมัครถึง 15 ธ.ค. 2569' : 'จ่ายครั้งเดียว ดาวน์โหลดได้ตลอด'}</span>
      </div>
      {owned ? (
        product.parts ? (
          <ul className={styles.parts}>
            {product.parts.map((part, i) => (
              <li key={part.file}><a href={`/api/shop/download/${product.slug}?part=${i + 1}`}>{part.label}</a></li>
            ))}
          </ul>
        ) : (
          <a className={styles.primary} href={`/api/shop/download/${product.slug}`}>ดาวน์โหลดไฟล์</a>
        )
      ) : gift ? (
        <Link className={styles.primary} href={`/shop/${gift.slug}`}>ดูชุด {gift.shortTitle}</Link>
      ) : product.status === 'on_sale' ? (
        <CheckoutButton
          productId={product.productId}
          className={styles.checkout}
          analyticsEventName="shop_checkout_click"
          analyticsParameters={{ product: product.slug, kind: product.kind }}
        >
          ซื้อเลย
        </CheckoutButton>
      ) : (
        <button type="button" className={styles.primary} disabled>เปิดขายเร็ว ๆ นี้</button>
      )}
      {notice ? <p className={styles.notice} role="alert">{notice}</p> : null}
      <ul className={styles.buyList}>
        <li>{product.pages}</li>
        <li>{product.updated}</li>
        <li>{owned ? (gift ? 'บัญชีนี้ได้รับสิทธิ์แล้ว กดดาวน์โหลดได้ทุกเมื่อ' : 'บัญชีนี้ซื้อแล้ว กดดาวน์โหลดซ้ำได้ทุกเมื่อ') : gift ? `ไม่ใช่สมาชิกรุ่นแรก เล่มนี้อยู่ในชุด ${gift.shortTitle}` : 'ต้องเข้าสู่ระบบก่อนซื้อ (สมัครฟรี)'}</li>
      </ul>
      {prakat ? <Link className={styles.sample} href={prakatHref(prakat)}>อ่านสรุปประกาศสอบ{prakat.short} →</Link> : null}
      {product.freeSample && !owned ? <Link className={styles.sample} href={product.freeSample.href}>{product.freeSample.label} →</Link> : null}
    </div>
  );

  return (
    <div className="home-shell" id="top">
      <SiteNav />
      <main id="main-content" className={styles.page}>
        <section className={styles.productHero}>
          <div className={`${styles.wrap} ${styles.productTop}`}>
            <nav className={styles.crumbs} aria-label="breadcrumb">
              <Link href="/shop">ร้านค้า</Link><span aria-hidden="true">/</span><span aria-current="page">{product.shortTitle}</span>
            </nav>
            <div className={styles.productGrid}>
              <div className={styles.productCover}><ProductThumb product={product} size="lg" /></div>
              <div className={styles.productInfo}>
                <div className={styles.infoTags}>
                  <span className={styles.cardKind}>{kindLabel(product.kind)}</span>
                  {product.status === 'coming_soon' ? <span className={`${styles.pill} ${styles.soon}`}>เร็ว ๆ นี้</span> : null}
                </div>
                <h1>{product.title}</h1>
                <p className={styles.subtitle}>{product.subtitle}</p>
                <p className={styles.lead}>{product.pitch}</p>
                {buyBox}
              </div>
            </div>
          </div>
        </section>

        {product.mockup ? (
          <section className={styles.wrap}>
            <h2 className={styles.peekTitle}>ดูหน้าจริงก่อนซื้อ</h2>
            <ul className={styles.peek}>
              {product.mockup.pages.map((page) => (
                <li key={page.src}>
                  <a href={page.src} target="_blank" rel="noopener">
                    <Image src={page.src} width={800} height={1131} alt={`ตัวอย่างหน้า: ${page.label}`} sizes="(max-width: 720px) 60vw, 270px" />
                  </a>
                  <p>{page.label}</p>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        <section className={styles.wrap}>
          <ul className={styles.highlights}>
            {product.highlights.map((item) => (
              <li key={item.title}><h3>{item.title}</h3><p>{item.desc}</p></li>
            ))}
          </ul>
        </section>

        {product.versions ? (
          <section className={styles.wrap}>
            <h2 className={styles.h2}>รวมครบทุกฉบับ</h2>
            <ol className={styles.versions}>
              {product.versions.map((v) => (
                <li key={v.year}><b>{v.year}</b><span>{v.name}</span><p>{v.change}</p></li>
              ))}
            </ol>
          </section>
        ) : null}

        <section className={styles.wrap}>
          <h2 className={styles.h2}>ข้างในมีอะไรบ้าง</h2>
          <ol className={styles.toc}>
            {product.toc.map((chapter, index) => (
              <li key={chapter.title}>
                <span className={styles.tocNo}>{String(index + 1).padStart(2, '0')}</span>
                <div><h3>{chapter.title}</h3><p>{chapter.points.join(' · ')}</p></div>
              </li>
            ))}
          </ol>
        </section>

        <section className={`${styles.wrap} ${styles.twoCol}`}>
          <div>
            <h2 className={styles.h2}>เหมาะกับใคร</h2>
            <ul className={styles.checks}>{product.forWho.map((who) => <li key={who}>{who}</li>)}</ul>
          </div>
          <div>
            <h2 className={styles.h2}>ซื้อยังไง</h2>
            <ol className={styles.steps}>
              <li>เข้าสู่ระบบ หรือสมัครฟรี</li>
              <li>กด "ซื้อเลย" แล้วจ่ายเงินที่หน้า Stripe</li>
              <li>กลับมาหน้านี้ กด "ดาวน์โหลดไฟล์" ได้ทันที</li>
            </ol>
          </div>
        </section>

        <section className={styles.wrap}>
          <h2 className={styles.h2}>คำถามที่พบบ่อย</h2>
          <div className={styles.faq}>
            {product.faqs.map((item) => (
              <details key={item.q}><summary>{item.q}</summary><p>{item.a}</p></details>
            ))}
          </div>
        </section>

        <section className={`${styles.wrap} ${styles.bottomBuy}`}>
          <div>
            <h2>{product.shortTitle}</h2>
            <p>{product.subtitle}</p>
          </div>
          {buyBox}
        </section>
      </main>
      <Footer />
    </div>
  );
}
