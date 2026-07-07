import { useLanguage } from '../context/LanguageContext';
import Sidebar from '../components/Sidebar';
import StatCard from '../components/StatCard';

const sidebarItems = [
  { icon: '📊', labelKey: 'landlord.portfolio', active: true },
  { icon: '🗂️', labelKey: 'landlord.rentRoll' },
  { icon: '🔎', labelKey: 'common.discovery' },
  { icon: '🗂️', labelKey: 'landlord.management' },
  { icon: '💬', labelKey: 'common.support' },
  { icon: '⚙️', labelKey: 'common.settings' },
];

const propertyRows = [
  { name: 'Acure Villa', status: 'common.active', income: '$45,600', rating: 4.9 },
  { name: 'Asure Villa', status: 'common.active', income: '$45,000', rating: 4.8 },
  { name: 'Liam Jensen', status: 'common.pending', income: '$46,500', rating: 4.6 },
  { name: 'Liam Jensen', status: 'common.overdue', income: '$46,000', rating: 4.4 },
];

export default function LandlordDashboard() {
  const { t } = useLanguage();

  return (
    <main className="mx-auto max-w-7xl px-6 py-10">
      <h1 className="mb-6 font-display text-2xl font-bold">{t('landlord.title')}</h1>

      <div className="flex flex-col gap-6 lg:flex-row">
        <Sidebar
          user={{ name: 'Liam Jensen', initials: 'LJ' }}
          roleLabelKey="landlord.portfolio"
          items={sidebarItems}
        />

        <div className="flex-1 space-y-6">
          <h2 className="font-display text-lg font-semibold">{t('landlord.portfolioPerformance')}</h2>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            <StatCard label={t('landlord.totalRevenue')} value="$45,800" accent="text-emerald" />
            <StatCard label={t('landlord.occupancyRate')} value="92%" />
            <StatCard label={t('landlord.properties')} value="5" />
            <StatCard label={t('common.ratings')} value="★ 4.8" accent="text-gold-dark" />
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            <div className="card overflow-hidden lg:col-span-2">
              <div className="flex items-center justify-between p-5 pb-0">
                <h3 className="text-sm font-semibold text-navy/60 dark:text-white/60">
                  {t('landlord.propertyList')}
                </h3>
              </div>
              <table className="mt-3 w-full text-left text-sm">
                <thead>
                  <tr className="text-xs uppercase text-navy/40 dark:text-white/40">
                    <th className="px-5 py-2 font-medium">{t('admin.name')}</th>
                    <th className="px-5 py-2 font-medium">{t('common.status')}</th>
                    <th className="px-5 py-2 font-medium">{t('common.income')}</th>
                    <th className="px-5 py-2 font-medium">{t('common.ratings')}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/5 dark:divide-white/5">
                  {propertyRows.map((row, i) => (
                    <tr key={i}>
                      <td className="px-5 py-3">{row.name}</td>
                      <td className="px-5 py-3">
                        <span
                          className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                            row.status === 'common.active'
                              ? 'bg-emerald/10 text-emerald'
                              : row.status === 'common.pending'
                              ? 'bg-gold/15 text-gold-dark'
                              : 'bg-red-100 text-red-600 dark:bg-red-500/10'
                          }`}
                        >
                          {t(row.status)}
                        </span>
                      </td>
                      <td className="px-5 py-3 font-semibold">{row.income}</td>
                      <td className="px-5 py-3">★ {row.rating}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="card p-5">
              <h3 className="mb-4 text-sm font-semibold text-navy/60 dark:text-white/60">
                {t('landlord.recentBookings')}
              </h3>
              <div className="flex h-32 items-end gap-2">
                {[40, 65, 50, 80, 60, 90, 70].map((h, i) => (
                  <div key={i} className="flex-1 rounded-t bg-emerald/70" style={{ height: `${h}%` }} />
                ))}
              </div>

              <h3 className="mb-3 mt-6 text-sm font-semibold text-navy/60 dark:text-white/60">
                {t('landlord.management')}
              </h3>
              <div className="grid grid-cols-3 gap-3 text-center text-xs">
                {['landlord.addProperty', 'landlord.bookings', 'landlord.maintenance'].map((key) => (
                  <button key={key} type="button" className="flex flex-col items-center gap-1 rounded-lg bg-emerald/5 p-3 font-medium">
                    <span>🏘️</span>
                    {t(key)}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
