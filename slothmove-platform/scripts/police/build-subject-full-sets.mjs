#!/usr/bin/env node
// "สนามจริงรายวิชา": one set per (Mock Test × subject) with the real exam's question count for that subject.
// Questions are the Mock Test's own (no copies): each Mock Test keeps the same position ranges per subject.
// Sets use ids police-mini_mock-set-15.. (served by /courses/police_admin/mini-mock/[id]) with subject_id
// 'subject_full', so the mini-mock catalog is untouched; the police home lists them in their own section.
// Dry-run by default; --apply writes and re-reads.
import fs from 'node:fs';
import { createClient } from '@supabase/supabase-js';

const APPLY = process.argv.includes('--apply');
const MOCKS = [1, 2, 3, 4, 5, 6, 7];
// Same order and ranges as every Mock Test (positions are 1-based and inclusive). 1.2 minutes per question, as in the real exam.
const SUBJECTS = [
  { id: 'math', title: 'ความรู้ทั่วไป', from: 1, to: 20 },
  { id: 'thai', title: 'ภาษาไทย', from: 21, to: 40 },
  { id: 'computer', title: 'คอมพิวเตอร์', from: 41, to: 80 },
  { id: 'saraban', title: 'งานสารบรรณ', from: 81, to: 110 },
  { id: 'law', title: 'กฎหมาย', from: 111, to: 135 },
  { id: 'english', title: 'ภาษาอังกฤษ', from: 136, to: 150 }
];
const FIRST_ID = 15;

for (const line of fs.readFileSync('.env.local', 'utf8').split(/\r?\n/)) { const m = line.match(/^([^#=\s]+)=(.*)$/); if (m) process.env[m[1]] ??= m[2].replace(/^['"]|['"]$/g, ''); }
const db = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY, { auth: { persistSession: false } });
const run = async (query, label) => { const { data, error } = await query; if (error) throw new Error(`${label}: ${error.message}`); return data; };

const plan = [];
let next = FIRST_ID;
for (const subject of SUBJECTS) {
  for (const n of MOCKS) {
    const mockId = `police-mock_test-set-${String(n).padStart(2, '0')}`;
    const links = await run(db.from('exam_set_questions').select('question_id, position').eq('exam_set_id', mockId).gte('position', subject.from).lte('position', subject.to).order('position'), `links ${mockId}`);
    const count = subject.to - subject.from + 1;
    if (links.length !== count) throw new Error(`${mockId} ${subject.id}: expected ${count}, got ${links.length}`);
    plan.push({
      id: `police-mini_mock-set-${String(next++).padStart(2, '0')}`,
      title: `สนามจริงรายวิชา · ${subject.title} ${count} ข้อ ชุดที่ ${n}`,
      description: `${subject.title} ${count} ข้อ เท่าจำนวนในข้อสอบจริง จับเวลา ${Math.round(count * 1.2)} นาที (ข้อสอบชุดเดียวกับ Mock Test ชุดที่ ${n}) พร้อมเฉลยละเอียด`,
      minutes: Math.round(count * 1.2),
      subject: subject.id,
      mockId,
      questionIds: links.map((l) => l.question_id)
    });
  }
}
if (next - 1 > 99) throw new Error('set ids would exceed 2 digits');
const taken = await run(db.from('exam_sets').select('id, subject_id').in('id', plan.map((s) => s.id)), 'existing ids');
const clash = taken.filter((s) => s.subject_id !== 'subject_full');
if (clash.length) throw new Error(`ids already used by other sets: ${clash.map((s) => s.id).join(', ')}`);
for (const s of plan) console.log(`${s.id}  ${s.title}  (${s.questionIds.length} q, ${s.minutes} min)`);
console.log(`${plan.length} sets`);
if (!APPLY) { console.log('dry-run ok; pass --apply to write'); process.exit(0); }

const now = new Date().toISOString();
for (const s of plan) {
  await run(db.from('exam_sets').upsert({ id: s.id, course_id: 'police_admin', subject_id: 'subject_full', product_id: null, title: s.title, description: s.description, source_label: `SlothMove: แยกจาก Mock Test ${s.mockId.slice(-2)}`, access_type: 'free', duration_minutes: s.minutes, total_questions: s.questionIds.length, metadata: { format: 'subject_full', subject: s.subject, source_exam_set_id: s.mockId, generated_by: 'scripts/police/build-subject-full-sets.mjs' }, is_published: true, updated_at: now }, { onConflict: 'id' }), `set ${s.id}`);
  await run(db.from('exam_set_questions').delete().eq('exam_set_id', s.id), `clear ${s.id}`);
  await run(db.from('exam_set_questions').insert(s.questionIds.map((q, i) => ({ exam_set_id: s.id, question_id: q, position: i + 1, points: 1 }))), `links ${s.id}`);
}
let bad = 0;
for (const s of plan) {
  const rows = await run(db.from('exam_set_questions').select('question_id, position').eq('exam_set_id', s.id).order('position'), `verify ${s.id}`);
  if (rows.map((r) => r.question_id).join() !== s.questionIds.join()) bad++;
}
console.log(bad ? `VERIFY FAILED: ${bad} sets` : `applied and verified ${plan.length} sets`);
