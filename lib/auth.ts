import NextAuth from 'next-auth';
import Google from 'next-auth/providers/google';
import { logSignIn } from '@/lib/db';

const authFactory = NextAuth({
  trustHost: true,
  providers: [
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID || 'GOOGLE_CLIENT_ID',
      clientSecret: process.env.GOOGLE_CLIENT_SECRET || 'GOOGLE_CLIENT_SECRET',
    })
  ],
  pages: {
    signIn: '/auth/signin',
    error: '/auth/error',
  },
  callbacks: {
    async jwt({ token }) {
      (token as any).role = (token as any).role || 'user';
      return token;
    },
    async session({ session, token }) {
      (session as any).role = (token as any).role;
      return session;
    },
    async redirect({ url, baseUrl }) {
      // Always send users to dashboard after sign-in unless absolute external
      try {
        const target = new URL(url, baseUrl);
        if (target.origin === baseUrl) return '/dashboard';
        return baseUrl; // fall back home for external
      } catch {
        return '/dashboard';
      }
    },
  },
  events: {
    async signIn({ user, account }) {
      try {
        await logSignIn({ email: user?.email, name: user?.name, provider: account?.provider || 'unknown', at: new Date() });
      } catch (e) {
        // best-effort logging; do not throw
        console.warn('login event log failed', e);
      }
    }
  }
});

export const { auth } = authFactory;
export const { GET, POST } = authFactory.handlers;
