'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { Eye, EyeOff, Mail, Lock, User, ArrowRight, Loader2, Info } from 'lucide-react';

import AppLogo from '@/components/ui/AppLogo';
import { useAuth } from '@/contexts/AuthContext';

type LoginFormData = {
  email: string;
  password: string;
  rememberMe: boolean;
};

type SignupFormData = {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  agreeToTerms: boolean;
};

const DEMO_EMAIL = 'alex.morgan@foodio.app';
const DEMO_PASSWORD = 'TasteTheGood#26';

export default function AuthForm() {
  const router = useRouter();
  const { signIn, signUp } = useAuth();
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [authError, setAuthError] = useState('');

  const loginForm = useForm<LoginFormData>({
    defaultValues: { email: '', password: '', rememberMe: false },
  });

  const signupForm = useForm<SignupFormData>({
    defaultValues: { name: '', email: '', password: '', confirmPassword: '', agreeToTerms: false },
  });

  const handleLogin = async (data: LoginFormData) => {
    setAuthError('');
    setLoading(true);
    try {
      await signIn(data.email, data.password);
      toast.success('Welcome back! 👋');
      router.push('/homepage');
    } catch (err: any) {
      const msg = err?.message || 'Invalid credentials. Please try again.';
      if (msg.toLowerCase().includes('invalid') || msg.toLowerCase().includes('credentials')) {
        setAuthError(`Invalid email or password. Demo: ${DEMO_EMAIL} / ${DEMO_PASSWORD}`);
      } else {
        setAuthError(msg);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleSignup = async (data: SignupFormData) => {
    setAuthError('');
    if (data.password !== data.confirmPassword) {
      signupForm.setError('confirmPassword', { message: 'Passwords do not match' });
      return;
    }
    setLoading(true);
    try {
      await signUp(data.email, data.password, { fullName: data.name });
      toast.success(`Welcome to Foodio, ${data.name.split(' ')[0]}! 🎉`);
      router.push('/homepage');
    } catch (err: any) {
      const msg = err?.message || 'Could not create account. Please try again.';
      if (msg.toLowerCase().includes('already registered') || msg.toLowerCase().includes('already exists')) {
        setAuthError('An account with this email already exists. Please sign in.');
      } else {
        setAuthError(msg);
      }
    } finally {
      setLoading(false);
    }
  };

  const fillDemo = () => {
    loginForm.setValue('email', DEMO_EMAIL);
    loginForm.setValue('password', DEMO_PASSWORD);
  };

  return (
    <div className="flex flex-col w-full max-w-[440px] mx-auto px-4 py-8 sm:py-12">
      {/* Logo */}
      <div className="flex items-center gap-2 mb-8">
        <AppLogo size={36} />
        <span className="font-display text-xl font-700 text-[#2D5016] tracking-tight">
          Foodio
        </span>
      </div>

      {/* Heading */}
      <div className="mb-6">
        <h1 className="text-2xl font-800 text-[#1C1C1C] mb-1">
          {mode === 'login' ? 'Welcome back' : 'Create your account'}
        </h1>
        <p className="text-sm text-[#9B9B9B]">
          {mode === 'login' ?'Sign in to continue ordering your favourites.' :'Join thousands of food lovers ordering with Foodio.'}
        </p>
      </div>

      {/* Mode toggle tabs */}
      <div className="flex bg-[#F5F0E8] rounded-2xl p-1 mb-6">
        <button
          onClick={() => { setMode('login'); setAuthError(''); }}
          className={`flex-1 py-2.5 rounded-xl text-sm font-600 transition-all duration-200 ${
            mode === 'login' ? 'bg-white text-[#1C1C1C] shadow-sm' : 'text-[#9B9B9B] hover:text-[#6B6B6B]'
          }`}
        >
          Sign In
        </button>
        <button
          onClick={() => { setMode('signup'); setAuthError(''); }}
          className={`flex-1 py-2.5 rounded-xl text-sm font-600 transition-all duration-200 ${
            mode === 'signup' ? 'bg-white text-[#1C1C1C] shadow-sm' : 'text-[#9B9B9B] hover:text-[#6B6B6B]'
          }`}
        >
          Create Account
        </button>
      </div>

      {/* Auth error */}
      {authError && (
        <div className="mb-4 flex items-start gap-2.5 bg-red-50 border border-red-200 rounded-xl px-3 py-3 animate-fade-in">
          <Info size={15} className="text-red-500 mt-0.5 flex-shrink-0" />
          <p className="text-sm text-red-700">{authError}</p>
        </div>
      )}

      {/* ─── LOGIN FORM ─── */}
      {mode === 'login' && (
        <form onSubmit={loginForm.handleSubmit(handleLogin)} className="space-y-4" noValidate>
          {/* Email */}
          <div>
            <label htmlFor="login-email" className="block text-sm font-600 text-[#1C1C1C] mb-1.5">
              Email address
            </label>
            <div className="relative">
              <Mail size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9B9B9B]" />
              <input
                id="login-email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                {...loginForm.register('email', {
                  required: 'Email is required',
                  pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Enter a valid email address' },
                })}
                className={`input-field pl-10 ${loginForm.formState.errors.email ? 'border-red-400 focus:ring-red-300 focus:border-red-400' : ''}`}
              />
            </div>
            {loginForm.formState.errors.email && (
              <p className="mt-1.5 text-xs text-red-600">{loginForm.formState.errors.email.message}</p>
            )}
          </div>

          {/* Password */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label htmlFor="login-password" className="block text-sm font-600 text-[#1C1C1C]">
                Password
              </label>
              <a href="#" className="text-xs text-[#2D5016] hover:underline font-500">
                Forgot password?
              </a>
            </div>
            <div className="relative">
              <Lock size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9B9B9B]" />
              <input
                id="login-password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                placeholder="Your password"
                {...loginForm.register('password', {
                  required: 'Password is required',
                  minLength: { value: 6, message: 'Password must be at least 6 characters' },
                })}
                className={`input-field pl-10 pr-10 ${loginForm.formState.errors.password ? 'border-red-400 focus:ring-red-300 focus:border-red-400' : ''}`}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#9B9B9B] hover:text-[#6B6B6B] transition-colors"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
              </button>
            </div>
            {loginForm.formState.errors.password && (
              <p className="mt-1.5 text-xs text-red-600">{loginForm.formState.errors.password.message}</p>
            )}
          </div>

          {/* Remember me */}
          <div className="flex items-center gap-2.5">
            <input
              id="remember-me"
              type="checkbox"
              {...loginForm.register('rememberMe')}
              className="w-4 h-4 rounded border-[#E8DDD0] text-[#2D5016] focus:ring-[#2D5016]/30 cursor-pointer"
            />
            <label htmlFor="remember-me" className="text-sm text-[#6B6B6B] cursor-pointer select-none">
              Remember me for 30 days
            </label>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full btn-primary flex items-center justify-center gap-2 py-3.5 text-base mt-2"
            style={{ minWidth: 0 }}
          >
            {loading ? (
              <>
                <Loader2 size={18} className="animate-spin" />
                Signing in…
              </>
            ) : (
              <>
                Sign In
                <ArrowRight size={16} />
              </>
            )}
          </button>

          {/* Demo credentials */}
          <div className="bg-[#EBF2E3] border border-[#C8DFB0] rounded-2xl p-4 mt-2">
            <div className="flex items-start gap-2 mb-2">
              <Info size={14} className="text-[#2D5016] mt-0.5 flex-shrink-0" />
              <p className="text-xs font-600 text-[#2D5016]">Demo credentials — click to fill</p>
            </div>
            <button
              type="button"
              onClick={fillDemo}
              className="w-full text-left space-y-1 hover:opacity-80 transition-opacity"
            >
              <p className="text-xs text-[#6B6B6B]">
                <span className="font-600 text-[#1C1C1C]">Email:</span> {DEMO_EMAIL}
              </p>
              <p className="text-xs text-[#6B6B6B]">
                <span className="font-600 text-[#1C1C1C]">Password:</span> {DEMO_PASSWORD}
              </p>
            </button>
          </div>

          <p className="text-center text-sm text-[#9B9B9B]">
            Don&apos;t have an account?{' '}
            <button
              type="button"
              onClick={() => setMode('signup')}
              className="text-[#2D5016] font-600 hover:underline"
            >
              Create one free
            </button>
          </p>
        </form>
      )}

      {/* ─── SIGNUP FORM ─── */}
      {mode === 'signup' && (
        <form onSubmit={signupForm.handleSubmit(handleSignup)} className="space-y-4" noValidate>
          {/* Name */}
          <div>
            <label htmlFor="signup-name" className="block text-sm font-600 text-[#1C1C1C] mb-1.5">
              Full name
            </label>
            <div className="relative">
              <User size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9B9B9B]" />
              <input
                id="signup-name"
                type="text"
                autoComplete="name"
                placeholder="Alex Morgan"
                {...signupForm.register('name', {
                  required: 'Full name is required',
                  minLength: { value: 2, message: 'Name must be at least 2 characters' },
                })}
                className={`input-field pl-10 ${signupForm.formState.errors.name ? 'border-red-400 focus:ring-red-300 focus:border-red-400' : ''}`}
              />
            </div>
            {signupForm.formState.errors.name && (
              <p className="mt-1.5 text-xs text-red-600">{signupForm.formState.errors.name.message}</p>
            )}
          </div>

          {/* Email */}
          <div>
            <label htmlFor="signup-email" className="block text-sm font-600 text-[#1C1C1C] mb-1.5">
              Email address
            </label>
            <div className="relative">
              <Mail size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9B9B9B]" />
              <input
                id="signup-email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                {...signupForm.register('email', {
                  required: 'Email is required',
                  pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Enter a valid email address' },
                })}
                className={`input-field pl-10 ${signupForm.formState.errors.email ? 'border-red-400 focus:ring-red-300 focus:border-red-400' : ''}`}
              />
            </div>
            {signupForm.formState.errors.email && (
              <p className="mt-1.5 text-xs text-red-600">{signupForm.formState.errors.email.message}</p>
            )}
          </div>

          {/* Password */}
          <div>
            <label htmlFor="signup-password" className="block text-sm font-600 text-[#1C1C1C] mb-1.5">
              Password
            </label>
            <p className="text-xs text-[#9B9B9B] mb-1.5">At least 8 characters with a number and special character.</p>
            <div className="relative">
              <Lock size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9B9B9B]" />
              <input
                id="signup-password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="new-password"
                placeholder="Create a strong password"
                {...signupForm.register('password', {
                  required: 'Password is required',
                  minLength: { value: 8, message: 'Password must be at least 8 characters' },
                  pattern: {
                    value: /^(?=.*[0-9])(?=.*[!@#$%^&*])/,
                    message: 'Must include at least one number and one special character',
                  },
                })}
                className={`input-field pl-10 pr-10 ${signupForm.formState.errors.password ? 'border-red-400 focus:ring-red-300 focus:border-red-400' : ''}`}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#9B9B9B] hover:text-[#6B6B6B] transition-colors"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
              </button>
            </div>
            {signupForm.formState.errors.password && (
              <p className="mt-1.5 text-xs text-red-600">{signupForm.formState.errors.password.message}</p>
            )}
          </div>

          {/* Confirm Password */}
          <div>
            <label htmlFor="signup-confirm-password" className="block text-sm font-600 text-[#1C1C1C] mb-1.5">
              Confirm password
            </label>
            <div className="relative">
              <Lock size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9B9B9B]" />
              <input
                id="signup-confirm-password"
                type={showConfirmPassword ? 'text' : 'password'}
                autoComplete="new-password"
                placeholder="Repeat your password"
                {...signupForm.register('confirmPassword', {
                  required: 'Please confirm your password',
                })}
                className={`input-field pl-10 pr-10 ${signupForm.formState.errors.confirmPassword ? 'border-red-400 focus:ring-red-300 focus:border-red-400' : ''}`}
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#9B9B9B] hover:text-[#6B6B6B] transition-colors"
                aria-label={showConfirmPassword ? 'Hide confirm password' : 'Show confirm password'}
              >
                {showConfirmPassword ? <EyeOff size={15} /> : <Eye size={15} />}
              </button>
            </div>
            {signupForm.formState.errors.confirmPassword && (
              <p className="mt-1.5 text-xs text-red-600">{signupForm.formState.errors.confirmPassword.message}</p>
            )}
          </div>

          {/* Terms */}
          <div className="flex items-start gap-2.5">
            <input
              id="agree-terms"
              type="checkbox"
              {...signupForm.register('agreeToTerms', {
                required: 'You must agree to the terms to create an account',
              })}
              className="w-4 h-4 rounded border-[#E8DDD0] text-[#2D5016] focus:ring-[#2D5016]/30 cursor-pointer mt-0.5"
            />
            <label htmlFor="agree-terms" className="text-sm text-[#6B6B6B] cursor-pointer select-none leading-snug">
              I agree to Foodio&apos;s{' '}
              <a href="#" className="text-[#2D5016] hover:underline font-500">Terms of Service</a>{' '}
              and{' '}
              <a href="#" className="text-[#2D5016] hover:underline font-500">Privacy Policy</a>
            </label>
          </div>
          {signupForm.formState.errors.agreeToTerms && (
            <p className="text-xs text-red-600 -mt-2">{signupForm.formState.errors.agreeToTerms.message}</p>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full btn-primary flex items-center justify-center gap-2 py-3.5 text-base mt-2"
          >
            {loading ? (
              <>
                <Loader2 size={18} className="animate-spin" />
                Creating account…
              </>
            ) : (
              <>
                Create Account
                <ArrowRight size={16} />
              </>
            )}
          </button>

          <p className="text-center text-sm text-[#9B9B9B]">
            Already have an account?{' '}
            <button
              type="button"
              onClick={() => setMode('login')}
              className="text-[#2D5016] font-600 hover:underline"
            >
              Sign in
            </button>
          </p>
        </form>
      )}
    </div>
  );
}