'use client';

import { useState } from 'react';
import { Rich } from './RichText';
import shared from './StudySheetReader.module.css';
import styles from './SarabanLesson.module.css';
import { SARABAN_LESSONS, type LessonBlockWithBody as LessonBlock, type SarabanLesson } from './sarabanLessonData';
import { PremiumDiagram } from './PremiumDiagram';

function SectionHeader({ index, eyebrow, title, intro, explain, fold }: { index: number; eyebrow?: string; title: string; intro?: string; explain?: string[]; fold?: boolean }) {
  return (
    <div className={styles.sectionHeader}>
      <span className={styles.sectionIndex}>{String(index).padStart(2, '0')}</span>
      <div>
        {eyebrow ? <span className={styles.sectionEyebrow}>{eyebrow}</span> : null}
        <h2>{title}</h2>
        {intro ? <p><Rich text={intro} /></p> : null}
        {explain?.length ? (
          fold ? (
            <details className={styles.fold}>
              <summary>อ่านคำอธิบาย</summary>
              <div className={styles.explain}>{explain.map((para, i) => <p key={i}><Rich text={para} /></p>)}</div>
            </details>
          ) : <div className={styles.explain}>{explain.map((para, i) => <p key={i}><Rich text={para} /></p>)}</div>
        ) : null}
      </div>
    </div>
  );
}

// How a table behaves on a phone (guide layout only): short cells keep the real table, a bare row number sits beside its text.
function tableShape(block: { columns: string[]; rows: string[][] }) {
  const size = (cell: string) => cell.replace(/[*\u200b\u2060\u0e31\u0e34-\u0e3a\u0e47-\u0e4e]/g, '').length;
  if (block.columns.length >= 3 && block.rows.every((row) => row.every((cell) => size(cell) <= 11) && row.reduce((sum, cell) => sum + size(cell), 0) <= 32)) return styles.compactTable;
  if (block.rows.every((row) => size(row[0]) <= 3 || size(row[0]) <= 4 && /\d/.test(row[0]))) return styles.numberedTable;
  return '';
}

