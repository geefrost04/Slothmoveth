'use client';

import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { THEMES, THEME_META, THEME_ORDER, VOCAB_TOTAL, type VocabIndexItem, type VocabTheme, type VocabWord } from '@/lib/vocab/types';
import styles from './Vocab.module.css';

// Progress lives in this browser only (localStorage). A word counts as "จำได้แล้ว" after the learner
// marks it known on two different days. Known words come back after 1, 3, 7, 14, 30 days; unknown words come back today.
type CardState = { box: number; due: number; days: number[]; seen: number };
type Store = { cards: Record<string, CardState>; saved: string[]; streak: { last: number; count: number }; today: { day: number; done: number }; autoSpeak: boolean };
type Deck = VocabTheme | 'all' | 'saved';
type Phase = 'home' | 'play' | 'done';

const KEY = 'sm-vocab-v1';
const GAPS = [0, 1, 3, 7, 14, 30];
const GOAL = 20;
const ROUND = 10;
const DECK_META: Record<'all' | 'saved', { emoji: string; color: string; deep: string; soft: string }> = {
  all: { emoji: '🎲', color: '#2b8a3e', deep: '#1e6b2f', soft: '#ebfbee' },
  saved: { emoji: '⭐', color: '#d99a00', deep: '#a87700', soft: '#fff9db' }
};
const deckMeta = (d: Deck) => (d === 'all' || d === 'saved' ? DECK_META[d] : THEME_META[d]);
const deckName = (d: Deck) => (d === 'all' ? 'สุ่มทุกหมวด' : d === 'saved' ? 'คำที่บันทึกไว้' : THEMES[d]);

const dayNo = () => Math.floor((Date.now() - new Date().getTimezoneOffset() * 60000) / 86400000);
const empty = (): Store => ({ cards: {}, saved: [], streak: { last: 0, count: 0 }, today: { day: dayNo(), done: 0 }, autoSpeak: true });
const isMastered = (c?: CardState) => !!c && c.days.length >= 2;

function load(): Store {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return empty();
    const s = { ...empty(), ...JSON.parse(raw) } as Store;
    if (s.today.day !== dayNo()) s.today = { day: dayNo(), done: 0 };
    return s;
  } catch {
    return empty();
  }
}
function save(s: Store) {
  try { localStorage.setItem(KEY, JSON.stringify(s)); } catch { /* private mode: progress just isn't kept */ }
}

// **bold** and ~~struck~~ inside notes.
function Rich({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*|~~[^~]+~~)/g);
  return <>{parts.map((p, i) => p.startsWith('**') ? <strong key={i}>{p.slice(2, -2)}</strong> : p.startsWith('~~') ? <s key={i}>{p.slice(2, -2)}</s> : p)}</>;
}

function speak(text: string) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  const voices = window.speechSynthesis.getVoices();
  u.voice = voices.find((v) => /en[-_](US|GB)/i.test(v.lang) && /Samantha|Daniel|Google|Natural/i.test(v.name)) ?? voices.find((v) => /^en/i.test(v.lang)) ?? null;
  u.lang = u.voice?.lang ?? 'en-US';
  u.rate = 0.9;
  window.speechSynthesis.speak(u);
}

function Speaker({ text, label, big }: { text: string; label: string; big?: boolean }) {
  return (
    <button type="button" className={big ? styles.speakBig : styles.speak} aria-label={`ฟังเสียง ${label}`} onClick={(e) => { e.stopPropagation(); speak(text); }}>
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z" /><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" strokeWidth="2" strokeLinecap="round" /></svg>
    </button>
  );
}

function Ring({ value, size = 64, stroke = 7, children }: { value: number; size?: number; stroke?: number; children?: ReactNode }) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  return (
    <div className={styles.ring} style={{ width: size, height: size }}>
      <svg width={size} height={size} aria-hidden="true">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="currentColor" strokeOpacity=".14" strokeWidth={stroke} />
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="currentColor" strokeWidth={stroke} strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - Math.min(1, value))} transform={`rotate(-90 ${size / 2} ${size / 2})`} />
      </svg>
      <div className={styles.ringIn}>{children}</div>
    </div>
  );
}

