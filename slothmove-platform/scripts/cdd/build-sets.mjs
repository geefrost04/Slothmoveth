#!/usr/bin/env node
// Builds the CDD (พัฒนากร) exam sets: content/exams/cdd-<subject>-set-01.json, one set per subject.
// Bank rows: [difficulty e|m|h, question, correct, wrong, wrong, wrong, explanation, tip, source].
// Answer positions use a fixed seed so rebuilding gives the same files.
// Import: node scripts/import-local-exam-sets.mjs --course=cdd --apply
import fs from 'node:fs';
import path from 'node:path';
import part1 from './banks/part1.mjs';
import part2 from './banks/part2.mjs';
import part3 from './banks/part3.mjs';

const BANKS = { ...part1, ...part2, ...part3 };
const SUBJECTS = [
  ['concept', 'แนวคิดและหลักการพัฒนาชุมชน'],
  ['dept', 'ความรู้เกี่ยวกับกรมการพัฒนาชุมชน'],
  ['constitution', 'รัฐธรรมนูญ พ.ศ. 2560'],
  ['stateadmin', 'ระเบียบบริหารราชการแผ่นดิน'],
  ['info', 'ข้อมูลข่าวสารของราชการ'],
  ['civil', 'ระเบียบข้าราชการพลเรือน'],
  ['pdpa', 'คุ้มครองข้อมูลส่วนบุคคล (PDPA)'],
  ['procact', 'พ.ร.บ.จัดซื้อจัดจ้าง พ.ศ. 2560'],
  ['procreg', 'ระเบียบจัดซื้อจัดจ้าง พ.ศ. 2560'],
  ['goodgov', 'บริหารกิจการบ้านเมืองที่ดี'],
  ['secrecy', 'การรักษาความลับของทางราชการ'],
  ['saraban', 'งานสารบรรณ'],
  ['ethics', 'ประมวลจริยธรรมข้าราชการพลเรือน'],
  ['cddethics', 'จริยธรรมกรมการพัฒนาชุมชน'],
  ['strategy', 'ยุทธศาสตร์ชาติ แผน และนโยบายรัฐบาล'],
  ['current', 'เศรษฐกิจ สังคม และการเมือง']
];
const LEVEL = { e: 'easy', m: 'medium', h: 'hard' };

function mulberry32(seed) {
  return function () {
    let t = (seed += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const shuffle = (items, rand) => {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rand() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
};

for (const key of Object.keys(BANKS)) if (!SUBJECTS.some(([id]) => id === key)) throw new Error(`${key}: bank without a subject`);
for (const name of fs.readdirSync('content/exams')) {
  if (/^cdd-[a-z_]+-set-\d{2}\.json$/.test(name)) fs.unlinkSync(path.join('content/exams', name));
}

const seen = new Set();
let total = 0;
SUBJECTS.forEach(([subject, title], index) => {
  const rows = BANKS[subject];
  if (!rows) throw new Error(`${subject}: no bank`);
  const rand = mulberry32(20261222 + index * 101);
  const slots = shuffle(rows.map((_, i) => i % 4), rand);
  const questions = rows.map((row, i) => {
    const [level, prompt, correct, w1, w2, w3, explanation, tip, sourceRef] = row;
    const where = `${subject} #${i + 1}`;
    if (row.length !== 9 || row.some((cell) => !cell) || !LEVEL[level]) throw new Error(`${where}: bad row`);
    if (new Set([correct, w1, w2, w3]).size !== 4) throw new Error(`${where}: needs 4 distinct choices`);
    if (seen.has(prompt)) throw new Error(`${where}: duplicate question`);
    if (/[–—]/.test(row.join(''))) throw new Error(`${where}: dash`);
    seen.add(prompt);
    const choices = shuffle([w1, w2, w3], rand);
    choices.splice(slots[i], 0, correct);
    return { position: i + 1, category: title, topic: title, difficulty: LEVEL[level], prompt, choices, correctChoiceIndex: slots[i], explanation, tip, sourceRef };
  });
  const id = `cdd-${subject}-set-01`;
  const payload = {
    examSet: {
      id, title: `${title} ชุดที่ 1`,
      description: `${title} ${rows.length} ข้อ พร้อมเฉลยและที่มา สำหรับสอบนักวิชาการพัฒนาชุมชนปฏิบัติการ (พัฒนากร)`,
      accessType: 'free', durationMinutes: Math.ceil(rows.length * 1.2), totalQuestions: rows.length, catalogOrder: 1
    },
    qualityNotes: { generatedBy: 'scripts/cdd/build-sets.mjs', answerDistribution: [0, 1, 2, 3].map((k) => slots.filter((s) => s === k).length) },
    questions
  };
  fs.writeFileSync(`content/exams/${id}.json`, JSON.stringify(payload, null, 2) + '\n');
  total += rows.length;
});
console.log(`${SUBJECTS.length} sets, ${total} questions`);
