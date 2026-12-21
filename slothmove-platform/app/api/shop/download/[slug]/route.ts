import { NextResponse } from 'next/server';
import { getProduct, SHOP_BUCKET } from '@/lib/shop';
import { getSupabaseAdmin } from '@/lib/supabase-admin';
import { getSupabaseServer } from '@/lib/supabase-server';

export const dynamic = 'force-dynamic';

// Hands a buyer a 2-minute signed link to their file. Only accounts with an active
// entitlement for the product get one; the file itself stays in a private bucket.
export async function GET(request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProduct(slug);
  const back = new URL(`/shop/${slug}`, request.url);
  if (!product) return NextResponse.json({ error: 'ไม่พบสินค้านี้' }, { status: 404 });

  const supabase = await getSupabaseServer();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) {
    return NextResponse.redirect(new URL(`/login?next=${encodeURIComponent(`/shop/${slug}`)}`, request.url));
  }

  const admin = getSupabaseAdmin();
  const { data: entitlement } = await admin
    .from('entitlements')
    .select('id,expires_at')
    .eq('user_id', user.id)
    .eq('product_id', product.productId)
    .maybeSingle();
  const active = entitlement && (!entitlement.expires_at || Date.parse(entitlement.expires_at) > Date.now());
  if (!active) {
    back.searchParams.set('download', 'not-owned');
    return NextResponse.redirect(back);
  }

  // ?part=N picks one of product.parts (phone-sized volumes); no part = the main file.
  const partNo = Number(new URL(request.url).searchParams.get('part'));
  const part = partNo ? product.parts?.[partNo - 1] : undefined;
  if (partNo && !part) return NextResponse.json({ error: 'ไม่พบไฟล์นี้' }, { status: 404 });
  const target = part ?? product;
  const { data, error } = await admin.storage
    .from(SHOP_BUCKET)
    .createSignedUrl(target.file, 120, { download: target.downloadName });
  if (error || !data?.signedUrl) {
    console.error('Shop download link error', slug, error);
    back.searchParams.set('download', 'unavailable');
    return NextResponse.redirect(back);
  }
  return NextResponse.redirect(data.signedUrl);
}
