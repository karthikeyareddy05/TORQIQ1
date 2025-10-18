"use client";
import { useSearchParams } from 'next/navigation';

const messages: Record<string, string> = {
  OAuthSignin: 'Error in constructing an authorization URL.',
  OAuthCallback: 'Error in handling the response from the provider.',
  OAuthCreateAccount: 'Could not create OAuth user account.',
  EmailCreateAccount: 'Could not create email user account.',
  Callback: 'Error in the OAuth callback route.',
  OAuthAccountNotLinked: 'Account not linked. Try using the same provider you used before.',
  EmailSignin: 'Error sending email.',
  CredentialsSignin: 'Invalid credentials.',
  SessionRequired: 'Please sign in to access this page.',
  Default: 'An unknown error occurred. Please try again.',
};

export default function AuthErrorPage() {
  const params = useSearchParams();
  const err = params.get('error') || 'Default';
  const msg = messages[err] || messages.Default;
  return (
    <main className="section py-16">
      <div className="max-w-lg mx-auto rounded-2xl border p-6 bg-white">
        <h1 className="text-2xl font-semibold">Sign-in error</h1>
        <p className="mt-2 text-gray-700">{msg}</p>
        <a className="mt-4 inline-flex items-center rounded bg-primary text-white px-4 py-2" href="/auth/signin">Back to sign in</a>
      </div>
    </main>
  );
}
