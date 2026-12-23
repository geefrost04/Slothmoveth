import { thaiWrap } from '@/lib/thaiText';
import styles from './MathText.module.css';

// Question text: links, **bold**, and exponents written as ^{n}, ^2 or superscript characters.
const RICH_TEXT_PATTERN = /(https?:\/\/[^\s]+|\*\*[^*\n]+\*\*|\^\{[^}]+\}|\^[+-]?\d+|[⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻⁼⁽⁾ⁿ]+)/g;
const SUPERSCRIPT_CHARACTERS: Record<string, string> = {
  '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4',
  '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9',
  '⁺': '+', '⁻': '−', '⁼': '=', '⁽': '(', '⁾': ')', 'ⁿ': 'n'
};

export function MathText({ text, linkUrls = false }: { text: string; linkUrls?: boolean }) {
  const parts = text.split(RICH_TEXT_PATTERN).filter(Boolean);
  return (
    <span className={styles.mathText}>
      {parts.map((part, index) => {
        if (linkUrls && (part.startsWith('http://') || part.startsWith('https://'))) {
          return (
            <a key={`${part}-${index}`} href={part} target="_blank" rel="noreferrer">
              ดูวิดีโอประกอบ
            </a>
          );
        }

        if (/^\*\*[^*]+\*\*$/.test(part)) return <strong key={`${part}-${index}`}>{thaiWrap(part.slice(2, -2))}</strong>;

        const isCaretExponent = part.startsWith('^');
        const isUnicodeExponent = [...part].every((character) => character in SUPERSCRIPT_CHARACTERS);
        if (!isCaretExponent && !isUnicodeExponent) return thaiWrap(part);

        const exponent = isCaretExponent
          ? part.slice(1).replace(/^\{(.+)\}$/, '$1')
          : [...part].map((character) => SUPERSCRIPT_CHARACTERS[character]).join('');
        return <sup key={`${part}-${index}`}>{exponent}</sup>;
      })}
    </span>
  );
}
