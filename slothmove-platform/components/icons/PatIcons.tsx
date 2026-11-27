import React from 'react';
import { EnglishIcon, ThaiIcon } from './SubjectIcons';

// กทท. topic icons: same line style as the police SubjectIcons (24 grid, round stroke, currentColor), port-themed.
type Props = { id: string; size?: number; className?: string };

const PATHS: Record<string, React.ReactNode> = {
  // ความสามารถทั่วไป: compass (navigating a problem)
  general: (
    <>
      <circle cx="12" cy="12" r="9.5" />
      <path d="m16 8-2 5.2a1.5 1.5 0 0 1-.8.8L8 16l2-5.2a1.5 1.5 0 0 1 .8-.8Z" />
      <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2" />
    </>
  ),
  // ความรู้เกี่ยวกับ กทท.: anchor
  port: (
    <>
      <circle cx="12" cy="5" r="2.5" />
      <path d="M12 7.5V21" />
      <path d="M8 11h8" />
      <path d="M4 14a8 8 0 0 0 16 0" />
      <path d="M2.5 15.5 4 14l1.5 1.5M18.5 15.5 20 14l1.5 1.5" />
    </>
  ),
  // PPP และ EEC: handshake
  ppp: (
    <>
      <path d="m11 17 2 2a1 1 0 1 0 3-3" />
      <path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4" />
      <path d="m21 3 1 11h-2" />
      <path d="M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3" />
      <path d="M3 4h8" />
    </>
  ),
  // รัฐวิสาหกิจและแผนวิสาหกิจ: lighthouse (direction for the organisation)
  soe: (
    <>
      <path d="M9.3 21 10 10h4l.7 11" />
      <rect x="9.5" y="6" width="5" height="4" rx="0.5" />
      <path d="M9.5 6 12 3.5 14.5 6" />
      <path d="M9.7 15.5h4.6" />
      <path d="M4 21h16" />
      <path d="M3.5 6.5 7 7.5M20.5 6.5 17 7.5" />
    </>
  ),
  // การวิเคราะห์โครงการลงทุน: stacked containers with a rising trend
  invest: (
    <>
      <rect x="3" y="15" width="5" height="6" rx="0.5" />
      <rect x="9.5" y="11" width="5" height="10" rx="0.5" />
      <rect x="16" y="8" width="5" height="13" rx="0.5" />
      <path d="M3 10.5 8.5 6l3.5 2 7-5.5" />
      <path d="M15.5 2.5H19v3.5" />
    </>
  ),
  // ภาคปฏิบัติการ: clipboard with a tick
  practical: (
    <>
      <rect x="8" y="2" width="8" height="4" rx="1" />
      <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
      <path d="m9 14 2 2 4-4" />
    </>
  ),
  // สัมภาษณ์: microphone
  interview: (
    <>
      <rect x="9" y="2" width="6" height="12" rx="3" />
      <path d="M19 10v1a7 7 0 0 1-14 0v-1" />
      <path d="M12 18v3.5M8.5 21.5h7" />
    </>
  )
};

export function PatIcon({ id, size = 22, className = '' }: Props) {
  if (id === 'thai') return <ThaiIcon size={size} className={className} />;
  if (id === 'english') return <EnglishIcon size={size} className={className} />;
  const body = PATHS[id] ?? PATHS.port;
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      {body}
    </svg>
  );
}
