import { createBrowserClient } from '@supabase/ssr';

export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          if (typeof document === 'undefined') return [];
          const cookies: Array<{ name: string; value: string }> = [];
          document.cookie.split(';').forEach((cookie) => {
            const trimmed = cookie.trim();
            if (trimmed) {
              const [name, ...rest] = trimmed.split('=');
              const value = rest.join('=');
              if (name && value) {
                cookies.push({ name: name.trim(), value: decodeURIComponent(value) });
              }
            }
          });
          return cookies;
        },
        setAll(cookiesToSet: Array<{ name: string; value: string; options?: any }>) {
          if (typeof document === 'undefined') return;
          cookiesToSet.forEach(({ name, value, options }) => {
            let cookieString = `${name}=${encodeURIComponent(value)}`;
            if (options?.path) cookieString += `; Path=${options.path}`;
            if (options?.maxAge) cookieString += `; Max-Age=${options.maxAge}`;
            if (options?.expires) {
              const expiryDate = new Date(options.expires);
              cookieString += `; Expires=${expiryDate.toUTCString()}`;
            }
            if (options?.domain) cookieString += `; Domain=${options.domain}`;
            cookieString += '; SameSite=Lax';
            if (typeof globalThis !== 'undefined' && globalThis.window?.location.protocol === 'https:') cookieString += '; Secure';
            document.cookie = cookieString;
          });
        },
      },
    }
  );
}
