import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { Product } from '@/data/products';
import {
    resolveCanonicalAeratorSlug,
    resolveHpCategory,
    resolveLegacyModel,
    resolveModelNumber,
    resolvePhase,
} from '@/lib/aerator-catalog';

function formatSupabaseError(error: any): string {
    if (!error) return 'Unknown error';
    if (typeof error === 'string') return error;
    if (error.message) return error.message;
    if (error.details) return error.details;
    if (error.hint) return error.hint;
    if (error.code) return `Postgrest code: ${error.code}`;
    try {
        const str = JSON.stringify(error);
        if (str && str !== '{}') return str;
    } catch {}
    return String(error);
}

export function useLiveProducts(initialProducts: Product[], options?: { skipLoading?: boolean }) {
    const [products, setProducts] = useState<Product[]>(initialProducts);
    const [loading, setLoading] = useState(!options?.skipLoading);

    useEffect(() => {
        let isMounted = true;

        const fetchLiveData = async () => {
            try {
                // Timeout after 8 seconds so UI never hangs if network is slow
                const fetchPromise = supabase.from('products').select('*');
                const timeoutPromise = new Promise<{ data: null; error: { message: string } }>((resolve) =>
                    setTimeout(() => resolve({ data: null, error: { message: 'Live data request timed out' } }), 8000)
                );

                const { data, error } = await Promise.race([fetchPromise, timeoutPromise]);

                if (error) {
                    if (process.env.NODE_ENV === 'development') {
                        console.warn('Live product sync unavailable, using cached catalog:', formatSupabaseError(error));
                    }
                    return;
                }

                if (data && Array.isArray(data) && data.length > 0 && isMounted) {
                    const staticSlugs = new Set(initialProducts.map(p => p.slug));
                    const staticIds = new Set(initialProducts.map(p => p.id));
                    const allowedCategories = new Set(initialProducts.map(p => p.category as string));

                    if (allowedCategories.has('motor') || allowedCategories.has('worm-gearbox') || allowedCategories.has('bevel-gearbox')) {
                        allowedCategories.add('motors');
                        allowedCategories.add('gearbox');
                        allowedCategories.add('gearboxes');
                    }
                    if (allowedCategories.has('aerator-set')) {
                        allowedCategories.add('aerators');
                    }
                    if (allowedCategories.has('long-arm-gearbox') || allowedCategories.has('long-arm-spare')) {
                        allowedCategories.add('long-arm');
                    }
                    if (allowedCategories.has('kit-box') || allowedCategories.has('float') || allowedCategories.has('fan') || allowedCategories.has('frame') || allowedCategories.has('rod') || allowedCategories.has('motor-cover')) {
                        allowedCategories.add('spares');
                        allowedCategories.add('spare');
                    }

                    // Database is the absolute source of truth
                    const combined = data.map(dbProduct => {
                        // Find matching static product for fallback badges, features, etc.
                        const staticMatch = initialProducts.find(p => 
                            p.id === dbProduct.id ||
                            p.slug === dbProduct.slug || 
                            p.legacySlug === dbProduct.slug ||
                            p.name === dbProduct.name || 
                            (p.model && (dbProduct.specifications?.['Model number'] === p.model || dbProduct.specifications?.model === p.model))
                        );

                        const dbSpecs = dbProduct.specifications || {};
                        const dbFeatures = Array.isArray(dbSpecs.features) && dbSpecs.features.length > 0
                            ? dbSpecs.features
                            : (Array.isArray(dbProduct.features) && dbProduct.features.length > 0 ? dbProduct.features : null);

                        const baseLike = {
                            name: dbProduct.name,
                            brand: dbProduct.brand || dbSpecs.brand || dbSpecs.Brand || staticMatch?.brand || 'generic',
                            category: dbSpecs.category || staticMatch?.category || dbProduct.category,
                            model: dbSpecs.model || dbSpecs['Model number'] || dbSpecs.Model || staticMatch?.model,
                            legacyModel: dbProduct.legacy_model || dbSpecs.legacy_model || staticMatch?.legacyModel,
                            hpCategory: dbProduct.hp_category || dbSpecs.hp_category || staticMatch?.hpCategory,
                            phase: dbProduct.phase || dbSpecs.phase || dbSpecs['Motor Phase'] || staticMatch?.phase,
                            specifications: dbSpecs,
                        };

                        return {
                            id: dbProduct.id,
                            slug: dbProduct.slug,
                            name: dbProduct.name,
                            model: resolveModelNumber(baseLike) || staticMatch?.model,
                            legacyModel: resolveLegacyModel(baseLike) || staticMatch?.legacyModel,
                            legacySlug: dbProduct.legacy_slug || dbSpecs.legacy_slug || staticMatch?.legacySlug,
                            hpCategory: resolveHpCategory(baseLike) || staticMatch?.hpCategory,
                            phase: resolvePhase(baseLike) || staticMatch?.phase,
                            brand: baseLike.brand,
                            category: baseLike.category,
                            mrp: dbProduct.mrp || dbProduct.price,
                            salePrice: dbProduct.price,
                            features: dbFeatures !== null ? dbFeatures : (staticMatch?.features || []),
                            components: Array.isArray(dbSpecs.components) ? dbSpecs.components : (staticMatch?.components || []),
                            specifications: dbSpecs,
                            description: dbProduct.description || staticMatch?.description,
                            warranty: dbSpecs.warranty || dbSpecs['Warranty'] || dbProduct.warranty || staticMatch?.warranty,
                            inStock: dbProduct.stock > 0,
                            stock: dbProduct.stock,
                            stockStatus: (dbProduct.stock > 0 ? 'in-stock' : 'out-of-stock') as any,
                            images: (dbProduct.images && dbProduct.images.length > 0) ? dbProduct.images : (staticMatch?.images || []),
                            isActive: dbProduct.is_active,
                            is_best_selling: dbProduct.is_best_selling ?? staticMatch?.is_best_selling ?? false
                        } as Product;
                    });

                    // Filter out inactive products and products not belonging to this section
                    const activeProducts = combined.filter(p => {
                        if (p.isActive === false) return false;
                        if (initialProducts.length === 0) return true;
                        const matchesSlugOrId = staticSlugs.has(p.slug) || staticIds.has(p.id);
                        const matchesCategory = allowedCategories.has(p.category as string);
                        return matchesSlugOrId || matchesCategory;
                    });
                    setProducts(activeProducts);
                }
            } catch (err: any) {
                if (process.env.NODE_ENV === 'development') {
                    console.warn('Failed to fetch live products:', err?.message || err);
                }
            } finally {
                if (isMounted) {
                    setLoading(false);
                }
            }
        };

        fetchLiveData();

        return () => {
            isMounted = false;
        };
    }, []);

    return { products, loading };
}

