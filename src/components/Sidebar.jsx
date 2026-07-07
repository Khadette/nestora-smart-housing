import { useLanguage } from '../context/LanguageContext';

/**
 * Generic dashboard sidebar reused by Tenant / Landlord / Admin dashboards.
 * `items` is an array of { icon, labelKey, active } so each page controls
 * its own menu while sharing one layout.
 */
export default function Sidebar({ user, roleLabelKey, items }) {
  const { t } = useLanguage();

  return (
    <aside className="card flex h-fit w-full flex-col gap-6 p-5 lg:w-64">
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-emerald/10 text-lg font-semibold text-emerald">
          {user.initials}
        </div>
        <div>
          <p className="text-sm font-semibold">{user.name}</p>
          <p className="text-xs text-navy/50 dark:text-white/50">{t(roleLabelKey)}</p>
        </div>
      </div>

      <nav className="flex flex-col gap-1">
        {items.map((item) => (
          <button
            key={item.labelKey}
            type="button"
            className={`sidebar-link ${item.active ? 'active' : ''}`}
          >
            <span aria-hidden>{item.icon}</span>
            {t(item.labelKey)}
          </button>
        ))}
      </nav>
    </aside>
  );
}
