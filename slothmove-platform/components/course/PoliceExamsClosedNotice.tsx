// Banner on นายสิบตำรวจ course pages while the exams are closed for revision (see middleware.ts).
export function PoliceExamsClosedNotice() {
  return (
    <div role="status" style={{ maxWidth: 1120, margin: '16px auto 0', padding: '12px 16px', border: '1px solid #f3c9cf', borderRadius: 12, background: '#fdebed', color: '#5a1119', fontSize: 15, lineHeight: 1.6 }}>
      <strong>ข้อสอบนายสิบตำรวจปิดปรับปรุงชั่วคราว</strong> เรากำลังปรับข้อสอบให้ตรงแนวข้อสอบจริงมากขึ้น โน้ตสรุปยังอ่านได้ตามปกติ
    </div>
  );
}
