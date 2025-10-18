import Section from '@/components/Section';
import FeatureCard from '@/components/FeatureCard';

export const metadata = {
  title: 'Tech Stack',
  description: 'Next.js/TS frontend, Node/TS backend, MongoDB, S3, Redis/BullMQ, RAG on MiniLM + FAISS/Pinecone, and full observability.'
};

export default function TechPage() {
  return (
    <main>
      <Section title="Tech Stack">
        <h1 className="text-3xl md:text-4xl font-semibold">Architecture & Tech</h1>
        <p className="mt-2 text-gray-700 max-w-3xl">Frontend Next.js/TS. Backend Node/TS, Mongo, S3, Redis/BullMQ. RAG (MiniLM + FAISS/Pinecone). Vision for dashboard icons/leaks/belts. OBD adapter. Maps, SMS/Email, Payments. Observability: OTel/Grafana/Sentry.</p>
        <div className="mt-8 grid md:grid-cols-3 gap-6">
          <FeatureCard title="RAG" desc="MiniLM embeddings + FAISS/Pinecone for cited retrieval." />
          <FeatureCard title="Pipelines" desc="Redis/BullMQ for async tasks and scheduled jobs." />
          <FeatureCard title="Observability" desc="OpenTelemetry traces to Grafana and Sentry." />
        </div>
      </Section>
    </main>
  );
}
