'use client';

import Link from 'next/link';
import { VocabPromo } from '@/components/vocab/VocabPromo';
import { useEffect, useState } from 'react';
import styles from './PoliceCourseHome.module.css';
import own from './KpCourseHome.module.css';
import { thaiWrap } from '@/lib/thaiText';
import { EnglishIcon, LawIcon, MathIcon } from '@/components/icons/SubjectIcons';

export type KpSet = { id: string; title: string; href: string; questions: number; minutes: number };

export type KpSubjectCard = {
  id: string;
  title: string;
  desc: string;
  href: string;
  notesHref: string | null;
  lessonCount: number;
  sets: KpSet[];
};

// ก.พ. ภาค ก ระดับปริญญาตรี: 3 วิชา รวม 200 คะแนน, ผ่านเมื่อได้ 60% ขึ้นไป.
const PARTS = [
  { score: '100 คะแนน', title: 'ความสามารถในการคิดวิเคราะห์', note: 'ตัวเลข อนุกรม โจทย์ปัญหา ตาราง · เหตุผล เงื่อนไขสัญลักษณ์ เงื่อนไขภาษา · ภาษา อุปมาอุปไมย บทความ' },
  { score: '50 คะแนน', title: 'ภาษาอังกฤษ', note: 'Grammar · Vocabulary · Conversation · Reading' },
  { score: '50 คะแนน', title: 'ความรู้และลักษณะการเป็นข้าราชการที่ดี', note: 'กฎหมายบริหารราชการ วิธีปฏิบัติราชการทางปกครอง ละเมิด จริยธรรม และสถานการณ์' }
];

function SubjectGlyph({ id }: { id: string }) {
  if (id === 'english') return <EnglishIcon size={22} />;
  if (id === 'civil') return <LawIcon size={22} />;
  return <MathIcon size={22} />;
}

function useLatestScores(ids: string[]) {
  const [scores, setScores] = useState<Record<string, number>>({});
  const key = ids.join('|');
  useEffect(() => {
    const next: Record<string, number> = {};
    for (const id of key.split('|').filter(Boolean)) {
      try {
        const raw = window.localStorage.getItem(`slothmove:exam-history:${id}`);
        const attempts = raw ? JSON.parse(raw) : [];
        if (Array.isArray(attempts) && attempts[0]?.total) next[id] = Math.round((attempts[0].score / attempts[0].total) * 100);
      } catch {
        // Page works without local history.
      }
    }
    setScores(next);
  }, [key]);
  return scores;
}

function tone(score?: number) {
  if (score === undefined) return '';
  return score >= 80 ? styles.good : score >= 60 ? styles.ok : styles.low;
}

function SectionHead({ id, kicker, title, meta }: { id: string; kicker: string; title: string; meta: string }) {
  return (
    <header className={styles.sectionHead}>
      <div>
        <span className={styles.kicker}>{kicker}</span>
        <h2 id={id}>{title}</h2>
        <p>{thaiWrap(meta)}</p>
      </div>
    </header>
  );
}

