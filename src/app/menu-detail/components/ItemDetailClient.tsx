'use client';

import { useSearchParams } from 'next/navigation';
import { useMemo } from 'react';
import { MENU_ITEMS, getRelatedItems } from '@/lib/mockData';
import ItemHero from './ItemHero';
import AddToCartSection from './AddToCartSection';
import RelatedItems from './RelatedItems';
import Link from 'next/link';
import { ChevronLeft } from 'lucide-react';

export default function ItemDetailClient() {
  const searchParams = useSearchParams();
  const id = searchParams?.get('id');

  const item = useMemo(() => MENU_ITEMS?.find(m => m?.id === id), [id]);
  const related = useMemo(() => item ? getRelatedItems(item) : [], [item]);

  if (!item) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] px-4 text-center">
        <div className="text-5xl mb-4">🍽️</div>
        <h2 className="text-xl font-700 text-[#1C1C1C] mb-2">Menu item not found</h2>
        <p className="text-sm text-[#9B9B9B] mb-6">
          This item may have been removed or the link is incorrect.
        </p>
        <Link href="/homepage" className="btn-primary flex items-center gap-2">
          <ChevronLeft size={16} />
          Back to menu
        </Link>
      </div>
    );
  }

  return (
    <div>
      <ItemHero item={item} />
      <AddToCartSection item={item} />
      <RelatedItems items={related} />
    </div>
  );
}