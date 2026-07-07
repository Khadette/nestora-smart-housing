import { useLanguage } from '../context/LanguageContext';
import Sidebar from '../components/Sidebar';

const sidebarItems = [
  { icon: '🏠', labelKey: 'common.overview', active: true },
  { icon: '👥', labelKey: 'tenant.tenants' },
  { icon: '🔎', labelKey: 'common.discovery' },
  { icon: '🗂️', labelKey: 'common.management' },
  { icon: '💬', labelKey: 'common.support' },
  { icon: '⚙️', labelKey: 'common.settings' },
];

const devices = [
  { icon: '🌡️', labelKey: 'tenant.thermostat' },
  { icon: '💡', labelKey: 'tenant.lighting' },
  { icon: '🔒', labelKey: 'tenant.security' },
];

export default function TenantDashboard() {
  const { t } = useLanguage();

  return (
    <main className="mx-auto max-w-7xl px-6 py-10">
      <h1 className="mb-6 font-display text-2xl font-bold">{t('tenant.title')}</h1>

      <div className="flex flex-col gap-6 lg:flex-row">
        <Sidebar
          user={{ name: 'Ava Chen', initials: 'AC' }}
          roleLabelKey="tenant.tenants"
          items={sidebarItems}
        />

        <div className="flex-1 space-y-6">
          <h2 className="font-display text-lg font-semibold">{t('common.overview')}</h2>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            <div className="card p-5 lg:col-span-2">
              <h3 className="mb-3 text-sm font-semibold text-navy/60 dark:text-white/60">
                {t('tenant.currentBooking')}
              </h3>
              <div className="flex items-center gap-4">
                <img
                  src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=300&auto=format&fit=crop"
                  alt="Azure Villa"
                  className="h-20 w-28 rounded-xl object-cover"
                />
                <div>
                  <p className="font-display text-lg font-semibold">Azure Villa</p>
                  <p className="text-xs text-navy/50 dark:text-white/50">Malibu · Jun 1 – 15</p>
                  <p className="mt-1 font-semibold text-emerald">$8,500</p>
                </div>
              </div>
              <button type="button" className="btn-primary mt-4 w-full justify-center">
                {t('home.bookNow')}
              </button>

              <h3 className="mb-3 mt-6 text-sm font-semibold text-navy/60 dark:text-white/60">
                {t('tenant.upcomingPayments')}
              </h3>
              <ul className="divide-y divide-black/5 text-sm dark:divide-white/5">
                {[100, 100, 100].map((amount, i) => (
                  <li key={i} className="flex items-center justify-between py-2">
                    <span>{t('tenant.upcomingPayments')} · Jun {15 + i * 5}, 2025</span>
                    <span className="font-semibold">${amount}.00</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="card p-5">
              <h3 className="mb-3 text-sm font-semibold text-navy/60 dark:text-white/60">
                {t('tenant.quickLinks')}
              </h3>
              <ul className="space-y-1 text-sm">
                {['tenant.myBooking', 'tenant.payments', 'tenant.smartControl', 'common.support'].map((key) => (
                  <li key={key}>
                    <button type="button" className="sidebar-link w-full justify-between">
                      {t(key)} <span>›</span>
                    </button>
                  </li>
                ))}
              </ul>

              <h3 className="mb-3 mt-6 text-sm font-semibold text-navy/60 dark:text-white/60">
                {t('common.notifications')}
              </h3>
              <p className="text-sm text-navy/60 dark:text-white/60">🔔 {t('tenant.upcomingPayments')}</p>
            </div>
          </div>

          <div className="card p-5">
            <h3 className="mb-4 text-sm font-semibold text-navy/60 dark:text-white/60">
              {t('tenant.activeSmartDevices')}
            </h3>
            <div className="grid grid-cols-3 gap-4 sm:w-72">
              {devices.map((d) => (
                <div key={d.labelKey} className="flex flex-col items-center gap-2 rounded-xl bg-emerald/5 p-4">
                  <span className="text-xl">{d.icon}</span>
                  <span className="text-center text-xs font-medium">{t(d.labelKey)}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
