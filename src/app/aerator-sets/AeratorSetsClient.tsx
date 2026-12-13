'use client';

import { Product } from '@/data/products';
import AeratorCatalogView from '@/components/products/AeratorCatalogView';

interface AeratorSetsClientProps {
  initialProducts: Product[];
}

export default function AeratorSetsClient({ initialProducts }: AeratorSetsClientProps) {
  return (
    <AeratorCatalogView
      initialProducts={initialProducts}
      syncQueryParams={true}
      backContext="/aerator-sets"
    />
  );
}
