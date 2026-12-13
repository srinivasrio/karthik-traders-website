import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { getAuthenticatedUser, getSupabaseAdmin } from '@/lib/loyalty';
import { normalizeBrandToSlug, normalizeHpSlug } from '@/lib/aerator-catalog';

function mapCategoryToDb(cat: string): string {
    const valid = ['aerators', 'spares', 'motors', 'gearboxes', 'long-arm'];
    if (valid.includes(cat)) return cat;
    if (cat === 'aerator-set') return 'aerators';
    if (cat === 'motor') return 'motors';
    if (['worm-gearbox', 'bevel-gearbox'].includes(cat)) return 'gearboxes';
    if (['long-arm-gearbox', 'long-arm-spare'].includes(cat)) return 'long-arm';
    return 'spares';
}

function revalidateAffectedProductPaths(cleanCategory: string, slug: string, brand?: string | null, specs?: Record<string, unknown>) {
    try {
        revalidatePath('/');
        revalidatePath('/sitemap.xml');
        if (cleanCategory === 'aerators') {
            revalidatePath('/aerators');
            revalidatePath('/aerator-sets');
            revalidatePath('/compare');
            revalidatePath(`/aerator-sets/${slug}`);
            const brandSlug = normalizeBrandToSlug(brand);
            if (brandSlug) {
                revalidatePath(`/aerators/${brandSlug}`);
                const hpSlug = normalizeHpSlug(String(specs?.hp_category || specs?.['HP Category'] || ''));
                if (hpSlug) {
                    revalidatePath(`/aerators/${brandSlug}/${hpSlug}`);
                }
            }
        } else if (cleanCategory === 'motors' || cleanCategory === 'gearboxes') {
            revalidatePath('/products');
            revalidatePath(`/products/${slug}`);
        } else if (cleanCategory === 'spares') {
            revalidatePath('/spares');
            revalidatePath(`/spares/${slug}`);
        } else if (cleanCategory === 'long-arm') {
            revalidatePath('/long-arm');
            revalidatePath(`/long-arm/${slug}`);
        }
    } catch (revalErr) {
        console.warn('Targeted cache revalidation notice:', revalErr);
    }
}

export async function POST(request: Request) {
    try {
        const authResult = await getAuthenticatedUser(request);
        if (!authResult || !authResult.isAdmin) {
            return NextResponse.json({ success: false, error: 'Unauthorized: Admin privileges required.' }, { status: 403 });
        }

        const body = await request.json();
        const { mode, productId, productData } = body;

        const isActive = productData?.is_active ?? true;
        const parsedPrice = Number(productData?.price ?? 0);
        if (!productData || !productData.name || !productData.slug || (isActive && (Number.isNaN(parsedPrice) || parsedPrice <= 0))) {
            return NextResponse.json({ success: false, error: 'Missing required product fields (name, slug, and positive price when active).' }, { status: 400 });
        }

        const supabaseAdmin = getSupabaseAdmin();

        // Ensure category matches check constraint
        const cleanCategory = mapCategoryToDb(productData.category);

        const cleanData = {
            name: productData.name.trim(),
            slug: productData.slug.trim(),
            category: cleanCategory,
            price: Number.isNaN(parsedPrice) ? 0 : parsedPrice,
            mrp: productData.mrp ? parseFloat(productData.mrp) : null,
            stock: parseInt(productData.stock) || 0,
            description: productData.description ? productData.description.trim() : null,
            images: Array.isArray(productData.images) ? productData.images.filter(Boolean) : [],
            specifications: productData.specifications || {},
            is_active: isActive,
            is_best_selling: productData.is_best_selling ?? false,
            brand: productData.brand || null,
        };

        if (mode === 'create') {
            const { data, error } = await supabaseAdmin
                .from('products')
                .insert([cleanData])
                .select()
                .single();

            if (error) {
                console.error('Error inserting product via admin API:', error);
                return NextResponse.json({ success: false, error: error.message }, { status: 500 });
            }

            revalidateAffectedProductPaths(cleanCategory, cleanData.slug, cleanData.brand, cleanData.specifications);
            return NextResponse.json({ success: true, product: data });
        } else {
            if (!productId) {
                return NextResponse.json({ success: false, error: 'Missing productId for edit mode.' }, { status: 400 });
            }

            const { data, error } = await supabaseAdmin
                .from('products')
                .update(cleanData)
                .eq('id', productId)
                .select()
                .single();

            if (error) {
                console.error('Error updating product via admin API:', error);
                return NextResponse.json({ success: false, error: error.message }, { status: 500 });
            }

            revalidateAffectedProductPaths(cleanCategory, cleanData.slug, cleanData.brand, cleanData.specifications);
            return NextResponse.json({ success: true, product: data });
        }
    } catch (err: unknown) {
        console.error('API /admin/products/save error:', err);
        const msg = err instanceof Error ? err.message : 'Server error saving product.';
        return NextResponse.json({
            success: false,
            error: msg
        }, { status: 500 });
    }
}
