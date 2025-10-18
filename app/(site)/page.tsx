"use client";
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import Section from '@/components/Section';
import AnimatedCounter from '@/components/AnimatedCounter';
import { CitationsPopover } from '@/components/CitationsPopover';
import FeatureCard from '@/components/FeatureCard';

function Hero() {
  const { scrollY } = useScroll();
  const reduce = useReducedMotion();
  const yCar = useTransform(scrollY, [0, 400], [0, reduce ? 0 : -60]);
  const yChip = useTransform(scrollY, [0, 400], [0, reduce ? 0 : 60]);

  return (
    <header className="section pt-16 md:pt-24 pb-10 md:pb-16">
      <div className="grid md:grid-cols-2 gap-10 items-center">
        <div>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight">AI Diagnostic Assistant for Cars</h1>
          <p className="mt-4 text-lg text-gray-700">Cited RAG over manuals/TSBs, multimodal inputs (text/voice/image/OBD), technician handoff, and workflow integration.</p>
          <div className="mt-6 flex gap-3">
            <a href="/dashboard" className="inline-flex items-center rounded-lg bg-primary px-5 py-3 text-white shadow hover:opacity-90 focus-visible:ring-2">Open Dashboard</a>
            <a href="#pricing" className="inline-flex items-center rounded-lg border px-5 py-3 shadow focus-visible:ring-2">See Pricing</a>
          </div>
        </div>
        <div className="relative h-[300px] md:h-[360px]">
          <motion.div style={{ y: yCar }} className="absolute inset-x-6 top-2 md:inset-x-10">
            <svg viewBox="0 0 400 120" role="img" aria-label="Car illustration" className="w-full h-32 md:h-36">
              <rect x="20" y="60" width="360" height="30" rx="15" fill="#0F67FE" />
              <circle cx="90" cy="100" r="18" fill="#111" />
              <circle cx="300" cy="100" r="18" fill="#111" />
              <rect x="60" y="40" width="180" height="24" rx="8" fill="#4F8BFF" />
            </svg>
          </motion.div>
          <motion.div style={{ y: yChip }} className="absolute right-8 bottom-0">
            <svg viewBox="0 0 80 80" role="img" aria-label="AI chip" className="w-20 h-20">
              <rect x="10" y="10" width="60" height="60" rx="8" fill="#111" />
              <rect x="25" y="25" width="30" height="30" rx="4" fill="#0F67FE" />
            </svg>
          </motion.div>
        </div>
      </div>
    </header>
  );
}

