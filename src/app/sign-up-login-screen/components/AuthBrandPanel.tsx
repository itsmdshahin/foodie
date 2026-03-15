'use client';

import { Star, Clock, ShieldCheck } from 'lucide-react';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';


const TESTIMONIALS = [
{
  name: 'Priya Nair',
  handle: '@priyanair',
  text: 'Best food ordering experience I\'ve had. The smash burger is absolutely incredible.',
  avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1950d7a04-1772256932396.png",
  rating: 5
},
{
  name: 'Marcus Webb',
  handle: '@marcuswebb',
  text: 'Order arrives exactly on time, every single time. And the Cacio e Pepe? 10/10.',
  avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_180b40705-1772249625017.png",
  rating: 5
}];


const FOOD_HIGHLIGHTS = [
{
  image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=200&h=200&fit=crop',
  name: 'Classic Smash Burger',
  price: '$14.90'
},
{
  image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=200&h=200&fit=crop',
  name: 'Margherita Classica',
  price: '$13.50'
},
{
  image: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=200&h=200&fit=crop',
  name: 'Cacio e Pepe',
  price: '$14.50'
}];


export default function AuthBrandPanel() {
  return (
    <div className="relative flex flex-col justify-between h-full px-10 py-12 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#2D5016] via-[#3D6B1F] to-[#1A3009]" />
      <div className="absolute inset-0 bg-hero-pattern opacity-30" />
      {/* Decorative circles */}
      <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-white/5 -translate-y-1/3 translate-x-1/3" />
      <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full bg-white/5 translate-y-1/3 -translate-x-1/3" />
      <div className="relative z-10 flex flex-col h-full">
        {/* Logo + tagline */}
        <div className="mb-10">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center text-2xl">
              🍽️
            </div>
            <span className="text-2xl font-800 text-white tracking-tight">Foodio</span>
          </div>
          <h2 className="text-3xl font-800 text-white leading-tight mb-3">
            Great food,<br />
            <span className="text-[#F4A623]">delivered with care</span>
          </h2>
          <p className="text-white/70 text-sm leading-relaxed max-w-xs">
            Hand-crafted meals, locally sourced ingredients, and a team that genuinely cares about every plate.
          </p>
        </div>

        {/* Food highlights */}
        <div className="mb-8">
          <p className="text-white/50 text-xs font-600 uppercase tracking-wider mb-3">Customer favourites</p>
          <div className="flex gap-3">
            {FOOD_HIGHLIGHTS?.map((food, i) =>
            <div key={i} className="flex flex-col items-center gap-2">
                <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-white/20">
                  <AppImage
                  src={food?.image}
                  alt={food?.name}
                  width={64}
                  height={64}
                  className="object-cover w-full h-full" />
                
                </div>
                <div className="text-center">
                  <p className="text-white text-[10px] font-600 leading-tight max-w-[64px] line-clamp-2">{food?.name}</p>
                  <p className="text-[#F4A623] text-[10px] font-700 tabular-nums">{food?.price}</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3 mb-8">
          {[
          { value: '4.8★', label: 'Avg rating', icon: Star },
          { value: '20 min', label: 'Avg delivery', icon: Clock },
          { value: '100%', label: 'Fresh daily', icon: ShieldCheck }]?.
          map(({ value, label, icon: Icon }) =>
          <div key={label} className="bg-white/10 rounded-2xl px-3 py-3 text-center">
              <Icon size={14} className="text-[#F4A623] mx-auto mb-1" />
              <p className="text-white font-700 text-sm tabular-nums">{value}</p>
              <p className="text-white/50 text-[10px]">{label}</p>
            </div>
          )}
        </div>

        {/* Testimonials */}
        <div className="space-y-3 mt-auto">
          {TESTIMONIALS?.map((t, i) =>
          <div key={i} className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/10">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-8 h-8 rounded-full overflow-hidden border border-white/20 flex-shrink-0">
                  <AppImage
                  src={t?.avatar}
                  alt={t?.name}
                  width={32}
                  height={32}
                  className="object-cover w-full h-full" />
                
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-white text-xs font-600 truncate">{t?.name}</p>
                  <p className="text-white/40 text-[10px] truncate">{t?.handle}</p>
                </div>
                <div className="flex gap-0.5">
                  {Array.from({ length: t?.rating })?.map((_, si) =>
                <Star key={si} size={9} className="text-[#F4A623] fill-[#F4A623]" />
                )}
                </div>
              </div>
              <p className="text-white/70 text-xs leading-relaxed">&ldquo;{t?.text}&rdquo;</p>
            </div>
          )}
        </div>
      </div>
    </div>);

}