import Section from '@/components/Section';
import FeatureCard from '@/components/FeatureCard';

export const metadata = {
  title: 'Vision & Goals',
  description: 'Our product vision: cited RAG, multimodal inputs, and technician handoff to accelerate diagnostics.'
};

export default function VisionPage() {
  return (
    <main>
      <Section title="Vision & Goals">
        <h1 className="text-3xl md:text-4xl font-semibold">Vision & Goals</h1>
        <p className="mt-2 text-gray-700 max-w-3xl">Cross-platform AI assistant with RAG over manuals/TSBs, multimodal inputs (text/voice/image/OBD), technician handoff, parts/tools linking, predictive maintenance, and workflow integration.</p>
        <div className="mt-8 grid md:grid-cols-3 gap-6">
          <FeatureCard title="Explainability" desc="All answers are cited with sources for safety and trust." />
          <FeatureCard title="Multimodal" desc="Text, voice, image, and OBD signals understood together." />
          <FeatureCard title="Handoff" desc="Seamless technician escalation with context and steps." />
        </div>
      </Section>
    </main>
  );
}
