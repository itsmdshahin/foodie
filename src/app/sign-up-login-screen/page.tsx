import { Suspense } from 'react';
import AuthForm from './components/AuthForm';
import AuthBrandPanel from './components/AuthBrandPanel';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function SignUpLoginPage() {
  return (
    <div className="min-h-screen bg-cream flex">
      {/* Left brand panel — hidden on mobile */}
      <div className="hidden lg:flex lg:w-[480px] xl:w-[520px] 2xl:w-[560px] flex-shrink-0">
        <AuthBrandPanel />
      </div>

      {/* Right form panel */}
      <div className="flex-1 flex flex-col min-h-screen">
        {/* Mobile header */}
        <div className="lg:hidden flex items-center justify-between px-4 py-4 border-b border-[#E8DDD0]">
          <div className="flex items-center gap-2">
            <span className="text-xl">🍽️</span>
            <span className="font-700 text-[#2D5016] text-lg">Foodio</span>
          </div>
          <Link
            href="/homepage"
            className="flex items-center gap-1.5 text-sm text-[#6B6B6B] hover:text-[#2D5016] transition-colors"
          >
            <ArrowLeft size={14} />
            Back to menu
          </Link>
        </div>

        {/* Form area */}
        <div className="flex-1 flex items-start lg:items-center justify-center overflow-y-auto">
          <div className="w-full">
            {/* Desktop back link */}
            <div className="hidden lg:block max-w-[440px] mx-auto px-4 pt-8 pb-0">
              <Link
                href="/homepage"
                className="inline-flex items-center gap-1.5 text-sm text-[#9B9B9B] hover:text-[#2D5016] transition-colors group"
              >
                <ArrowLeft size={14} className="group-hover:-translate-x-0.5 transition-transform" />
                Back to menu
              </Link>
            </div>

            <Suspense fallback={
              <div className="max-w-[440px] mx-auto px-4 py-8 space-y-4 animate-pulse">
                <div className="h-8 bg-[#E8DDD0] rounded-xl w-48" />
                <div className="h-5 bg-[#E8DDD0] rounded-full w-64" />
                <div className="h-12 bg-[#E8DDD0] rounded-2xl w-full" />
                <div className="h-12 bg-[#E8DDD0] rounded-2xl w-full" />
                <div className="h-14 bg-[#E8DDD0] rounded-2xl w-full" />
              </div>
            }>
              <AuthForm />
            </Suspense>
          </div>
        </div>

        {/* Footer */}
        <div className="px-4 py-4 border-t border-[#E8DDD0] text-center">
          <p className="text-xs text-[#9B9B9B]">
            © 2026 Foodio · {' '}
            <a href="#" className="hover:text-[#2D5016] transition-colors">Privacy Policy</a>
            {' · '}
            <a href="#" className="hover:text-[#2D5016] transition-colors">Terms of Service</a>
          </p>
        </div>
      </div>
    </div>
  );
}