import { Suspense } from 'react';
import FoodioTopbar from '@/components/FoodioTopbar';
import ItemDetailClient from './components/ItemDetailClient';

function LoadingSkeleton() {
  return (
    <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 py-8">
      <div className="flex flex-col lg:flex-row gap-10 lg:gap-16 items-start animate-pulse">
        <div className="flex-shrink-0 flex justify-center w-full lg:w-auto">
          <div className="w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96 rounded-full bg-[#E8DDD0]" />
        </div>
        <div className="flex-1 space-y-4 pt-4">
          <div className="h-5 bg-[#E8DDD0] rounded-full w-24" />
          <div className="h-10 bg-[#E8DDD0] rounded-xl w-3/4" />
          <div className="h-5 bg-[#E8DDD0] rounded-full w-48" />
          <div className="space-y-2">
            <div className="h-4 bg-[#E8DDD0] rounded-full w-full" />
            <div className="h-4 bg-[#E8DDD0] rounded-full w-5/6" />
            <div className="h-4 bg-[#E8DDD0] rounded-full w-4/6" />
          </div>
          <div className="flex gap-2">
            <div className="h-7 w-20 bg-[#E8DDD0] rounded-full" />
            <div className="h-7 w-24 bg-[#E8DDD0] rounded-full" />
            <div className="h-7 w-16 bg-[#E8DDD0] rounded-full" />
          </div>
          <div className="h-12 bg-[#E8DDD0] rounded-2xl w-48" />
        </div>
      </div>
    </div>
  );
}

export default function MenuDetailPage() {
  return (
    <div className="min-h-screen bg-cream">
      <FoodioTopbar />
      <main>
        <Suspense fallback={<LoadingSkeleton />}>
          <ItemDetailClient />
        </Suspense>
      </main>

      <footer className="border-t border-[#E8DDD0] bg-white mt-4">
        <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="text-xl">🍽️</span>
              <span className="font-700 text-[#2D5016]">Foodio</span>
              <span className="text-[#9B9B9B] text-sm ml-1">Fresh food, made with love</span>
            </div>
            <div className="flex items-center gap-4 text-xs text-[#9B9B9B]">
              <a href="#" className="hover:text-[#2D5016] transition-colors">Privacy</a>
              <a href="#" className="hover:text-[#2D5016] transition-colors">Terms</a>
              <span>© 2026 Foodio</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}