'use client';

import { useRouter } from 'next/navigation';
import { X, User, Lock, Sparkles } from 'lucide-react';

type Props = {
  open: boolean;
  onClose: () => void;
};

export default function LoginPromptModal({ open, onClose }: Props) {
  const router = useRouter();

  if (!open) return null;

  const handleSignIn = () => {
    onClose();
    router.push('/sign-up-login-screen');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fade-in">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />

      {/* Modal */}
      <div className="relative bg-white rounded-3xl shadow-modal max-w-sm w-full p-8 animate-slide-up">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 rounded-full flex items-center justify-center hover:bg-[#F5F0E8] transition-colors"
        >
          <X size={16} className="text-[#6B6B6B]" />
        </button>

        <div className="flex flex-col items-center text-center">
          <div className="w-16 h-16 rounded-full bg-[#EBF2E3] flex items-center justify-center mb-5">
            <Sparkles size={28} className="text-[#2D5016]" />
          </div>

          <h2 className="text-xl font-700 text-[#1C1C1C] mb-2">Sign in to order</h2>
          <p className="text-sm text-[#6B6B6B] leading-relaxed mb-6">
            Create a free account or sign in to add items to your cart and place orders.
          </p>

          <div className="w-full space-y-3">
            <button
              onClick={handleSignIn}
              className="btn-primary w-full flex items-center justify-center gap-2"
            >
              <User size={16} />
              Sign in to continue
            </button>
            <button
              onClick={handleSignIn}
              className="btn-outline w-full flex items-center justify-center gap-2"
            >
              Create free account
            </button>
          </div>

          <div className="mt-5 flex items-start gap-2 bg-[#EBF2E3] rounded-xl px-3 py-2.5 text-left w-full">
            <Lock size={13} className="text-[#2D5016] mt-0.5 flex-shrink-0" />
            <p className="text-xs text-[#6B6B6B]">
              Your cart is saved after sign-in. No items will be lost.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}