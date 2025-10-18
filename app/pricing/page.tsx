import Section from '@/components/Section';

export const metadata = {
  title: 'Pricing',
  description: 'DIY, Pro, and Enterprise plans with cited answers and workflow integrations.'
};

export default function PricingPage() {
  return (
    <main>
      <Section title="Pricing">
        <h1 className="text-3xl md:text-4xl font-semibold">Flexible pricing for DIY and Pros</h1>
        <p className="mt-2 text-gray-700 max-w-2xl">Start free with cited answers. Scale to Pro for dashboard, handoff, bookings, and integrations.</p>
        <div className="mt-8 grid md:grid-cols-3 gap-6">
          <div className="rounded-2xl border p-6 bg-white shadow-sm">
            <h2 className="text-xl font-semibold">DIY</h2>
            <p className="text-gray-700 mt-2">Free library with citations.</p>
            <ul className="mt-4 text-sm text-gray-700 space-y-1 list-disc pl-5">
              <li>Search manuals and TSBs</li>
              <li>Cited answers</li>
              <li>Community tips</li>
            </ul>
          </div>
          <div className="rounded-2xl border p-6 bg-white shadow-sm ring-2 ring-primary/20">
            <h2 className="text-xl font-semibold">Pro</h2>
            <p className="text-gray-700 mt-2">Single-pane dashboard with handoff and bookings.</p>
            <ul className="mt-4 text-sm text-gray-700 space-y-1 list-disc pl-5">
              <li>Explainable steps</li>
              <li>Technician handoff</li>
              <li>Parts and tools linking</li>
            </ul>
            <a href="https://razorpay.me/@anumalalokesh" target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center rounded-lg bg-primary text-white px-5 py-3 focus-visible:ring-2">Pay with Razorpay</a>
          </div>
          <div className="rounded-2xl border p-6 bg-white shadow-sm">
            <h2 className="text-xl font-semibold">Enterprise</h2>
            <p className="text-gray-700 mt-2">Predictive maintenance and advanced workflow.</p>
            <ul className="mt-4 text-sm text-gray-700 space-y-1 list-disc pl-5">
              <li>Custom integrations</li>
              <li>Analytics and reporting</li>
              <li>SLA and support</li>
            </ul>
          </div>
        </div>
      </Section>
    </main>
  );
}
