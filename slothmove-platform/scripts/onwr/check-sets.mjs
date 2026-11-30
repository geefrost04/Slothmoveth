#!/usr/bin/env node
// Quality gate for content/exams/onwr-*.json and the deep notes. `--shuffle` re-seeds choice order for every set.
import fs from 'node:fs';
import crypto from 'node:crypto';
const dir = 'content/exams';
const ids = fs.readdirSync(dir).filter((f) => /^onwr-.*\.json$/.test(f)).sort();
const BAD = /ออกบ่อย|ออกสอบบ่อย|ข้อสอบชอบ|มักออก|เจอบ่อย|(?<!เห็น|ผิด)ชอบออก|ออกแน่|ออกสอบหนัก|ข้อสอบจริง|ข้อสอบตรง|—/;
const REF = /ตัวเลือก\s*(?:ที่\s*\d|[กขคง](?![ก-๙]))|ข้อ\s+[กขคง](?![ก-๙])|ข้อแรก|ข้อสุดท้าย|\(บทที่|ชุดก่อน/;
const norm = (s) => s.replace(/[\s"“”'()·,.]/g, '');
const grams = (s) => { const n = norm(s); const g = new Set(); for (let i = 0; i + 4 <= n.length; i++) g.add(n.slice(i, i + 4)); return g; };
if (process.argv.includes('--shuffle')) for (const f of ids) {
  const p = JSON.parse(fs.readFileSync(`${dir}/${f}`, 'utf8'));
  let seed = parseInt(crypto.createHash('sha256').update(f).digest('hex').slice(0, 8), 16);
  const rnd = () => { seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), seed | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const num = (c) => { const m = c.replace(/,/g, '').match(/^(?:ร้อยละ |ไม่เกิน |ประมาณ )?(-?\d+(?:\.\d+)?)(?!\d*[-–/:→]|\s*(?:ม\.|มกรา|กุมภา|มีนา|เมษา|พฤษ|มิถุ|กรกฎ|สิงหา|กันยา|ตุลา|ธันวา))/); return m ? Number(m[1]) : NaN; };
  const tail = (c) => c.replace(/[\d.,-]+/g, '').trim();
  const fixed = p.questions.map((q) => { const v = q.choices.map(num); return v.every((x) => !Number.isNaN(x)) && new Set(v).size === 4 && new Set(q.choices.map(tail)).size === 1; });
  const count = [0, 0, 0, 0];
  p.questions.forEach((q, i) => { if (fixed[i]) { const right = q.choices[q.correctChoiceIndex]; q.choices = [...q.choices].sort((a, b) => num(a) - num(b)); q.correctChoiceIndex = q.choices.indexOf(right); count[q.correctChoiceIndex]++; } });
  const free = p.questions.map((_, i) => i).filter((i) => !fixed[i]); const c2 = [...count]; const pool = free.map(() => { const k = c2.indexOf(Math.min(...c2)); c2[k]++; return k; });
  let best, tries = 0; do { for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]]; } best = p.questions.map((q) => q.correctChoiceIndex); free.forEach((qi, k) => { best[qi] = pool[k]; }); } while (++tries < 3000 && /(\d)\1\1|0123012|1230123|2301230|3012301/.test(best.join('')));
  free.forEach((qi, k) => { const q = p.questions[qi]; const right = q.choices[q.correctChoiceIndex]; const rest = q.choices.filter((_, n) => n !== q.correctChoiceIndex); for (let a = rest.length - 1; a > 0; a--) { const b = Math.floor(rnd() * (a + 1)); [rest[a], rest[b]] = [rest[b], rest[a]]; } rest.splice(pool[k], 0, right); q.choices = rest; q.correctChoiceIndex = pool[k]; });
  if (p.qualityNotes?.answerDistribution) { const d = [0, 0, 0, 0]; p.questions.forEach((q) => d[q.correctChoiceIndex]++); p.qualityNotes.answerDistribution = Array.isArray(p.qualityNotes.answerDistribution) ? d : Object.fromEntries(Object.keys(p.qualityNotes.answerDistribution).map((k, n) => [k, d[n]])); }
  fs.writeFileSync(`${dir}/${f}`, JSON.stringify(p, null, 2) + '\n');
}
let n = 0; const all = [], err = [], keyStr = new Map();
for (const f of ids) {
  const { questions } = JSON.parse(fs.readFileSync(`${dir}/${f}`, 'utf8')); let long = 0, over = 0, short = 0; const ks = questions.map((q) => q.correctChoiceIndex).join('');
  keyStr.set(ks, [...(keyStr.get(ks) ?? []), f]);
  if (/0123012|1230123|2301230|3012301/.test(ks)) err.push(`${f} cyclic key`);
  for (const q of questions) {
    n++; const tag = `${f.slice(5, -5)}#${q.position}`; const L = q.choices.map((c) => c.length), a = L[q.correctChoiceIndex], b = Math.max(...L.filter((_, i) => i !== q.correctChoiceIndex));
    if (a > b) long++; if (a < Math.min(...L.filter((_, i) => i !== q.correctChoiceIndex))) short++; if (a > 1.4 * b && a - b > 8) over++;
    const text = [q.prompt, ...q.choices, q.explanation, q.tip].join(' ');
    if (BAD.test(text)) err.push(`${tag} banned: ${text.match(BAD)[0]}`);
    if (REF.test(q.explanation + ' ' + q.tip)) err.push(`${tag} position reference: ${(q.explanation + ' ' + q.tip).match(REF)[0]}`);
    if (!q.sourceRef || /สคริปต์|คำนวณซ้ำ|wikipedia/i.test(q.sourceRef)) err.push(`${tag} weak source`); if ((q.explanation ?? '').length < 60) err.push(`${tag} short explanation`);
    if (new Set(q.choices.map(norm)).size !== 4) err.push(`${tag} duplicate choice`);
    all.push([tag, grams(q.prompt + q.choices[q.correctChoiceIndex]), norm(q.prompt)]);
  }
  const dist = [0, 0, 0, 0]; questions.forEach((q) => dist[q.correctChoiceIndex]++); if (Math.min(...dist) < questions.length * 0.12) err.push(`${f} skewed keys ${dist}`); if (short / questions.length > 0.3) err.push(`${f} correct shortest ${Math.round(100 * short / questions.length)}%`);
  const pct = Math.round(100 * long / questions.length); if (pct > 34) err.push(`${f} correct longest ${pct}%`); if (over > 2) err.push(`${f} ${over} grossly longest`);
}
for (const [k, v] of keyStr) if (v.length > 1) err.push(`identical key string: ${v.join(', ')}`);
for (let i = 0; i < all.length; i++) for (let j = i + 1; j < all.length; j++) { const [a, b] = [all[i][1], all[j][1]]; let s = 0; for (const g of a) if (b.has(g)) s++; const r = s / (a.size + b.size - s); if (r > 0.72) err.push(`near duplicate ${r.toFixed(2)} ${all[i][0]} ~ ${all[j][0]}`); }
for (const f of fs.readdirSync('components/study-sheets/onwr')) { const s = fs.readFileSync(`components/study-sheets/onwr/${f}`, 'utf8').replace(/^\/\/.*$/gm, ''); const m = s.match(new RegExp(BAD, 'g')); if (m) err.push(`notes ${f}: ${m.length} banned (${[...new Set(m)].join(', ')})`); const L = (s.match(/slug: '/g) ?? []).length, Q = (s.match(/\bquick: \[/g) ?? []).length; if (L !== Q) err.push(`notes ${f}: quick ${Q}/${L}`); for (const t of s.matchAll(/\n {4}title: '([^']+)'/g)) if (t[1].replace(/[ัิ-ฺ็-๎]/g, '').length > 44) err.push(`notes ${f}: long title "${t[1]}"`); }
console.log(`${ids.length} sets, ${n} questions, ${err.length} problems`); console.log(err.join('\n'));
process.exitCode = err.length ? 1 : 0;
