import { Fragment } from 'react';
import styles from './SarabanLesson.module.css';
import { thaiWrap } from '@/lib/thaiText';

const DOT = /[\u200b\u2060]*\s·\s[\u200b\u2060]*/;

// A finished English sentence followed by Thai is an example and its translation.
const PAIR = /([A-Za-z0-9]\*{0,2}[.?!]["')]?\*{0,2}) (?=(?:\*\*)?[ก-๙])/g;
const TR = '\uE000';
const SLASH = '\uE001';

// After a pair, the next "/ English" or "→ English" starts its own line too.
function markPairs(text: string) {
  const marked = text.replace(PAIR, `$1${TR}`);
  return marked === text ? text : marked.replace(/([ก-๙]\*{0,2}) \/ (?=(?:\*\*)?[A-Z])/g, `$1${SLASH}`).replace(/([ก-๙]\*{0,2}) (?=→ (?:\*\*)?[A-Z][a-z'])/g, `$1${TR}`);
}

// Keeps "= 9 × 4" and "→ x" from being cut in the middle; a long chain may still break before its "=" or "→".
function glueMath(text: string) {
  return text
    .replace(/ (=|→) (?=\S)/g, ' $1\u00a0')
    .replace(/[\dA-Za-z.,%()/]{1,9}(?: [+–×÷] [\dA-Za-z.,%()/]{1,9})+/g, (run) => (run.length <= 18 && /\d/.test(run) ? run.replace(/ /g, '\u00a0') : run))
    .replace(/(^|[ ])([\dA-Za-z]{1,4}) =\u00a0/g, '$1$2\u00a0=\u00a0');
}

// Renders "**bold**" segments as highlighted text. Safe on server and client.
export function Rich({ text }: { text: string }) {
  const parts = thaiWrap(glueMath(markPairs(text))).split(/(\*\*[^*]+\*\*)/g);
  // A run of tiny pieces ("B 2 · D 4 · G 7") stays on one line; longer ones may break at the dot (guide layout, see .sep).
  const short = text.split(' · ').every((piece) => piece.replace(/\*/g, '').length <= 9);
  return (
    <>
      {parts.map((part, index) => (
        part.startsWith('**') && part.endsWith('**')
          ? <strong key={index} className={styles.hl}>{part.slice(2, -2).replaceAll(TR, ' ').replaceAll(SLASH, ' / ')}</strong>
          : <Fragment key={index}>{part.split(DOT).map((piece, i) => <Fragment key={i}>{i ? <span className={short ? undefined : styles.sep}> · </span> : null}{piece.split(/([\uE000\uE001])/).map((bit, k) => (bit === TR || bit === SLASH ? <span key={k} className={styles.tr}>{bit === TR ? ' ' : ' / '}</span> : <Fragment key={k}>{bit}</Fragment>))}</Fragment>)}</Fragment>
      ))}
    </>
  );
}
