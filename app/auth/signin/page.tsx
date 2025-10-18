"use client";
import { signIn } from 'next-auth/react';
import { motion } from 'framer-motion';

export default function SignInPage() {
  return (
    <main className="min-h-[calc(100dvh-64px)] flex items-center justify-center relative overflow-hidden">
      <div aria-hidden className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-purple-50" />
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="relative z-10 w-full max-w-md">
        <div className="rounded-3xl border bg-white/90 backdrop-blur p-8 shadow-card">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-primary flex items-center justify-center">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path d="M12 7a5 5 0 0 1 3.535 1.465L17.95 6.05A9 9 0 1 0 21 12h-2a7 7 0 1 1-7-7Z" fill="#fff" />
              </svg>
            </div>
            <div>
              <h1 className="text-2xl font-semibold leading-tight">Welcome to TorqIQ</h1>
              <p className="text-gray-600 text-sm">Sign in to access the Diagnostic Assistant</p>
            </div>
          </div>

          <div className="mt-8 space-y-3">
            <button
              onClick={() => signIn('google', { callbackUrl: '/dashboard' })}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl border px-4 py-3 text-sm font-medium shadow-sm hover:bg-gray-50 focus-visible:ring-2"
            >
              <GoogleIcon />
              <span>Sign in with Google</span>
            </button>
          </div>

          <p className="mt-6 text-xs text-gray-500">
            By continuing you agree to our Terms and acknowledge our Privacy Policy.
          </p>
        </div>
      </motion.div>

      <Decor />
    </main>
  );
}

function GoogleIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 48 48" aria-hidden>
      <path fill="#FFC107" d="M43.611 20.083H42V20H24v8h11.303C33.602 32.676 29.197 36 24 36c-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C33.64 6.053 28.997 4 24 4 12.955 4 4 12.955 4 24s8.955 20 20 20 20-8.955 20-20c0-1.341-.138-2.651-.389-3.917z"/>
      <path fill="#FF3D00" d="M6.306 14.691l6.571 4.819C14.39 16.108 18.834 12 24 12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C33.64 6.053 28.997 4 24 4 16.318 4 9.656 8.337 6.306 14.691z"/>
      <path fill="#4CAF50" d="M24 44c5.137 0 9.718-1.969 13.206-5.182l-6.102-5.162C29.089 35.091 26.671 36 24 36c-5.176 0-9.571-3.309-11.29-7.9l-6.522 5.02C9.5 39.556 16.227 44 24 44z"/>
      <path fill="#1976D2" d="M43.611 20.083H42V20H24v8h11.303c-1.049 3.094-3.323 5.56-6.197 6.955l.001-.001 6.102 5.162C36.694 40.133 44 34.5 44 24c0-1.341-.138-2.651-.389-3.917z"/>
    </svg>
  );
}

function Decor() {
  return (
    <div className="pointer-events-none absolute inset-0 -z-0">
      <div className="absolute -top-24 -left-24 h-80 w-80 rounded-full bg-blue-200/40 blur-3xl" />
      <div className="absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-purple-200/40 blur-3xl" />
    </div>
  );
}