export default function HomePage() {
  return (
    <main>
      <Hero />

      <Section id="problem" title="Problem">
        <h2 className="text-2xl md:text-3xl font-semibold">Problem</h2>
        <p className="mt-3 text-gray-700">Technicians and DIYers waste time hunting across manuals, forums, and videos. Tools lack explainability and cite poorly. No unified assistant ties diagnosis, parts, booking, and workflow together.</p>
      </Section>

      <Section id="stats" title="Market Stats">
        <h2 className="text-2xl md:text-3xl font-semibold">Market Stats</h2>
        <ul className="mt-3 space-y-2 list-disc pl-5 text-gray-700">
          <li>Aftermarket diagnostics spend is large and growing. <CitationsPopover links={[
            { label: 'McKinsey Aftermarket 2023', href: 'https://www.mckinsey.com' },
            { label: 'AAIA Factbook', href: 'https://www.autocare.org' },
          ]}>citations</CitationsPopover></li>
          <li>Technicians spend significant time searching info (up to 40%).</li>
          <li>Customers expect transparency, speed, and safety.</li>
        </ul>
        <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="rounded-xl bg-white p-5 shadow-card">
            <div className="text-3xl font-bold"><AnimatedCounter to={2} suffix="s" />+</div>
            <p className="text-sm text-gray-600">Median RAG latency target</p>
          </div>
          <div className="rounded-xl bg-white p-5 shadow-card">
            <div className="text-3xl font-bold"><AnimatedCounter to={85} suffix="%" /></div>
            <p className="text-sm text-gray-600">Expert agreement</p>
          </div>
          <div className="rounded-xl bg-white p-5 shadow-card">
            <div className="text-3xl font-bold"><AnimatedCounter to={40} suffix="%" /></div>
            <p className="text-sm text-gray-600">Lookup time reduction</p>
          </div>
          <div className="rounded-xl bg-white p-5 shadow-card">
            <div className="text-3xl font-bold"><AnimatedCounter to={60} /></div>
            <p className="text-sm text-gray-600">Target NPS</p>
          </div>
        </div>
      </Section>

      <Section id="solution" title="Solution">
        <h2 className="text-2xl md:text-3xl font-semibold">Solution</h2>
        <ul className="mt-3 space-y-2 list-disc pl-5 text-gray-700">
          <li>Cross-platform AI assistant with RAG over service manuals and TSBs.</li>
          <li>Multimodal: text, voice, image, and OBD data with explainability.</li>
          <li>Technician handoff, parts/tools, predictive maintenance, workflow integration.</li>
        </ul>
      </Section>

      <Section id="vision" title="Vision & Goals">
        <h2 className="text-2xl md:text-3xl font-semibold">Vision & Goals</h2>
        <div className="mt-6 grid md:grid-cols-3 gap-6">
          <FeatureCard title="Cited RAG" desc="Answers grounded in service manuals and TSBs with inline citations." />
          <FeatureCard title="Multimodal" desc="Text, voice, images, and OBD streams—all in one assistant." />
          <FeatureCard title="Technician Handoff" desc="Escalate with context, steps, and parts list to human experts." />
        </div>
      </Section>

      <Section id="tech" title="Tech Stack">
        <h2 className="text-2xl md:text-3xl font-semibold">Tech Stack</h2>
        <p className="mt-3 text-gray-700">Frontend Next.js/TS. Backend Node/TS, Mongo, S3, Redis/BullMQ. RAG (MiniLM + FAISS/Pinecone). Vision for dashboard icons/leaks/belts. OBD adapter. Maps, SMS/Email, Payments. Observability: OTel/Grafana/Sentry.</p>
      </Section>

      <Section id="common-issues" title="Common Issues">
        <h2 className="text-2xl md:text-3xl font-semibold">Common Issues</h2>
        <p className="mt-3 text-gray-700">Quick guides for frequent problems drivers face. Learn symptoms, likely causes, and first checks.</p>
        <div className="mt-6 grid md:grid-cols-4 gap-6">
          <FeatureCard title="Engine Misfire" desc="Rough idle, loss of power. Check coils, plugs, injectors." />
          <FeatureCard title="Battery Drain" desc="Dim lights, slow crank. Test battery, alternator, parasitic draw." />
          <FeatureCard title="Overheating" desc="Temp rises at idle. Inspect coolant, fans, thermostat, leaks." />
          <FeatureCard title="Brake Squeal" desc="Noise on braking. Check pads, shims, rotor glazing, debris." />
          <FeatureCard title="Rough Idle" desc="Fluctuating RPM. Clean MAF, inspect vacuum lines, IAC." />
          <FeatureCard title="CEL On" desc="Pull DTCs (e.g., P0171). Use our RAG assistant for steps." />
          <FeatureCard title="AC Not Cooling" desc="Weak cooling. Verify refrigerant level, condenser fan, blend door." />
          <FeatureCard title="Low MPG" desc="Poor economy. Tire pressure, O2 sensors, filters, driving style." />
        </div>
      </Section>

      <Section id="objectives" title="Primary Objectives">
        <h2 className="text-2xl md:text-3xl font-semibold">Primary Objectives</h2>
        <ul className="mt-3 space-y-2 list-disc pl-5 text-gray-700">
          <li>Reduce diagnosis time with guided, explainable steps.</li>
          <li>Free DIY library; pro tier for partners and shops.</li>
          <li>Single-pane dashboard with citations, actions, and safety.</li>
        </ul>
      </Section>

      <Section id="metrics" title="Success Metrics">
        <h2 className="text-2xl md:text-3xl font-semibold">Success Metrics</h2>
        <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-6">
          <FeatureCard title="≤2s" desc="Median RAG latency" />
          <FeatureCard title="≥85%" desc="Expert agreement" />
          <FeatureCard title="40%" desc="Tech lookup time reduction" />
          <FeatureCard title="100%" desc="Answers cited" />
        </div>
      </Section>

      <Section id="competitors" title="Competitors">
        <h2 className="text-2xl md:text-3xl font-semibold">Competitors</h2>
        <ul className="mt-3 space-y-2 list-disc pl-5 text-gray-700">
          <li><strong>FIXD</strong> — gaps: explainability, no marketplace — TorqIQ: cited RAG, multimodal, tech handoff.</li>
          <li><strong>RepairSolutions2 (Innova)</strong> — gaps: limited voice/image, no root-cause graphs — TorqIQ: graphing + booking + workflow.</li>
          <li><strong>Torque Pro</strong> — gaps: minimal guided repair — TorqIQ: stepwise guidance, safety mode, parts NER.</li>
        </ul>
      </Section>

      <Section id="pricing" title="Pricing">
        <h2 className="text-2xl md:text-3xl font-semibold">Pricing</h2>
        <div className="mt-4 grid md:grid-cols-3 gap-6">
          <div className="rounded-2xl border p-6 hover:shadow-card transition-transform will-change-transform hover:-translate-y-1">
            <h3 className="text-xl font-semibold">DIY</h3>
            <p className="text-gray-700 mt-2">Free library access with cited answers.</p>
          </div>
          <div className="rounded-2xl border p-6 hover:shadow-card transition-transform will-change-transform hover:-translate-y-1">
            <h3 className="text-xl font-semibold">Pro</h3>
            <p className="text-gray-700 mt-2">Dashboard, handoff, bookings, and workflow integrations.</p>
          </div>
          <div className="rounded-2xl border p-6 hover:shadow-card transition-transform will-change-transform hover:-translate-y-1">
            <h3 className="text-xl font-semibold">Enterprise</h3>
            <p className="text-gray-700 mt-2">Predictive maintenance and advanced analytics.</p>
          </div>
        </div>
      </Section>

      <Section id="roadmap" title="Roadmap">
        <h2 className="text-2xl md:text-3xl font-semibold">Roadmap</h2>
        <div className="mt-4 grid md:grid-cols-4 gap-6">
          <FeatureCard title="M0" desc="Auth, DIY RAG, technician finder" />
          <FeatureCard title="M1" desc="Dashboard, root-cause graphs, parts linking, PDF" />
          <FeatureCard title="M2" desc="Audio/OBD anomaly, mock orders" />
          <FeatureCard title="M3" desc="Mobile, AR pilot, predictive, offline cache" />
        </div>
      </Section>

      <Section id="cta" title="Call to Action">
        <div className="rounded-2xl bg-primary text-white p-10">
          <h2 className="text-2xl md:text-3xl font-semibold">Ready to diagnose smarter?</h2>
          <p className="mt-2 opacity-90">Try the dashboard and see cited, explainable steps.</p>
          <a href="/dashboard" className="mt-4 inline-flex items-center rounded-lg bg-white/10 px-5 py-3 focus-visible:ring-2">Launch Dashboard</a>
        </div>
      </Section>
    </main>
  );
}
