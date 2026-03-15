'use client';

import { useState, useMemo } from 'react';
import { SlidersHorizontal, ChevronDown } from 'lucide-react';
import { MENU_ITEMS } from '@/lib/mockData';
import MenuItemCard from './MenuItemCard';
import CategoryChips from './CategoryChips';
import SearchBar from './SearchBar';
import LoginPromptModal from './LoginPromptModal';

type SortOption = 'popular' | 'price-asc' | 'price-desc' | 'rating' | 'name';

export default function MenuGrid() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [search, setSearch] = useState('');
  const [showAvailableOnly, setShowAvailableOnly] = useState(false);
  const [sort, setSort] = useState<SortOption>('popular');
  const [sortOpen, setSortOpen] = useState(false);
  const [loginModalOpen, setLoginModalOpen] = useState(false);

  const filteredItems = useMemo(() => {
    let items = [...MENU_ITEMS];

    // Category filter
    if (activeCategory !== 'all') {
      items = items.filter(i => i.categorySlug === activeCategory);
    }

    // Search filter
    if (search.trim()) {
      const q = search.toLowerCase();
      items = items.filter(
        i =>
          i.name.toLowerCase().includes(q) ||
          i.description.toLowerCase().includes(q) ||
          i.category.toLowerCase().includes(q) ||
          i.tags.some(t => t.toLowerCase().includes(q))
      );
    }

    // Availability filter
    if (showAvailableOnly) {
      items = items.filter(i => i.available);
    }

    // Sort
    switch (sort) {
      case 'popular':
        items.sort((a, b) => (b.popular ? 1 : 0) - (a.popular ? 1 : 0) || b.rating - a.rating);
        break;
      case 'price-asc':
        items.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        items.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        items.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
        break;
      case 'name':
        items.sort((a, b) => a.name.localeCompare(b.name));
        break;
    }

    return items;
  }, [activeCategory, search, showAvailableOnly, sort]);

  const sortLabels: Record<SortOption, string> = {
    popular: 'Most Popular',
    'price-asc': 'Price: Low to High',
    'price-desc': 'Price: High to Low',
    rating: 'Highest Rated',
    name: 'Name A–Z',
  };

  return (
    <section id="menu-grid" className="px-4 sm:px-6 lg:px-8 xl:px-10 pb-16">
      <div className="max-w-screen-2xl mx-auto">
        {/* Section header */}
        <div className="mb-6">
          <h2 className="text-2xl font-700 text-[#1C1C1C] mb-1">Our Menu</h2>
          <p className="text-sm text-[#9B9B9B]">
            {MENU_ITEMS.filter(i => i.available).length} items available today
          </p>
        </div>

        {/* Filters bar */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-6">
          <CategoryChips
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
          />

          <div className="flex items-center gap-2 flex-shrink-0 w-full sm:w-auto">
            <SearchBar
              value={search}
              onChange={setSearch}
              resultCount={filteredItems.length}
              totalCount={MENU_ITEMS.length}
            />

            {/* Available only toggle */}
            <button
              onClick={() => setShowAvailableOnly(!showAvailableOnly)}
              className={`flex items-center gap-1.5 px-3 py-2.5 rounded-xl border text-sm font-500 transition-all duration-150 whitespace-nowrap ${
                showAvailableOnly
                  ? 'bg-[#EBF2E3] border-[#2D5016] text-[#2D5016]'
                  : 'bg-white border-[#E8DDD0] text-[#6B6B6B] hover:border-[#2D5016] hover:text-[#2D5016]'
              }`}
            >
              <SlidersHorizontal size={14} />
              <span className="hidden sm:block">Available</span>
            </button>

            {/* Sort dropdown */}
            <div className="relative">
              <button
                onClick={() => setSortOpen(!sortOpen)}
                className="flex items-center gap-1.5 px-3 py-2.5 rounded-xl border border-[#E8DDD0] bg-white text-sm font-500 text-[#6B6B6B] hover:border-[#2D5016] hover:text-[#2D5016] transition-all duration-150 whitespace-nowrap"
              >
                <span className="hidden sm:block">{sortLabels[sort]}</span>
                <span className="sm:hidden">Sort</span>
                <ChevronDown size={14} className={`transition-transform duration-150 ${sortOpen ? 'rotate-180' : ''}`} />
              </button>

              {sortOpen && (
                <>
                  <div className="fixed inset-0 z-10" onClick={() => setSortOpen(false)} />
                  <div className="absolute right-0 top-full mt-2 w-52 bg-white rounded-2xl border border-[#E8DDD0] shadow-modal z-20 animate-fade-in p-1.5">
                    {(Object.entries(sortLabels) as [SortOption, string][]).map(([key, label]) => (
                      <button
                        key={key}
                        onClick={() => { setSort(key); setSortOpen(false); }}
                        className={`w-full text-left px-3 py-2.5 rounded-xl text-sm transition-colors ${
                          sort === key
                            ? 'bg-[#EBF2E3] text-[#2D5016] font-600'
                            : 'text-[#1C1C1C] hover:bg-[#F5F0E8]'
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Results count when searching */}
        {(search || showAvailableOnly || activeCategory !== 'all') && (
          <div className="mb-4 flex items-center gap-2">
            <p className="text-sm text-[#6B6B6B]">
              Showing <span className="font-600 text-[#1C1C1C]">{filteredItems.length}</span> item{filteredItems.length !== 1 ? 's' : ''}
              {activeCategory !== 'all' && (
                <> in <span className="font-600 text-[#2D5016]">{activeCategory.charAt(0).toUpperCase() + activeCategory.slice(1)}</span></>
              )}
              {search && (
                <> for &ldquo;<span className="font-600 text-[#2D5016]">{search}</span>&rdquo;</>
              )}
            </p>
            <button
              onClick={() => { setActiveCategory('all'); setSearch(''); setShowAvailableOnly(false); }}
              className="text-xs text-[#9B9B9B] hover:text-[#2D5016] underline transition-colors"
            >
              Clear filters
            </button>
          </div>
        )}

        {/* Grid */}
        {filteredItems.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="w-16 h-16 rounded-full bg-[#EBF2E3] flex items-center justify-center mb-4 text-3xl">
              🍽️
            </div>
            <h3 className="text-base font-600 text-[#1C1C1C] mb-1">No menu items found</h3>
            <p className="text-sm text-[#9B9B9B] mb-4 max-w-xs">
              {search
                ? `We couldn't find any items matching "${search}". Try a different keyword.`
                : 'No items match your current filters. Try clearing them to see the full menu.'}
            </p>
            <button
              onClick={() => { setActiveCategory('all'); setSearch(''); setShowAvailableOnly(false); }}
              className="btn-primary text-sm"
            >
              View All Items
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-4">
            {filteredItems.map(item => (
              <MenuItemCard
                key={item.id}
                item={item}
              />
            ))}
          </div>
        )}

        {/* Login modal */}
        <LoginPromptModal
          open={loginModalOpen}
          onClose={() => setLoginModalOpen(false)}
        />
      </div>
    </section>
  );
}