function Explain({ w }: { w: VocabWord }) {
  return (
    <div className={styles.explain}>
      {w.forms ? (
        <section>
          <h4>รูปกริยา {w.irregular ? <span className={styles.irr}>ไม่ปกติ</span> : null}</h4>
          <p className={styles.forms}>{w.forms.split(' → ').map((f, i) => <span key={i}>{f}</span>)}</p>
          {w.formsNote ? <p className={styles.note}>{w.formsNote}</p> : null}
        </section>
      ) : null}
      {w.family?.length ? (
        <section>
          <h4>ตระกูลคำ</h4>
          <ul className={styles.family}>{w.family.map((f) => <li key={f.w}><strong>{f.w}</strong><em>{f.pos}</em><span>{f.th}</span></li>)}</ul>
        </section>
      ) : null}
      {w.pairs?.length ? (
        <section>
          <h4>ใช้คู่กับ</h4>
          <ul className={styles.pairs}>{w.pairs.map((p) => <li key={p.p}><strong>{p.p}</strong><span>{p.ex}</span></li>)}</ul>
        </section>
      ) : null}
      {w.confuse ? (
        <section className={styles.warn}>
          <h4>ระวังสับสน</h4>
          <p><Rich text={w.confuse} /></p>
        </section>
      ) : null}
      {w.more ? (
        <section>
          <h4>ประโยคเพิ่ม</h4>
          <p className={styles.sentence}>{w.more.en} <Speaker text={w.more.en} label="ประโยคเพิ่ม" /></p>
          <p className={styles.trans}>{w.more.th}</p>
        </section>
      ) : null}
    </div>
  );
}
const hasExplain = (w: VocabWord) => !!(w.forms || w.family?.length || w.pairs?.length || w.confuse || w.more);

