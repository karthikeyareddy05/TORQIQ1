"use client";
import { useEffect } from 'react';

export default function GlobalError({ error, reset }: { error: Error & { digest?: string }; reset: () => void; }) {
  useEffect(() => {
    console.error(error);
  }, [error]);
  return (
    <html>
      <body className="section py-16">
        <div className="max-w-lg mx-auto rounded-2xl border p-6 bg-white">
          <h2 className="text-2xl font-semibold">Something went wrong</h2>
          <p className="mt-2 text-gray-700">An unexpected error occurred. You can try again.</p>
          <div className="mt-4 flex gap-3">
            <button className="rounded bg-primary text-white px-4 py-2" onClick={() => reset()}>Try again</button>
            <a className="rounded border px-4 py-2" href="/">Go home</a>
          </div>
        </div>
      </body>
    </html>
  );
}
