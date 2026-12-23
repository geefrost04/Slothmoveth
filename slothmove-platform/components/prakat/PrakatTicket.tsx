import Image from 'next/image';
import Link from 'next/link';
import { TrackedLink } from '@/components/analytics/TrackedLink';
import { applyStatus, prakatHref, type Prakat } from '@/lib/prakat';
import { formatThb, getProduct } from '@/lib/shop';
import styles from './Prakat.module.css';

// One announcement: seat count on the green stub, facts in the middle, dates still to come on the right.
export function PrakatTicket({ prakat, from }: { prakat: Prakat; from: string }) {
  const now = Date.now();
  const status = applyStatus(prakat, now);
  const href = prakatHref(prakat);
  const sheet = prakat.sheetSlug ? getProduct(prakat.sheetSlug) : null;
  const dates = prakat.dates.filter((d) => Date.parse(d.until) >= now);
  return (
    <article className={styles.ticket}>
      <div className={styles.stub}>
        <span>รับ</span><b>{prakat.seats}</b><span>อัตรา</span>
      </div>
      <div className={styles.body}>
        <span className={`${styles.status} ${styles[status.tone]}`}>{status.text}</span>
        <div className={styles.name}>
          <Image src={prakat.logo.src} width={60} height={60} alt={prakat.logo.alt} />
          <div><h3>{prakat.title}</h3><p>{prakat.agency}</p></div>
        </div>
        <dl className={styles.facts}>
          <div><dt>วุฒิ</dt><dd>{prakat.degree}</dd></div>
          <div><dt>เงินเดือน</dt><dd>{prakat.salary}</dd></div>
        </dl>
        <p className={styles.highlight}><mark>{prakat.highlight}</mark></p>
        <div className={styles.btns}>
          <TrackedLink href={href} className={styles.read} eventName="prakat_card_click" parameters={{ location: from, prakat: prakat.slug }}>อ่านสรุปประกาศ</TrackedLink>
          {sheet ? (
            <TrackedLink href={`/shop/${sheet.slug}`} className={styles.sheetLink} eventName="prakat_sheet_click" parameters={{ location: from, product: sheet.slug }}>
              ชีทสนามนี้ {formatThb(sheet.priceThb)}
            </TrackedLink>
          ) : null}
        </div>
      </div>
      {dates.length ? (
        <ol className={styles.dates} aria-label="วันสำคัญ">
          {dates.map((d) => (
            <li key={d.title}>
              <Link href={href + d.anchor}>
                <span className={styles.day}><b>{d.day}</b>{d.month}</span>
                <span className={styles.dateText}><strong>{d.title}</strong><small>{d.note}</small></span>
              </Link>
            </li>
          ))}
        </ol>
      ) : null}
    </article>
  );
}
