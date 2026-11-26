#!/usr/bin/env node
// Uploads content/exams/police-mock_test-set-07.json (built 26 Nov 2026 by work/posttest-dna/build.py):
// 150 original questions (topics from a tutor post-test plus gap topics; no text copied), linked as Mock Test ชุดที่ 7.
// Dry-run by default; --apply writes, then re-reads to verify.
import fs from 'node:fs';
import { createClient } from '@supabase/supabase-js';

const APPLY = process.argv.includes('--apply');
const plan = JSON.parse(fs.readFileSync('content/exams/police-mock_test-set-07.json', 'utf8'));
for (const line of fs.readFileSync('.env.local', 'utf8').split(/\r?\n/)) { const m = line.match(/^([^#=\s]+)=(.*)$/); if (m) process.env[m[1]] ??= m[2].replace(/^['"]|['"]$/g, ''); }
const db = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY, { auth: { persistSession: false } });
const run = async (query, label) => { const { data, error } = await query; if (error) throw new Error(`${label}: ${error.message}`); return data; };

const { set, questions } = plan;
for (const q of questions) {
  if (q.choices?.length !== 4 || new Set(q.choices).size !== 4) throw new Error(`${q.id}: needs 4 distinct choices`);
  if (!(q.key >= 0 && q.key < 4)) throw new Error(`${q.id}: bad key`);
}
const ids = questions.map((q) => q.id);
const existing = await run(db.from('questions').select('id').in('id', ids), 'read ids');
const existingSet = await run(db.from('exam_sets').select('id').eq('id', set.id), 'read set');
console.log(`set ${set.id} ${existingSet.length ? '(exists, will be overwritten)' : '(new)'}; questions ${questions.length} (${existing.length} already exist)`);
if (!APPLY) { console.log('dry-run ok; pass --apply to write'); process.exit(0); }

await run(db.from('questions').upsert(questions.map((q) => ({ id: q.id, category: q.category, prompt: q.prompt, choices: q.choices, media: {}, metadata: { source_subject_id: q.subject, source_category: q.topic, dna_item: q.dna_item, difficulty: q.difficulty, source_type: 'posttest-dna-2026-11-26', generated_by: 'scripts/police/apply-mock-test-set-07.mjs' } })), { onConflict: 'id' }), 'questions');
await run(db.from('question_solutions').upsert(questions.map((q) => ({ question_id: q.id, correct_choice_index: q.key, explanation: q.explanation, tip: q.tip ?? '', metadata: { fact: q.fact ?? '' } })), { onConflict: 'question_id' }), 'solutions');
const now = new Date().toISOString();
await run(db.from('exam_sets').upsert({ id: set.id, course_id: 'police_admin', subject_id: 'mock_test', product_id: null, title: set.title, description: set.description, source_label: 'SlothMove: ข้อสอบจำลองนายสิบตำรวจ (2569)', access_type: 'free', duration_minutes: set.duration_minutes, total_questions: questions.length, metadata: { version: 1, qa_status: 'blind_review_2026_11_26', generated_by: 'scripts/police/apply-mock-test-set-07.mjs' }, is_published: true, updated_at: now }, { onConflict: 'id' }), 'exam set');
await run(db.from('exam_set_questions').delete().eq('exam_set_id', set.id), 'clear links');
await run(db.from('exam_set_questions').insert(questions.map((q) => ({ exam_set_id: set.id, question_id: q.id, position: q.position, points: 1 }))), 'links');

const rows = await run(db.from('exam_set_questions').select('question_id, position').eq('exam_set_id', set.id), 'verify links');
const sols = await run(db.from('question_solutions').select('question_id, correct_choice_index').in('question_id', ids), 'verify keys');
const at = new Map(rows.map((r) => [r.position, r.question_id]));
const key = new Map(sols.map((s) => [s.question_id, s.correct_choice_index]));
const bad = questions.filter((q) => at.get(q.position) !== q.id || key.get(q.id) !== q.key).length;
console.log(bad ? `VERIFY FAILED: ${bad}` : `applied and verified ${questions.length} questions in ${set.id}`);
