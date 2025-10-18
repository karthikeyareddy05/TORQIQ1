import Link from 'next/link';
import { auth } from '@/lib/auth';

export default async function Header() {
  const session = await auth();
  const role = (session as any)?.role;
  const authed = !!session;
  return (
    <header className="section py-4 flex items-center justify-between">
      <Link href="/" className="font-semibold">TorqIQ</Link>
      <nav className="flex items-center gap-4">
        <Link href="/" className="hover:underline">Home</Link>
        <Link href="/vision" className="hover:underline">Vision</Link>
        <Link href="/dashboard" className="hover:underline">Dashboard</Link>
        {authed ? (
          <>
            <span className="text-sm text-gray-600" aria-label={`role ${role}`}>Role: {role}</span>
            <a href="/api/auth/signout" className="rounded px-3 py-1 border focus-visible:ring-2">Sign out</a>
          </>
        ) : (
          <Link href="/auth/signin" className="rounded bg-primary text-white px-3 py-1 focus-visible:ring-2">Sign in</Link>
        )}
      </nav>
    </header>
  );
}
