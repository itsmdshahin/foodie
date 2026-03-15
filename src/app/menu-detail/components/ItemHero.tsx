'use client';

import { Star, Clock, Flame, ChevronLeft, Heart } from 'lucide-react';
import Link from 'next/link';
import { MenuItem } from '@/lib/mockData';
import AppImage from '@/components/ui/AppImage';

type Props = {
  item: MenuItem;
};

export default function ItemHero({ item }: Props) {
  return (
    <div className="relative">
      {/* Back button */}
      <div className="px-4 sm:px-6 lg:px-8 xl:px-10 pt-6 pb-0">
        <div className="max-w-screen-2xl mx-auto">
          <Link
            href="/homepage"
            className="inline-flex items-center gap-2 text-sm font-500 text-[#6B6B6B] hover:text-[#2D5016] transition-colors group"
          >
            <ChevronLeft size={16} className="group-hover:-translate-x-0.5 transition-transform" />
            Back to menu
          </Link>
        </div>
      </div>

      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 py-8">
        <div className="flex flex-col lg:flex-row gap-10 lg:gap-16 items-start">
          {/* Image */}
          <div className="flex-shrink-0 flex justify-center w-full lg:w-auto">
            <div className="relative">
              <div className="w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden border-8 border-white shadow-modal">
                <AppImage
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 640px) 256px, (max-width: 1024px) 320px, 384px"
                />
                {!item.available && (
                  <div className="absolute inset-0 bg-white/60 flex items-center justify-center">
                    <span className="bg-white/90 text-[#6B6B6B] font-600 px-4 py-2 rounded-full text-sm">
                      Currently Unavailable
                    </span>
                  </div>
                )}
              </div>

              {/* Popular badge */}
              {item.popular && item.available && (
                <div className="absolute top-4 right-4 bg-[#F4A623] text-[#1C1C1C] text-xs font-700 px-3 py-1 rounded-full shadow-sm">
                  🔥 Popular
                </div>
              )}

              {/* Discount badge */}
              {item.originalPrice && (
                <div className="absolute top-4 left-4 bg-[#2D5016] text-white text-xs font-700 px-3 py-1 rounded-full shadow-sm">
                  -{Math.round((1 - item.price / item.originalPrice) * 100)}% OFF
                </div>
              )}

              {/* Wishlist */}
              <button className="absolute bottom-4 right-4 w-10 h-10 rounded-full bg-white shadow-card flex items-center justify-center hover:bg-red-50 hover:text-red-500 text-[#9B9B9B] transition-all duration-150 active:scale-90">
                <Heart size={18} />
              </button>
            </div>
          </div>

          {/* Details */}
          <div className="flex-1 min-w-0">
            {/* Category chip */}
            <div className="flex items-center gap-2 mb-3">
              <span className="inline-flex items-center gap-1 bg-[#EBF2E3] text-[#2D5016] text-xs font-600 px-2.5 py-1 rounded-full">
                {item.category}
              </span>
              {item.available ? (
                <span className="status-badge-available">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
                  Available now
                </span>
              ) : (
                <span className="status-badge-unavailable">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-400" />
                  Unavailable
                </span>
              )}
            </div>

            {/* Name */}
            <h1 className="text-3xl sm:text-4xl font-800 text-[#1C1C1C] leading-tight mb-3">
              {item.name}
            </h1>

            {/* Stats row */}
            <div className="flex flex-wrap items-center gap-4 mb-5">
              <div className="flex items-center gap-1.5">
                <Star size={16} className="text-[#F4A623] fill-[#F4A623]" />
                <span className="text-sm font-700 text-[#1C1C1C]">{item.rating}</span>
                <span className="text-sm text-[#9B9B9B]">({item.reviewCount} reviews)</span>
              </div>
              <div className="w-px h-4 bg-[#E8DDD0]" />
              <div className="flex items-center gap-1.5">
                <Clock size={15} className="text-[#2D5016]" />
                <span className="text-sm text-[#6B6B6B]">{item.prepTime}</span>
              </div>
              <div className="w-px h-4 bg-[#E8DDD0]" />
              <div className="flex items-center gap-1.5">
                <Flame size={15} className="text-[#F4A623]" />
                <span className="text-sm text-[#6B6B6B]">{item.calories} kcal</span>
              </div>
            </div>

            {/* Description */}
            <p className="text-[#6B6B6B] text-base leading-relaxed mb-6 max-w-lg">
              {item.description}
            </p>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mb-6">
              {item.tags.map(tag => (
                <span
                  key={tag}
                  className={`text-xs font-500 px-2.5 py-1 rounded-full border ${
                    tag === 'Vegan' ?'bg-green-50 text-green-700 border-green-200'
                      : tag === 'Vegetarian' ?'bg-lime-50 text-lime-700 border-lime-200' : tag.includes('Spicy')
                      ? 'bg-red-50 text-red-600 border-red-200'
                      : tag === 'Bestseller' ?'bg-amber-50 text-amber-700 border-amber-200'
                      : tag === 'Gluten-Free' ?'bg-blue-50 text-blue-600 border-blue-200' :'bg-[#F5F0E8] text-[#6B6B6B] border-[#E8DDD0]'
                  }`}
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-3 mb-2">
              <span className="text-3xl font-800 text-[#2D5016] tabular-nums">${item.price.toFixed(2)}</span>
              {item.originalPrice && (
                <span className="text-lg text-[#9B9B9B] line-through tabular-nums">${item.originalPrice.toFixed(2)}</span>
              )}
              {item.originalPrice && (
                <span className="text-sm font-600 text-green-600 bg-green-50 px-2 py-0.5 rounded-full">
                  Save ${(item.originalPrice - item.price).toFixed(2)}
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}