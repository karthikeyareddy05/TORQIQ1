import Section from '@/components/Section';

export const metadata = {
  title: 'Competitors',
  description: 'How TorqIQ compares to FIXD, RepairSolutions2, and Torque Pro.'
};

export default function CompetitorsPage() {
  return (
    <main>
      <Section title="Competitors">
        <h1 className="text-3xl md:text-4xl font-semibold">Competitors</h1>
        <div className="mt-6 grid gap-6">
          <div className="rounded-2xl border p-6 bg-white shadow-sm">
            <h2 className="text-xl font-semibold">FIXD</h2>
            <p className="text-gray-700 mt-2">Gaps: explainability, no marketplace</p>
            <p className="text-gray-700">TorqIQ: cited RAG, multimodal, tech handoff.</p>
          </div>
          <div className="rounded-2xl border p-6 bg-white shadow-sm">
            <h2 className="text-xl font-semibold">RepairSolutions2 (Innova)</h2>
            <p className="text-gray-700 mt-2">Gaps: limited voice/image, no root-cause graphs</p>
            <p className="text-gray-700">TorqIQ: graphing + booking + workflow.</p>
          </div>
          <div className="rounded-2xl border p-6 bg-white shadow-sm">
            <h2 className="text-xl font-semibold">Torque Pro</h2>
            <p className="text-gray-700 mt-2">Gaps: minimal guided repair</p>
            <p className="text-gray-700">TorqIQ: stepwise guidance, safety mode, parts NER.</p>
          </div>
        </div>
      </Section>
    </main>
  );
}
