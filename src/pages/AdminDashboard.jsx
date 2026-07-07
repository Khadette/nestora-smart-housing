import { useLanguage } from '../context/LanguageContext';

const users = [
  { name: 'Adiatou', role: 'landlord.title', joined: '1/13/2022' },
  { name: 'Landlus', role: 'landlord.title', joined: '1/22/2022' },
  { name: 'Liaas Ismen', role: 'tenant.title', joined: '1/23/2022' },
];

export default function AdminDashboard() {
  const { t } = useLanguage();

  return (
    <main className="mx-auto max-w-7xl px-6 py-10">
      <div className="rounded-2xl bg-navy p-6 text-white dark:bg-card-dark">
        <h1 className="mb-5 font-display text-2xl font-bold">{t('admin.title')}</h1>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          <MiniStat label={t('admin.totalUsers')} value="1,240" />
          <MiniStat label={t('admin.activeBookings')} value="185" />
          <MiniStat label={t('admin.properties')} value="450" />
          <MiniStat label={t('admin.revenue')} value="$185K" />
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="rounded-xl bg-white/5 p-5">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="text-sm font-semibold">{t('admin.users')}</h3>
              <span className="text-xs text-white/50">🔎</span>
            </div>
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="text-xs uppercase text-white/40">
                  <th className="py-1.5 font-medium">{t('admin.name')}</th>
                  <th className="py-1.5 font-medium">{t('admin.role')}</th>
                  <th className="py-1.5 font-medium">{t('admin.joined')}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {users.map((u, i) => (
                  <tr key={i}>
                    <td className="py-2">{u.name}</td>
                    <td className="py-2">{t(u.role)}</td>
                    <td className="py-2 text-white/60">{u.joined}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="rounded-xl bg-white/5 p-5">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="text-sm font-semibold">{t('admin.propertyVerification')}</h3>
              <button type="button" className="text-xs font-semibold text-gold">
                {t('admin.viewRequests')}
              </button>
            </div>
            <p className="mb-4 text-xs text-white/50">{t('admin.revenueOccupancy')}</p>
            <div className="grid grid-cols-2 gap-4">
              <Metric label={t('admin.revenue')} value="$50,000" />
              <Metric label={t('admin.revenueOccupancy')} value="$150K" />
            </div>

            <h3 className="mb-2 mt-5 text-sm font-semibold">{t('admin.systemLogs')}</h3>
            <div className="flex h-16 items-end gap-1">
              {[30, 50, 40, 70, 55, 90, 60, 80].map((h, i) => (
                <div key={i} className="flex-1 rounded-t bg-gold/70" style={{ height: `${h}%` }} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

function MiniStat({ label, value }) {
  return (
    <div className="rounded-xl bg-white/5 p-4">
      <p className="text-xs text-white/50">{label}</p>
      <p className="mt-1 font-display text-xl font-bold">{value}</p>
    </div>
  );
}

function Metric({ label, value }) {
  return (
    <div>
      <p className="text-xs text-white/50">{label}</p>
      <p className="font-display text-lg font-semibold">{value}</p>
    </div>
  );
}
