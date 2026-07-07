export default function StatCard({ label, value, accent = 'text-navy dark:text-white' }) {
  return (
    <div className="card p-4">
      <p className="text-xs font-medium text-navy/50 dark:text-white/50">{label}</p>
      <p className={`mt-1 font-display text-xl font-bold ${accent}`}>{value}</p>
    </div>
  );
}
