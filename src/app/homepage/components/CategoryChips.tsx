'use client';

import { CATEGORIES } from '@/lib/mockData';

type Props = {
  activeCategory: string;
  onCategoryChange: (slug: string) => void;
};

export default function CategoryChips({ activeCategory, onCategoryChange }: Props) {
  return (
    <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide pb-1">
      {CATEGORIES.map(cat => (
        <button
          key={cat.id}
          onClick={() => onCategoryChange(cat.slug)}
          className={`category-chip flex items-center gap-1.5 whitespace-nowrap flex-shrink-0 ${
            activeCategory === cat.slug ? 'category-chip-active' : 'category-chip-inactive'
          }`}
        >
          <span className="text-base leading-none">{cat.emoji}</span>
          <span>{cat.name}</span>
          <span className={`text-xs tabular-nums ${
            activeCategory === cat.slug ? 'text-white/70' : 'text-[#9B9B9B]'
          }`}>
            {cat.itemCount}
          </span>
        </button>
      ))}
    </div>
  );
}