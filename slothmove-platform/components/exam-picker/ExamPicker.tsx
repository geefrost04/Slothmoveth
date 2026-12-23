'use client';

import Image from 'next/image';
import Link from 'next/link';
import { examPickerHref, examShopHref, type ExamField } from '@/lib/exam-fields';
import { useSetProgress, type SetProgress } from '@/lib/set-progress';
import styles from './ExamPicker.module.css';

export type PickerSet = { id: string; label: string; href: string; questions: number; minutes: number };
export type PickerGroup = { id: string; title: string; note?: string; wide?: boolean; sets: PickerSet[] };

function CheckIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5.5 12.5l4.3 4.3L18.5 8" /></svg>;
}
function ClockIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8" /><path d="M12 7.5V12l3 2" /></svg>;
}

function stateText(set: PickerSet, progress?: SetProgress) {
  if (!progress) return 'เริ่มทำ';
  if (progress.state === 'done') return `ได้ ${progress.percent}%`;
  if (progress.expired) return 'หมดเวลา ดูผล';
  return `ทำค้าง ${progress.answered}/${set.questions}`;
}

function SetLink({ set, number, progress }: { set: PickerSet; number: number; progress?: SetProgress }) {
  const mark = progress?.state;
  return (
    <Link href={set.href} prefetch={false} className={`${styles.set} ${mark ? styles[mark] : ''}`}>
      <span className={styles.mark}>
        {mark === 'done' ? <CheckIcon /> : mark === 'doing' ? <ClockIcon /> : number}
      </span>
      <span className={styles.setText}>
        <strong>{set.label}</strong>
        <small>{set.questions} ข้อ {set.minutes} นาที</small>
      </span>
      <span className={styles.state}>
        {mark ? <span className={styles.srOnly}>{mark === 'done' ? 'ทำเสร็จแล้ว ' : 'ยังทำไม่เสร็จ '}</span> : null}
        {stateText(set, progress)}
      </span>
    </Link>
  );
}

export function ExamPicker({ field, groups }: { field: ExamField; groups: PickerGroup[] }) {
  const sets = groups.flatMap((group) => group.sets);
  const { status, progress } = useSetProgress(field.id, sets);
  const states = Object.values(progress);
  const done = states.filter((item) => item.state === 'done' || item.doneBefore).length;
  const doing = states.filter((item) => item.state === 'doing').length;
  const loginNext = `?next=${encodeURIComponent(examPickerHref(field.id))}`;

  return (
    <div className={styles.page} style={{ '--c': field.color, '--t': field.tint } as React.CSSProperties}>
      <header className={styles.top}>
        <div className={styles.wrap}>
          <div className={styles.seal}><Image src={field.logo} width={216} height={216} alt={`ตรา ${field.name}`} loading="eager" unoptimized decoding="sync" className={field.thin ? styles.thin : undefined} /></div>
          <div className={styles.topText}>
            <h1>ข้อสอบ {field.name}</h1>
            <p>เลือกชุดที่อยากทำได้เลย มีเฉลยทุกข้อ</p>
          </div>
          <div className={styles.topLinks}>
            {field.sheet ? <Link href={examShopHref(field.id)} className={styles.shop}>อ่านชีท</Link> : null}
            {field.prakat
              ? <Link href={field.prakat} className={styles.notes}>อ่านประกาศสอบ</Link>
              : <Link href={`/courses/${field.id}`} className={styles.notes}>โน้ตสรุปฟรี</Link>}
          </div>
        </div>
      </header>

      <div className={styles.wrap}>
        <div className={styles.status} aria-live="polite">
          {status === 'guest' ? (
            <p>
              <Link href={`/register${loginNext}`}>สมัครสมาชิกฟรี</Link> หรือ <Link href={`/login${loginNext}`}>เข้าสู่ระบบ</Link> แล้วหน้านี้จะบอกว่าชุดไหนทำแล้ว ชุดไหนทำค้างไว้
            </p>
          ) : status === 'member' ? (
            <>
              <p><strong>ทำแล้ว {done} จาก {sets.length} ชุด</strong></p>
              <progress value={done} max={sets.length} aria-label="ชุดที่ทำแล้ว" />
              <ul className={styles.legend}>
                <li className={styles.done}><span className={styles.mark}><CheckIcon /></span>ทำแล้ว</li>
                <li className={styles.doing}><span className={styles.mark}><ClockIcon /></span>ยังไม่เสร็จ{doing ? ` ${doing} ชุด` : ''}</li>
              </ul>
            </>
          ) : status === 'error' ? (
            <p>โหลดประวัติการทำข้อสอบไม่สำเร็จ ยังทำข้อสอบได้ตามปกติ ลองเปิดหน้านี้ใหม่อีกครั้ง</p>
          ) : <p>กำลังดูว่าทำชุดไหนไปแล้ว</p>}
        </div>

        {groups.map((group) => (
          <section key={group.id} className={styles.group} aria-labelledby={`g-${group.id}`}>
            <h2 id={`g-${group.id}`}>{group.title}</h2>
            {group.note ? <p className={styles.groupNote}>{group.note}</p> : null}
            <ul className={`${styles.sets} ${group.wide || group.sets.length === 2 || group.sets.length === 4 ? styles.wide : ''}`}>
              {group.sets.map((set, index) => (
                <li key={set.id}><SetLink set={set} number={index + 1} progress={progress[set.id]} /></li>
              ))}
            </ul>
          </section>
        ))}
        {groups.length ? null : <p className={styles.empty}>โหลดชุดข้อสอบไม่สำเร็จ ลองเปิดหน้านี้ใหม่อีกครั้ง</p>}
      </div>
    </div>
  );
}
