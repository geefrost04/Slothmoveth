import { Rich } from './RichText';
import styles from './PremiumDiagram.module.css';
import type { Diagram, LessonBlock } from './sarabanLessonData';

// "Premium" visual explanation boxes: structures, timelines, flows, matrices. Colours follow --sl-maroon (the lesson accent).
type DiagramBlock = Extract<LessonBlock, { type: 'diagram' }>;

const DEFAULT_BADGE: Record<Diagram['kind'], string> = {
  timeline: 'ไทม์ไลน์',
  tree: 'ผังโครงสร้าง',
  groups: 'แผนผัง',
  relation: 'ความสัมพันธ์',
  flow: 'ผังขั้นตอน',
  matrix: 'ตารางเปรียบเทียบ',
  formula: 'สูตร',
  bars: 'กราฟ'
};

function Body({ diagram }: { diagram: Diagram }) {
  switch (diagram.kind) {
    case 'timeline':
      return (
        <ol className={styles.timeline}>
          {diagram.items.map((item) => <li key={item.when + item.text}><b>{item.when}</b><span><Rich text={item.text} /></span></li>)}
        </ol>
      );
    case 'tree':
      return (
        <div className={styles.tree}>
          {diagram.levels.map((level, i) => (
            <div key={level.label + i}>
              {i ? <span className={styles.treeLink} aria-hidden="true" /> : null}
              <div className={styles.treeLevel}>
                <span className={styles.treeLabel}>{level.label}</span>
                <div className={styles.treeBoxes}>
                  {level.boxes.map((box, keyNo) => (
                    <div key={keyNo} className={`${styles.treeBox} ${box.here ? styles.here : ''} ${box.dim ? styles.dim : ''}`}>
                      <Rich text={box.title} />
                      {box.sub ? <small><Rich text={box.sub} /></small> : null}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      );
    case 'groups':
      return (
        <>
          <div className={styles.groups} style={{ ['--cols' as string]: Math.min(diagram.groups.length, 4) }}>
            {diagram.groups.map((group) => (
              <div className={styles.group} key={group.title}>
                <h5>{group.title}</h5>
                {group.chips.map((chip) => <span key={chip.text} className={`${styles.chip} ${styles[chip.tone ?? 'soft']}`}><Rich text={chip.text} /></span>)}
              </div>
            ))}
          </div>
          {diagram.legend?.length ? (
            <div className={styles.legend}>
              {diagram.legend.map((item) => <span key={item.text}><i className={styles[item.tone]} />{item.text}</span>)}
            </div>
          ) : null}
        </>
      );
    case 'relation':
      return (
        <div className={styles.relation}>
          <div className={styles.relSources} style={{ ['--cols' as string]: diagram.sources.length }}>
            {diagram.sources.map((source, keyNo) => (
              <div key={keyNo} className={styles.relCol}>
                <div className={`${styles.node} ${source.dashed ? styles.dashed : ''}`}><Rich text={source.title} />{source.sub ? <small><Rich text={source.sub} /></small> : null}</div>
                <span className={`${styles.edge} ${source.dashed ? styles.edgeDashed : ''}`}>↓ {source.edge}</span>
              </div>
            ))}
          </div>
          <div className={`${styles.node} ${styles.nodeMain}`}><Rich text={diagram.target.title} />{diagram.target.sub ? <small><Rich text={diagram.target.sub} /></small> : null}</div>
        </div>
      );
    case 'flow':
      return (
        <ol className={styles.flow}>
          {diagram.steps.map((step, i) => (
            <li key={step.title + i} className={step.tone ? styles[`flow_${step.tone}`] : ''}>
              <span className={styles.flowNo}>{i + 1}</span>
              <div>
                <strong><Rich text={step.title} /></strong>
                {step.who ? <em>{step.who}</em> : null}
                {step.sub ? <p><Rich text={step.sub} /></p> : null}
              </div>
            </li>
          ))}
        </ol>
      );
    case 'matrix':
      return (
        <div className={styles.matrix} style={{ ['--cols' as string]: diagram.cols ?? 2 }}>
          {diagram.cells.map((cell, keyNo) => (
            <div key={keyNo} className={`${styles.cell} ${cell.tone ? styles[`cell_${cell.tone}`] : ''}`}>
              <h5><Rich text={cell.title} /></h5>
              <ul>{cell.points.map((point) => <li key={point}><Rich text={point} /></li>)}</ul>
            </div>
          ))}
        </div>
      );
    case 'formula':
      return (
        <div className={styles.formula}>
          <div className={styles.formulaRow}>
            {diagram.parts.map((part, i) => (
              <div key={part.text + i} className={styles.formulaPart}>
                <strong>{part.text}</strong>
                <span><Rich text={part.label} /></span>
              </div>
            ))}
          </div>
          {diagram.result ? <p className={styles.formulaResult}><Rich text={diagram.result} /></p> : null}
        </div>
      );
    case 'bars': {
      const max = Math.max(...diagram.items.map((item) => Math.abs(item.value)), 1);
      const hasNegative = diagram.items.some((item) => item.value < 0);
      // Negative area is only as tall as the largest negative bar, so labels stay close to the bars.
      const neg = Math.max(...diagram.items.map((item) => -item.value), 0) / max;
      return (
        <div className={styles.bars} style={{ ['--neg' as string]: Math.max(neg, 0.06) }}>
          {diagram.items.map((item, keyNo) => (
            <div key={keyNo} className={styles.bar}>
              <div className={styles.barTrack}>
                <div className={styles.barUp}>{item.value >= 0 ? <span className={styles.barPos} style={{ ['--h' as string]: `${(item.value / max) * 100}%` }} /> : null}</div>
                {hasNegative ? <div className={styles.barDown}>{item.value < 0 ? <span className={styles.barNeg} style={{ ['--h' as string]: `${(-item.value / max / Math.max(neg, 0.06)) * 100}%` }} /> : null}</div> : null}
              </div>
              <b>{item.value.toLocaleString('th-TH')}{diagram.unit ? ` ${diagram.unit}` : ''}</b>
              <span>{item.label}</span>
              {item.note ? <small>{item.note}</small> : null}
            </div>
          ))}
        </div>
      );
    }
    default:
      return null;
  }
}

export function PremiumDiagram({ block }: { block: DiagramBlock }) {
  return (
    <figure className={styles.box}>
      <figcaption className={styles.head}>
        <span className={styles.badge}>PREMIUM · {block.badge ?? DEFAULT_BADGE[block.diagram.kind]}</span>
        <b>{block.title}</b>
      </figcaption>
      <Body diagram={block.diagram} />
      {block.foot ? <p className={styles.foot}><Rich text={block.foot} /></p> : null}
    </figure>
  );
}
