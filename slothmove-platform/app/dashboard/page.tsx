'use client';

import { useEffect, useRef, useState } from 'react';
import type { SupabaseClient } from '@supabase/supabase-js';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { SiteNav } from '@/components/nav/SiteNav';
import { Footer } from '@/components/Footer';
import { trackAnalyticsEvent } from '@/lib/analytics';
import { EXAM_FIELDS, examPickerHref } from '@/lib/exam-fields';
import {
  fieldOfSet, latestWrongAnswers, percentOf, readOpenSessions, setHref, syncPendingAttempts,
  type Attempt, type OpenSession, type SetInfo
} from '@/lib/my-attempts';
import { PRODUCTS, type ShopProduct } from '@/lib/shop';
import { getSupabase } from '@/lib/supabase';
import { WrongAnswers } from './WrongAnswers';
import styles from './Me.module.css';

type Data = {
  name: string;
  isAdmin: boolean;
  attempts: Attempt[];
  sheets: ShopProduct[] | null; // null = could not load
  sets: Record<string, SetInfo>;
  open: OpenSession[];
  failed: boolean;
  synced: number;
};

const SCORES_SHOWN = 5;
const formatDate = (value: string) => new Intl.DateTimeFormat('th-TH', { day: 'numeric', month: 'short', year: '2-digit' }).format(new Date(value));

async function loadSets(client: SupabaseClient, ids: string[]) {
  const sets: Record<string, SetInfo> = {};
  for (let i = 0; i < ids.length; i += 100) {
    const { data } = await client.from('exam_sets').select('id,title,total_questions,duration_minutes').in('id', ids.slice(i, i + 100));
    for (const set of data ?? []) sets[set.id] = { title: set.title, questions: set.total_questions, minutes: set.duration_minutes };
  }
  return sets;
}

async function loadMember(client: SupabaseClient): Promise<Data | null> {
  const demo = process.env.NODE_ENV === 'development' ? new URLSearchParams(window.location.search).get('demo') : null;
  if (demo) {
    const sample = await import('@/lib/dashboardDemo');
    const full = demo !== 'new';
    const attempts = full ? sample.demoAttempts() : [];
    const open = full ? sample.demoSessions() : [];
    const ids = full ? sample.demoProductIds(PRODUCTS) : [];
    return {
      name: 'ผู้ใช้ตัวอย่าง', isAdmin: false, attempts, open, failed: false, synced: 0,
      sheets: PRODUCTS.filter((product) => ids.includes(product.productId)),
      sets: await loadSets(client, [...attempts.map((attempt) => attempt.quiz_id), ...open.map((session) => session.setId)])
    };
  }

  const { data: { session } } = await client.auth.getSession();
  if (!session) return null;
  const { user } = session;
  const sync = await syncPendingAttempts(user.id);
  const [profile, history, rights] = await Promise.all([
    client.from('profiles').select('full_name,role').eq('id', user.id).maybeSingle(),
    client.from('attempts').select('id,quiz_id,score,total_questions,answers,created_at').eq('user_id', user.id).order('created_at', { ascending: false }),
    client.from('entitlements').select('product_id,expires_at').eq('user_id', user.id)
  ]);
  const attempts = (history.data ?? []) as Attempt[];
  const open = readOpenSessions();
  const owned = new Set((rights.data ?? []).filter((row) => !row.expires_at || Date.parse(row.expires_at) > Date.now()).map((row) => row.product_id));
  return {
    name: profile.data?.full_name || user.user_metadata?.full_name || user.user_metadata?.name || user.email?.split('@')[0] || 'สมาชิก',
    isAdmin: profile.data?.role === 'admin',
    attempts,
    sheets: rights.error ? null : PRODUCTS.filter((product) => product.status === 'on_sale' && owned.has(product.productId)),
    sets: await loadSets(client, [...new Set([...attempts.map((attempt) => attempt.quiz_id), ...open.map((item) => item.setId)])]),
    open,
    failed: Boolean(history.error || sync.error),
    synced: sync.synced
  };
}

function FieldTag({ setId }: { setId: string }) {
  const field = fieldOfSet(setId);
  return <span className={styles.tag} style={{ color: field.color, background: field.tint }}>{field.name}</span>;
}

