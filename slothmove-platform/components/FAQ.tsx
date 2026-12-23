'use client';

import { useState } from 'react';
import { FAQ_ITEMS } from '@/lib/faq';

export function FAQ() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section id="faq" className="faq-section" style={{ minHeight: 0, padding: '56px 0 64px' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: 'var(--space-xl)' }}>
          <h2 className="section-title" style={{ letterSpacing: 0 }}>คำถามที่พบบ่อย</h2>
        </div>

        <div className="faq-inner">
          {FAQ_ITEMS.map((item, i) => (
            <details
              key={i}
              className="faq-item"
              open={openIdx === i}
            >
              <summary
                onClick={(e) => {
                  e.preventDefault();
                  setOpenIdx(openIdx === i ? null : i);
                }}
              >
                {item.q}
                <span className="arrow">⌄</span>
              </summary>
              <div className="faq-answer">
                <p>{item.a}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
