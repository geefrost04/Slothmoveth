import Image from 'next/image';
import { kindLabel, type ShopProduct } from '@/lib/shop';
import styles from './ProductThumb.module.css';

// Drawn product thumbnail: a document page (or slide deck) that previews what is inside,
// so products can be listed before real photos exist. Sized in em; `size` sets the scale.
const bars = (n: number) => Array.from({ length: n }, (_, i) => <i key={i} />);

function Body({ layout }: { layout: ShopProduct['cover']['layout'] }) {
  switch (layout) {
    case 'table':
      return (
        <div className={styles.table}>
          <div className={styles.tHead}>{bars(3)}</div>
          {[0, 1, 2, 3].map((r) => <div key={r} className={styles.tRow}>{bars(3)}</div>)}
        </div>
      );
    case 'timeline':
      return (
        <div className={styles.timeline}>
          <div className={styles.tlLine}>{bars(4)}</div>
          <div className={styles.tlCols}>{[0, 1, 2, 3].map((c) => <div key={c}>{bars(2)}</div>)}</div>
          <div className={styles.lines}>{bars(3)}</div>
        </div>
      );
    case 'diagram':
      return (
        <div className={styles.diagram}>
          <span className={styles.dTop} />
          <span className={styles.dStem} />
          <div className={styles.dRow}>{bars(3)}</div>
          <div className={styles.lines}>{bars(2)}</div>
        </div>
      );
    case 'planner':
      return (
        <div className={styles.planner}>
          {Array.from({ length: 28 }, (_, i) => <i key={i} className={[2, 5, 9, 10, 16, 23].includes(i) ? styles.on : i < 12 ? styles.done : undefined} />)}
        </div>
      );
    case 'checklist':
      return (
        <div className={styles.checklist}>
          {[1, 1, 0, 1, 0].map((done, i) => <div key={i} className={done ? styles.checked : undefined}><b /><i /></div>)}
        </div>
      );
    case 'slides':
    case 'letter':
      return null;
  }
}

export function ProductThumb({ product, size = 'md' }: { product: ShopProduct; size?: 'md' | 'lg' }) {
  const { cover } = product;
  if (product.mockup) {
    const image = size === 'lg' ? product.mockup.hero : product.mockup.thumb;
    return (
      <div className={size === 'lg' ? styles.photoLg : styles.photo} aria-hidden="true">
        <Image src={image.src} width={image.width} height={image.height} alt="" priority={size === 'lg'} sizes={size === 'lg' ? '(max-width: 900px) 100vw, 620px' : '(max-width: 700px) 45vw, 280px'} />
      </div>
    );
  }
  const style = { '--tint': cover.tint ?? '#3d8c6c' } as React.CSSProperties;
  const [first, ...rest] = cover.lines;

  if (cover.layout === 'letter') {
    // Featured cover: an official letter with year tabs, a speed stamp and a highlighted title.
    return (
      <div className={`${styles.stage} ${styles[size]} ${styles.featured}`} style={style} aria-hidden="true">
        <div className={styles.paperBack} />
        <div className={styles.letterWrap}>
          {cover.tabs ? (
            <div className={styles.tabs}>{cover.tabs.map((tab) => <span key={tab}>{tab}</span>)}</div>
          ) : null}
          <div className={`${styles.paper} ${styles.letter}`}>
            <div className={styles.top}>
              <span className={styles.kind}>{kindLabel(product.kind)}</span>
              <span className={styles.brand}>SlothMove</span>
            </div>
            <strong className={styles.letterTitle}>
              <small>{first}</small>
              <span><mark>{rest.join(' ')}</mark></span>
            </strong>
            <div className={styles.memo}>
              <span className={styles.crest} />
              <div className={styles.memoHead}><i /><i /></div>
              <div className={styles.memoLines}><b>เรื่อง</b><i /></div>
              <div className={styles.memoLines}><b>เรียน</b><i /></div>
              <div className={styles.lines}>{bars(3)}</div>
              <div className={styles.sign}><i /><i /></div>
            </div>
            {cover.note ? <span className={styles.ribbon}>{cover.note}</span> : null}
          </div>
          {cover.stamp ? <span className={styles.stamp}>{cover.stamp}</span> : null}
          <span className={styles.postit}>จุดหลอก<br />ที่ต้องระวัง</span>
          <span className={styles.clip} />
        </div>
      </div>
    );
  }

  if (cover.layout === 'slides') {
    return (
      <div className={`${styles.stage} ${styles[size]}`} style={style} aria-hidden="true">
        <div className={styles.deck}>
          <div className={`${styles.slide} ${styles.slideBack}`} />
          <div className={styles.slide}>
            <span className={styles.kind}>{kindLabel(product.kind)}</span>
            <strong className={styles.title}>{first}<em>{rest.join(' ')}</em></strong>
            <div className={styles.slideRow}>{bars(3)}</div>
            {cover.note ? <span className={styles.note}>{cover.note}</span> : null}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`${styles.stage} ${styles[size]}`} style={style} aria-hidden="true">
      <div className={styles.paperBack} />
      <div className={styles.paper}>
        <div className={styles.top}>
          <span className={styles.kind}>{kindLabel(product.kind)}</span>
          <span className={styles.brand}>SlothMove</span>
        </div>
        <strong className={styles.title}>{first}{rest.length ? <em>{rest.join(' ')}</em> : null}</strong>
        {cover.note ? <span className={styles.note}>{cover.note}</span> : null}
        <Body layout={cover.layout} />
        <span className={styles.foot} />
      </div>
    </div>
  );
}