function Continue({ data, welcome }: { data: Data; welcome: boolean }) {
  const { sets } = data;
  const unfinished = data.open.flatMap((session) => {
    const set = sets[session.setId];
    const href = setHref(session.setId);
    if (!set || !href) return [];
    const expired = Date.now() - session.startedAt >= set.minutes * 60_000;
    return expired && !session.answered ? [] : [{ ...session, set, href, expired }];
  }).slice(0, 3);
  const last = data.attempts.find((attempt) => sets[attempt.quiz_id] && setHref(attempt.quiz_id));

  if (unfinished.length) {
    return (
      <ul className={styles.rows}>
        {unfinished.map((item) => (
          <li key={item.setId} className={styles.go}>
            <div>
              <FieldTag setId={item.setId} />
              <strong>{item.set.title}</strong>
              <p>{item.expired ? 'หมดเวลาแล้ว กดดูผลได้เลย' : `ทำไปแล้ว ${item.answered} จาก ${item.set.questions} ข้อ เวลายังเดินอยู่`}</p>
            </div>
            <Link href={item.href} className={styles.primary}>{item.expired ? 'ดูผล' : 'ทำต่อ'}</Link>
          </li>
        ))}
      </ul>
    );
  }
  if (last) {
    const field = fieldOfSet(last.quiz_id);
    return (
      <div className={styles.go}>
        <div>
          <FieldTag setId={last.quiz_id} />
          <strong>{sets[last.quiz_id].title}</strong>
          <p>ชุดล่าสุด ได้ {last.score} จาก {last.total_questions} ข้อ</p>
        </div>
        <div className={styles.goBtns}>
          <Link href={examPickerHref(field.id)} className={styles.primary}>เลือกชุดต่อไป</Link>
          <Link href={setHref(last.quiz_id)!} className={styles.link}>ทำชุดนี้อีกครั้ง</Link>
        </div>
      </div>
    );
  }
  return (
    <>
      <p className={styles.lead}>{welcome ? 'สมัครเรียบร้อยแล้ว เลือกสนามที่จะสอบ แล้วเริ่มทำข้อสอบได้เลย' : 'เลือกสนามที่จะสอบ แล้วเริ่มทำข้อสอบได้เลย'}</p>
      <ul className={styles.fields}>
        {EXAM_FIELDS.map((field) => (
          <li key={field.id}>
            <Link
              href={examPickerHref(field.id)}
              style={{ '--c': field.color, '--t': field.tint } as React.CSSProperties}
              onClick={() => { if (welcome) trackAnalyticsEvent('onboarding_start_click', { course: field.id }); }}
            >
              <span><Image src={field.logo} width={96} height={96} alt="" unoptimized className={field.thin ? styles.thin : undefined} /></span>
              {field.name}
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}

function Sheets({ sheets }: { sheets: ShopProduct[] | null }) {
  if (!sheets) return <p className={styles.lead}>โหลดรายการชีทไม่สำเร็จ ลองเปิดหน้านี้ใหม่อีกครั้ง</p>;
  if (!sheets.length) {
    return (
      <div className={styles.go}>
        <p>ยังไม่มีชีท ซื้อแล้วจะมาอยู่ตรงนี้ กดโหลดซ้ำได้ตลอด</p>
        <Link href="/shop" className={styles.secondary}>ดูร้านค้า</Link>
      </div>
    );
  }
  return (
    <ul className={styles.rows}>
      {sheets.map((product) => (
        <li key={product.slug} className={styles.sheet}>
          {product.mockup ? <Image src={product.mockup.thumb.src} width={product.mockup.thumb.width} height={product.mockup.thumb.height} alt="" sizes="96px" /> : null}
          <div>
            <strong><Link href={`/shop/${product.slug}`}>{product.shortTitle}</Link></strong>
            {product.parts ? (
              <ul className={styles.parts}>
                {product.parts.map((part, i) => <li key={part.file}><a href={`/api/shop/download/${product.slug}?part=${i + 1}`} aria-label={`โหลด ${part.label}`}>{part.label}</a></li>)}
              </ul>
            ) : <a href={`/api/shop/download/${product.slug}`} className={styles.secondary}>โหลดไฟล์</a>}
          </div>
        </li>
      ))}
    </ul>
  );
}

function Scores({ attempts, sets }: { attempts: Attempt[]; sets: Record<string, SetInfo> }) {
  const [all, setAll] = useState(false);
  if (!attempts.length) return <p className={styles.lead}>ทำข้อสอบเสร็จแล้ว คะแนนจะมาอยู่ตรงนี้</p>;
  return (
    <>
      <ul className={styles.rows}>
        {(all ? attempts : attempts.slice(0, SCORES_SHOWN)).map((attempt) => {
          const set = sets[attempt.quiz_id];
          const href = set ? setHref(attempt.quiz_id) : null;
          return (
            <li key={attempt.id} className={styles.score}>
              <b>{percentOf(attempt.score, attempt.total_questions)}%</b>
              <div>
                <strong>{href ? <Link href={href}>{set.title}</Link> : set?.title ?? 'ข้อสอบชุดเดิม'}</strong>
                <p><FieldTag setId={attempt.quiz_id} /><span className={styles.count}>ถูก {attempt.score} จาก {attempt.total_questions} ข้อ</span><time dateTime={attempt.created_at}>{formatDate(attempt.created_at)}</time></p>
              </div>
            </li>
          );
        })}
      </ul>
      {attempts.length > SCORES_SHOWN ? <button type="button" className={styles.more} onClick={() => setAll(!all)}>{all ? 'ย่อรายการ' : `ดูทั้งหมด ${attempts.length} ครั้ง`}</button> : null}
    </>
  );
}

export default function MyPage() {
  const [data, setData] = useState<Data | null>(null);
  const [error, setError] = useState(false);
  const [welcome, setWelcome] = useState(false);
  const [reload, setReload] = useState(0);
  const router = useRouter();
  const shown = useRef(false);

  useEffect(() => {
    let active = true;
    const client = getSupabase();
    if (!client) { router.replace('/login'); return; }
    setError(false);
    loadMember(client).then((next) => {
      if (!active) return;
      if (!next) { router.replace('/login?next=/dashboard'); return; }
      setData(next);
      if (!shown.current && !next.attempts.length && new URLSearchParams(window.location.search).get('welcome') === '1') {
        shown.current = true;
        setWelcome(true);
        trackAnalyticsEvent('onboarding_shown');
      }
    }).catch(() => { if (active) setError(true); });
    return () => { active = false; };
  }, [reload, router]);

  const retry = <button type="button" onClick={() => setReload((value) => value + 1)}>ลองใหม่</button>;
  const wrong = data ? latestWrongAnswers(data.attempts) : [];

  return (
    <div className="home-shell" id="top">
      <SiteNav />
      <main id="main-content" className={styles.page}>
        <header className={styles.top}>
          <div className={styles.wrap}>
            <h1>ของฉัน</h1>
            <p>{data ? `สวัสดี ${data.name}` : error ? 'โหลดข้อมูลไม่สำเร็จ' : 'กำลังโหลดข้อมูลของคุณ'}</p>
            {data?.isAdmin ? <Link href="/admin">หน้าผู้ดูแล</Link> : null}
          </div>
        </header>
        <div className={styles.wrap}>
          {error || data?.failed ? <p className={styles.alert} role="alert">ข้อมูลบางส่วนโหลดไม่สำเร็จ {retry}</p> : null}
          {data?.synced ? <p className={styles.note} role="status">บันทึกผลสอบที่ทำไว้ก่อนเข้าสู่ระบบแล้ว {data.synced} ครั้ง</p> : null}
          {data ? (
            <div className={styles.grid}>
              <div>
                <section aria-labelledby="me-go"><h2 id="me-go">{data.attempts.length || data.open.length ? 'ทำต่อ' : 'เริ่มตรงนี้'}</h2><Continue data={data} welcome={welcome} /></section>
                <section id="review" aria-labelledby="me-wrong"><h2 id="me-wrong">ข้อที่เคยผิด{wrong.length ? <small>{wrong.length} ข้อ</small> : null}</h2><WrongAnswers items={wrong} sets={data.sets} hasAttempts={data.attempts.length > 0} /></section>
              </div>
              <div>
                <section aria-labelledby="me-sheets"><h2 id="me-sheets">ชีทของฉัน</h2><Sheets sheets={data.sheets} /></section>
                <section id="history" aria-labelledby="me-scores"><h2 id="me-scores">คะแนนล่าสุด</h2><Scores attempts={data.attempts} sets={data.sets} /></section>
              </div>
            </div>
          ) : error ? null : <div className={styles.loading} aria-hidden="true"><i /><i /><i /><i /></div>}
        </div>
      </main>
      <Footer />
    </div>
  );
}