// ก.พ. landing on the same template as the police course page, in gold.
export function KpCourseHomeClient({ miniMocks, subjects }: { miniMocks: KpSet[]; subjects: KpSubjectCard[] }) {
  const topicSets = subjects.flatMap((subject) => subject.sets);
  const scores = useLatestScores([...miniMocks, ...topicSets].map((set) => set.id));
  const done = (items: KpSet[]) => items.some((item) => scores[item.id] !== undefined);
  const firstOpen = (items: KpSet[]) => items.find((item) => scores[item.id] === undefined) ?? items[0];
  const firstNotes = subjects.find((subject) => subject.notesHref)?.notesHref;

  const steps = [
    { label: 'Mini Mock', title: 'ลองสนาม 40 ข้อ', note: 'คละ 3 วิชาตามสัดส่วนคะแนนจริง', href: firstOpen(miniMocks)?.href ?? '#mini', done: done(miniMocks) },
    { label: 'โน้ตสรุป', title: 'อ่านเรื่องที่ยังอ่อน', note: 'ทุกบทมีกล่อง Premium และแบบฝึกท้ายบท', href: firstNotes ?? '#subjects', done: done(miniMocks) && done(topicSets) },
    { label: 'ข้อสอบรายวิชา', title: 'ฝึกให้ครบ 3 วิชา', note: 'ทำชุดของวิชาที่อ่านจบ', href: firstOpen(topicSets)?.href ?? '#subjects', done: done(topicSets) }
  ];
  const nextStep = steps.find((step) => !step.done) ?? steps[2];
  const anyDone = steps.some((step) => step.done);

  return (
    <div className={`${styles.page} ${own.page}`}>
      <div className="container">
        <nav className={styles.crumbs} aria-label="breadcrumb">
          <Link href="/">หน้าแรก</Link><span>/</span><Link href="/courses">สนามสอบ</Link><span>/</span><span aria-current="page">ก.พ.</span>
        </nav>

        <section className={styles.hero}>
          <div className={styles.heroText}>
            <span className={styles.eyebrow}>สำนักงาน ก.พ. · ภาค ก ระดับปริญญาตรี · ฟรีทั้งหมด</span>
            <h1>สอบ ก.พ.<br />ภาค ก</h1>
            <p className={styles.lead}>{thaiWrap('โน้ตสรุปและข้อสอบพร้อมเฉลยละเอียด ครบ 3 วิชาที่ใช้สอบจริง ไล่จากอนุกรม เงื่อนไขสัญลักษณ์ ไปจนถึงกฎหมายข้าราชการ ไม่ต้องสมัครก็เริ่มได้')}</p>
            <ul className={styles.facts}>
              <li><strong>{miniMocks.length}</strong> Mini Mock</li>
              <li><strong>{topicSets.length}</strong> ชุดรายวิชา</li>
              <li><strong>{subjects.reduce((total, subject) => total + subject.lessonCount, 0)}</strong> บทโน้ต</li>
              <li><strong>60/50/60%</strong> ผ่านรายวิชา</li>
            </ul>
          </div>

          <aside className={styles.path} aria-label="เส้นทางแนะนำ">
            <p className={styles.pathTitle}>{anyDone ? 'ทำต่อจากที่ค้างไว้' : 'ไม่รู้จะเริ่มตรงไหน? ทำตามนี้'}</p>
            <ol>
              {steps.map((step, index) => (
                <li key={step.label} className={`${step.done ? styles.stepDone : ''} ${step === nextStep ? styles.stepNow : ''}`}>
                  <span className={styles.stepNo}>{step.done ? '✓' : index + 1}</span>
                  <span className={styles.stepText}>
                    <b>{step.label}</b> · {step.title}
                    <small>{step.note}</small>
                  </span>
                </li>
              ))}
            </ol>
            <Link href={nextStep.href} className={styles.pathCta}>
              {anyDone ? 'ทำต่อ' : 'เริ่ม'} {nextStep.label} ฟรี <b aria-hidden="true">→</b>
            </Link>
          </aside>
        </section>

        <nav className={styles.jump} aria-label="ไปยังส่วน">
          <a href="#parts">รูปแบบการสอบ</a>
          {miniMocks.length ? <a href="#mini">Mini Mock</a> : null}
          <a href="#subjects">3 วิชา</a>
        </nav>

        <section className={styles.section} aria-labelledby="parts">
          <SectionHead id="parts" kicker="ภาค ก ระดับปริญญาตรี" title="รูปแบบการสอบ" meta="3 วิชา รวม 200 คะแนน · ต้องได้ 60% ขึ้นไปจึงผ่าน · ผ่านแล้วใช้สมัครสอบภาค ข ของหน่วยงานราชการได้" />
          <div className={own.partCard}>
            <ol className={own.parts}>
              {PARTS.map((item) => (
                <li key={item.title}>
                  <b>{item.score}</b>
                  <strong>{item.title}</strong>
                  <span>{thaiWrap(item.note)}</span>
                </li>
              ))}
            </ol>
            <p className={own.notice}>
              {thaiWrap('ข้อสอบและโน้ตทั้งหมดเขียนโดย SlothMove ตามแนวที่ออกสอบจริง ไม่ใช่ข้อสอบของสำนักงาน ก.พ. ตรวจสอบวันสมัครและวันสอบจริงที่ ')}
              <a href="https://job3.ocsc.go.th" target="_blank" rel="noopener noreferrer">job3.ocsc.go.th</a>
            </p>
          </div>
        </section>

        {miniMocks.length ? (
          <section className={styles.section} aria-labelledby="mini">
            <SectionHead id="mini" kicker="ลองสนาม" title="Mini Mock" meta="40 ข้อ · คิดวิเคราะห์ 20 · อังกฤษ 10 · ข้าราชการที่ดี 10 (สัดส่วนเดียวกับคะแนนจริง)" />
            <div className={styles.miniGrid}>
              {miniMocks.map((mini, index) => {
                const score = scores[mini.id];
                return (
                  <Link href={mini.href} className={`${styles.miniCard} ${tone(score)}`} key={mini.id}>
                    <span className={styles.miniNo}>{index + 1}</span>
                    <span className={styles.miniText}>
                      <strong>Mini Mock ชุดที่ {index + 1}</strong>
                      <small>{mini.questions} ข้อ · {mini.minutes} นาที</small>
                    </span>
                    <span className={styles.miniState}>{score !== undefined ? `${score}%` : 'เริ่ม →'}</span>
                  </Link>
                );
              })}
            </div>
          </section>
        ) : null}

        <div style={{ margin: '8px 0 36px' }}>
          <VocabPromo from="kp-home" />
        </div>

        <section className={styles.section} aria-labelledby="subjects">
          <SectionHead id="subjects" kicker="วิชาที่สอบ" title="3 วิชา ภาค ก" meta="แต่ละวิชามีโน้ตสรุปพร้อมกล่อง Premium และข้อสอบรายวิชาพร้อมเฉลย" />
          <div className={styles.subjectGrid}>
            {subjects.map((subject) => (
              <Link href={subject.href} className={styles.subject} key={subject.id}>
                <span className={styles.subjectIcon} aria-hidden="true"><SubjectGlyph id={subject.id} /></span>
                <span className={styles.subjectText}>
                  <strong>{thaiWrap(subject.title)}</strong>
                  <small>{thaiWrap(subject.desc)}</small>
                  <em>
                    {subject.sets.length ? `${subject.sets.length} ชุด` : 'ข้อสอบเร็ว ๆ นี้'}
                    {subject.lessonCount ? ` · โน้ต ${subject.lessonCount} บท` : ''}
                  </em>
                </span>
                <span className={styles.subjectArrow} aria-hidden="true">→</span>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
