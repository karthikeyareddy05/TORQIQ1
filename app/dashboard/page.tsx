import { auth } from '@/lib/auth';
import { canAccessDashboard } from '@/lib/roles';
import DiagForm from './components/DiagForm';
import ResultCard from './components/ResultCard';
import KpiCard from '@/components/KpiCard';
import StoresNearMe from './components/StoresNearMe';

export default async function DashboardPage() {
  const session = await auth();
  const role = (session as any)?.role;
  if (!canAccessDashboard(role)) return <div className="p-8">Please sign in.</div>;

  return (
    <div className="px-6 md:px-10 py-8 space-y-8">
      <div>
        <h1 className="text-3xl font-semibold">Diagnostic Assistant</h1>
        <p className="text-sm text-gray-600">Signed in as role: <span className="font-medium">{role}</span></p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <KpiCard label="Avg RAG Latency" value="1.8s" sublabel="last 24h" />
        <KpiCard label="Agreement" value="86%" sublabel="expert review" />
        <KpiCard label="Time Saved" value="38%" sublabel="lookup reduction" />
        <KpiCard label="Cited Answers" value="100%" />
      </div>

      <section>
        <h2 className="text-xl font-semibold mb-3">Services</h2>
        <div className="grid md:grid-cols-3 gap-4">
          <div className="rounded-2xl border p-5 bg-white">DTC Code Explorer</div>
          <div className="rounded-2xl border p-5 bg-white">Live Data Charts</div>
          <div className="rounded-2xl border p-5 bg-white">Maintenance Reminders</div>
          <div className="rounded-2xl border p-5 bg-white">Used Car Check</div>
          <div className="rounded-2xl border p-5 bg-white">Repair Cost Estimator</div>
          <div className="rounded-2xl border p-5 bg-white">PDF Export Report</div>
        </div>
      </section>

      <DiagForm />
      <div className="rounded-2xl overflow-hidden shadow bg-white">
        <iframe
          title="Nearby service centers map"
          className="w-full h-[280px]"
          loading="lazy"
          src="https://maps.google.com/maps?q=service%20centers&z=12&output=embed"
        />
      </div>
      <StoresNearMe />
      <ResultCard />
    </div>
  );
}
