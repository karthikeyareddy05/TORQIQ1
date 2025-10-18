export default function KpiCard({ label, value, sublabel }: { label: string; value: string; sublabel?: string; }) {
  return (
    <div className="rounded-2xl border p-5 bg-white shadow-sm">
      <div className="text-sm text-gray-600">{label}</div>
      <div className="mt-1 text-2xl font-semibold">{value}</div>
      {sublabel && <div className="text-xs text-gray-500 mt-1">{sublabel}</div>}
    </div>
  );
}
