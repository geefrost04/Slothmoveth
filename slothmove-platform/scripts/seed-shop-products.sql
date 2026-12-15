-- ร้านค้า: products rows for items sold on /shop (see lib/shop.ts).
-- Not applied yet. Run only after the owner OKs it and the file is in the private
-- Storage bucket `shop-files` at the path set in lib/shop.ts (`file`).
begin;

-- Private bucket for shop files. Files are handed out only through
-- app/api/shop/download/[slug] as 2-minute signed links.
insert into storage.buckets (id, name, public)
values ('shop-files', 'shop-files', false)
on conflict (id) do update set public = false;

insert into public.products (id, title, description, price, type, metadata, is_published)
values (
  'sheet_saraban_all_in_one',
  'สรุประเบียบงานสารบรรณ ครบทุกฉบับ ในไฟล์เดียว',
  'ชีท PDF ฉบับหลัก พ.ศ. 2526 รวมแก้ไข 2548 · 2560 · 2564',
  9900, -- satang (99 THB); keep in step with priceThb in lib/shop.ts
  'sheet',
  '{"access_type":"paid","currency":"thb","shop_slug":"saraban-all-in-one"}'::jsonb,
  false -- set true when the PDF is uploaded and lib/shop.ts status is 'on_sale'
)
on conflict (id) do update set
  title = excluded.title,
  description = excluded.description,
  price = excluded.price,
  type = excluded.type,
  metadata = public.products.metadata || excluded.metadata;


-- สรุป สทนช. ฉบับเต็ม (applied 2026-12-02, file shop-files/onwr-full.pdf)
insert into public.products (id, title, description, price, type, metadata, is_published)
values (
  'sheet_onwr_full',
  'สรุปเตรียมสอบ สทนช. นักวิเคราะห์นโยบายและแผน ฉบับเต็ม',
  'ชีท PDF 222 หน้า ครบ 9 หัวข้อตามประกาศรับสมัคร และสอบสัมภาษณ์',
  14900, -- satang (149 THB); keep in step with priceThb in lib/shop.ts
  'sheet',
  '{"access_type":"paid","currency":"thb","shop_slug":"onwr-full"}'::jsonb,
  true
)
on conflict (id) do update set
  title = excluded.title,
  description = excluded.description,
  price = excluded.price,
  type = excluded.type,
  metadata = public.products.metadata || excluded.metadata;

commit;


-- ชุดเตรียมสอบ ก.พ. ภาค ก ฉบับเต็ม 3 เล่ม (applied 2026-12-15, file shop-files/kp-full.pdf)
begin;

insert into public.products (id, title, description, price, type, metadata, is_published)
values (
  'sheet_kp_full',
  'ชุดเตรียมสอบ ก.พ. ภาค ก ฉบับเต็ม 3 เล่ม แถมเล่มคำศัพท์',
  'ชีท PDF 623 หน้า คิดวิเคราะห์ ภาษาอังกฤษ ข้าราชการที่ดี แถมเล่มคำศัพท์ 3,133 คำ ในไฟล์เดียว',
  19900, -- satang (199 THB); keep in step with priceThb in lib/shop.ts
  'sheet',
  '{"access_type":"paid","currency":"thb","shop_slug":"kp-full"}'::jsonb,
  true
)
on conflict (id) do update set
  title = excluded.title,
  description = excluded.description,
  price = excluded.price,
  type = excluded.type,
  metadata = public.products.metadata || excluded.metadata;

commit;