export function VocabTrainer() {
  const [store, setStore] = useState<Store>(empty);
  const [ready, setReady] = useState(false);
  const [phase, setPhase] = useState<Phase>('home');
  const [deck, setDeck] = useState<Deck>('all');
  const [queue, setQueue] = useState<VocabWord[]>([]);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [openExplain, setOpenExplain] = useState(false);
  const [results, setResults] = useState<Record<string, boolean>>({});
  const [drag, setDrag] = useState(0);
  const [index_, setIndex_] = useState<VocabIndexItem[] | null>(null);
  const [loading, setLoading] = useState(false);
  const start = useRef<number | null>(null);
  const cache = useRef(new Map<VocabTheme, VocabWord[]>());

  useEffect(() => {
    setStore(load()); setReady(true); window.speechSynthesis?.getVoices();
    fetch('/vocab/index.json').then((r) => r.json()).then(setIndex_).catch(() => setIndex_([]));
  }, []);
  const words = useMemo(() => index_ ?? [], [index_]);
  const total = index_?.length || VOCAB_TOTAL;
  const update = useCallback((fn: (s: Store) => Store) => setStore((prev) => { const next = fn(prev); save(next); return next; }), []);

  const mastered = useMemo(() => Object.values(store.cards).filter(isMastered).length, [store]);
  const deckWords = useCallback((d: Deck) => (d === 'all' ? words : d === 'saved' ? words.filter((w) => store.saved.includes(w.id)) : words.filter((w) => w.theme === d)), [store.saved, words]);
  const masteredIn = (d: Deck) => deckWords(d).filter((w) => isMastered(store.cards[w.id])).length;
  const finishDate = new Date(Date.now() + Math.ceil((total - mastered) / GOAL) * 86400000).toLocaleDateString('th-TH', { month: 'long', year: 'numeric' });

  function toTop() { requestAnimationFrame(() => document.getElementById('vocab-trainer')?.scrollIntoView({ block: 'start', behavior: 'smooth' })); }

  // Every round is exactly 10 cards. Order inside a deck: due cards, then new cards, then the rest (each group shuffled).
  // If the chosen deck has fewer than 10 words (e.g. only 3 saved words), the round is topped up from the other topics.
  async function begin(d: Deck = deck) {
    if (loading) return;
    const today = dayNo();
    const shuffle = <T,>(a: T[]) => a.map((v) => [Math.random(), v] as const).sort((x, y) => x[0] - y[0]).map((x) => x[1]);
    const order = (words: VocabIndexItem[]) => {
      const due = shuffle(words.filter((w) => store.cards[w.id] && store.cards[w.id].due <= today && !isMastered(store.cards[w.id])));
      const fresh = shuffle(words.filter((w) => !store.cards[w.id]));
      const rest = shuffle(words.filter((w) => !due.includes(w) && !fresh.includes(w)));
      return [...due, ...fresh, ...rest];
    };
    const main = order(deckWords(d));
    if (!main.length) return;
    const ids = [...main, ...order(words.filter((w) => !main.includes(w)))].slice(0, ROUND);
    setLoading(true);
    try {
      const need = [...new Set(ids.map((w) => w.theme))].filter((t) => !cache.current.has(t));
      await Promise.all(need.map(async (t) => { cache.current.set(t, await (await fetch(`/vocab/t-${t}.json`)).json()); }));
    } catch {
      setLoading(false);
      return;
    }
    setLoading(false);
    const picked = ids.map((w) => cache.current.get(w.theme)?.find((c) => c.id === w.id)).filter((c): c is VocabWord => !!c);
    if (!picked.length) return;
    setDeck(d); setQueue(picked); setIndex(0); setFlipped(false); setOpenExplain(false); setResults({}); setPhase('play');
    toTop();
  }

  function flip() {
    if (flipped) return;
    setFlipped(true);
    if (store.autoSpeak) speak(queue[index].word);
  }

  function answer(known: boolean) {
    const w = queue[index];
    const today = dayNo();
    update((s) => {
      const c = s.cards[w.id] ?? { box: 0, due: today, days: [], seen: 0 };
      const box = known ? Math.min(c.box + 1, GAPS.length - 1) : 0;
      const days = known && !c.days.includes(today) ? [...c.days, today].slice(-5) : known ? c.days : [];
      const streak = s.streak.last === today ? s.streak : { last: today, count: s.streak.last === today - 1 ? s.streak.count + 1 : 1 };
      return { ...s, streak, today: { day: today, done: (s.today.day === today ? s.today.done : 0) + 1 }, cards: { ...s.cards, [w.id]: { box, due: today + GAPS[box], days, seen: c.seen + 1 } } };
    });
    setResults((r) => ({ ...r, [w.id]: known }));
    setDrag(0);
    if (index + 1 >= queue.length) { setPhase('done'); toTop(); }
    else { setIndex(index + 1); setFlipped(false); setOpenExplain(false); }
  }

  const toggleSave = (id: string) => update((s) => ({ ...s, saved: s.saved.includes(id) ? s.saved.filter((x) => x !== id) : [...s.saved, id] }));

  useEffect(() => {
    if (phase !== 'play') return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); flip(); }
      if (flipped && e.key === 'ArrowRight') answer(true);
      if (flipped && e.key === 'ArrowLeft') answer(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  /* ---------- home: choose a topic ---------- */
  if (phase === 'home') {
    const tile = (d: Deck, sub: string) => {
      const m = deckMeta(d);
      const total = deckWords(d).length;
      const done = masteredIn(d);
      return (
        <button key={d} type="button" className={styles.tile} style={{ '--c': m.color, '--d': m.deep, '--s': m.soft } as CSSProperties} disabled={!total || loading} onClick={() => begin(d)}>
          <span className={styles.tileEmoji} aria-hidden="true">{m.emoji}</span>
          <span className={styles.tileName}>{deckName(d)}</span>
          <span className={styles.tileSub}>{sub}</span>
          <span className={styles.tileBar}><i style={{ width: `${total ? (done / total) * 100 : 0}%` }} /></span>
          <span className={styles.tileFoot}><span>{d === 'saved' ? `${total} คำ` : `จำได้ ${done}/${total}`}</span><b>{total ? 'เริ่ม 10 ใบ →' : 'ยังไม่มีคำ'}</b></span>
        </button>
      );
    };
    return (
      <div className={styles.trainer} id="vocab-trainer">
        <section className={styles.overview}>
          <Ring value={ready ? mastered / total : 0} size={92} stroke={9}>
            <strong>{ready ? mastered : 0}</strong><small>/ {total.toLocaleString()}</small>
          </Ring>
          <div className={styles.overviewText}>
            <p className={styles.overviewTitle}>จำได้แล้ว {ready ? mastered : 0} คำ</p>
            <p className={styles.overviewSub}>วันละ {GOAL} คำ จะครบ {total.toLocaleString()} คำราว {finishDate}</p>
            <div className={styles.pills}>
              <span>🔥 {store.streak.count} วันติด</span>
              <span>วันนี้ {store.today.done}/{GOAL}</span>
            </div>
          </div>
        </section>

        <h2 className={styles.pickTitle}>เลือกหมวดที่จะท่อง {index_ ? <small>{index_.length.toLocaleString()} คำ · {THEME_ORDER.filter((t) => deckWords(t).length).length} หมวด</small> : null}</h2>
        {!index_ ? <p className={styles.hint}>กำลังโหลดคำศัพท์...</p> : null}
        <div className={styles.tiles}>
          {THEME_ORDER.filter((t) => deckWords(t).length).map((t) => tile(t, THEME_META[t].blurb))}
          {tile('all', 'ปนทุกหมวด ทวนคำที่ถึงรอบก่อน')}
          {tile('saved', 'คำที่กดดาวเก็บไว้')}
        </div>
        <p className={styles.hint}>รอบละ 10 ใบ · คำจะนับว่าจำได้เมื่อตอบว่าจำได้ใน 2 วันที่ต่างกัน · ความคืบหน้าเก็บไว้ในเครื่องนี้</p>
      </div>
    );
  }

  const m = deckMeta(deck);
  const themeVars = { '--c': m.color, '--d': m.deep, '--s': m.soft } as CSSProperties;

  /* ---------- end of round ---------- */
  if (phase === 'done') {
    const known = queue.filter((w) => results[w.id]);
    const wrong = queue.filter((w) => !results[w.id]);
    const ratio = known.length / queue.length;
    return (
      <div className={styles.trainer} id="vocab-trainer" style={themeVars}>
        <section className={styles.result}>
          <p className={styles.resultDeck}>{m.emoji} {deckName(deck)}</p>
          <Ring value={ratio} size={140} stroke={12}>
            <strong>{known.length}<small>/{queue.length}</small></strong><span>จำได้</span>
          </Ring>
          <h2>{ratio === 1 ? 'เยี่ยมมาก ครบทุกใบ!' : ratio >= 0.7 ? 'เก่งมาก ไปต่อได้เลย' : 'ดีแล้ว ทวนอีกนิดจะจำได้'}</h2>
          <div className={styles.chipsDone}>
            {queue.map((w) => <span key={w.id} className={results[w.id] ? styles.okChip : styles.noChip}>{w.emoji} {w.word}</span>)}
          </div>
          <div className={styles.resultActions}>
            <button type="button" className={styles.primary} onClick={() => begin(deck)}>ต่ออีก 10 ใบ</button>
            {wrong.length ? <button type="button" className={styles.secondary} onClick={() => { setQueue(wrong); setIndex(0); setFlipped(false); setOpenExplain(false); setResults({}); setPhase('play'); toTop(); }}>ทวนคำที่ยังไม่ได้ ({wrong.length})</button> : null}
            <button type="button" className={styles.textBtn} onClick={() => setPhase('home')}>เลือกหมวดอื่น</button>
          </div>
          <p className={styles.resultFoot}>จำได้แล้วทั้งหมด <b>{mastered}</b> / {total.toLocaleString()} คำ · วันนี้ {store.today.done}/{GOAL}</p>
        </section>
      </div>
    );
  }

  /* ---------- play ---------- */
  const w = queue[index];
  const saved = store.saved.includes(w.id);
  const star = (
    <button type="button" className={saved ? styles.starOn : styles.star} aria-pressed={saved} aria-label={saved ? 'เลิกบันทึก' : 'บันทึกคำนี้'} onClick={(e) => { e.stopPropagation(); toggleSave(w.id); }}>
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.5l2.6 5.3 5.9.9-4.2 4.1 1 5.8L12 16.9l-5.3 2.7 1-5.8-4.2-4.1 5.9-.9z" /></svg>
    </button>
  );

  return (
    <div className={styles.trainer} id="vocab-trainer" style={themeVars}>
      <div className={styles.playBar}>
        <button type="button" className={styles.close} aria-label="ออกจากรอบนี้" onClick={() => setPhase('home')}>✕</button>
        <div className={styles.dots} aria-label={`ใบที่ ${index + 1} จาก ${queue.length}`}>
          {queue.map((q, i) => <i key={q.id} className={i < index ? (results[q.id] ? styles.dotOk : styles.dotNo) : i === index ? styles.dotNow : undefined} />)}
        </div>
        <button type="button" className={store.autoSpeak ? styles.autoOn : styles.auto} aria-pressed={store.autoSpeak} onClick={() => update((s) => ({ ...s, autoSpeak: !s.autoSpeak }))}>
          🔊 {store.autoSpeak ? 'อ่านอัตโนมัติ' : 'ปิดเสียง'}
        </button>
      </div>

      <div
        className={styles.stage}
        style={{ transform: drag ? `translateX(${drag}px) rotate(${drag / 22}deg)` : undefined }}
        onPointerDown={(e) => { if (flipped && !(e.target as HTMLElement).closest('button, .' + styles.explain)) start.current = e.clientX; }}
        onPointerMove={(e) => { if (start.current !== null) setDrag(e.clientX - start.current); }}
        onPointerUp={() => { if (start.current !== null) { const d = drag; start.current = null; if (d > 90) answer(true); else if (d < -90) answer(false); else setDrag(0); } }}
        onPointerCancel={() => { start.current = null; setDrag(0); }}
      >
        <article className={`${styles.card} ${flipped ? styles.isFlipped : ''}`} onClick={flip} key={w.id}>
          <div className={`${styles.face} ${styles.front}`} aria-hidden={flipped}>
            <div className={styles.faceTop}><span className={styles.level}>{w.level}</span><span className={styles.deckTag}>{THEMES[w.theme]}</span>{star}</div>
            <div className={styles.frontBody}>
              <span className={styles.bigEmoji} aria-hidden="true">{w.emoji}</span>
              <p className={styles.word}>{w.word}</p>
              <p className={styles.ipa}>{w.ipa} <span>{w.pos}</span></p>
              <Speaker text={w.word} label={w.word} big />
            </div>
            <p className={styles.tapHint}>แตะเพื่อดูความหมาย</p>
          </div>

          <div className={`${styles.face} ${styles.backFace}`} aria-hidden={!flipped}>
            <div className={styles.faceTop}><span className={styles.backWord}>{w.emoji} {w.word}</span><Speaker text={w.word} label={w.word} /><span className={styles.backPos}>{w.pos}</span>{star}</div>
            <p className={styles.meaning}>{w.th}</p>
            {w.tip ? <p className={styles.tip}><span aria-hidden="true">💡</span><span><Rich text={w.tip} /></span></p> : null}
            {w.loan ? <p className={styles.loan}><span aria-hidden="true">🗣️</span><span>คนไทยใช้อยู่แล้ว: <Rich text={w.loan} /></span></p> : null}
            <div className={styles.example}>
              <p className={styles.sentence}>{w.ex.en} <Speaker text={w.ex.en} label="ประโยคตัวอย่าง" /></p>
              <p className={styles.trans}>{w.ex.th}</p>
            </div>
            {hasExplain(w) ? (
              <>
                <button type="button" className={styles.explainBtn} aria-expanded={openExplain} onClick={(e) => { e.stopPropagation(); setOpenExplain((v) => !v); }}>{openExplain ? 'ซ่อนคำอธิบาย' : 'ดูคำอธิบายเพิ่ม'}<span aria-hidden="true">{openExplain ? '▴' : '▾'}</span></button>
                {openExplain ? <Explain w={w} /> : null}
              </>
            ) : null}
          </div>
        </article>
        {drag ? <span className={drag > 0 ? styles.stampYes : styles.stampNo}>{drag > 0 ? 'จำได้ ✓' : 'ยังไม่ได้ ✕'}</span> : null}
      </div>

      <div className={styles.answerBar}>
        {flipped ? (
          <>
            <button type="button" className={styles.noBtn} onClick={() => answer(false)}><span aria-hidden="true">✕</span> ยังไม่ได้</button>
            <button type="button" className={styles.yesBtn} onClick={() => answer(true)}><span aria-hidden="true">✓</span> จำได้</button>
          </>
        ) : (
          <button type="button" className={styles.flipBtn} onClick={flip}>พลิกการ์ด</button>
        )}
      </div>
      <p className={styles.hint}>{flipped ? 'ปัดการ์ดไปขวา = จำได้ · ซ้าย = ยังไม่ได้' : 'นึกความหมายในใจก่อน แล้วค่อยพลิก'}</p>
    </div>
  );
}
