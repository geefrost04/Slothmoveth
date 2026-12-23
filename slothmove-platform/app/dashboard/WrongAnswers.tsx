'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { MathText } from '@/components/exams/MathText';
import { fieldOfSet, setHref, type AttemptAnswer, type SetInfo } from '@/lib/my-attempts';
import { getSupabase } from '@/lib/supabase';
import styles from './Me.module.css';

type Item = { answer: AttemptAnswer; setId: string };
type Question = { prompt: string; choices: string[]; correct: number | null; explanation: string | null };
const STEP = 5;

/** Questions still answered wrong, newest first. Loads the text of only the questions on screen. */
export function WrongAnswers({ items, sets, hasAttempts }: { items: Item[]; sets: Record<string, SetInfo>; hasAttempts: boolean }) {
  const [field, setField] = useState('all');
  const [count, setCount] = useState(STEP);
  const [questions, setQuestions] = useState<Record<string, Question | null>>({}); // null = not available any more

  const fields = [...new Map(items.map((item) => [fieldOfSet(item.setId).id, fieldOfSet(item.setId)])).values()];
  const filtered = field === 'all' ? items : items.filter((item) => fieldOfSet(item.setId).id === field);
  const visible = filtered.slice(0, count);
  const missing = visible.map((item) => item.answer.question_id).filter((id) => !(id in questions)).join('|');

  useEffect(() => {
    const client = getSupabase();
    if (!missing || !client) return;
    let active = true;
    const ids = missing.split('|');
    void Promise.all([
      client.from('questions').select('id,prompt,choices').in('id', ids),
      client.from('question_solutions').select('question_id,correct_choice_index,explanation').in('question_id', ids)
    ]).then(([texts, solutions]) => {
      if (!active) return;
      const why = new Map((solutions.data ?? []).map((row) => [row.question_id, row]));
      const next: Record<string, Question | null> = Object.fromEntries(ids.map((id) => [id, null]));
      for (const row of texts.data ?? []) next[row.id] = { prompt: row.prompt, choices: Array.isArray(row.choices) ? row.choices.map(String) : [], correct: why.get(row.id)?.correct_choice_index ?? null, explanation: why.get(row.id)?.explanation ?? null };
      setQuestions((current) => ({ ...current, ...next }));
    });
    return () => { active = false; };
  }, [missing]);

  if (!items.length) return <p className={styles.lead}>{hasAttempts ? 'ไม่มีข้อค้างแล้ว ทุกข้อที่เคยผิดกลับมาทำถูกหมดแล้ว' : 'ข้อที่ตอบผิดจะมาอยู่ตรงนี้ พร้อมเฉลย'}</p>;
  return (
    <>
      <p className={styles.lead}>กดที่ข้อเพื่อดูเฉลย ถ้ากลับไปทำถูก ข้อนั้นจะหายไปเอง</p>
      {fields.length > 1 ? (
        <div className={styles.chips} role="group" aria-label="เลือกสนามสอบ">
          {[{ id: 'all', name: 'ทั้งหมด' }, ...fields].map((item) => (
            <button key={item.id} type="button" aria-pressed={field === item.id} onClick={() => { setField(item.id); setCount(STEP); }}>{item.name}</button>
          ))}
        </div>
      ) : null}
      <ul className={styles.wrong}>
        {visible.map(({ answer, setId }) => {
          const question = questions[answer.question_id];
          const href = sets[setId] ? setHref(setId) : null;
          const choice = (index: number) => question?.choices[index] ?? 'ไม่พบตัวเลือกเดิม';
          return (
            <li key={answer.question_id}>
              <details>
                <summary><span>{question ? <MathText text={question.prompt} /> : question === null ? 'ข้อนี้ไม่มีในระบบแล้ว' : 'กำลังโหลดโจทย์'}</span></summary>
                {question ? (
                  <div className={styles.answer}>
                    <p className={styles.bad}><b>ที่ตอบ</b><span>{answer.selected_choice_index === null ? 'ไม่ได้ตอบ' : <MathText text={choice(answer.selected_choice_index)} />}</span></p>
                    <p className={styles.good}><b>เฉลย</b><span><MathText text={choice(question.correct ?? answer.correct_choice_index)} /></span></p>
                    {question.explanation ? <p className={styles.why}><MathText text={question.explanation} /></p> : null}
                    <p className={styles.from}>{fieldOfSet(setId).name}{sets[setId] ? `: ${sets[setId].title}` : ''} {href ? <Link href={href}>ทำชุดนี้อีกครั้ง</Link> : null}</p>
                  </div>
                ) : null}
              </details>
            </li>
          );
        })}
      </ul>
      {filtered.length > count ? <button type="button" className={styles.more} onClick={() => setCount(count + 10)}>ดูอีก {Math.min(10, filtered.length - count)} ข้อ</button> : null}
    </>
  );
}