export function useLiveProduct(staticProduct: Product | null | undefined, slugFallback?: string) {
    const [product, setProduct] = useState<Product | null | undefined>(staticProduct);
    // If staticProduct is already available, do not block the UI with a full-screen loading spinner
    const [loading, setLoading] = useState(!staticProduct);

    useEffect(() => {
        let isMounted = true;
        let targetSlug = staticProduct?.slug || slugFallback;
        if (targetSlug) {
            targetSlug = resolveCanonicalAeratorSlug(targetSlug);
        }
        if (!targetSlug) {
            setLoading(false);
            return;
        }

        const fetchLiveData = async () => {
            try {
                const fetchPromise = supabase
                    .from('products')
                    .select('*')
                    .eq('slug', targetSlug)
                    .single();

                const timeoutPromise = new Promise<{ data: null; error: { message: string } }>((resolve) =>
                    setTimeout(() => resolve({ data: null, error: { message: 'Live data request timed out' } }), 8000)
                );

                const { data, error } = await Promise.race([fetchPromise, timeoutPromise]);

                if (error && (error as any).code !== 'PGRST116') { // Ignore not found error
                    if (process.env.NODE_ENV === 'development') {
                        console.warn(`Live product sync unavailable for "${targetSlug}":`, formatSupabaseError(error));
                    }
                }

                if (data && isMounted) {
                    const dbSpecs = data.specifications || {};
                    const dbFeatures = Array.isArray(dbSpecs.features) && dbSpecs.features.length > 0
                        ? dbSpecs.features
                        : (Array.isArray(data.features) && data.features.length > 0 ? data.features : null);

                    const baseLike = {
                        name: data.name || staticProduct?.name,
                        brand: data.brand || dbSpecs.brand || dbSpecs.Brand || staticProduct?.brand || 'generic',
                        category: dbSpecs.category || staticProduct?.category || data.category,
                        model: dbSpecs.model || dbSpecs['Model number'] || dbSpecs.Model || staticProduct?.model,
                        legacyModel: data.legacy_model || dbSpecs.legacy_model || staticProduct?.legacyModel,
                        hpCategory: data.hp_category || dbSpecs.hp_category || staticProduct?.hpCategory,
                        phase: data.phase || dbSpecs.phase || dbSpecs['Motor Phase'] || staticProduct?.phase,
                        specifications: dbSpecs,
                    };

                    setProduct({
                        id: data.id,
                        slug: data.slug,
                        name: data.name || staticProduct?.name,
                        model: resolveModelNumber(baseLike) || staticProduct?.model,
                        legacyModel: resolveLegacyModel(baseLike) || staticProduct?.legacyModel,
                        legacySlug: data.legacy_slug || dbSpecs.legacy_slug || staticProduct?.legacySlug,
                        hpCategory: resolveHpCategory(baseLike) || staticProduct?.hpCategory,
                        phase: resolvePhase(baseLike) || staticProduct?.phase,
                        brand: baseLike.brand,
                        category: baseLike.category,
                        mrp: data.mrp || staticProduct?.mrp || data.price,
                        salePrice: data.price || staticProduct?.salePrice,
                        features: dbFeatures !== null ? dbFeatures : (staticProduct?.features || []),
                        components: Array.isArray(dbSpecs.components) ? dbSpecs.components : (staticProduct?.components || []),
                        specifications: dbSpecs,
                        description: data.description || staticProduct?.description,
                        warranty: dbSpecs.warranty || dbSpecs['Warranty'] || data.warranty || staticProduct?.warranty,
                        stock: data.stock,
                        inStock: data.stock > 0,
                        stockStatus: (data.stock > 0 ? 'in-stock' : 'out-of-stock') as any,
                        images: (data.images && data.images.length > 0) ? data.images : (staticProduct?.images || []),
                        isActive: data.is_active,
                        is_best_selling: data.is_best_selling ?? staticProduct?.is_best_selling ?? false
                    } as Product);
                } else if (!data && !staticProduct && isMounted) {
                    // Not in DB and not in static
                    setProduct(null);
                } else if (isMounted && staticProduct) {
                    setProduct(staticProduct);
                }
            } catch (err: any) {
                if (process.env.NODE_ENV === 'development') {
                    console.warn(`Error during live product sync for "${targetSlug}":`, err?.message || err);
                }
                if (isMounted) {
                    setProduct(staticProduct);
                }
            } finally {
                if (isMounted) {
                    setLoading(false);
                }
            }
        };

        fetchLiveData();

        return () => {
            isMounted = false;
        };
    }, [staticProduct, slugFallback]);

    return { product, loading };
}
