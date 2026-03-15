import FoodioTopbar from '@/components/FoodioTopbar';
import HeroBanner from './components/HeroBanner';
import PopularItems from './components/PopularItems';
import MenuGrid from './components/MenuGrid';

export default function HomepagePage() {
  return (
    <div className="min-h-screen bg-cream">
      <FoodioTopbar />
      <main>
        <HeroBanner />
        <PopularItems />
        <MenuGrid />
      </main>

      {/* Footer */}
      <footer className="border-t border-[#E8DDD0] bg-white mt-8">
        <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 py-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <span className="text-2xl">🍽️</span>
              <span className="font-700 text-[#2D5016] text-lg">Foodio</span>
              <span className="text-[#9B9B9B] text-sm ml-2">Fresh food, made with love</span>
            </div>
            <div className="flex items-center gap-6 text-sm text-[#9B9B9B]">
              <a href="#" className="hover:text-[#2D5016] transition-colors">Privacy</a>
              <a href="#" className="hover:text-[#2D5016] transition-colors">Terms</a>
              <a href="#" className="hover:text-[#2D5016] transition-colors">Contact</a>
              <span>© 2026 Foodio</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}