function Block({ block, index }: { block: LessonBlock; index: number }) {
  switch (block.type) {
    case 'code':
      return (
        <section className={`${styles.section} ${styles.notebook}`}>
          <SectionHeader index={index} eyebrow={block.eyebrow} title={block.title} intro={block.intro} explain={block.explain} fold={block.fold} />
          <div className={styles.codeStrip}>
            {block.parts.map((part, partIndex) => (
              <div className={styles.codePart} key={`${part.text}-${partIndex}`} style={{ ['--part' as string]: part.color }}>
                <strong>{part.text}</strong>
                <span>{part.label}</span>
              </div>
            ))}
          </div>
          {block.note ? <p className={styles.tableNote}><Rich text={block.note} /></p> : null}
        </section>
      );
    case 'mindmap':
      return (
        <section className={`${styles.section} ${styles.notebook}`}>
          <SectionHeader index={index} eyebrow="Mind map" title={block.title} explain={block.explain} fold={block.fold} />
          <div className={styles.mindmap}>
            <div className={styles.mindCenter}><span>{block.center}</span></div>
            <div className={styles.mindBranches}>
              {block.branches.map((branch) => (
                <div className={styles.mindBranch} key={branch.label} style={{ ['--branch' as string]: branch.color }}>
                  <strong>{branch.label}</strong>
                  <ul>{branch.leaves.map((leaf) => <li key={leaf}>{leaf}</li>)}</ul>
                </div>
              ))}
            </div>
          </div>
        </section>
      );
    case 'cards':
      return (
        <section className={`${styles.section} ${styles.notebook}`}>
          <SectionHeader index={index} eyebrow={block.eyebrow} title={block.title} intro={block.intro} explain={block.explain} fold={block.fold} />
          <div className={styles.cardGrid}>
            {block.items.map((item) => (
              <article className={styles.card} key={item.name} style={item.accent ? { borderTopColor: item.accent } : undefined}>
                {item.tag ? <span className={styles.cardTag}>{item.tag}</span> : null}
                <h3>{item.name}</h3>
                {item.sub ? <p className={styles.cardSub}><Rich text={item.sub} /></p> : null}
                {item.points?.length ? (
                  <ul>
                    {item.points.map((point) => <li key={point}><Rich text={point} /></li>)}
                  </ul>
                ) : null}
                {item.example ? <div className={styles.cardExample}><span>ตัวอย่าง</span><p><Rich text={item.example} /></p></div> : null}
              </article>
            ))}
          </div>
        </section>
      );
    case 'table':
      return (
        <section className={styles.section}>
          <SectionHeader index={index} eyebrow={block.eyebrow} title={block.title} intro={block.intro} explain={block.explain} fold={block.fold} />
          <div className={styles.tableWrap}>
            <table className={`${styles.table} ${tableShape(block)}`}>
              <thead>
                <tr>{block.columns.map((column, columnIndex) => <th key={`${columnIndex}-${column}`}>{column}</th>)}</tr>
              </thead>
              <tbody>
                {block.rows.map((row, rowIndex) => (
                  <tr key={rowIndex}>
                    {row.map((cell, cellIndex) => (
                      <td key={cellIndex} data-label={block.columns[cellIndex]}><span><Rich text={cell} /></span></td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {block.note ? <p className={styles.tableNote}><Rich text={block.note} /></p> : null}
        </section>
      );
    case 'steps':
      return (
        <section className={styles.section}>
          <SectionHeader index={index} eyebrow={block.eyebrow} title={block.title} intro={block.intro} explain={block.explain} fold={block.fold} />
          <ol className={styles.steps}>
            {block.items.map((item, stepIndex) => (
              <li key={item.title}>
                <span className={styles.stepNo}>{stepIndex + 1}</span>
                <div>
                  <strong>{item.title.replace(new RegExp(`^${stepIndex + 1}[).]\\s*`), '')}</strong>
                  <p><Rich text={item.desc} /></p>
                </div>
              </li>
            ))}
          </ol>
        </section>
      );
    case 'numbers':
      return (
        <section className={styles.section}>
          <SectionHeader index={index} eyebrow={block.eyebrow} title={block.title} intro={block.intro} explain={block.explain} fold={block.fold} />
          <div className={styles.numberGrid}>
            {block.items.map((item) => (
              <div className={styles.numberTile} key={item.label}>
                <strong>{item.value}<small>{item.unit}</small></strong>
                <span><Rich text={item.label} /></span>
              </div>
            ))}
          </div>
        </section>
      );
    case 'compare':
      return (
        <section className={styles.section}>
          <SectionHeader index={index} eyebrow={block.eyebrow} title={block.title} intro={block.intro} explain={block.explain} fold={block.fold} />
          <div className={styles.compare}>
            {[block.left, block.right].map((side) => (
              <div className={styles.compareSide} key={side.title}>
                <h3>{side.title}</h3>
                <ul>{side.points.map((point) => <li key={point}><Rich text={point} /></li>)}</ul>
              </div>
            ))}
          </div>
          {block.verdict ? <p className={styles.compareVerdict}><Rich text={block.verdict} /></p> : null}
        </section>
      );
    case 'letter':
      return (
        <section className={styles.section}>
          <SectionHeader index={index} eyebrow={block.eyebrow} title={block.title} intro={block.intro} explain={block.explain} fold={block.fold} />
          <div className={styles.letterLayout}>
            <div className={styles.letterPaper} aria-label={block.title}>
              {block.noCrest ? null : <div className={styles.letterCrest} aria-hidden="true"><span>ครุฑ</span><small>สูง 3 ซม.</small></div>}
              {block.lines.map((line) => (
                <div key={line.label} className={`${styles.letterLine} ${styles[`align_${line.align ?? 'left'}`]}`}>
                  <span className={styles.letterPin}>{line.pin}</span>
                  <span className={styles.letterText}>{line.sample}</span>
                </div>
              ))}
            </div>
            <ol className={styles.letterLegend}>
              {block.lines.map((line) => (
                <li key={line.label}>
                  <span className={styles.letterPin}>{line.pin}</span>
                  <div>
                    <strong>{line.label}</strong>
                    <p><Rich text={line.rule} /></p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>
      );
    case 'callout':
      return (
        <aside className={`${styles.callout} ${styles[`callout_${block.tone}`]}`}>
          <span className={styles.calloutIcon} aria-hidden="true">{block.tone === 'warn' ? '!' : block.tone === 'law' ? '§' : '✦'}</span>
          <div>
            <strong>{block.title}</strong>
            <p><Rich text={block.body} /></p>
          </div>
        </aside>
      );
    case 'diagram':
      return <PremiumDiagram block={block} />;
    default:
      return null;
  }
}

function QuizCard({ item, number }: { item: SarabanLesson['quiz'][number]; number: number }) {
  const [picked, setPicked] = useState<number | null>(null);
  const answered = picked !== null;
  return (
    <article className={styles.quizCard}>
      <p className={styles.quizQuestion}><span>ข้อ {number}</span><Rich text={item.q} /></p>
      <div className={styles.quizChoices}>
        {item.choices.map((choice, index) => {
          const state = !answered ? '' : index === item.answer ? styles.choiceRight : index === picked ? styles.choiceWrong : styles.choiceDim;
          return (
            <button type="button" key={choice} className={`${styles.quizChoice} ${state}`} onClick={() => setPicked(index)} disabled={answered}>
              <span>{['ก', 'ข', 'ค', 'ง'][index]}</span>{choice}
            </button>
          );
        })}
      </div>
      {answered ? (
        <p className={styles.quizWhy}>
          <strong>{picked === item.answer ? 'ถูกต้อง' : `เฉลย: ${item.choices[item.answer]}`}</strong> <Rich text={item.why} />
        </p>
      ) : null}
    </article>
  );
}

export function SarabanLessonView({ slug, inReader = false }: { slug: string; inReader?: boolean }) {
  const lesson = SARABAN_LESSONS.find((item) => item.slug === slug);
  return lesson ? <LessonView lesson={lesson} inReader={inReader} /> : null;
}

// Beginner layout: what you must answer → why it exists → what to memorise → details → recall → quiz → optional reading.
function GuideView({ lesson, inReader, reading }: { lesson: SarabanLesson; inReader: boolean; reading: boolean }) {
  const { goals = [], story = [], check = [], quick = [] } = lesson;
  const core = lesson.blocks.filter((block) => block.level !== 'extra');
  const extra = lesson.blocks.filter((block) => block.level === 'extra');
  return (
    <div className={`${shared.seriesLesson} ${styles.lesson} ${styles.guide} ${reading ? styles.reading : ''}`}>
      {inReader ? null : <section className={`${shared.lessonHero} ${styles.hero}`}>
        <div>
          <span className={shared.lessonKicker}>{lesson.kicker}</span>
          <h2>{lesson.heroTitle}</h2>
          <p><Rich text={lesson.lead} /></p>
        </div>
        <div className={shared.lessonFormulaCard} aria-label="สูตรจำ">
          <span>{lesson.formula.label}</span>
          <strong>{lesson.formula.value}</strong>
          <small>{lesson.formula.note}</small>
        </div>
      </section>}

      <section className={styles.goals} aria-label="เป้าหมายบทนี้">
        <h2>อ่านจบแล้ว ต้องตอบ {goals.length} ข้อนี้ได้</h2>
        <ol>{goals.map((goal) => <li key={goal}><span><Rich text={goal} /></span></li>)}</ol>
      </section>

      <section className={styles.story} id="h-story">
        <h2>เข้าใจก่อนจำ</h2>
        {story.map((para) => <p key={para}><Rich text={para} /></p>)}
      </section>

      <section className={styles.mustKnow} id="h-quick">
        <h2>ต้องจำ {quick.length} ข้อ</h2>
        <ol>{quick.map((line) => <li key={line}><span><Rich text={line} /></span></li>)}</ol>
      </section>

      {core.map((block, index) => (
        <div id={`h-${index + 1}`} className={styles.anchor} key={`${block.type}-${index}`}><Block block={block} index={index + 1} /></div>
      ))}

      {lesson.traps.length ? (
        <section className={styles.section} id="h-traps">
          <SectionHeader index={core.length + 1} title="จุดที่สับสนง่าย" />
          <div className={styles.trapGrid}>
            {lesson.traps.map((trap) => (
              <div className={styles.trap} key={trap.wrong}>
                <p className={styles.trapWrong}><span>✕</span><span><Rich text={trap.wrong} /></span></p>
                <p className={styles.trapRight}><span>✓</span><span><Rich text={trap.right} /></span></p>
              </div>
            ))}
          </div>
        </section>
      ) : null}

      <section className={styles.recallCheck} id="h-summary">
        <h2>ปิดหน้าจอ แล้วตอบ</h2>
        <p>นึกคำตอบในใจก่อน แล้วแตะเพื่อดูเฉลย ข้อไหนตอบไม่ได้ ให้กลับไปอ่านข้อนั้น</p>
        {check.map((item, index) => (
          <details key={item.q} open={!inReader}>
            <summary><b>{index + 1}</b><span><Rich text={item.q} /></span></summary>
            <p><Rich text={item.a} /></p>
          </details>
        ))}
      </section>

      {lesson.quiz.length ? (
        <section className={styles.section} id="h-quiz">
          <SectionHeader index={core.length + 2} title="ลองทำข้อสอบ" intro="กดเลือกคำตอบเพื่อดูเฉลยทันที" />
          <div className={styles.quizGrid}>
            {lesson.quiz.map((item, index) => <QuizCard item={item} number={index + 1} key={item.q} />)}
          </div>
        </section>
      ) : null}

      {extra.length ? (
        <details className={styles.extra} open={!inReader}>
          <summary>อ่านเสริม เมื่อจำส่วนบนได้แล้ว</summary>
          <div>{extra.map((block, index) => <Block block={block} index={index + 1} key={`${block.type}-${index}`} />)}</div>
        </details>
      ) : null}
    </div>
  );
}

// Note-style lesson for any subject (saraban, computer).
// inReader: the page header already shows the title and key formula, so the lesson skips its own hero.
// reading: calmer long-form layout (no marker highlight, larger type, explanation paragraphs) used by กทท.
export function LessonView({ lesson, inReader = false, reading = false }: { lesson: SarabanLesson; inReader?: boolean; reading?: boolean }) {
  if (lesson.goals && lesson.story && lesson.check) return <GuideView lesson={lesson} inReader={inReader} reading={reading} />;

  let sectionIndex = 0;
  const blocks = lesson.quick?.length && inReader ? lesson.blocks.map((block) => ({ ...block, fold: true })) : lesson.blocks;

  return (
    <div className={`${shared.seriesLesson} ${styles.lesson} ${reading ? styles.reading : ''}`}>
      {inReader ? null : <section className={`${shared.lessonHero} ${styles.hero}`}>
        <div>
          <span className={shared.lessonKicker}>{lesson.kicker}</span>
          <h2>{lesson.heroTitle}</h2>
          <p><Rich text={lesson.lead} /></p>
        </div>
        <div className={shared.lessonFormulaCard} aria-label="สูตรจำ">
          <span>{lesson.formula.label}</span>
          <strong>{lesson.formula.value}</strong>
          <small>{lesson.formula.note}</small>
        </div>
      </section>}

      {lesson.quick?.length ? null : (
      <section className={styles.recall} aria-label="จำให้ได้ก่อน">
        <div className={styles.recallHead}>
          <span>ก่อนเลื่อนลง</span>
          <strong>จำ {lesson.recall.length} จุดนี้ให้ได้ก่อน</strong>
        </div>
        <div className={styles.recallTiles}>
          {lesson.recall.map((tile) => (
            <div key={tile.label}>
              <span>{tile.label}</span>
              <strong><Rich text={tile.value} /></strong>
            </div>
          ))}
        </div>
      </section>
      )}

      {lesson.quick?.length ? (
        <section className={styles.quick} aria-label="อ่านแค่นี้ก่อน">
          <h2>อ่านแค่นี้ก่อน</h2>
          <ul>{lesson.quick.map((line) => <li key={line}><Rich text={line} /></li>)}</ul>
          <details className={styles.fold} open={!inReader}>
            <summary>ดูจุดสำคัญเพิ่ม {lesson.recall.length} ข้อ</summary>
            <div className={styles.recallTiles}>
              {lesson.recall.map((tile) => (
                <div key={tile.label}>
                  <span>{tile.label}</span>
                  <strong><Rich text={tile.value} /></strong>
                </div>
              ))}
            </div>
          </details>
        </section>
      ) : null}

      {blocks.map((block, index) => {
        if (block.type === 'callout' || block.type === 'diagram') return <Block block={block} index={sectionIndex} key={`${block.type}-${index}`} />;
        sectionIndex += 1;
        return <div id={`h-${sectionIndex}`} className={styles.anchor} key={`${block.type}-${index}`}><Block block={block} index={sectionIndex} /></div>;
      })}

      {lesson.traps.length ? (
        <section className={styles.section} id="h-traps">
          <SectionHeader index={sectionIndex + 1} eyebrow="Exam Traps" title={lesson.quick?.length ? 'จุดที่สับสนง่าย' : 'จุดที่ข้อสอบชอบหลอก'} intro="อ่านก่อนทำโจทย์ ช่วยกันจำสลับ" />
          <div className={styles.trapGrid}>
            {lesson.traps.map((trap) => (
              <div className={styles.trap} key={trap.wrong}>
                <p className={styles.trapWrong}><span>✕</span><span><Rich text={trap.wrong} /></span></p>
                <p className={styles.trapRight}><span>✓</span><span><Rich text={trap.right} /></span></p>
              </div>
            ))}
          </div>
        </section>
      ) : null}

      {lesson.quiz.length ? (
        <section className={styles.section} id="h-quiz">
          <SectionHeader index={sectionIndex + 2} eyebrow="Check yourself" title="ลองตอบ ก่อนไปบทถัดไป" intro="กดเลือกคำตอบเพื่อดูเฉลยทันที" />
          <div className={styles.quizGrid}>
            {lesson.quiz.map((item, index) => <QuizCard item={item} number={index + 1} key={item.q} />)}
          </div>
        </section>
      ) : null}

      <section className={shared.lessonSummary} id="h-summary">
        <h2>สรุปบทนี้ในประโยคเดียว</h2>
        <p><Rich text={lesson.summary} /></p>
      </section>
    </div>
  );
}
