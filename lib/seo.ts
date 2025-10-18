import type { Metadata } from 'next';

export const defaultMetadata: Metadata = {
  metadataBase: new URL('https://toriq.ai'),
  title: {
    template: '%s | TorqIQ',
    default: 'TorqIQ — AI Diagnostic Assistant',
  },
  description:
    'Cross-platform AI assistant for automotive diagnostics. Cited RAG over manuals/TSBs, multimodal inputs, technician handoff, and workflow integration.',
  openGraph: {
    title: 'TorqIQ',
    description:
      'AI diagnostic assistant with explainability, citations, and technician handoff.',
    type: 'website'
  },
  twitter: {
    card: 'summary_large_image',
    title: 'TorqIQ',
    description: 'AI diagnostic assistant for DIY and pros.'
  },
};
