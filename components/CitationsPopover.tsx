"use client";
import { useState } from 'react';

export function CitationsPopover({ children, links }: { children: React.ReactNode; links: { label: string; href: string; }[]; }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative inline-block">
      <button className="underline decoration-dotted focus:outline-none focus-visible:ring-2 ring-primary px-1 rounded" onClick={() => setOpen((v) => !v)} aria-expanded={open ? 'true' : 'false'} aria-haspopup="true">
        {children}
      </button>
      {open && (
        <div className="absolute z-20 mt-2 w-72 rounded-lg border bg-white p-3 shadow-card">
          <ul className="list-disc pl-5 space-y-1 text-sm">
            {links.map((l) => (
              <li key={l.href}><a className="text-primary hover:underline" target="_blank" rel="noreferrer" href={l.href}>{l.label}</a></li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
