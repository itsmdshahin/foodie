'use client';

import { ArrowRight, Star, Clock, Truck } from 'lucide-react';
import Link from 'next/link';
import AppImage from '@/components/ui/AppImage';

export default function HeroBanner() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#EBF2E3] via-cream to-[#FEF3DC] rounded-3xl mx-4 sm:mx-6 lg:mx-8 xl:mx-10 mt-6 mb-8">
      <div className="max-w-screen-2xl mx-auto">
        <div className="flex flex-col lg:flex-row items-center justify-between px-8 sm:px-12 lg:px-16 py-10 lg:py-14 gap-8">
          {/* Left content */}
          <div className="flex-1 max-w-xl">
            <div className="inline-flex items-center gap-2 bg-[#2D5016]/10 text-[#2D5016] text-sm font-600 px-3 py-1.5 rounded-full mb-5">
              <span className="w-2 h-2 rounded-full bg-[#2D5016] animate-pulse" />
              Now taking orders · Open until 10 PM
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-[52px] font-800 text-[#1C1C1C] leading-[1.1] tracking-tight mb-4">
              Fresh food,<br />
              <span className="text-[#2D5016]">made with love</span>
            </h1>
            <p className="text-[#6B6B6B] text-base sm:text-lg leading-relaxed mb-8 max-w-md">
              Hand-crafted meals using locally sourced ingredients. Order in minutes, enjoy in under 30.
            </p>

            {/* Stats row */}
            <div className="flex items-center gap-6 mb-8">
              <div className="flex items-center gap-1.5">
                <Star size={16} className="text-[#F4A623] fill-[#F4A623]" />
                <span className="text-sm font-700 text-[#1C1C1C]">4.8</span>
                <span className="text-sm text-[#9B9B9B]">(2.4k reviews)</span>
              </div>
              <div className="w-px h-4 bg-[#E8DDD0]" />
              <div className="flex items-center gap-1.5">
                <Clock size={15} className="text-[#2D5016]" />
                <span className="text-sm text-[#6B6B6B]">20–30 min</span>
              </div>
              <div className="w-px h-4 bg-[#E8DDD0]" />
              <div className="flex items-center gap-1.5">
                <Truck size={15} className="text-[#2D5016]" />
                <span className="text-sm text-[#6B6B6B]">$2.99 delivery</span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <a href="#menu-grid" className="btn-primary flex items-center gap-2">
                Order Now
                <ArrowRight size={16} />
              </a>
              <Link href="/homepage#popular" className="btn-outline flex items-center gap-2">
                See Popular
              </Link>
            </div>
          </div>

          {/* Right: food image collage */}
          <div className="flex-shrink-0 relative">
            <div className="relative w-[280px] h-[280px] sm:w-[340px] sm:h-[340px]">
              {/* Main large circle */}
              <div className="absolute inset-0 rounded-full overflow-hidden border-4 border-white shadow-card-hover">
                <AppImage
                  src="https://img.rocket.new/generatedImages/rocket_gen_img_14694d16a-1772270583558.png"
                  alt="Classic Smash Burger — our bestselling menu item"
                  fill
                  className="object-cover"
                  priority />
                
              </div>

              {/* Small circle top-right */}
              <div className="absolute -top-3 -right-3 w-20 h-20 rounded-full overflow-hidden border-3 border-white shadow-card">
                <AppImage
                  src="https://images.unsplash.com/photo-1536336683288-b57873dca539"
                  alt="Margherita pizza"
                  fill
                  className="object-cover" />
                
              </div>

              {/* Small circle bottom-left */}
              <div className="absolute -bottom-3 -left-3 w-20 h-20 rounded-full overflow-hidden border-3 border-white shadow-card">
                <AppImage
                  src="https://img.rocket.new/generatedImages/rocket_gen_img_1af4df8f6-1772207433785.png"
                  alt="Chocolate fondant dessert"
                  fill
                  className="object-cover" />
                
              </div>

              {/* Floating badge */}
              <div className="absolute bottom-6 -right-8 bg-white rounded-2xl px-3 py-2 shadow-card-hover border border-[#E8DDD0]">
                <p className="text-xs text-[#9B9B9B]">Today's special</p>
                <p className="text-sm font-700 text-[#2D5016]">15% off Burgers</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative circles */}
      <div className="absolute top-0 right-0 w-72 h-72 rounded-full bg-[#2D5016]/5 -translate-y-1/2 translate-x-1/3 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-48 h-48 rounded-full bg-[#F4A623]/10 translate-y-1/2 -translate-x-1/3 pointer-events-none" />
    </section>);

}