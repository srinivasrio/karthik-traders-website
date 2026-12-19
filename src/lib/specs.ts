// Reusable aerator specification template and sorting utilities

export const AERATOR_SPEC_ORDER = [
    'Brand',
    'Product Name',
    'Model number',
    'Paddle Category',
    'HP Category',
    'Motor Phase',
    'Motor Type',
    'Motor Power (HP)',
    'Motor Power',
    'Power Rate',
    'Voltage',
    'Frequency',
    'Power Source',
    'Power Consumption',
    'Gear Box Type',
    'Gear Box RPM',
    'Gear Box & Motor material',
    'No. of Paddle',
    'No of Paddle',
    'Fan Weight',
    'Float Weight',
    'Frame Weight',
    'Frame Thickness',
    'Total Set Weight',
    'Dome Type',
    'Dom Type',
    'Float & Dome Color',
    'Float and Dom Color',
    'Fan & Float Material',
    'Fan and Float Material',
    'Frame & Rod Material',
    'Frame and Rod Material',
    'Type of Aerator',
    'Treatment Technique',
    'Automation Grade',
    'Usage / Application',
    'Usage Application',
    'Water Depth Suitable',
    'Pond Coverage',
    'Visible Flow',
    'Effective Flow / Circulation Range',
    'Circulation Range',
    'Effective Flow Circulation Range',
    'Oxygen Generation (Real)',
    'Oxygen Generation',
    'Oxygen Generation Real',
    'Maintenance',
    'Installation Services Available',
    'Country of Origin',
    'Warranty',
];

const specIndexMap = new Map<string, number>();
AERATOR_SPEC_ORDER.forEach((spec, index) => {
    specIndexMap.set(spec.toLowerCase().trim(), index);
});

/**
 * Checks if a product belongs to the aerator category
 */
export function isAeratorCategory(product: { category?: string }): boolean {
    if (!product || !product.category) return false;
    const cat = product.category.toLowerCase().trim();
    return cat === 'aerator-set' || cat === 'aerators';
}

/**
 * Checks if a product is the specific Aqualion PR20CMB model which should bypass customization/standardization
 */
export function isPR20CMB(product: { id?: string; slug?: string; model?: string }): boolean {
    if (!product) return false;
    
    const id = (product.id || '').toLowerCase().trim();
    const slug = (product.slug || '').toLowerCase().trim();
    const model = (product.model || '').toLowerCase().trim();
    
    return (
        id === 'aqualion-pr20cmb' || 
        slug === 'aqualion-2hp-4-paddle-pr20cmb' || 
        model === 'pr 20 cmb'
    );
}

/**
 * Returns sorted entries of specifications according to the standardized template if the product is an aerator
 */
export function getSortedSpecifications(product: {
    category?: string;
    id?: string;
    slug?: string;
    model?: string;
    specifications?: Record<string, any>;
}): [string, any][] {
    if (!product || !product.specifications) return [];

    const specs = product.specifications;
    const entries = Object.entries(specs);

    if (!isAeratorCategory(product) || isPR20CMB(product)) {
        return entries;
    }

    return [...entries].sort(([keyA], [keyB]) => {
        const cleanA = keyA.toLowerCase().trim();
        const cleanB = keyB.toLowerCase().trim();
        
        const idxA = specIndexMap.has(cleanA) ? specIndexMap.get(cleanA)! : 1000;
        const idxB = specIndexMap.has(cleanB) ? specIndexMap.get(cleanB)! : 1000;
        
        if (idxA !== idxB) {
            return idxA - idxB;
        }
        return keyA.localeCompare(keyB);
    });
}

/**
 * Sorts an array of specification keys (useful for comparison view)
 */
export function sortSpecificationKeys(
    keys: string[],
    product?: { category?: string; id?: string; slug?: string; model?: string }
): string[] {
    const isAerator = product ? isAeratorCategory(product) : true;
    const isSpecial = product ? isPR20CMB(product) : false;

    if (!isAerator || isSpecial) {
        return keys;
    }

    return [...keys].sort((keyA, keyB) => {
        const cleanA = keyA.toLowerCase().trim();
        const cleanB = keyB.toLowerCase().trim();
        
        const idxA = specIndexMap.has(cleanA) ? specIndexMap.get(cleanA)! : 1000;
        const idxB = specIndexMap.has(cleanB) ? specIndexMap.get(cleanB)! : 1000;
        
        if (idxA !== idxB) {
            return idxA - idxB;
        }
        return keyA.localeCompare(keyB);
    });
}
