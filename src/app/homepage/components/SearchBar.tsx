'use client';

import { Search, X } from 'lucide-react';

type Props = {
  value: string;
  onChange: (val: string) => void;
  resultCount: number;
  totalCount: number;
};

export default function SearchBar({ value, onChange, resultCount, totalCount }: Props) {
  return (
    <div className="relative flex-1 min-w-[200px] max-w-md">
      <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9B9B9B]" />
      <input
        type="search"
        placeholder="Search burgers, pizza, salads…"
        value={value}
        onChange={e => onChange(e.target.value)}
        className="input-field pl-10 pr-10 py-2.5 text-sm"
      />
      {value && (
        <button
          onClick={() => onChange('')}
          className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-[#E8DDD0] flex items-center justify-center hover:bg-[#D4C9BB] transition-colors"
        >
          <X size={10} className="text-[#6B6B6B]" />
        </button>
      )}
      {value && (
        <div className="absolute top-full left-0 mt-1.5 bg-white rounded-xl border border-[#E8DDD0] shadow-card px-3 py-1.5 text-xs text-[#6B6B6B] whitespace-nowrap z-10">
          {resultCount === 0
            ? 'No items found'
            : `${resultCount} of ${totalCount} items`}
        </div>
      )}
    </div>
  );
}